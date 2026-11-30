// Auto-generated from subjects/dsa-code-js-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-js'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🟨 Data Structures: Code & Operations in JavaScript / TS

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`Array\`) & Memory Operations
#### V8 Array Mechanics & Complexities
- JS \`Array\` acts as a dynamic list (V8 optimizes dense homogeneous arrays as contiguous \`PACKED_SMI\` / \`PACKED_DOUBLE\` elements)
- **Random Access**: \`arr[i]\` is $\\mathcal{O}(1)$; \`push(x)\` / \`pop()\` at tail are amortized $\\mathcal{O}(1)$
- **Head/Middle Shift**: \`unshift(x)\`, \`shift()\`, and \`splice(i, k)\` are $\\mathcal{O}(n)$ because trailing indices shift
#### Insertion, Deletion & In-Place Reversal
- **Syntax Example**:
  \`\`\`javascript
  const arr = [10, 20, 30, 40];

  // [KEY IDEA] Tail ops are O(1); head/middle ops shift elements in O(n):
  arr.push(50);          // [hl]O(1) amortized[/hl]
  arr.splice(1, 0, 15);  // [hl]O(n)[/hl]: insert 15 at index 1
  arr.pop();             // [hl]O(1)[/hl]: remove tail
  arr.shift();           // [hl]O(n)[/hl]: remove head & shift left
  \`\`\`
- **In-Place Two-Pointer Reversal**:
  \`\`\`javascript
  function reverseInPlace(arr, l = 0, r = arr.length - 1) {
    while (l < r) {
      // [KEY IDEA] Destructuring swap reverses in O(n) time, O(1) space:
      [hl][arr[l], arr[r]] = [arr[r], arr[l]];[/hl]
      l++;
      r--;
    }
  }
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Sentinel Deletion
- **Syntax Example**:
  \`\`\`javascript
  class ListNode {
    constructor(val = 0, next = null) {
      this.val = val;
      this.next = next;
    }
  }

  function deleteValue(head, target) {
    // [KEY IDEA] Dummy node eliminates head-deletion edge cases:
    const [hl]dummy = new ListNode(0, head);[/hl]
    let prev = dummy, curr = head;
    while (curr) {
      if (curr.val === target) {
        [hl]prev.next = curr.next;[/hl]
        break;
      }
      prev = curr;
      curr = curr.next;
    }
    return dummy.next;
  }
  \`\`\`
#### In-Place Reversal & Floyd's Cycle Detection
- **In-Place Reversal (LeetCode 206)**:
  \`\`\`javascript
  function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
      const nxt = curr.next;
      [hl]curr.next = prev;[/hl]
      prev = curr;
      curr = nxt;
    }
    return prev;
  }
  \`\`\`
- **Cycle Detection (LeetCode 141)**:
  \`\`\`javascript
  function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
      if ([hl]slow === fast[/hl]) return true;
    }
    return false;
  }
  \`\`\`

### 3. Doubly Linked List & LRU Cache Node Pattern
#### Bidirectional Node & O(1) Unlink (\`Map\` + DLL)
- **Syntax Example**:
  \`\`\`javascript
  class DNode {
    constructor(key = 0, val = 0) {
      this.key = key;
      this.val = val;
      this.prev = null;
      this.next = null;
    }
  }

  // [KEY IDEA] JS Map preserves insertion order, or use DNode unlink for explicit O(1) LRU:
  function unlink(node) {
    [hl]node.prev.next = node.next;[/hl]
    [hl]node.next.prev = node.prev;[/hl]
  }
  \`\`\`

### 4. Stack Operations & Monotonic Stack
#### Balanced Parentheses (LeetCode 20)
- **Syntax Example**:
  \`\`\`javascript
  function isValid(s) {
    const stack = [];
    const pairs = { ')': '(', ']': '[', '}': '{' };
    for (const ch of s) {
      if (ch in pairs) {
        if (!stack.length || [hl]stack.pop() !== pairs[ch][/hl]) return false;
      } else {
        stack.push(ch);
      }
    }
    return stack.length === 0;
  }
  \`\`\`
#### Monotonic Stack: Next Greater Element
- **Syntax Example**:
  \`\`\`javascript
  function nextGreater(nums) {
    const res = new Array(nums.length).fill(-1);
    const stack = []; // Indices in monotonically decreasing order
    for (let i = 0; i < nums.length; i++) {
      // [KEY IDEA] Pop smaller indices; nums[i] is their next greater element:
      while (stack.length && [hl]nums[stack[stack.length - 1]] < nums[i][/hl]) {
        res[stack.pop()] = nums[i];
      }
      stack.push(i);
    }
    return res;
  }
  \`\`\`

### 5. Queue, Circular Ring Buffer & Monotonic Deque
#### Why \`arr.shift()\` is a Trap in JS
- Calling \`arr.shift()\` inside a BFS loop makes BFS **$\\mathcal{O}(V^2)$**! Use a head-index pointer (\`q[head++]\`) or a Circular Queue.
#### Circular Queue (Ring Buffer - LeetCode 622)
- **Syntax Example**:
  \`\`\`javascript
  class MyCircularQueue {
    constructor(k) {
      this.q = new Array(k);
      this.head = 0;
      this.count = 0;
      this.cap = k;
    }
    enQueue(val) {
      if (this.count === this.cap) return false;
      // [KEY IDEA] Modular wrap-around keeps enqueue & dequeue O(1):
      const tail = [hl](this.head + this.count) % this.cap[/hl];
      this.q[tail] = val;
      this.count++;
      return true;
    }
    deQueue() {
      if (this.count === 0) return false;
      this.head = [hl](this.head + 1) % this.cap[/hl];
      this.count--;
      return true;
    }
  }
  \`\`\`
#### Sliding Window Maximum (Monotonic Deque - LeetCode 239)
- **Syntax Example**:
  \`\`\`javascript
  function maxSlidingWindow(nums, k) {
    const dq = [], res = []; // Track front via head index to avoid O(n) shift
    let head = 0;
    for (let i = 0; i < nums.length; i++) {
      if (head < dq.length && dq[head] <= i - k) head++;
      while (head < dq.length && [hl]nums[dq[dq.length - 1]] <= nums[i][/hl]) dq.pop();
      dq.push(i);
      if (i >= k - 1) res.push(nums[dq[head]]);
    }
    return res;
  }
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & BST Operations
#### BST Deletion (3 Cases - LeetCode 450)
- **Syntax Example**:
  \`\`\`javascript
  function deleteNode(root, key) {
    if (!root) return null;
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {
      if (!root.left) return root.right;
      if (!root.right) return root.left;
      // [KEY IDEA] Replace with inorder successor (smallest in right subtree):
      let succ = root.right;
      while (succ.left) succ = succ.left;
      [hl]root.val = succ.val;[/hl]
      root.right = deleteNode(root.right, succ.val);
    }
    return root;
  }
  \`\`\`
#### Validate BST (LeetCode 98) & Level-Order BFS
- **Validate BST**:
  \`\`\`javascript
  function isValidBST(node, lo = -Infinity, hi = Infinity) {
    if (!node) return true;
    if (!([hl]lo < node.val && node.val < hi[/hl])) return false;
    return isValidBST(node.left, lo, node.val) && isValidBST(node.right, node.val, hi);
  }
  \`\`\`

### 7. Binary Heap (Custom Min-Heap)
#### Why JS Needs a Custom Heap
- JavaScript's standard library has **no built-in \`PriorityQueue\`**, so interviews expect a clean array-backed Min-Heap (\`siftUp\` / \`siftDown\`).
#### Min-Heap Implementation
- **Syntax Example**:
  \`\`\`javascript
  class MinHeap {
    constructor() { this.h = []; }

    push(val) {
      this.h.push(val);
      let i = this.h.length - 1;
      while (i > 0) {
        const p = [hl](i - 1) >> 1[/hl];
        if (this.h[p] <= this.h[i]) break;
        [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
        i = p;
      }
    }

    pop() {
      const top = this.h[0], last = this.h.pop();
      if (this.h.length) {
        this.h[0] = last;
        let i = 0;
        while (true) {
          let s = i, l = 2 * i + 1, r = 2 * i + 2;
          if (l < this.h.length && this.h[l] < this.h[s]) s = l;
          if (r < this.h.length && this.h[r] < this.h[s]) s = r;
          if (s === i) break;
          [this.h[i], this.h[s]] = [this.h[s], this.h[i]];
          i = s;
        }
      }
      return top;
    }
  }
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### \`Map\`-Backed Trie & Wildcard Search (LeetCode 208 / 211)
- **Syntax Example**:
  \`\`\`javascript
  class TrieNode {
    constructor() {
      this.children = new Map();
      this.isEnd = false;
    }
  }

  class Trie {
    constructor() { this.root = new TrieNode(); }

    insert(word) {
      let cur = this.root;
      for (const ch of word) {
        if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
        cur = cur.children.get(ch);
      }
      cur.isEnd = true;
    }

    searchWildcard(word, i = 0, node = this.root) {
      if (i === word.length) return node.isEnd;
      if (word[i] === '.') {
        for (const nxt of node.children.values()) {
          if (this.searchWildcard(word, i + 1, nxt)) return true;
        }
        return false;
      }
      return node.children.has(word[i]) && this.searchWildcard(word, i + 1, node.children.get(word[i]));
    }
  }
  \`\`\`

### 9. Graph Traversals & Topological Sort
#### BFS Shortest Path & Kahn's Topological Sort (LeetCode 207 / 210)
- **Syntax Example**:
  \`\`\`javascript
  function topoSort(n, prerequisites) {
    const adj = Array.from({ length: n }, () => []);
    const indeg = new Array(n).fill(0);
    for (const [dest, src] of prerequisites) {
      adj[src].push(dest);
      indeg[dest]++;
    }

    // [KEY IDEA] Use pointer head instead of shift() for O(V + E) Kahn's Topo Sort:
    const q = [], order = [];
    for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      order.push(u);
      for (const v of adj[u]) {
        if (--indeg[v] === 0) [hl]q.push(v);[/hl]
      }
    }
    return order.length === n ? order : [];
  }
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Path Compression & Union by Rank (LeetCode 547 / 684)
- **Syntax Example**:
  \`\`\`javascript
  class DSU {
    constructor(n) {
      this.parent = Array.from({ length: n }, (_, i) => i);
      this.rank = new Array(n).fill(0);
    }

    find(x) {
      // [KEY IDEA] Path compression flattens tree in amortized O(alpha(N)):
      if (this.parent[x] !== x) [hl]this.parent[x] = this.find(this.parent[x]);[/hl]
      return this.parent[x];
    }

    union(a, b) {
      let ra = this.find(a), rb = this.find(b);
      if (ra === rb) return false;
      if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
      this.parent[rb] = ra;
      if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
      return true;
    }
  }
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Fenwick Tree (BIT) & Segment Tree
- **Fenwick Tree (\`Int32Array\` for fast numeric ops)**:
  \`\`\`javascript
  class Fenwick {
    constructor(n) { this.bit = new Int32Array(n + 1); }

    add(i, delta) {
      for (; i < this.bit.length; [hl]i += i & -i[/hl]) this.bit[i] += delta;
    }

    prefixSum(i) {
      let sum = 0;
      for (; i > 0; [hl]i -= i & -i[/hl]) sum += this.bit[i];
      return sum;
    }
  }
  \`\`\`
- **Segment Tree (\`query\` in $\\mathcal{O}(\\log n)$)**:
  \`\`\`javascript
  function query(tree, node, l, r, ql, qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    const mid = (l + r) >> 1;
    return query(tree, 2 * node, l, mid, ql, qr) + query(tree, 2 * node + 1, mid + 1, r, ql, qr);
  }
  \`\`\`
`;
