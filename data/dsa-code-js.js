// Auto-generated from subjects/dsa-code-js-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-js'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 3
  maxWidth: 440
---

# 🟨 Data Structures: Code & Operations in JavaScript / TS

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`Array\`) & Memory Operations
#### Array Memory Architecture & Growth
- **Contiguous Backing Store**: V8 optimizes dense homogeneous arrays as contiguous \`PACKED_SMI\` / \`PACKED_DOUBLE\` elements
- **Spatial Cache Locality**: Sequential iteration warms CPU L1/L2 cache lines for typed/packed arrays
- **Geometric Resizing**:
  - V8 grows dynamic array capacity by $\\approx 1.5\\times$ (\`newCap = oldCap + (oldCap >> 1) + 16\`)
  - Allocates new backing store and copies elements on resize
  - Amortized cost per \`push()\`: $\\mathcal{O}(1)$ | Single resize worst-case: $\\mathcal{O}(N)$
#### Insertion Operations (Head, Tail, Index)
- **Insert at End (Append)**: $\\mathcal{O}(1)$ Amortized Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function appendEl(arr, size, capacity, element) {
    if (size >= capacity) throw new Error("Capacity full");
    arr[size] = element; // Direct O(1) assignment
    return arr;
  }
  \`\`\`
- **Insert at Head (Prepend)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAtHead(arr, size, capacity, element) {
    if (size >= capacity) throw new Error("Capacity full");
    // Shift all N elements one position right
    for (let i = size - 1; i >= 0; i--) {
      arr[i + 1] = arr[i];
    }
    arr[0] = element;
    return arr;
  }
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAt(arr, size, capacity, index, element) {
    if (size >= capacity) throw new Error("Capacity full");
    if (index < 0 || index > size) throw new RangeError("Index");
    for (let i = size - 1; i >= index; i--) {
      arr[i + 1] = arr[i];
    }
    arr[index] = element;
    return arr;
  }
  \`\`\`
#### Deletion Operations (Head, Tail, Index)
- **Delete at End (Pop)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function popEl(arr, size) {
    if (size <= 0) throw new Error("Array empty");
    const removed = arr[size - 1];
    arr[size - 1] = 0; // Clear trailing slot
    return removed;
  }
  \`\`\`
- **Delete at Head**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteHead(arr, size) {
    if (size <= 0) throw new Error("Array empty");
    const removed = arr[0];
    for (let i = 0; i < size - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr[size - 1] = 0;
    return removed;
  }
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteAt(arr, size, index) {
    if (index < 0 || index >= size) throw new RangeError("Index");
    const removed = arr[index];
    for (let i = index; i < size - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr[size - 1] = 0;
    return removed;
  }
  \`\`\`
#### Lookup, Update & Search Operations
- **Update / Modify at Index**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function updateAt(arr, size, index, val) {
    if (index < 0 || index >= size) throw new RangeError("Index");
    arr[index] = val; // Direct O(1) random access write
  }
  \`\`\`
- **Linear Search (Unsorted)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
- **Binary Search (Sorted Array)**: $\\mathcal{O}(\\log N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function binarySearch(arr, target) {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
      // [KEY IDEA] Unsigned right-shift (>>> 1) prevents overflow & floors cleanly:
      const mid = low + (([hl]high - low[/hl]) >>> 1);
      if (arr[mid] === target) return mid;
      else if ([hl]arr[mid] < target[/hl]) low = mid + 1;
      else [hl]high = mid - 1[/hl];
    }
    return -1;
  }
  \`\`\`
#### In-Place Array Reversal
- **Two-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function reverseArr(arr) {
    let left = 0, right = arr.length - 1;
    while (left < right) {
      // [KEY IDEA] Inward two-pointer destructuring swap reverses in O(1) space:
      [hl][arr[left], arr[right]] = [arr[right], arr[left]];[/hl]
      left++;
      right--;
    }
  }
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Architecture
- **Heap Allocation**: Scattered non-contiguous objects linked via object references
- **Pointer Overhead**: Each node instance carries V8 object header + hidden class pointer
- **Standard Node Model**:
  \`\`\`javascript
  class ListNode {
    constructor(val = 0, next = null) {
      this.val = val;
      this.next = next;
    }
  }
  \`\`\`
#### Insertion Operations (Head, Tail, Index, Node)
- **Insert at Head (Prepend)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAtHead(head, val) {
    return new ListNode(val, head); // New head of list
  }
  \`\`\`
- **Insert at Tail (Append)**: $\\mathcal{O}(N)$ Time ($\\mathcal{O}(1)$ with tail reference) | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAtTail(head, val) {
    const newNode = new ListNode(val);
    if (!head) return newNode;
    let curr = head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
    return head;
  }
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAtIndex(head, index, val) {
    if (index < 0) throw new RangeError("Index");
    if (index === 0) return insertAtHead(head, val);
    let curr = head;
    for (let i = 0; i < index - 1 && curr; i++) curr = curr.next;
    if (!curr) throw new RangeError("Index");
    curr.next = new ListNode(val, curr.next);
    return head;
  }
  \`\`\`
- **Insert After a Given Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertAfter(node, val) {
    if (!node) return;
    node.next = new ListNode(val, node.next); // O(1) reference rewiring
  }
  \`\`\`
#### Deletion Operations (Head, Tail, Index, Node)
- **Delete Head Node**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteHead(head) {
    if (!head) return null;
    const newHead = head.next;
    head.next = null; // Help V8 Garbage Collector
    return newHead;
  }
  \`\`\`
- **Delete Tail Node**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteTail(head) {
    if (!head || !head.next) return null;
    let curr = head;
    while (curr.next.next) curr = curr.next;
    curr.next = null;
    return head;
  }
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteAtIndex(head, index) {
    if (!head || index < 0) return head;
    if (index === 0) return deleteHead(head);
    let curr = head;
    for (let i = 0; i < index - 1 && curr.next; i++) curr = curr.next;
    if (!curr.next) return head;
    const target = curr.next;
    curr.next = target.next;
    target.next = null;
    return head;
  }
  \`\`\`
- **Delete Given Node Reference Without Head (LeetCode 237)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function deleteGivenNode(node) {
    if (!node || !node.next) return;
    node.val = node.next.val;
    node.next = node.next.next;
  }
  \`\`\`
#### In-Place Reversal & Cycle Detection
- **Iterative 3-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
      // [KEY IDEA] Preserve next reference before reversing link to previous node:
      const nextTemp = curr.next;
      [hl]curr.next = prev[/hl];
      [hl]prev = curr[/hl];
      [hl]curr = nextTemp[/hl];
    }
    return prev;
  }
  \`\`\`
- **Floyd's Tortoise and Hare Cycle Detection (LeetCode 141)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
      // [KEY IDEA] Fast runner advances 2x; pointer convergence mathematically proves a cycle:
      slow = [hl]slow.next[/hl];
      fast = [hl]fast.next.next[/hl];
      if ([hl]slow === fast[/hl]) return true;
    }
    return false;
  }
  \`\`\`

### 3. Doubly Linked List Operations
#### Bidirectional Node Architecture & Sentinels
- **Bidirectional Links**: Each node maintains both \`prev\` and \`next\` references
- **Sentinel Nodes**: Dummy \`head\` and \`tail\` sentinels eliminate null-checking edge cases
  \`\`\`javascript
  class DoublyNode {
    constructor(val = 0) {
      this.val = val;
      this.prev = null;
      this.next = null;
    }
  }
  \`\`\`
#### Doubly Linked List Implementation (Head, Tail, Remove)
- **Insert at Head**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function addFirst(headSentinel, val) {
    const node = new DoublyNode(val);
    node.next = headSentinel.next;
    node.prev = headSentinel;
    headSentinel.next.prev = node;
    headSentinel.next = node;
  }
  \`\`\`
- **Insert at Tail**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function addLast(tailSentinel, val) {
    const node = new DoublyNode(val);
    node.prev = tailSentinel.prev;
    node.next = tailSentinel;
    tailSentinel.prev.next = node;
    tailSentinel.prev = node;
  }
  \`\`\`
- **Delete Arbitrary Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function removeNode(node) {
    // [KEY IDEA] O(1) node deletion by directly cross-wiring neighbor pointers:
    [hl]node.prev.next = node.next[/hl];
    [hl]node.next.prev = node.prev[/hl];
    node.prev = node.next = null;
  }
  \`\`\`
#### LRU Cache Node Extraction & Insertion Pattern
- **$\\mathcal{O}(1)$ Extract and Move to Head**: Foundation of caching (LeetCode 146)
  \`\`\`javascript
  function moveToHead(headSentinel, node) {
    removeNode(node);
    node.next = headSentinel.next;
    node.prev = headSentinel;
    headSentinel.next.prev = node;
    headSentinel.next = node;
  }
  \`\`\`

### 4. Stack Operations & Memory Mechanics
#### Call Stack Architecture & Memory Layout
- **LIFO Discipline**: Last-In, First-Out memory semantics
- **JS Engine Call Stack**: Each function call pushes an Execution Context frame onto the single-threaded JS Call Stack
- **\`RangeError: Maximum call stack size exceeded\`**: Triggered when unbounded recursion exhausts stack (~10,000 frames in V8)
#### Array-Backed Stack Implementation
- **Direct Pointer Tracking**: $\\mathcal{O}(1)$ Push, Pop, Peek operations
  \`\`\`javascript
  class ArrayStack {
    constructor(capacity) {
      this.capacity = capacity;
      this.data = new Array(capacity);
      this.top = -1;
    }
    push(val) {
      if (this.top === this.capacity - 1) throw new Error("Stack Overflow");
      this.data[++this.top] = val;
    }
    pop() {
      if (this.top === -1) throw new Error("Stack Underflow");
      return this.data[this.top--];
    }
    peek() {
      if (this.top === -1) throw new Error("Stack Underflow");
      return this.data[this.top];
    }
    isEmpty() { return this.top === -1; }
    isFull() { return this.top === this.capacity - 1; }
  }
  \`\`\`
#### Monotonic Stack Pattern (Next Greater Element)
- **Monotonic Decreasing Stack**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`javascript
  function nextGreaterElements(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = []; // Stores indices
    for (let i = 0; i < n; i++) {
      // [KEY IDEA] Pop smaller elements as new larger element resolves their Next Greater Element:
      while (stack.length && [hl]nums[i] > nums[stack[stack.length - 1]][/hl]) {
        const idx = [hl]stack.pop()[/hl];
        [hl]result[idx] = nums[i][/hl];
      }
      stack.push(i);
    }
    return result;
  }
  \`\`\`
#### Balanced Parentheses Validation (LeetCode 20)
- **Stack Matching**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`javascript
  function isValidParentheses(s) {
    const stack = [];
    for (const c of s) {
      if (c === '(') stack.push(')');
      else if (c === '{') stack.push('}');
      else if (c === '[') stack.push(']');
      else if (!stack.length || stack.pop() !== c) return false;
    }
    return stack.length === 0;
  }
  \`\`\`

### 5. Queue & Circular Ring Buffer Operations
#### FIFO Operational Discipline
- **First-In, First-Out**: Elements enqueue at rear, dequeue from front (never use \`arr.shift()\` in loops — it's $\\mathcal{O}(N)$!)
- **Standard Operations**: \`enqueue()\`, \`dequeue()\`, \`front()\`, \`isEmpty()\`
- **Core Cost**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
#### Circular Queue (Ring Buffer using Array)
- **Modulo Arithmetic**: Eliminates linear shifting on dequeue via index wrap-around
  \`\`\`javascript
  class CircularQueue {
    constructor(k) {
      this.capacity = k;
      this.data = new Array(k);
      this.frontIdx = 0;
      this.rearIdx = -1;
      this.size = 0;
    }
    enqueue(val) {
      if (this.isFull()) return false;
      // [KEY IDEA] Modular wrap-around advances rear to index 0 without element shifting:
      this.rearIdx = [hl](this.rearIdx + 1) % this.capacity[/hl];
      this.data[this.rearIdx] = val;
      this.size++;
      return true;
    }
    dequeue() {
      if (this.isEmpty()) return -1;
      const removed = this.data[this.frontIdx];
      // [KEY IDEA] Front pointer advances cyclically with zero memory movement overhead:
      this.frontIdx = [hl](this.frontIdx + 1) % this.capacity[/hl];
      this.size--;
      return removed;
    }
    front() { return this.isEmpty() ? -1 : this.data[this.frontIdx]; }
    isEmpty() { return this.size === 0; }
    isFull() { return this.size === this.capacity; }
  }
  \`\`\`
#### Linked-List Backed Queue
- **Two-Pointer Model (\`head\` & \`tail\`)**: $\\mathcal{O}(1)$ Enqueue & $\\mathcal{O}(1)$ Dequeue
  \`\`\`javascript
  class LinkedQueue {
    constructor() { this.head = null; this.tail = null; }
    enqueue(val) {
      const node = new ListNode(val);
      if (!this.tail) this.head = this.tail = node;
      else { this.tail.next = node; this.tail = node; }
    }
    dequeue() {
      if (!this.head) throw new Error("Queue Empty");
      const val = this.head.val;
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      return val;
    }
  }
  \`\`\`
#### Implement Queue using Stacks (LeetCode 232)
- **Two-Stack Model (\`in\` & \`out\`)**: Amortized $\\mathcal{O}(1)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`javascript
  class MyQueue {
    constructor() { this.in = []; this.out = []; }
    push(x) { this.in.push(x); }
    pop() { this.peek(); return this.out.pop(); }
    peek() {
      if (!this.out.length) {
        while (this.in.length) this.out.push(this.in.pop());
      }
      return this.out[this.out.length - 1];
    }
    empty() { return !this.in.length && !this.out.length; }
  }
  \`\`\`
#### Sliding Window Maximum via Monotonic Deque (LeetCode 239)
- **Decreasing Deque Maintenance**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`javascript
  function maxSlidingWindow(nums, k) {
    if (!nums || k <= 0) return [];
    const dq = [], result = [];
    let head = 0; // Pointer avoids O(n) Array.shift()
    for (let i = 0; i < nums.length; i++) {
      if (head < dq.length && dq[head] < i - k + 1) head++;
      while (head < dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();
      dq.push(i);
      if (i >= k - 1) result.push(nums[dq[head]]);
    }
    return result;
  }
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & Binary Search Tree (BST) Operations
#### Node Definition & Architecture
- **Hierarchical Non-Linear Structure**: Nodes link dynamically to \`left\` and \`right\` subtrees
- **Standard Node Model**:
  \`\`\`javascript
  class TreeNode {
    constructor(val = 0, left = null, right = null) {
      this.val = val;
      this.left = left;
      this.right = right;
    }
  }
  \`\`\`
#### BST Search & Insertion
- **BST Invariant**: \`left.val < root.val < right.val\` for every subtree
- **Iterative BST Search**: $\\mathcal{O}(H)$ Time ($\\mathcal{O}(\\log N)$ balanced) | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function searchBST(root, val) {
    while (root && root.val !== val) {
      root = val < root.val ? root.left : root.right;
    }
    return root;
  }
  \`\`\`
- **Iterative BST Insertion**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`javascript
  function insertBST(root, val) {
    if (!root) return new TreeNode(val);
    let curr = root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = new TreeNode(val); break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = new TreeNode(val); break; }
        curr = curr.right;
      }
    }
    return root;
  }
  \`\`\`
#### BST Deletion (The 3 Classic Cases - LeetCode 450)
- **Node Removal Algorithm**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(H)$ Call Stack Space
  - **Case 1 & 2**: Target has 0 or 1 child $\\rightarrow$ Return non-null child directly
  - **Case 3**: Target has 2 children $\\rightarrow$ Swap with Inorder Successor (min in right subtree)
  \`\`\`javascript
  function deleteNode(root, key) {
    if (!root) return null;
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {
      if (!root.left) return root.right;
      if (!root.right) return root.left;
      // [KEY IDEA] Inorder successor (leftmost in right subtree) maintains BST ordering invariant:
      let successor = root.right;
      while ([hl]successor.left[/hl]) successor = successor.left;
      [hl]root.val = successor.val[/hl];
      [hl]root.right = deleteNode(root.right, successor.val)[/hl];
    }
    return root;
  }
  \`\`\`
#### Validate BST (Upper & Lower Bound Invariant - LeetCode 98)
- **Strict Bound Verification**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Call Stack Space
  \`\`\`javascript
  function isValidBST(root, min = -Infinity, max = Infinity) {
    if (!root) return true;
    if (root.val <= min || root.val >= max) return false;
    return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
  }
  \`\`\`
#### Tree Height, Diameter & Inversion (LeetCode 104, 543, 226)
- **Maximum Depth / Height**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`javascript
  function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
  }
  \`\`\`
- **Diameter of Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`javascript
  function diameterOfBinaryTree(root) {
    let maxDiameter = 0;
    function height(node) {
      if (!node) return 0;
      const lh = height(node.left), rh = height(node.right);
      maxDiameter = Math.max(maxDiameter, lh + rh);
      return 1 + Math.max(lh, rh);
    }
    height(root);
    return maxDiameter;
  }
  \`\`\`
- **Invert / Mirror Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`javascript
  function invertTree(root) {
    if (!root) return null;
    [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
    return root;
  }
  \`\`\`
#### Tree Traversals (BFS & LCA - LeetCode 102 & 236)
- **Level-Order BFS (Pointer-Indexed Queue)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(W)$ Space
  \`\`\`javascript
  function levelOrder(root) {
    if (!root) return [];
    const queue = [root], result = [];
    let head = 0;
    while (head < queue.length) {
      const levelSize = queue.length - head;
      const level = [];
      for (let i = 0; i < levelSize; i++) {
        const node = queue[head++];
        level.push(node.val);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      result.push(level);
    }
    return result;
  }
  \`\`\`
- **Lowest Common Ancestor (LCA)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`javascript
  function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    // [KEY IDEA] If p and q are found in opposite subtrees, current root is their LCA:
    if ([hl]left && right[/hl]) return [hl]root[/hl];
    return left || right;
  }
  \`\`\`

### 7. Binary Heap & Priority Queue Operations
#### Complete Binary Tree Array Index Math
- Parent and child indices in contiguous memory:
  - \`parent(i) = (i - 1) >> 1\`
  - \`leftChild(i) = 2 * i + 1\`
  - \`rightChild(i) = 2 * i + 2\`
#### Min-Heap Implementation from Scratch
- **Array-Backed Binary Heap**: $\\mathcal{O}(\\log N)$ Insert & Extract | $\\mathcal{O}(1)$ Peek
  \`\`\`javascript
  class MinHeap {
    constructor() { this.heap = []; }

    insert(val) {
      this.heap.push(val);
      let curr = this.heap.length - 1;
      while (curr > 0 && this.heap[curr] < this.heap[(curr - 1) >> 1]) {
        const p = (curr - 1) >> 1;
        [this.heap[curr], this.heap[p]] = [this.heap[p], this.heap[curr]];
        curr = p;
      }
    }

    extractMin() {
      if (!this.heap.length) throw new Error("Heap empty");
      const minVal = this.heap[0], last = this.heap.pop();
      if (this.heap.length) {
        this.heap[0] = last;
        this.siftDown(0);
      }
      return minVal;
    }

    // [KEY IDEA] Sift-down restores min-heap invariant by swapping root with smallest child:
    siftDown(i) {
      const n = this.heap.length;
      let smallest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && [hl]this.heap[l] < this.heap[smallest][/hl]) smallest = l;
      if (r < n && [hl]this.heap[r] < this.heap[smallest][/hl]) smallest = r;
      if (smallest !== i) {
        [hl][this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];[/hl]
        this.siftDown(smallest);
      }
    }

    peek() { return this.heap.length ? this.heap[0] : -1; }
  }
  \`\`\`
#### Floyd's In-Place $\\mathcal{O}(N)$ Heapify
- **Bottom-Up Sift-Down**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ In-Place Space
  \`\`\`javascript
  function heapify(arr) {
    const n = arr.length;
    for (let i = (n >> 1) - 1; i >= 0; i--) {
      let curr = i;
      while (2 * curr + 1 < n) {
        let sm = curr, l = 2 * curr + 1, r = 2 * curr + 2;
        if (l < n && arr[l] < arr[sm]) sm = l;
        if (r < n && arr[r] < arr[sm]) sm = r;
        if (sm === curr) break;
        [arr[curr], arr[sm]] = [arr[sm], arr[curr]];
        curr = sm;
      }
    }
  }
  \`\`\`
#### Top-K Pattern & Custom Heap Mechanics (LeetCode 215 / 347)
- **Kth Largest via Fixed-Size Min-Heap**: $\\mathcal{O}(N \\log K)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`javascript
  function findKthLargest(nums, k) {
    const minHeap = new MinHeap();
    for (const num of nums) {
      minHeap.insert(num);
      // [KEY IDEA] Maintaining min-heap of size K guarantees root is the K-th largest element:
      if ([hl]minHeap.heap.length > k[/hl]) [hl]minHeap.extractMin();[/hl]
    }
    return [hl]minHeap.peek()[/hl];
  }
  \`\`\`
- **JS Note (No Built-in Heap)**:
  \`\`\`javascript
  // JavaScript has no built-in PriorityQueue; negate values (-x) on MinHeap for Max-Heap!
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### Trie Node Architecture & Memory Layout
- **\`Map\`-Backed Branching**: \`new Map()\` avoids allocating 26 empty array slots per node
- **Frequency Counters**: \`countPrefix\` and \`countEndsWith\` power Trie II autocomplete metrics
  \`\`\`javascript
  class TrieNode {
    constructor() {
      this.children = new Map();
      this.isEnd = false;
      this.countPrefix = 0;
      this.countEndsWith = 0;
    }
  }
  \`\`\`
#### Complete Standard Trie Implementation (LeetCode 208)
- **Deterministic Prefix Lookup**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`javascript
  class Trie {
    constructor() { this.root = new TrieNode(); }

    insert(word) {
      let curr = this.root;
      for (const ch of word) {
        if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
        curr = curr.children.get(ch);
      }
      curr.isEnd = true;
    }

    search(word) {
      const node = this._findPrefix(word);
      return Boolean(node && node.isEnd);
    }

    startsWith(prefix) { return this._findPrefix(prefix) !== null; }

    _findPrefix(str) {
      let curr = this.root;
      for (const ch of str) {
        if (!curr.children.has(ch)) return null;
        curr = curr.children.get(ch);
      }
      return curr;
    }
  }
  \`\`\`
#### Word Deletion with Recursive Branch Pruning
- **Memory Cleanup & Node Pruning**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Call Stack Space
  \`\`\`javascript
  function deleteWord(root, word) {
    function helper(curr, depth) {
      if (depth === word.length) {
        if (!curr.isEnd) return false;
        curr.isEnd = false;
        return curr.children.size === 0;
      }
      const ch = word[depth];
      if (!curr.children.has(ch)) return false;
      if (helper(curr.children.get(ch), depth + 1)) {
        curr.children.delete(ch);
        return !curr.isEnd && curr.children.size === 0;
      }
      return false;
    }
    helper(root, 0);
  }
  \`\`\`
#### Trie II: Prefix & Word Frequency Counter (LeetCode 1804)
- **Prefix and Terminal Frequency Tracking**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`javascript
  class TrieII {
    constructor() { this.root = new TrieNode(); }

    insert(word) {
      let curr = this.root;
      for (const ch of word) {
        if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
        curr = curr.children.get(ch);
        curr.countPrefix++;
      }
      curr.countEndsWith++;
    }

    countWordsEqualTo(word) {
      let curr = this.root;
      for (const ch of word) {
        if (!curr.children.has(ch)) return 0;
        curr = curr.children.get(ch);
      }
      return curr.countEndsWith;
    }

    countWordsStartingWith(prefix) {
      let curr = this.root;
      for (const ch of prefix) {
        if (!curr.children.has(ch)) return 0;
        curr = curr.children.get(ch);
      }
      return curr.countPrefix;
    }

    erase(word) {
      if (this.countWordsEqualTo(word) === 0) return;
      let curr = this.root;
      for (const ch of word) {
        curr = curr.children.get(ch);
        curr.countPrefix--;
      }
      curr.countEndsWith--;
    }
  }
  \`\`\`
#### Wildcard Search with Dot '.' Pattern (LeetCode 211)
- **DFS Backtracking on Wildcards**: $\\mathcal{O}(26^K \\times L)$ worst-case | $\\mathcal{O}(L)$ Space
  \`\`\`javascript
  function searchWildcard(root, word) {
    function dfs(idx, curr) {
      if (idx === word.length) return curr.isEnd;
      const ch = word[idx];
      if (ch === '.') {
        for (const nxt of curr.children.values()) {
          if (dfs(idx + 1, nxt)) return true;
        }
        return false;
      }
      return curr.children.has(ch) && dfs(idx + 1, curr.children.get(ch));
    }
    return dfs(0, root);
  }
  \`\`\`

### 9. Graph Representations & Traversal Operations
#### Graph Representations: Adjacency List vs Matrix
- **Adjacency List (\`Array.from({length: n}, () => [])\`)**: $\\mathcal{O}(V + E)$ Space | Standard for sparse graphs
- **Adjacency Matrix (\`Array(n)\` of \`Uint8Array\`)**: $\\mathcal{O}(V^2)$ Space | $\\mathcal{O}(1)$ edge lookup
  \`\`\`javascript
  function buildGraph(n, edges, directed = true) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
      adj[u].push(v);
      if (!directed) adj[v].push(u);
    }
    return adj;
  }
  \`\`\`
#### Breadth-First Search (BFS - Shortest Path)
- **Queue-Based Traversal (Pointer-Indexed)**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`javascript
  function bfs(start, adj, n) {
    const visited = new Uint8Array(n);
    const queue = [start];
    visited[start] = 1;
    let head = 0;
    while (head < queue.length) {
      const u = queue[head++];
      for (const v of adj[u]) {
        if (!visited[v]) { visited[v] = 1; queue.push(v); }
      }
    }
  }
  \`\`\`
#### Depth-First Search (DFS - Traversal & Cycle Detection)
- **3-Color Cycle Detection in Directed Graph**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`javascript
  function hasCycleDirected(n, adj) {
    const state = new Uint8Array(n); // 0 = unvisited, 1 = visiting, 2 = visited
    function dfs(u) {
      state[u] = 1;
      for (const v of adj[u]) {
        if (state[v] === 1) return true; // Back-edge -> cycle!
        if (state[v] === 0 && dfs(v)) return true;
      }
      state[u] = 2;
      return false;
    }
    for (let i = 0; i < n; i++) {
      if (state[i] === 0 && dfs(i)) return true;
    }
    return false;
  }
  \`\`\`
#### Topological Sort (Kahn's In-Degree Algorithm - LeetCode 207 / 210)
- **BFS In-Degree Reduction**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`javascript
  function topoSortKahn(numNodes, prerequisites) {
    const inDegree = new Int32Array(numNodes);
    const adj = Array.from({ length: numNodes }, () => []);
    for (const [dest, src] of prerequisites) {
      adj[src].push(dest);
      inDegree[dest]++;
    }
    const queue = [], order = [];
    for (let i = 0; i < numNodes; i++) if (inDegree[i] === 0) queue.push(i);
    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      order.push(curr);
      for (const nxt of adj[curr]) {
        if (--inDegree[nxt] === 0) queue.push(nxt);
      }
    }
    return order.length === numNodes ? order : [];
  }
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Disjoint Set Forest Architecture
- **Path Compression**: Flattens node-to-root pointers on lookup to achieve nearly $\\mathcal{O}(1)$ query time
- **Union by Rank**: Attaches shorter tree under taller root to bound tree depth
#### Production Union-Find Implementation (LeetCode 547 / 684)
- **Ackermann Inverse Amortized Time**: $\\mathcal{O}(\\alpha(N)) \\approx \\mathcal{O}(1)$ Time per operation
  \`\`\`javascript
  class UnionFind {
    constructor(n) {
      this.parent = Int32Array.from({ length: n }, (_, i) => i);
      this.rank = new Int32Array(n);
      this.count = n;
    }
    find(i) {
      if (this.parent[i] !== i) {
        // [KEY IDEA] Path compression collapses multi-level tree pointers directly to root:
        [hl]this.parent[i] = this.find(this.parent[i]);[/hl]
      }
      return this.parent[i];
    }
    union(i, j) {
      const rI = this.find(i), rJ = this.find(j);
      if ([hl]rI === rJ[/hl]) return false;
      // [KEY IDEA] Union by rank attaches smaller tree under taller tree root to bound height:
      if (this.rank[rI] < this.rank[rJ]) [hl]this.parent[rI] = rJ;[/hl]
      else if (this.rank[rI] > this.rank[rJ]) [hl]this.parent[rJ] = rI;[/hl]
      else { [hl]this.parent[rJ] = rI;[/hl] this.rank[rI]++; }
      this.count--;
      return true;
    }
  }
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Segment Tree (Build, Point Update, Range Sum Query - LeetCode 307)
- **Interval Binary Representation**: $\\mathcal{O}(N)$ Build | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Query
  \`\`\`javascript
  class SegmentTree {
    constructor(nums) {
      this.n = nums.length;
      this.tree = new Int32Array(4 * this.n);
      if (this.n > 0) this._build(nums, 0, 0, this.n - 1);
    }
    _build(nums, node, start, end) {
      if (start === end) { this.tree[node] = nums[start]; return; }
      const mid = (start + end) >> 1;
      this._build(nums, 2 * node + 1, start, mid);
      this._build(nums, 2 * node + 2, mid + 1, end);
      this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }
    update(index, val) {
      const _upd = (node, start, end) => {
        if (start === end) { this.tree[node] = val; return; }
        const mid = (start + end) >> 1;
        if (index <= mid) _upd(2 * node + 1, start, mid);
        else _upd(2 * node + 2, mid + 1, end);
        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
      };
      _upd(0, 0, this.n - 1);
    }
    query(left, right) {
      const _qry = (node, start, end) => {
        if (right < start || end < left) return 0;
        if (left <= start && end <= right) return this.tree[node];
        const mid = (start + end) >> 1;
        return _qry(2 * node + 1, start, mid) + _qry(2 * node + 2, mid + 1, end);
      };
      return _qry(0, 0, this.n - 1);
    }
  }
  \`\`\`
#### Binary Indexed Tree / Fenwick Tree (Bit Manipulation LSB)
- **Least Significant Bit (LSB) Mechanics**: $\\mathcal{O}(N)$ Space | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Range Query
  - \`LSB(x) = x & (-x)\`
  - \`add(i, delta)\`: Cascade upward (\`idx += idx & -idx\`)
  - \`query(i)\`: Accumulate downward (\`idx -= idx & -idx\`)
  \`\`\`javascript
  class FenwickTree {
    constructor(n) {
      this.n = n;
      this.bit = new Int32Array(n + 1);
    }
    add(i, delta) {
      // [KEY IDEA] Adding LSB cascades update upward to all covering parent intervals:
      for (let idx = i + 1; idx <= this.n; [hl]idx += (idx & -idx)[/hl]) {
        [hl]this.bit[idx] += delta[/hl];
      }
    }
    query(i) {
      let sum = 0;
      // [KEY IDEA] Subtracting LSB traverses downward accumulating prefix sum in O(log N):
      for (let idx = i + 1; idx > 0; [hl]idx -= (idx & -idx)[/hl]) {
        [hl]sum += this.bit[idx][/hl];
      }
      return sum;
    }
    rangeQuery(left, right) {
      return this.query(right) - (left > 0 ? this.query(left - 1) : 0);
    }
  }
  \`\`\`
`;
