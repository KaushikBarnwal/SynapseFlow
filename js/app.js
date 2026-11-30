/**
 * SynapseFlow Studio Client Logic
 * Renders sidebar dynamically from window.SYNAPSE_REGISTRY and lazy-loads data/*.js on demand.
 */
(function () {
  const REGISTRY = window.SYNAPSE_REGISTRY || [];

  // Build fast lookup tables from the registry
  const categoryById = new Map();
  const categoryByKey = new Map();
  const subjectById = new Map();
  const parentCategoryBySubject = new Map();

  REGISTRY.forEach(cat => {
    categoryById.set(cat.id, cat);
    categoryByKey.set(cat.key, cat);
    cat.subjects.forEach(sub => {
      subjectById.set(sub.id, sub);
      parentCategoryBySubject.set(sub.id, cat.id);
    });
  });

  let currentSubject = 'java';
  let currentDepth = 2;
  let savedDepthBeforeRecall = 2;
  let isActiveRecall = false;
  let mmInstance = null;
  let currentRoot = null;
  let transformer = null;

  // Lazy-loading script cache (Zero-CORS, 100% offline file:/// safe)
  const pendingLoads = new Map();
  let latestRequestedSubject = null;

  function ensureSubjectLoaded(subjectId) {
    if (window.SYNAPSE_DATA && window.SYNAPSE_DATA[subjectId]) {
      return Promise.resolve(window.SYNAPSE_DATA[subjectId]);
    }
    if (pendingLoads.has(subjectId)) {
      return pendingLoads.get(subjectId);
    }

    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `data/${subjectId}.js`;
      script.async = true;
      script.onload = () => {
        pendingLoads.delete(subjectId);
        if (window.SYNAPSE_DATA && window.SYNAPSE_DATA[subjectId]) {
          resolve(window.SYNAPSE_DATA[subjectId]);
        } else {
          reject(new Error(`Module data/${subjectId}.js loaded without registering SYNAPSE_DATA['${subjectId}'].`));
        }
      };
      script.onerror = () => {
        pendingLoads.delete(subjectId);
        reject(new Error(`Failed to load data/${subjectId}.js`));
      };
      document.body.appendChild(script);
    });

    pendingLoads.set(subjectId, promise);
    return promise;
  }

  // Tactile Audio-Haptic Feedback for Auto-Assist
  let audioCtx = null;
  window.playAutoAssistFeedback = function () {
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      if (audioCtx) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        const now = audioCtx.currentTime;
        // Crisp high-tech magnetic lock-on blip (750Hz -> 980Hz in 35ms)
        osc.frequency.setValueAtTime(750, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.035);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      }
    } catch (e) {}
    try {
      if (navigator.vibrate) navigator.vibrate(10);
    } catch (e) {}
  };

  function renderSidebar() {
    const container = document.getElementById('sidebar-subjects');
    const badge = document.getElementById('sidebar-badge');
    if (badge) {
      badge.textContent = `${REGISTRY.length} Divisions`;
    }
    if (!container) return;

    container.innerHTML = REGISTRY.map(cat => {
      const collapsedClass = cat.defaultOpen ? '' : ' collapsed';
      const buttonsHtml = cat.subjects.map(sub => {
        const activeClass = sub.id === currentSubject ? ' active' : '';
        const disabledClass = sub.soon ? ' sub-disabled' : '';
        const clickHandler = sub.soon
          ? `showToast('${sub.soonMessage.replace(/'/g, "\\'")}', '⏳')`
          : `switchSubject('${sub.id}')`;
        const nameBlock = sub.soon
          ? `<div class="sub-name-wrap"><span class="sub-name">${sub.name}</span><span class="badge-soon">SOON</span></div>`
          : `<span class="sub-name">${sub.name}</span>`;

        return `
          <button class="sub-btn${activeClass}${disabledClass}" data-sub="${sub.id}" onclick="${clickHandler}" title="${sub.tooltip}">
            <span class="sub-icon" title="${sub.name}">
              ${sub.icon}
            </span>
            <div class="sub-info">
              ${nameBlock}
              <span class="sub-desc">${sub.desc}</span>
            </div>
            <kbd class="sub-shortcut">${sub.key}</kbd>
          </button>`;
      }).join('');

      return `
        <div class="category-group${collapsedClass}" id="cat-${cat.id}">
          <button class="cat-header" onclick="toggleCategory('${cat.id}')" title="${cat.tooltip}">
            <div class="cat-title-wrap">
              <span class="cat-icon">${cat.icon}</span>
              <span class="cat-title">${cat.title}</span>
            </div>
            <div class="cat-meta">
              <kbd class="cat-shortcut">${cat.key}</kbd>
              <span class="cat-chevron">▾</span>
            </div>
          </button>
          <div class="cat-content">
            ${buttonsHtml}
          </div>
        </div>`;
    }).join('');
  }

  function processCodeCruxHighlighting() {
    const codeBlocks = document.querySelectorAll('.markmap-foreign pre code');
    codeBlocks.forEach(el => {
      if (el.dataset.cruxDoneV3) return;
      el.dataset.cruxDoneV3 = 'true';
      if (window.hljs && !el.dataset.highlighted) {
        try { window.hljs.highlightElement(el); } catch (e) {}
      }

      // 1. Process Word/Token-level highlighting: [hl]target[/hl]
      const hlRegex = /\[(?:<[^>]+>)*hl(?:<[^>]+>)*\]([\s\S]*?)\[(?:<[^>]+>)*\/(?:<[^>]+>)*hl(?:<[^>]+>)*\]/gi;
      el.innerHTML = el.innerHTML.replace(hlRegex, (_, inner) => {
        const cleaned = inner.replace(/<span\b([^>]*?)class="([^"]*?)"([^>]*?)>/gi, (tag, pre, cls, post) => {
          const newCls = cls.split(/\s+/).filter(c => !c.startsWith('hljs')).join(' ');
          return newCls ? `<span${pre}class="${newCls}"${post}>` : `<span${pre}${post}>`;
        });
        return `<span class="code-hl-token">${cleaned}</span>`;
      });
      el.innerHTML = el.innerHTML.replace(/\[\/?hl\]/gi, '');

      // 2. Process [KEY IDEA] / [KEY CONCEPT] / [CORE LOGIC] / [KEY] / [CRUX] markers
      const keyIdeaRegex = /\[(KEY IDEA|KEY CONCEPT|CORE LOGIC|KEY TAKEAWAY|KEY|CRUX)\]/i;
      if (keyIdeaRegex.test(el.innerHTML)) {
        const lines = el.innerHTML.split('\n');
        const output = [];
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          if (keyIdeaRegex.test(line)) {
            const formattedLine = line.replace(/\[(KEY IDEA|KEY CONCEPT|CORE LOGIC|KEY TAKEAWAY|KEY|CRUX)\]/gi, '<span class="crux-pill">⚡ KEY IDEA</span>');
            const plain = line.replace(/<[^>]*>/g, '').trim();
            const isComment = plain.startsWith('//') || plain.startsWith('#') || plain.startsWith('/*');
            if (isComment && i + 1 < lines.length && lines[i + 1].trim().length > 0) {
              output.push(`<span class="crux-comment-line">${formattedLine}</span>`);
              output.push(`<span class="crux-statement-line">${lines[i + 1]}</span>`);
              i++;
            } else {
              output.push(`<span class="code-crux-standalone">${formattedLine}</span>`);
            }
          } else {
            output.push(line);
          }
        }
        el.innerHTML = output.join('\n');
      }
    });
  }

  function applyDepthToNode(node, targetDepth, curDepth = 0) {
    if (curDepth >= targetDepth) {
      if (node.children && node.children.length > 0) {
        node.payload = node.payload || {};
        node.payload.fold = 1;
      }
    } else if (node.payload) {
      node.payload.fold = 0;
    }
    if (node.children) {
      node.children.forEach(c => applyDepthToNode(c, targetDepth, curDepth + 1));
    }
  }

  function renderMarkdownTree(subjectId, rawMarkdown, depth) {
    const { root } = transformer.transform(rawMarkdown.trim());
    currentRoot = root;
    applyDepthToNode(currentRoot, depth);

    const svg = document.querySelector('#mindmap-svg');
    if (!mmInstance) {
      mmInstance = window.markmap.Markmap.create(svg, {
        colorFreezeLevel: 2,
        duration: 350,
        maxWidth: 480,
        nodeMinHeight: 24,
        paddingX: 18,
        spacingHorizontal: 90,
        spacingVertical: 20
      }, currentRoot);
    } else {
      mmInstance.setData(currentRoot);
      mmInstance.fit();
    }

    processCodeCruxHighlighting();
    setTimeout(processCodeCruxHighlighting, 100);
    setTimeout(processCodeCruxHighlighting, 400);

    const sub = subjectById.get(subjectId);
    const hudLabel = document.getElementById('hud-subject-label');
    if (hudLabel) {
      hudLabel.innerText = (sub && sub.hudLabel) ? sub.hudLabel : subjectId;
    }
  }

  async function loadSubject(subjectId, depth = 2) {
    latestRequestedSubject = subjectId;
    try {
      const rawMarkdown = await ensureSubjectLoaded(subjectId);
      if (latestRequestedSubject !== subjectId || !rawMarkdown) return;
      renderMarkdownTree(subjectId, rawMarkdown, depth);
    } catch (err) {
      console.error(err);
      showToast(`Could not load ${subjectId} curriculum.`, '⚠️');
    }
  }

  function switchSubject(subjectId) {
    currentSubject = subjectId;
    document.querySelectorAll('.sub-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sub === subjectId);
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value) {
      searchInput.value = '';
      document.querySelectorAll('.search-highlight').forEach(el => el.classList.remove('search-highlight'));
    }

    const parentCatId = parentCategoryBySubject.get(subjectId);
    if (parentCatId) {
      expandCategory(parentCatId);
    }
    disarmChord();
    loadSubject(subjectId, currentDepth);

    setTimeout(() => {
      const activeBtn = document.querySelector(`.sub-btn[data-sub="${subjectId}"]`);
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 120);
  }

  function setExpandDepth(depth) {
    currentDepth = depth;
    if (!isActiveRecall) {
      savedDepthBeforeRecall = depth;
    }
    document.querySelectorAll('.depth-btn').forEach(btn => {
      const text = btn.innerText;
      btn.classList.toggle('active',
        (depth === 1 && text === 'L1') ||
        (depth === 2 && text === 'L2') ||
        (depth === 3 && text === 'L3') ||
        (depth >= 99 && text === 'All')
      );
    });

    if (!currentRoot || !mmInstance) return;
    applyDepthToNode(currentRoot, depth);
    mmInstance.setData(currentRoot);
    mmInstance.fit();
    setTimeout(processCodeCruxHighlighting, 100);
    setTimeout(processCodeCruxHighlighting, 400);
  }

  function toggleActiveRecall() {
    isActiveRecall = !isActiveRecall;
    const btn = document.getElementById('btn-active-recall');
    const banner = document.getElementById('recall-banner');
    btn.classList.toggle('active-recall-on', isActiveRecall);
    banner.classList.toggle('visible', isActiveRecall);

    if (isActiveRecall) {
      savedDepthBeforeRecall = currentDepth;
      setExpandDepth(2);
    } else {
      setExpandDepth(savedDepthBeforeRecall || 2);
    }
  }

  function resetFit() {
    if (mmInstance) mmInstance.fit();
  }

  function searchAndExpandTree(node, query) {
    let hasMatch = false;
    const rawText = node.content ? node.content.replace(/<[^>]*>/g, '').toLowerCase() : '';
    if (rawText.includes(query)) {
      hasMatch = true;
    }
    if (node.children && node.children.length > 0) {
      node.children.forEach(child => {
        if (searchAndExpandTree(child, query)) {
          hasMatch = true;
        }
      });
    }
    if (hasMatch && node.payload) {
      node.payload.fold = 0;
    }
    return hasMatch;
  }

  function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    document.querySelectorAll('.search-highlight').forEach(el => el.classList.remove('search-highlight'));
    if (!query) {
      if (currentRoot && mmInstance) {
        applyDepthToNode(currentRoot, currentDepth);
        mmInstance.setData(currentRoot);
        mmInstance.fit();
      }
      return;
    }
    if (currentRoot && mmInstance) {
      applyDepthToNode(currentRoot, currentDepth);
      searchAndExpandTree(currentRoot, query);
      mmInstance.setData(currentRoot);
    }

    let firstMatch = null;
    document.querySelectorAll('.markmap-node').forEach(node => {
      if (node.textContent.toLowerCase().includes(query)) {
        node.classList.add('search-highlight');
        if (!firstMatch) firstMatch = node;
      }
    });

    if (firstMatch && mmInstance) {
      try {
        const target = firstMatch.querySelector('.markmap-foreign div') || firstMatch;
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      } catch (e) {}
    }
  }

  function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('collapsed');
      setTimeout(() => {
        if (mmInstance) mmInstance.fit();
      }, 260);
    }
  }

  function toggleShortcutsFooter() {
    const footer = document.getElementById('sidebar-footer');
    if (footer) {
      footer.classList.toggle('collapsed');
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setTimeout(() => {
      if (mmInstance) mmInstance.fit();
    }, 200);
  }

  function expandCategory(catId) {
    REGISTRY.forEach(cat => {
      const el = document.getElementById('cat-' + cat.id);
      if (!el) return;
      if (cat.id === catId) {
        el.classList.remove('collapsed');
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      } else {
        el.classList.add('collapsed');
      }
    });
  }

  function toggleCategory(catId) {
    const targetEl = document.getElementById('cat-' + catId);
    if (!targetEl) return;
    const wasCollapsed = targetEl.classList.contains('collapsed');

    if (wasCollapsed) {
      expandCategory(catId);
      const cat = categoryById.get(catId);
      if (cat) armChord(cat.key);
    } else {
      targetEl.classList.add('collapsed');
      disarmChord();
    }
  }

  // Modal Sequential Chord Navigation Engine
  let activeChordCategory = null;
  let chordTimeout = null;

  function armChord(categoryNum) {
    disarmChord();
    const cat = categoryByKey.get(categoryNum);
    if (!cat) return;

    activeChordCategory = categoryNum;
    expandCategory(cat.id);
    const groupEl = document.getElementById('cat-' + cat.id);
    if (groupEl) groupEl.classList.add('chord-armed');

    const keysHint = cat.subjects.map(sub => {
      const label = sub.soon ? `${sub.soonShort || sub.name} (Soon)` : sub.name;
      return `[${sub.key}] ${label}`;
    }).join(', ');

    showToast(`⚡ ${cat.chordTitle || cat.title}: Press ${keysHint}`, '⌨️');

    chordTimeout = setTimeout(() => {
      disarmChord();
    }, 3500);
  }

  function disarmChord() {
    activeChordCategory = null;
    if (chordTimeout) clearTimeout(chordTimeout);
    document.querySelectorAll('.category-group').forEach(el => el.classList.remove('chord-armed'));
  }

  function handleChordKey(letter) {
    const keyUpper = letter.toUpperCase();
    const cat = categoryByKey.get(activeChordCategory);
    if (!cat) return false;

    const sub = cat.subjects.find(s => s.key === keyUpper);
    if (!sub) return false;

    if (sub.soon) {
      showToast(sub.soonMessage, '⏳');
    } else {
      switchSubject(sub.id);
    }
    disarmChord();
    return true;
  }

  let toastTimeout = null;
  function showToast(message, icon = '🚀') {
    let toast = document.getElementById('synapse-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'synapse-toast';
      toast.className = 'synapse-toast';
      toast.innerHTML = `<span id="toast-icon"></span><span id="toast-message"></span>`;
      document.body.appendChild(toast);
    }
    document.getElementById('toast-icon').innerText = icon;
    document.getElementById('toast-message').innerText = message;
    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function init() {
    renderSidebar();
    if (!window.markmap) {
      console.error('Markmap library failed to load from CDN');
      return;
    }
    transformer = new window.markmap.Transformer();
    switchSubject('java');
  }

  // Interactive Keyboard Shortcuts (1-6 Accordion Chords, F, R, /, Ctrl+B)
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') {
      if (e.key === 'Escape') {
        document.activeElement.value = '';
        handleSearch();
        document.activeElement.blur();
      }
      return;
    }

    if (e.key === 'Escape' && activeChordCategory) {
      disarmChord();
      showToast('Chord navigation cancelled', '✕');
      return;
    }

    if (activeChordCategory && /^[a-g]$/i.test(e.key)) {
      if (handleChordKey(e.key)) {
        e.preventDefault();
        return;
      }
    }

    if (categoryByKey.has(e.key)) {
      e.preventDefault();
      armChord(e.key);
    } else if (e.key.toLowerCase() === 'f') {
      resetFit();
    } else if (e.key.toLowerCase() === 'r') {
      toggleActiveRecall();
    } else if (e.key === '/') {
      e.preventDefault();
      const input = document.getElementById('search-input');
      if (input) input.focus();
    } else if (e.key.toLowerCase() === 'b' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      toggleSidebar();
    }
  });

  // Expose functions used by inline HTML attributes
  window.switchSubject = switchSubject;
  window.setExpandDepth = setExpandDepth;
  window.toggleActiveRecall = toggleActiveRecall;
  window.resetFit = resetFit;
  window.handleSearch = handleSearch;
  window.toggleSidebar = toggleSidebar;
  window.toggleShortcutsFooter = toggleShortcutsFooter;
  window.toggleFullscreen = toggleFullscreen;
  window.toggleCategory = toggleCategory;
  window.showToast = showToast;

  window.addEventListener('load', init);
  window.addEventListener('resize', () => { if (mmInstance) mmInstance.fit(); });
})();
