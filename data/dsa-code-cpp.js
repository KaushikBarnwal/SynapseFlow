// Auto-generated from subjects/dsa-code-cpp-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-cpp'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# ⚡ Data Structures: Code & Operations in C++

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`std::vector\`) & Memory Operations
#### Vector Memory Architecture & Growth
- \`std::vector<T>\` stores elements in **contiguous heap memory** with $2\\times$ capacity growth (GCC/Clang)
- **Random Access**: \`v[i]\` is $\\mathcal{O}(1)$ direct pointer arithmetic (\`*(data + i)\`); \`push_back\` / \`emplace_back\` is amortized $\\mathcal{O}(1)$
- **Head/Middle Shift**: \`v.insert(v.begin() + i, x)\` and \`v.erase(v.begin() + i)\` shift elements in $\\mathcal{O}(n)$
#### Insertion, Deletion & In-Place Reversal
- **Syntax Example**:
  \`\`\`cpp
  vector<int> v = {10, 20, 30, 40};

  // [KEY IDEA] Tail ops are amortized O(1); insert/erase at front/mid shift in O(n):
  v.push_back(50);                 // [hl]O(1) amortized[/hl]
  v.insert(v.begin() + 1, 15);     // [hl]O(n)[/hl] shift right
  v.pop_back();                    // [hl]O(1)[/hl]
  v.erase(v.begin());              // [hl]O(n)[/hl] shift left
  \`\`\`
- **In-Place Reversal (\`std::reverse\` / Two Pointers)**:
  \`\`\`cpp
  void reverseVec(vector<int>& v, int l, int r) {
    while (l < r) {
      // [KEY IDEA] std::swap reverses in O(n) time, O(1) extra space:
      [hl]swap(v[l++], v[r--]);[/hl]
    }
  }
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Sentinel Deletion
- **Syntax Example**:
  \`\`\`cpp
  struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
  };

  ListNode* deleteVal(ListNode* head, int target) {
    // [KEY IDEA] Stack-allocated dummy node avoids heap alloc & head edge cases:
    [hl]ListNode dummy(0, head);[/hl]
    ListNode* prev = &dummy;
    while (prev->next) {
      if (prev->next->val == target) {
        ListNode* victim = prev->next;
        [hl]prev->next = victim->next;[/hl]
        delete victim;
        break;
      }
      prev = prev->next;
    }
    return dummy.next;
  }
  \`\`\`
#### In-Place Reversal & Floyd's Cycle Detection
- **In-Place Reversal (LeetCode 206)**:
  \`\`\`cpp
  ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
      ListNode* nxt = curr->next;
      [hl]curr->next = prev;[/hl]
      prev = curr;
      curr = nxt;
    }
    return prev;
  }
  \`\`\`
- **Cycle Detection (LeetCode 141)**:
  \`\`\`cpp
  bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
      if ([hl]slow == fast[/hl]) return true;
    }
    return false;
  }
  \`\`\`

### 3. Doubly Linked List & LRU Cache Node Pattern
#### Bidirectional Node & O(1) Unlink
- **Syntax Example**:
  \`\`\`cpp
  struct DNode {
    int key, val;
    DNode *prev = nullptr, *next = nullptr;
    DNode(int k = 0, int v = 0) : key(k), val(v) {}
  };

  // [KEY IDEA] O(1) unlink & re-insert behind dummy head for LRU Cache (LeetCode 146):
  void unlink(DNode* node) {
    [hl]node->prev->next = node->next;[/hl]
    [hl]node->next->prev = node->prev;[/hl]
  }
  \`\`\`

### 4. Stack Operations & Monotonic Stack
#### \`std::stack\` & Balanced Parentheses (LeetCode 20)
- **Syntax Example**:
  \`\`\`cpp
  bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
      if (c == '(' || c == '[' || c == '{') st.push(c);
      else {
        if (st.empty()) return false;
        char top = st.top(); st.pop();
        if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{'))
          return false;
      }
    }
    return [hl]st.empty()[/hl];
  }
  \`\`\`
#### Monotonic Stack: Next Greater Element
- **Syntax Example**:
  \`\`\`cpp
  vector<int> nextGreater(const vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, -1);
    stack<int> st; // Indices of decreasing values
    for (int i = 0; i < n; ++i) {
      // [KEY IDEA] Pop smaller indices; nums[i] is their next greater element:
      while (!st.empty() && [hl]nums[st.top()] < nums[i][/hl]) {
        res[st.top()] = nums[i];
        st.pop();
      }
      st.push(i);
    }
    return res;
  }
  \`\`\`

### 5. Queue, Circular Ring Buffer & Monotonic Deque
#### Circular Queue (Ring Buffer - LeetCode 622)
- **Syntax Example**:
  \`\`\`cpp
  class MyCircularQueue {
    vector<int> q;
    int head = 0, cnt = 0, cap;
  public:
    MyCircularQueue(int k) : q(k), cap(k) {}
    bool enQueue(int val) {
      if (cnt == cap) return false;
      // [KEY IDEA] Modular arithmetic wraps tail around fixed buffer in O(1):
      int tail = [hl](head + cnt) % cap[/hl];
      q[tail] = val;
      ++cnt;
      return true;
    }
    bool deQueue() {
      if (cnt == 0) return false;
      head = [hl](head + 1) % cap[/hl];
      --cnt;
      return true;
    }
  };
  \`\`\`
#### Sliding Window Maximum (Monotonic Deque - LeetCode 239)
- **Syntax Example**:
  \`\`\`cpp
  vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)nums.size(); ++i) {
      if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
      while (!dq.empty() && [hl]nums[dq.back()] <= nums[i][/hl]) dq.pop_back();
      dq.push_back(i);
      if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
  }
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & BST Operations
#### BST Search, Insertion & Deletion (LeetCode 450)
- **Syntax Example**:
  \`\`\`cpp
  struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    TreeNode(int x) : val(x) {}
  };

  TreeNode* deleteNode(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {
      if (!root->left) return root->right;
      if (!root->right) return root->left;
      // [KEY IDEA] Replace with inorder successor (smallest in right subtree):
      TreeNode* succ = root->right;
      while (succ->left) succ = succ->left;
      [hl]root->val = succ->val;[/hl]
      root->right = deleteNode(root->right, succ->val);
    }
    return root;
  }
  \`\`\`
#### Validate BST (LeetCode 98) & Level-Order BFS (LeetCode 102)
- **Validate BST (\`long\` bounds prevent \`INT_MIN\`/\`INT_MAX\` overflow)**:
  \`\`\`cpp
  bool isValidBST(TreeNode* node, long lo = LONG_MIN, long hi = LONG_MAX) {
    if (!node) return true;
    if (!([hl]lo < node->val && node->val < hi[/hl])) return false;
    return isValidBST(node->left, lo, node->val) && isValidBST(node->right, node->val, hi);
  }
  \`\`\`

### 7. Binary Heap & \`std::priority_queue\`
#### Max-Heap vs Min-Heap & Top-K Pattern (LeetCode 215)
- \`priority_queue<int>\` is a **Max-Heap** by default; \`priority_queue<int, vector<int>, greater<int>>\` is a **Min-Heap**
- \`std::make_heap(v.begin(), v.end())\` builds a heap in-place in **$\\mathcal{O}(n)$** (Floyd's algorithm)
- **Kth Largest Element**:
  \`\`\`cpp
  int findKthLargest(const vector<int>& nums, int k) {
    // [KEY IDEA] Min-heap of size k keeps the k largest elements; top() is Kth largest:
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
      pq.push(x);
      if ((int)pq.size() > k) [hl]pq.pop();[/hl]
    }
    return pq.top();
  }
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### Fixed-Array Trie & Wildcard Search (LeetCode 208 / 211)
- **Syntax Example**:
  \`\`\`cpp
  struct TrieNode {
    TrieNode* children[26] = {};
    bool isEnd = false;
  };

  class Trie {
    TrieNode* root = new TrieNode();
  public:
    void insert(const string& word) {
      TrieNode* cur = root;
      for (char c : word) {
        int idx = c - 'a';
        if (!cur->children[idx]) cur->children[idx] = new TrieNode();
        cur = cur->children[idx];
      }
      cur->isEnd = true;
    }

    bool searchWildcard(const string& w, int i, TrieNode* node) {
      if (i == (int)w.size()) return node->isEnd;
      if (w[i] == '.') {
        for (auto* nxt : node->children)
          if (nxt && searchWildcard(w, i + 1, nxt)) return true;
        return false;
      }
      TrieNode* nxt = node->children[w[i] - 'a'];
      return nxt && searchWildcard(w, i + 1, nxt);
    }
  };
  \`\`\`

### 9. Graph Traversals & Topological Sort
#### BFS Shortest Path & Kahn's Topological Sort (LeetCode 207 / 210)
- **Syntax Example**:
  \`\`\`cpp
  vector<int> topoSort(int n, const vector<vector<int>>& prereq) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0), order;
    for (auto& e : prereq) {
      adj[e[1]].push_back(e[0]);
      indeg[e[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);

    // [KEY IDEA] Process zero in-degree nodes; cycle exists if order.size() < n:
    while (!q.empty()) {
      int u = q.front(); q.pop();
      order.push_back(u);
      for (int v : adj[u])
        if (--indeg[v] == 0) [hl]q.push(v);[/hl]
    }
    return (int)order.size() == n ? order : vector<int>{};
  }
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Path Compression & Union by Rank (LeetCode 547 / 684)
- **Syntax Example**:
  \`\`\`cpp
  struct DSU {
    vector<int> parent, rank;
    DSU(int n) : parent(n), rank(n, 0) { iota(parent.begin(), parent.end(), 0); }

    int find(int x) {
      // [KEY IDEA] Path compression flattens tree in amortized O(alpha(N)):
      return parent[x] == x ? x : [hl]parent[x] = find(parent[x])[/hl];
    }

    bool unite(int a, int b) {
      int ra = find(a), rb = find(b);
      if (ra == rb) return false;
      if (rank[ra] < rank[rb]) swap(ra, rb);
      parent[rb] = ra;
      if (rank[ra] == rank[rb]) rank[ra]++;
      return true;
    }
  };
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Segment Tree & Fenwick Tree (BIT)
- **Fenwick Tree (LSB Trick)**:
  \`\`\`cpp
  struct Fenwick {
    vector<int> bit;
    Fenwick(int n) : bit(n + 1, 0) {}

    void add(int i, int delta) {
      for (; i < (int)bit.size(); [hl]i += i & -i[/hl]) bit[i] += delta;
    }

    int prefixSum(int i) {
      int s = 0;
      for (; i > 0; [hl]i -= i & -i[/hl]) s += bit[i];
      return s;
    }
  };
  \`\`\`
- **Segment Tree (\`query\` / \`update\` in $\\mathcal{O}(\\log n)$)**:
  \`\`\`cpp
  int query(int node, int l, int r, int ql, int qr, const vector<int>& tree) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    int mid = l + (r - l) / 2;
    return query(2 * node, l, mid, ql, qr, tree) + query(2 * node + 1, mid + 1, r, ql, qr, tree);
  }
  \`\`\`
`;
