// Auto-generated from subjects/dsa-code-python-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-python'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🐍 Data Structures: Code & Operations in Python

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`list\`) & Memory Operations
#### Array Memory Architecture & Growth
- Python \`list\` is a dynamic contiguous array of **object pointers** (\`PyObject**\`), resizing with over-allocation ($\\approx 1.125\\times$ growth)
- **Random Access**: \`arr[i]\` is $\\mathcal{O}(1)$ direct pointer offset; \`append(x)\` is amortized $\\mathcal{O}(1)$
- **Head/Middle Shift**: \`insert(0, x)\` and \`pop(0)\` are $\\mathcal{O}(n)$ because all trailing pointers shift
#### Insertion & Deletion Operations
- **Syntax Example**:
  \`\`\`python
  arr = [10, 20, 30, 40]

  # [KEY IDEA] Tail ops are amortized O(1); head/middle ops shift elements in O(n):
  arr.append(50)        # [hl]O(1) amortized[/hl]: tail append
  arr.insert(1, 15)     # [hl]O(n)[/hl]: shifts [20, 30, 40, 50] right
  arr.pop()             # [hl]O(1)[/hl]: removes tail (50)
  arr.pop(0)            # [hl]O(n)[/hl]: removes head & shifts left
  \`\`\`
#### In-Place Two-Pointer Reversal
- **Syntax Example**:
  \`\`\`python
  def reverse_in_place(arr, l=0, r=None):
    if r is None:
      r = len(arr) - 1
    while l < r:
      # [KEY IDEA] Tuple swap reverses in O(n) time, O(1) extra space:
      [hl]arr[l], arr[r] = arr[r], arr[l][/hl]
      l += 1
      r -= 1
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Architecture
- **Syntax Example**:
  \`\`\`python
  class ListNode:
    def __init__(self, val=0, next=None):
      self.val = val
      self.next = next
  \`\`\`
#### Insertion & Deletion with Dummy Sentinel
- **Syntax Example**:
  \`\`\`python
  def delete_value(head, target):
    # [KEY IDEA] Dummy node eliminates head-deletion edge cases:
    [hl]dummy = ListNode(0, head)[/hl]
    prev, curr = dummy, head
    while curr:
      if curr.val == target:
        [hl]prev.next = curr.next[/hl]
        break
      prev, curr = curr, curr.next
    return dummy.next
  \`\`\`
#### In-Place Reversal & Floyd's Cycle Detection
- **In-Place Reversal (LeetCode 206)**:
  \`\`\`python
  def reverse_list(head):
    prev, curr = None, head
    while curr:
      # [KEY IDEA] Save nxt before reversing curr.next pointer:
      nxt = curr.next
      [hl]curr.next = prev[/hl]
      prev, curr = curr, nxt
    return prev
  \`\`\`
- **Cycle Detection (LeetCode 141)**:
  \`\`\`python
  def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
      if [hl]slow is fast[/hl]:
        return True
    return False
  \`\`\`

### 3. Doubly Linked List & LRU Cache Node Pattern
#### Bidirectional Node & Sentinel Layout
- **Syntax Example**:
  \`\`\`python
  class DNode:
    def __init__(self, key=0, val=0):
      self.key, self.val = key, val
      self.prev = self.next = None

  # [KEY IDEA] O(1) unlink & move-to-front used in LRU Cache (LeetCode 146):
  def unlink(node):
    [hl]node.prev.next = node.next[/hl]
    [hl]node.next.prev = node.prev[/hl]

  def insert_after(target, node):
    node.prev, node.next = target, target.next
    target.next.prev = node
    target.next = node
  \`\`\`

### 4. Stack Operations & Monotonic Stack
#### Python Stack (\`list\` / \`deque\`)
- \`list\` supports $\\mathcal{O}(1)$ \`append(x)\` (push), \`pop()\`, and \`stack[-1]\` (peek)
#### Balanced Parentheses (LeetCode 20)
- **Syntax Example**:
  \`\`\`python
  def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
      if ch in pairs:
        if not stack or [hl]stack.pop() != pairs[ch][/hl]:
          return False
      else:
        stack.append(ch)
    return not stack
  \`\`\`
#### Monotonic Stack: Next Greater Element
- **Syntax Example**:
  \`\`\`python
  def next_greater(nums):
    res = [-1] * len(nums)
    stack = []  # Stores indices in monotonically decreasing value order
    for i, val in enumerate(nums):
      # [KEY IDEA] Pop all smaller elements; val is their next greater element:
      while stack and [hl]nums[stack[-1]] < val[/hl]:
        res[stack.pop()] = val
      stack.append(i)
    return res
  \`\`\`

### 5. Queue, Circular Ring Buffer & Monotonic Deque
#### \`collections.deque\` vs \`list\`
- Always use \`collections.deque\` for queues: \`append()\` and \`popleft()\` are both **$\\mathcal{O}(1)$** (\`list.pop(0)\` is $\\mathcal{O}(n)$!)
#### Circular Queue (Ring Buffer - LeetCode 622)
- **Syntax Example**:
  \`\`\`python
  class MyCircularQueue:
    def __init__(self, k):
      self.q = [0] * k
      self.head = self.count = 0
      self.cap = k

    def enQueue(self, val):
      if self.count == self.cap: return False
      # [KEY IDEA] Modular wrap-around avoids shifting elements:
      tail = [hl](self.head + self.count) % self.cap[/hl]
      self.q[tail] = val
      self.count += 1
      return True

    def deQueue(self):
      if self.count == 0: return False
      self.head = [hl](self.head + 1) % self.cap[/hl]
      self.count -= 1
      return True
  \`\`\`
#### Sliding Window Maximum (Monotonic Deque - LeetCode 239)
- **Syntax Example**:
  \`\`\`python
  from collections import deque

  def max_sliding_window(nums, k):
    dq, res = deque(), []  # Stores indices with decreasing values
    for i, val in enumerate(nums):
      if dq and dq[0] <= i - k:
        dq.popleft()  # Evict out-of-window index
      while dq and [hl]nums[dq[-1]] <= val[/hl]:
        dq.pop()      # Maintain monotonic decreasing invariant
      dq.append(i)
      if i >= k - 1:
        res.append(nums[dq[0]])
    return res
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & BST Operations
#### Node Definition, Search & Insertion
- **Syntax Example**:
  \`\`\`python
  class TreeNode:
    def __init__(self, val=0, left=None, right=None):
      self.val, self.left, self.right = val, left, right

  def insert_bst(root, val):
    if not root:
      return TreeNode(val)
    if val < root.val:
      root.left = insert_bst(root.left, val)
    elif val > root.val:
      root.right = insert_bst(root.right, val)
    return root
  \`\`\`
#### BST Deletion (3 Cases - LeetCode 450)
- **Syntax Example**:
  \`\`\`python
  def delete_node(root, key):
    if not root: return None
    if key < root.val:
      root.left = delete_node(root.left, key)
    elif key > root.val:
      root.right = delete_node(root.right, key)
    else:
      if not root.left: return root.right
      if not root.right: return root.left
      # [KEY IDEA] Case 3 (2 children): replace with inorder successor (min of right subtree):
      succ = root.right
      while succ.left: succ = succ.left
      [hl]root.val = succ.val[/hl]
      root.right = delete_node(root.right, succ.val)
    return root
  \`\`\`
#### Validate BST, BFS & Lowest Common Ancestor
- **Validate BST (LeetCode 98)**:
  \`\`\`python
  def is_valid_bst(node, lo=float('-inf'), hi=float('inf')):
    if not node: return True
    if not ([hl]lo < node.val < hi[/hl]): return False
    return is_valid_bst(node.left, lo, node.val) and is_valid_bst(node.right, node.val, hi)
  \`\`\`
- **Level-Order BFS (LeetCode 102) & LCA (LeetCode 236)**:
  \`\`\`python
  def level_order(root):
    if not root: return []
    q, res = deque([root]), []
    while q:
      level = []
      for _ in range(len(q)):
        node = q.popleft()
        level.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
      res.append(level)
    return res
  \`\`\`

### 7. Binary Heap & Priority Queue (\`heapq\`)
#### \`heapq\` Mechanics & Max-Heap Pattern
- Python's \`heapq\` is a **Min-Heap** on a standard \`list\` (\`heappush\`, \`heappop\` in $\\mathcal{O}(\\log n)$, \`heap[0]\` in $\\mathcal{O}(1)$)
- **Max-Heap Trick**: Negate numeric values (\`-val\`) or use custom wrapper \`__lt__\`
- **Floyd's In-Place Heapify**: \`heapq.heapify(arr)\` builds a valid heap in **$\\mathcal{O}(n)$** time!
#### Min-Heap From Scratch & Top-K Pattern
- **Sift-Up / Sift-Down**:
  \`\`\`python
  class MinHeap:
    def __init__(self):
      self.h = []

    def push(self, val):
      self.h.append(val)
      i = len(self.h) - 1
      while i > 0:
        p = [hl](i - 1) // 2[/hl]
        if self.h[p] <= self.h[i]: break
        self.h[p], self.h[i] = self.h[i], self.h[p]
        i = p
  \`\`\`
- **Kth Largest Element (LeetCode 215)**:
  \`\`\`python
  import heapq

  def find_kth_largest(nums, k):
    # [KEY IDEA] Maintain a Min-Heap of size k; top of heap is the Kth largest:
    heap = []
    for x in nums:
      heapq.heappush(heap, x)
      if len(heap) > k:
        [hl]heapq.heappop(heap)[/hl]
    return heap[0]
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### Standard Trie & Wildcard Search (LeetCode 208 / 211)
- **Syntax Example**:
  \`\`\`python
  class TrieNode:
    def __init__(self):
      self.children = {}
      self.is_end = False

  class Trie:
    def __init__(self):
      self.root = TrieNode()

    def insert(self, word):
      cur = self.root
      for ch in word:
        # [KEY IDEA] setdefault creates child node in one concise lookup:
        cur = [hl]cur.children.setdefault(ch, TrieNode())[/hl]
      cur.is_end = True

    def search_wildcard(self, word, i=0, node=None):
      node = node or self.root
      if i == len(word): return node.is_end
      if word[i] == '.':
        return any(self.search_wildcard(word, i + 1, nxt) for nxt in node.children.values())
      return word[i] in node.children and self.search_wildcard(word, i + 1, node.children[word[i]])
  \`\`\`

### 9. Graph Traversals & Topological Sort
#### Adjacency List (\`defaultdict(list)\`), BFS & DFS
- **BFS Shortest Path (Unweighted)**:
  \`\`\`python
  from collections import defaultdict, deque

  def bfs_shortest_path(n, edges, start, target):
    adj = defaultdict(list)
    for u, v in edges:
      adj[u].append(v); adj[v].append(u)
    q, seen = deque([(start, 0)]), {start}
    while q:
      u, dist = q.popleft()
      if u == target: return dist
      for v in adj[u]:
        if v not in seen:
          seen.add(v)
          q.append((v, dist + 1))
    return -1
  \`\`\`
#### Kahn's Topological Sort (DAG / Cycle Check - LeetCode 207 / 210)
- **Syntax Example**:
  \`\`\`python
  def topo_sort(n, prerequisites):
    adj, indeg = defaultdict(list), [0] * n
    for dest, src in prerequisites:
      adj[src].append(dest)
      indeg[dest] += 1

    # [KEY IDEA] Seed queue with all zero in-degree nodes; cycle exists if len(order) < n:
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
      u = q.popleft()
      order.append(u)
      for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: [hl]q.append(v)[/hl]
    return order if len(order) == n else []
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Path Compression & Union by Rank (LeetCode 547 / 684)
- **Syntax Example**:
  \`\`\`python
  class DSU:
    def __init__(self, n):
      self.parent = list(range(n))
      self.rank = [0] * n

    def find(self, x):
      if self.parent[x] != x:
        # [KEY IDEA] Path compression flattens tree toward root in O(alpha(N)):
        [hl]self.parent[x] = self.find(self.parent[x])[/hl]
      return self.parent[x]

    def union(self, a, b):
      ra, rb = self.find(a), self.find(b)
      if ra == rb: return False
      if self.rank[ra] < self.rank[rb]: ra, rb = rb, ra
      self.parent[rb] = ra
      if self.rank[ra] == self.rank[rb]: self.rank[ra] += 1
      return True
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Segment Tree (Point Update & Range Sum - LeetCode 307)
- **Syntax Example**:
  \`\`\`python
  class SegTree:
    def __init__(self, nums):
      self.n = len(nums)
      self.tree = [0] * (4 * self.n)
      if self.n: self._build(nums, 1, 0, self.n - 1)

    def _build(self, nums, node, l, r):
      if l == r:
        self.tree[node] = nums[l]
        return
      mid = (l + r) // 2
      self._build(nums, 2 * node, l, mid)
      self._build(nums, 2 * node + 1, mid + 1, r)
      self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def query(self, ql, qr, node=1, l=0, r=None):
      if r is None: r = self.n - 1
      if qr < l or r < ql: return 0
      if ql <= l and r <= qr: return self.tree[node]
      mid = (l + r) // 2
      return self.query(ql, qr, 2 * node, l, mid) + self.query(ql, qr, 2 * node + 1, mid + 1, r)
  \`\`\`
#### Fenwick Tree / Binary Indexed Tree (LSB Trick)
- **Syntax Example**:
  \`\`\`python
  class Fenwick:
    def __init__(self, n):
      self.bit = [0] * (n + 1)

    def add(self, i, delta):
      while i < len(self.bit):
        self.bit[i] += delta
        # [KEY IDEA] i & -i isolates the lowest set bit (LSB):
        [hl]i += i & -i[/hl]

    def prefix_sum(self, i):
      s = 0
      while i > 0:
        s += self.bit[i]
        [hl]i -= i & -i[/hl]
      return s
  \`\`\`
`;
