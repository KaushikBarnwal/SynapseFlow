// Auto-generated from subjects/dsa-code-python-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-python'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 3
  maxWidth: 440
---

# 🐍 Data Structures: Code & Operations in Python

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`list\`) & Memory Operations
#### Array Memory Architecture & Growth
- **Contiguous Pointer Array**: CPython \`list\` stores contiguous \`PyObject*\` references (\`Base + index * 8B\`)
- **Spatial Cache Locality**: Sequential iteration warms CPU L1/L2 cache lines for pointer array access
- **Geometric Over-Allocation**:
  - CPython \`list\` grows by $\\approx 1.125\\times$ (\`new_allocated = newsize + (newsize >> 3) + ...\`)
  - Allocates new contiguous pointer buffer and copies \`PyObject*\` addresses
  - Amortized cost per \`append()\`: $\\mathcal{O}(1)$ | Single resize worst-case: $\\mathcal{O}(N)$
#### Insertion Operations (Head, Tail, Index)
- **Insert at End (Append)**: $\\mathcal{O}(1)$ Amortized Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def append_el(arr, size, capacity, element):
    if size >= capacity: raise RuntimeError("Capacity full")
    arr[size] = element  # Direct O(1) assignment
    return arr
  \`\`\`
- **Insert at Head (Prepend)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_at_head(arr, size, capacity, element):
    if size >= capacity: raise RuntimeError("Capacity full")
    # Shift all N elements one position right
    for i in range(size - 1, -1, -1):
      arr[i + 1] = arr[i]
    arr[0] = element
    return arr
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_at(arr, size, capacity, index, element):
    if size >= capacity: raise RuntimeError("Capacity full")
    if index < 0 or index > size: raise IndexError()
    for i in range(size - 1, index - 1, -1):
      arr[i + 1] = arr[i]
    arr[index] = element
    return arr
  \`\`\`
#### Deletion Operations (Head, Tail, Index)
- **Delete at End (Pop)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def pop_el(arr, size):
    if size <= 0: raise RuntimeError("Array empty")
    removed = arr[size - 1]
    arr[size - 1] = None  # Clear trailing reference
    return removed
  \`\`\`
- **Delete at Head**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_head(arr, size):
    if size <= 0: raise RuntimeError("Array empty")
    removed = arr[0]
    for i in range(size - 1):
      arr[i] = arr[i + 1]
    arr[size - 1] = None
    return removed
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_at(arr, size, index):
    if index < 0 or index >= size: raise IndexError()
    removed = arr[index]
    for i in range(index, size - 1):
      arr[i] = arr[i + 1]
    arr[size - 1] = None
    return removed
  \`\`\`
#### Lookup, Update & Search Operations
- **Update / Modify at Index**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def update_at(arr, size, index, val):
    if index < 0 or index >= size: raise IndexError()
    arr[index] = val  # Direct O(1) random access write
  \`\`\`
- **Linear Search (Unsorted)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
- **Binary Search (Sorted Array)**: $\\mathcal{O}(\\log N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
      # [KEY IDEA] Python ints have arbitrary precision; (low + high) // 2 never overflows:
      mid = low + (([hl]high - low[/hl]) >> 1)
      if arr[mid] == target: return mid
      elif [hl]arr[mid] < target[/hl]: low = mid + 1
      else: [hl]high = mid - 1[/hl]
    return -1
  \`\`\`
#### In-Place Array Reversal
- **Two-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def reverse_arr(arr):
    left, right = 0, len(arr) - 1
    while left < right:
      # [KEY IDEA] Inward two-pointer tuple swap reverses array in-place with O(1) space:
      [hl]arr[left], arr[right] = arr[right], arr[left][/hl]
      left += 1
      right -= 1
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Architecture
- **Heap Allocation**: Scattered non-contiguous nodes linked via object references
- **Pointer Overhead**: Each node instance carries object header + \`__dict__\` (or \`__slots__\` to cut RAM)
- **Standard Node Model**:
  \`\`\`python
  class ListNode:
    def __init__(self, val=0, next=None):
      self.val = val
      self.next = next
  \`\`\`
#### Insertion Operations (Head, Tail, Index, Node)
- **Insert at Head (Prepend)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_at_head(head, val):
    return ListNode(val, head)  # New head of list
  \`\`\`
- **Insert at Tail (Append)**: $\\mathcal{O}(N)$ Time ($\\mathcal{O}(1)$ with tail reference) | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_at_tail(head, val):
    new_node = ListNode(val)
    if not head: return new_node
    curr = head
    while curr.next:
      curr = curr.next
    curr.next = new_node
    return head
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_at_index(head, index, val):
    if index < 0: raise IndexError()
    if index == 0: return insert_at_head(head, val)
    curr = head
    for _ in range(index - 1):
      if not curr: raise IndexError()
      curr = curr.next
    if not curr: raise IndexError()
    curr.next = ListNode(val, curr.next)
    return head
  \`\`\`
- **Insert After a Given Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_after(node, val):
    if not node: return
    node.next = ListNode(val, node.next)  # O(1) reference rewiring
  \`\`\`
#### Deletion Operations (Head, Tail, Index, Node)
- **Delete Head Node**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_head(head):
    if not head: return None
    new_head = head.next
    head.next = None  # Drop reference count immediately
    return new_head
  \`\`\`
- **Delete Tail Node**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_tail(head):
    if not head or not head.next: return None
    curr = head
    while curr.next.next:
      curr = curr.next
    curr.next = None
    return head
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_at_index(head, index):
    if not head or index < 0: return head
    if index == 0: return delete_head(head)
    curr = head
    for _ in range(index - 1):
      if not curr.next: return head
      curr = curr.next
    if not curr.next: return head
    target = curr.next
    curr.next = target.next
    target.next = None
    return head
  \`\`\`
- **Delete Given Node Reference Without Head (LeetCode 237)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def delete_given_node(node):
    if not node or not node.next: return
    node.val = node.next.val
    node.next = node.next.next
  \`\`\`
#### In-Place Reversal & Cycle Detection
- **Iterative 3-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def reverse_list(head):
    prev, curr = None, head
    while curr:
      # [KEY IDEA] Preserve next reference before reversing link to previous node:
      nxt = curr.next
      [hl]curr.next = prev[/hl]
      [hl]prev = curr[/hl]
      [hl]curr = nxt[/hl]
    return prev
  \`\`\`
- **Floyd's Tortoise and Hare Cycle Detection (LeetCode 141)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
      # [KEY IDEA] Fast runner advances 2x; pointer convergence mathematically proves a cycle:
      slow = [hl]slow.next[/hl]
      fast = [hl]fast.next.next[/hl]
      if [hl]slow is fast[/hl]: return True
    return False
  \`\`\`

### 3. Doubly Linked List Operations
#### Bidirectional Node Architecture & Sentinels
- **Bidirectional Links**: Each node maintains both \`prev\` and \`next\` references
- **Sentinel Nodes**: Using dummy \`head\` and \`tail\` eliminates null-checking edge cases
  \`\`\`python
  class DoublyNode:
    def __init__(self, val=0):
      self.val = val
      self.prev = None
      self.next = None
  \`\`\`
#### Doubly Linked List Implementation (Head, Tail, Remove)
- **Insert at Head**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def add_first(head_sentinel, val):
    node = DoublyNode(val)
    node.next = head_sentinel.next
    node.prev = head_sentinel
    head_sentinel.next.prev = node
    head_sentinel.next = node
  \`\`\`
- **Insert at Tail**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def add_last(tail_sentinel, val):
    node = DoublyNode(val)
    node.prev = tail_sentinel.prev
    node.next = tail_sentinel
    tail_sentinel.prev.next = node
    tail_sentinel.prev = node
  \`\`\`
- **Delete Arbitrary Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def remove_node(node):
    # [KEY IDEA] O(1) node deletion by directly cross-wiring neighbor pointers:
    [hl]node.prev.next = node.next[/hl]
    [hl]node.next.prev = node.prev[/hl]
    node.prev = node.next = None
  \`\`\`
#### LRU Cache Node Extraction & Insertion Pattern
- **$\\mathcal{O}(1)$ Extract and Move to Head**: Foundation of caching (LeetCode 146)
  \`\`\`python
  def move_to_head(head_sentinel, node):
    remove_node(node)
    node.next = head_sentinel.next
    node.prev = head_sentinel
    head_sentinel.next.prev = node
    head_sentinel.next = node
  \`\`\`

### 4. Stack Operations & Memory Mechanics
#### Call Stack Architecture & Memory Layout
- **LIFO Discipline**: Last-In, First-Out memory semantics
- **CPython Call Stack**: Each function call allocates a \`PyFrameObject\` (locals + evaluation stack + instruction pointer)
- **\`RecursionError\`**: Triggered when recursion exceeds \`sys.getrecursionlimit()\` (default \`1000\` frames)
#### Array-Backed Stack Implementation
- **Direct Pointer Tracking**: $\\mathcal{O}(1)$ Push, Pop, Peek operations
  \`\`\`python
  class ArrayStack:
    def __init__(self, capacity):
      self.capacity = capacity
      self.data = [0] * capacity
      self.top = -1

    def push(self, val):
      if self.top == self.capacity - 1: raise RuntimeError("Stack Overflow")
      self.top += 1
      self.data[self.top] = val

    def pop(self):
      if self.top == -1: raise RuntimeError("Stack Underflow")
      val = self.data[self.top]
      self.top -= 1
      return val

    def peek(self):
      if self.top == -1: raise RuntimeError("Stack Underflow")
      return self.data[self.top]

    def is_empty(self): return self.top == -1
    def is_full(self): return self.top == self.capacity - 1
  \`\`\`
#### Monotonic Stack Pattern (Next Greater Element)
- **Monotonic Decreasing Stack**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def next_greater_elements(nums):
    result = [-1] * len(nums)
    stack = []  # Stores indices
    for i, val in enumerate(nums):
      # [KEY IDEA] Pop smaller elements as new larger element resolves their Next Greater Element:
      while stack and [hl]val > nums[stack[-1]][/hl]:
        idx = [hl]stack.pop()[/hl]
        [hl]result[idx] = val[/hl]
      stack.append(i)
    return result
  \`\`\`
#### Balanced Parentheses Validation (LeetCode 20)
- **Stack Matching**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def is_valid_parentheses(s):
    stack = []
    for c in s:
      if c == '(': stack.append(')')
      elif c == '{': stack.append('}')
      elif c == '[': stack.append(']')
      elif not stack or stack.pop() != c: return False
    return not stack
  \`\`\`

### 5. Queue & Circular Ring Buffer Operations
#### FIFO Operational Discipline
- **First-In, First-Out**: Elements enqueue at rear, dequeue from front (\`collections.deque\` gives $\\mathcal{O}(1)$ \`append\` / \`popleft\`)
- **Standard Operations**: \`enqueue()\`, \`dequeue()\`, \`front()\`, \`is_empty()\`
- **Core Cost**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
#### Circular Queue (Ring Buffer using Array)
- **Modulo Arithmetic**: Eliminates linear array shifting on dequeue via index wrap-around
  \`\`\`python
  class CircularQueue:
    def __init__(self, k):
      self.capacity = k
      self.data = [0] * k
      self.front_idx = 0
      self.rear_idx = -1
      self.size = 0

    def enqueue(self, val):
      if self.is_full(): return False
      # [KEY IDEA] Modular wrap-around advances rear to index 0 without element shifting:
      self.rear_idx = [hl](self.rear_idx + 1) % self.capacity[/hl]
      self.data[self.rear_idx] = val
      self.size += 1
      return True

    def dequeue(self):
      if self.is_empty(): return -1
      removed = self.data[self.front_idx]
      # [KEY IDEA] Front pointer advances cyclically with zero memory movement overhead:
      self.front_idx = [hl](self.front_idx + 1) % self.capacity[/hl]
      self.size -= 1
      return removed

    def front(self): return -1 if self.is_empty() else self.data[self.front_idx]
    def is_empty(self): return self.size == 0
    def is_full(self): return self.size == self.capacity
  \`\`\`
#### Linked-List Backed Queue
- **Two-Pointer Model (\`head\` & \`tail\`)**: $\\mathcal{O}(1)$ Enqueue & $\\mathcal{O}(1)$ Dequeue
  \`\`\`python
  class LinkedQueue:
    def __init__(self):
      self.head = self.tail = None

    def enqueue(self, val):
      node = ListNode(val)
      if not self.tail:
        self.head = self.tail = node
      else:
        self.tail.next = node
        self.tail = node

    def dequeue(self):
      if not self.head: raise RuntimeError("Queue Empty")
      val = self.head.val
      self.head = self.head.next
      if not self.head: self.tail = None
      return val
  \`\`\`
#### Implement Queue using Stacks (LeetCode 232)
- **Two-Stack Model (\`in_stack\` & \`out_stack\`)**: Amortized $\\mathcal{O}(1)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  class MyQueue:
    def __init__(self):
      self.in_stack = []
      self.out_stack = []

    def push(self, x): self.in_stack.append(x)

    def pop(self):
      self.peek()
      return self.out_stack.pop()

    def peek(self):
      if not self.out_stack:
        while self.in_stack:
          self.out_stack.append(self.in_stack.pop())
      return self.out_stack[-1]

    def empty(self): return not self.in_stack and not self.out_stack
  \`\`\`
#### Sliding Window Maximum via Monotonic Deque (LeetCode 239)
- **Decreasing Deque Maintenance**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`python
  from collections import deque

  def max_sliding_window(nums, k):
    if not nums or k <= 0: return []
    dq, result = deque(), []
    for i, val in enumerate(nums):
      while dq and dq[0] < i - k + 1:
        dq.popleft()
      while dq and nums[dq[-1]] < val:
        dq.pop()
      dq.append(i)
      if i >= k - 1:
        result.append(nums[dq[0]])
    return result
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & Binary Search Tree (BST) Operations
#### Node Definition & Architecture
- **Hierarchical Non-Linear Structure**: Nodes link dynamically to \`left\` and \`right\` subtrees
- **Standard Node Model**:
  \`\`\`python
  class TreeNode:
    def __init__(self, val=0, left=None, right=None):
      self.val, self.left, self.right = val, left, right
  \`\`\`
#### BST Search & Insertion
- **BST Invariant**: \`left.val < root.val < right.val\` for every subtree
- **Iterative BST Search**: $\\mathcal{O}(H)$ Time ($\\mathcal{O}(\\log N)$ balanced) | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def search_bst(root, val):
    while root and root.val != val:
      root = root.left if val < root.val else root.right
    return root
  \`\`\`
- **Iterative BST Insertion**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def insert_bst(root, val):
    if not root: return TreeNode(val)
    curr = root
    while True:
      if val < curr.val:
        if not curr.left: curr.left = TreeNode(val); break
        curr = curr.left
      else:
        if not curr.right: curr.right = TreeNode(val); break
        curr = curr.right
    return root
  \`\`\`
#### BST Deletion (The 3 Classic Cases - LeetCode 450)
- **Node Removal Algorithm**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(H)$ Call Stack Space
  - **Case 1 & 2**: Target has 0 or 1 child $\\rightarrow$ Return non-null child directly
  - **Case 3**: Target has 2 children $\\rightarrow$ Swap with Inorder Successor (min in right subtree)
  \`\`\`python
  def delete_node(root, key):
    if not root: return None
    if key < root.val: root.left = delete_node(root.left, key)
    elif key > root.val: root.right = delete_node(root.right, key)
    else:
      if not root.left: return root.right
      if not root.right: return root.left
      # [KEY IDEA] Inorder successor (leftmost in right subtree) maintains BST ordering invariant:
      succ = root.right
      while [hl]succ.left[/hl]: succ = succ.left
      [hl]root.val = succ.val[/hl]
      [hl]root.right = delete_node(root.right, succ.val)[/hl]
    return root
  \`\`\`
#### Validate BST (Upper & Lower Bound Invariant - LeetCode 98)
- **Strict Bound Verification**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Call Stack Space
  \`\`\`python
  def is_valid_bst(root):
    def validate(node, lo, hi):
      if not node: return True
      if (lo is not None and node.val <= lo) or (hi is not None and node.val >= hi):
        return False
      return validate(node.left, lo, node.val) and validate(node.right, node.val, hi)
    return validate(root, None, None)
  \`\`\`
#### Tree Height, Diameter & Inversion (LeetCode 104, 543, 226)
- **Maximum Depth / Height**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`python
  def max_depth(root):
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
  \`\`\`
- **Diameter of Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`python
  def diameter_of_binary_tree(root):
    best = 0
    def height(node):
      nonlocal best
      if not node: return 0
      lh, rh = height(node.left), height(node.right)
      best = max(best, lh + rh)
      return 1 + max(lh, rh)
    height(root)
    return best
  \`\`\`
- **Invert / Mirror Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`python
  def invert_tree(root):
    if not root: return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root
  \`\`\`
#### Tree Traversals (BFS & LCA - LeetCode 102 & 236)
- **Level-Order BFS (Queue Based)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(W)$ Space
  \`\`\`python
  from collections import deque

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
- **Lowest Common Ancestor (LCA)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`python
  def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q: return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    # [KEY IDEA] If p and q are found in opposite subtrees, current root is their LCA:
    if [hl]left and right[/hl]: return [hl]root[/hl]
    return left or right
  \`\`\`

### 7. Binary Heap & Priority Queue Operations
#### Complete Binary Tree Array Index Math
- Parent and child indices in contiguous memory:
  - \`parent(i) = (i - 1) // 2\`
  - \`left_child(i) = 2 * i + 1\`
  - \`right_child(i) = 2 * i + 2\`
#### Min-Heap Implementation from Scratch
- **Array-Backed Binary Heap**: $\\mathcal{O}(\\log N)$ Insert & Extract | $\\mathcal{O}(1)$ Peek
  \`\`\`python
  class MinHeap:
    def __init__(self):
      self.heap = []

    def insert(self, val):
      self.heap.append(val)
      curr = len(self.heap) - 1
      while curr > 0 and self.heap[curr] < self.heap[(curr - 1) // 2]:
        p = (curr - 1) // 2
        self.heap[curr], self.heap[p] = self.heap[p], self.heap[curr]
        curr = p

    def extract_min(self):
      if not self.heap: raise RuntimeError("Heap empty")
      min_val = self.heap[0]
      last = self.heap.pop()
      if self.heap:
        self.heap[0] = last
        self._sift_down(0)
      return min_val

    # [KEY IDEA] Sift-down restores min-heap invariant by swapping root with smallest child:
    def _sift_down(self, i):
      n = len(self.heap)
      smallest, l, r = i, 2 * i + 1, 2 * i + 2
      if l < n and [hl]self.heap[l] < self.heap[smallest][/hl]: smallest = l
      if r < n and [hl]self.heap[r] < self.heap[smallest][/hl]: smallest = r
      if smallest != i:
        [hl]self.heap[i], self.heap[smallest] = self.heap[smallest], self.heap[i][/hl]
        self._sift_down(smallest)

    def peek(self): return self.heap[0] if self.heap else -1
  \`\`\`
#### Floyd's In-Place $\\mathcal{O}(N)$ Heapify
- **Bottom-Up Sift-Down**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ In-Place Space (\`heapq.heapify(arr)\`)
  \`\`\`python
  def heapify(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
      curr = i
      while 2 * curr + 1 < n:
        sm, l, r = curr, 2 * curr + 1, 2 * curr + 2
        if l < n and arr[l] < arr[sm]: sm = l
        if r < n and arr[r] < arr[sm]: sm = r
        if sm == curr: break
        arr[curr], arr[sm] = arr[sm], arr[curr]
        curr = sm
  \`\`\`
#### Top-K Pattern & \`heapq\` Mechanics (LeetCode 215 / 347)
- **Kth Largest via Fixed-Size Min-Heap**: $\\mathcal{O}(N \\log K)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`python
  import heapq

  def find_kth_largest(nums, k):
    min_heap = []
    for num in nums:
      heapq.heappush(min_heap, num)
      # [KEY IDEA] Maintaining min-heap of size K guarantees root is the K-th largest element:
      if [hl]len(min_heap) > k[/hl]: [hl]heapq.heappop(min_heap)[/hl]
    return [hl]min_heap[0][/hl]
  \`\`\`
- **Max-Heap & Top-K Frequent Elements (LeetCode 347)**:
  \`\`\`python
  from collections import Counter

  # Max-heap in Python: push negated values (-val) or use heapq.nlargest
  def top_k_frequent(nums, k):
    freq = Counter(nums)
    return [item for item, _ in heapq.nlargest(k, freq.items(), key=lambda x: x[1])]
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### Trie Node Architecture & Memory Layout
- **Dict / 26-Way Branching**: Python Tries typically use \`dict\` (\`children = {}\`) or \`[None] * 26\`
- **Frequency Counters**: \`count_prefix\` and \`count_ends_with\` power Trie II autocomplete metrics
  \`\`\`python
  class TrieNode:
    def __init__(self):
      self.children = {}
      self.is_end = False
      self.count_prefix = 0
      self.count_ends_with = 0
  \`\`\`
#### Complete Standard Trie Implementation (LeetCode 208)
- **Deterministic Prefix Lookup**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`python
  class Trie:
    def __init__(self):
      self.root = TrieNode()

    def insert(self, word):
      curr = self.root
      for ch in word:
        curr = curr.children.setdefault(ch, TrieNode())
      curr.is_end = True

    def search(self, word):
      node = self._find_prefix(word)
      return node is not None and node.is_end

    def starts_with(self, prefix):
      return self._find_prefix(prefix) is not None

    def _find_prefix(self, s):
      curr = self.root
      for ch in s:
        if ch not in curr.children: return None
        curr = curr.children[ch]
      return curr
  \`\`\`
#### Word Deletion with Recursive Branch Pruning
- **Memory Cleanup & Node Pruning**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Call Stack Space
  \`\`\`python
  def delete_word(root, word):
    def helper(curr, depth):
      if depth == len(word):
        if not curr.is_end: return False
        curr.is_end = False
        return len(curr.children) == 0
      ch = word[depth]
      if ch not in curr.children: return False
      if helper(curr.children[ch], depth + 1):
        del curr.children[ch]  # Prune dead branch
        return not curr.is_end and len(curr.children) == 0
      return False
    helper(root, 0)
  \`\`\`
#### Trie II: Prefix & Word Frequency Counter (LeetCode 1804)
- **Prefix and Terminal Frequency Tracking**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`python
  class TrieII:
    def __init__(self):
      self.root = TrieNode()

    def insert(self, word):
      curr = self.root
      for ch in word:
        curr = curr.children.setdefault(ch, TrieNode())
        curr.count_prefix += 1
      curr.count_ends_with += 1

    def count_words_equal_to(self, word):
      curr = self.root
      for ch in word:
        if ch not in curr.children: return 0
        curr = curr.children[ch]
      return curr.count_ends_with

    def count_words_starting_with(self, prefix):
      curr = self.root
      for ch in prefix:
        if ch not in curr.children: return 0
        curr = curr.children[ch]
      return curr.count_prefix

    def erase(self, word):
      if self.count_words_equal_to(word) == 0: return
      curr = self.root
      for ch in word:
        curr = curr.children[ch]
        curr.count_prefix -= 1
      curr.count_ends_with -= 1
  \`\`\`
#### Wildcard Search with Dot '.' Pattern (LeetCode 211)
- **DFS Backtracking on Wildcards**: $\\mathcal{O}(26^K \\times L)$ worst-case | $\\mathcal{O}(L)$ Space
  \`\`\`python
  def search_wildcard(root, word):
    def dfs(idx, curr):
      if idx == len(word): return curr.is_end
      ch = word[idx]
      if ch == '.':
        return any(dfs(idx + 1, nxt) for nxt in curr.children.values())
      return ch in curr.children and dfs(idx + 1, curr.children[ch])
    return dfs(0, root)
  \`\`\`

### 9. Graph Representations & Traversal Operations
#### Graph Representations: Adjacency List vs Matrix
- **Adjacency List (\`defaultdict(list)\`)**: $\\mathcal{O}(V + E)$ Space | Standard for sparse graphs
- **Adjacency Matrix (\`[[0]*n for _ in range(n)]\`)**: $\\mathcal{O}(V^2)$ Space | $\\mathcal{O}(1)$ edge lookup
  \`\`\`python
  from collections import defaultdict

  def build_graph(n, edges, directed=True):
    adj = defaultdict(list)
    for u, v in edges:
      adj[u].append(v)
      if not directed: adj[v].append(u)
    return adj
  \`\`\`
#### Breadth-First Search (BFS - Shortest Path)
- **Queue-Based Traversal**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  from collections import deque

  def bfs(start, adj):
    visited, q = {start}, deque([start])
    while q:
      u = q.popleft()
      for v in adj[u]:
        if v not in visited:
          visited.add(v)
          q.append(v)
  \`\`\`
#### Depth-First Search (DFS - Traversal & Cycle Detection)
- **3-Color Cycle Detection in Directed Graph**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def has_cycle_directed(n, adj):
    state = [0] * n  # 0 = unvisited, 1 = visiting, 2 = visited
    def dfs(u):
      state[u] = 1
      for v in adj[u]:
        if state[v] == 1: return True  # Back-edge -> cycle!
        if state[v] == 0 and dfs(v): return True
      state[u] = 2
      return False
    return any(state[i] == 0 and dfs(i) for i in range(n))
  \`\`\`
#### Topological Sort (Kahn's In-Degree Algorithm - LeetCode 207 / 210)
- **BFS In-Degree Reduction**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def topo_sort_kahn(num_nodes, prerequisites):
    in_degree = [0] * num_nodes
    adj = [[] for _ in range(num_nodes)]
    for dest, src in prerequisites:
      adj[src].append(dest)
      in_degree[dest] += 1

    q = deque([i for i in range(num_nodes) if in_degree[i] == 0])
    order = []
    while q:
      curr = q.popleft()
      order.append(curr)
      for nxt in adj[curr]:
        in_degree[nxt] -= 1
        if in_degree[nxt] == 0: q.append(nxt)
    return order if len(order) == num_nodes else []
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Disjoint Set Forest Architecture
- **Path Compression**: Flattens node-to-root pointers on lookup to achieve nearly $\\mathcal{O}(1)$ query time
- **Union by Rank**: Attaches shorter tree under taller root to bound tree depth
#### Production Union-Find Implementation (LeetCode 547 / 684)
- **Ackermann Inverse Amortized Time**: $\\mathcal{O}(\\alpha(N)) \\approx \\mathcal{O}(1)$ Time per operation
  \`\`\`python
  class UnionFind:
    def __init__(self, n):
      self.parent = list(range(n))
      self.rank = [0] * n
      self.count = n  # Connected components tracker

    def find(self, i):
      if self.parent[i] != i:
        # [KEY IDEA] Path compression collapses multi-level tree pointers directly to root:
        [hl]self.parent[i] = self.find(self.parent[i])[/hl]
      return self.parent[i]

    def union(self, i, j):
      ri, rj = self.find(i), self.find(j)
      if [hl]ri == rj[/hl]: return False  # Cycle detected!
      # [KEY IDEA] Union by rank attaches smaller tree under taller tree root to bound height:
      if self.rank[ri] < self.rank[rj]: [hl]self.parent[ri] = rj[/hl]
      elif self.rank[ri] > self.rank[rj]: [hl]self.parent[rj] = ri[/hl]
      else:
        [hl]self.parent[rj] = ri[/hl]
        self.rank[ri] += 1
      self.count -= 1
      return True
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Segment Tree (Build, Point Update, Range Sum Query - LeetCode 307)
- **Interval Binary Representation**: $\\mathcal{O}(N)$ Build | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Query
  \`\`\`python
  class SegmentTree:
    def __init__(self, nums):
      self.n = len(nums)
      self.tree = [0] * (4 * self.n)
      if self.n: self._build(nums, 0, 0, self.n - 1)

    def _build(self, nums, node, start, end):
      if start == end: self.tree[node] = nums[start]; return
      mid = (start + end) // 2
      self._build(nums, 2 * node + 1, start, mid)
      self._build(nums, 2 * node + 2, mid + 1, end)
      self.tree[node] = self.tree[2 * node + 1] + self.tree[2 * node + 2]

    def update(self, index, val):
      def _upd(node, start, end):
        if start == end: self.tree[node] = val; return
        mid = (start + end) // 2
        if index <= mid: _upd(2 * node + 1, start, mid)
        else: _upd(2 * node + 2, mid + 1, end)
        self.tree[node] = self.tree[2 * node + 1] + self.tree[2 * node + 2]
      _upd(0, 0, self.n - 1)

    def query(self, left, right):
      def _qry(node, start, end):
        if right < start or end < left: return 0
        if left <= start and end <= right: return self.tree[node]
        mid = (start + end) // 2
        return _qry(2 * node + 1, start, mid) + _qry(2 * node + 2, mid + 1, end)
      return _qry(0, 0, self.n - 1)
  \`\`\`
#### Binary Indexed Tree / Fenwick Tree (Bit Manipulation LSB)
- **Least Significant Bit (LSB) Mechanics**: $\\mathcal{O}(N)$ Space | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Range Query
  - \`LSB(x) = x & (-x)\`
  - \`add(i, delta)\`: Cascade upward (\`idx += idx & -idx\`)
  - \`query(i)\`: Accumulate downward (\`idx -= idx & -idx\`)
  \`\`\`python
  class FenwickTree:
    def __init__(self, n):
      self.n = n
      self.bit = [0] * (n + 1)

    def add(self, i, delta):
      # [KEY IDEA] Adding LSB cascades update upward to all covering parent intervals:
      idx = i + 1
      while idx <= self.n:
        [hl]self.bit[idx] += delta[/hl]
        [hl]idx += idx & -idx[/hl]

    def query(self, i):
      s, idx = 0, i + 1
      # [KEY IDEA] Subtracting LSB traverses downward accumulating prefix sum in O(log N):
      while idx > 0:
        [hl]s += self.bit[idx][/hl]
        [hl]idx -= idx & -idx[/hl]
      return s

    def range_query(self, left, right):
      return self.query(right) - (self.query(left - 1) if left > 0 else 0)
  \`\`\`
`;
