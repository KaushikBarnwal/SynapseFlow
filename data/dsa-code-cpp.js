// Auto-generated from subjects/dsa-code-cpp-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-code-cpp'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 3
  maxWidth: 440
---

# ⚡ Data Structures: Code & Operations in C++

## 🟢 Part I: Linear Data Structures

### 1. Dynamic Arrays (\`std::vector\`) & Memory Operations
#### Array Memory Architecture & Growth
- **Contiguous Allocation**: Elements stored in adjacent heap RAM (\`Base + index * sizeof(T)\`)
- **Spatial Cache Locality**: Sequential access warms CPU L1/L2 cache lines (64 bytes); maximizes throughput
- **Geometric Resizing**:
  - \`std::vector\` grows by $2\\times$ (GCC/Clang) or $1.5\\times$ (MSVC)
  - Allocates new contiguous buffer + moves/copies elements
  - Amortized cost per \`push_back()\`: $\\mathcal{O}(1)$ | Single resize worst-case: $\\mathcal{O}(N)$
#### Insertion Operations (Head, Tail, Index)
- **Insert at End (Append)**: $\\mathcal{O}(1)$ Amortized Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int* appendEl(int arr[], int& size, int capacity, int element) {
    if (size >= capacity) throw std::runtime_error("Capacity full");
    arr[size++] = element; // Direct O(1) assignment
    return arr;
  }
  \`\`\`
- **Insert at Head (Prepend)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int* insertAtHead(int arr[], int& size, int capacity, int element) {
    if (size >= capacity) throw std::runtime_error("Capacity full");
    // Shift all N elements one position right
    for (int i = size - 1; i >= 0; i--) {
      arr[i + 1] = arr[i];
    }
    arr[0] = element;
    size++;
    return arr;
  }
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int* insertAt(int arr[], int& size, int capacity, int index, int element) {
    if (size >= capacity) throw std::runtime_error("Capacity full");
    if (index < 0 || index > size) throw std::out_of_range("Index");
    for (int i = size - 1; i >= index; i--) {
      arr[i + 1] = arr[i];
    }
    arr[index] = element;
    size++;
    return arr;
  }
  \`\`\`
#### Deletion Operations (Head, Tail, Index)
- **Delete at End (Pop)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int popEl(int arr[], int& size) {
    if (size <= 0) throw std::runtime_error("Array empty");
    int removed = arr[--size];
    arr[size] = 0; // Clear trailing slot
    return removed;
  }
  \`\`\`
- **Delete at Head**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int deleteHead(int arr[], int& size) {
    if (size <= 0) throw std::runtime_error("Array empty");
    int removed = arr[0];
    for (int i = 0; i < size - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr[--size] = 0;
    return removed;
  }
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int deleteAt(int arr[], int& size, int index) {
    if (index < 0 || index >= size) throw std::out_of_range("Index");
    int removed = arr[index];
    for (int i = index; i < size - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr[--size] = 0;
    return removed;
  }
  \`\`\`
#### Lookup, Update & Search Operations
- **Update / Modify at Index**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void updateAt(int arr[], int size, int index, int val) {
    if (index < 0 || index >= size) throw std::out_of_range("Index");
    arr[index] = val; // Direct O(1) random access write
  }
  \`\`\`
- **Linear Search (Unsorted)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
- **Binary Search (Sorted Array)**: $\\mathcal{O}(\\log N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  int binarySearch(const std::vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
      // [KEY IDEA] low + (high - low) / 2 prevents 32-bit signed integer overflow:
      int mid = low + (([hl]high - low[/hl]) >> 1);
      if (arr[mid] == target) return mid;
      else if ([hl]arr[mid] < target[/hl]) low = mid + 1;
      else [hl]high = mid - 1[/hl];
    }
    return -1;
  }
  \`\`\`
#### In-Place Array Reversal
- **Two-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void reverseArr(std::vector<int>& arr) {
    int left = 0, right = (int)arr.size() - 1;
    while (left < right) {
      // [KEY IDEA] Inward two-pointer swap reverses array in-place with O(1) space:
      [hl]std::swap(arr[left++], arr[right--]);[/hl]
    }
  }
  \`\`\`

### 2. Singly Linked List Operations
#### Node Definition & Architecture
- **Heap Allocation**: Scattered non-contiguous nodes linked via raw/smart pointers
- **Pointer Overhead**: Each node incurs 8 bytes (\`next*\`) on 64-bit systems
- **Standard Node Model**:
  \`\`\`cpp
  struct ListNode {
    int val;
    ListNode* next;
    ListNode(int val) : val(val), next(nullptr) {}
    ListNode(int val, ListNode* next) : val(val), next(next) {}
  };
  \`\`\`
#### Insertion Operations (Head, Tail, Index, Node)
- **Insert at Head (Prepend)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* insertAtHead(ListNode* head, int val) {
    return new ListNode(val, head); // New head of list
  }
  \`\`\`
- **Insert at Tail (Append)**: $\\mathcal{O}(N)$ Time ($\\mathcal{O}(1)$ with tail pointer) | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* insertAtTail(ListNode* head, int val) {
    ListNode* newNode = new ListNode(val);
    if (!head) return newNode;
    ListNode* curr = head;
    while (curr->next) curr = curr->next;
    curr->next = newNode;
    return head;
  }
  \`\`\`
- **Insert at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* insertAtIndex(ListNode* head, int index, int val) {
    if (index < 0) throw std::out_of_range("Index");
    if (index == 0) return insertAtHead(head, val);
    ListNode* curr = head;
    for (int i = 0; i < index - 1 && curr; i++) curr = curr->next;
    if (!curr) throw std::out_of_range("Index");
    curr->next = new ListNode(val, curr->next);
    return head;
  }
  \`\`\`
- **Insert After a Given Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void insertAfter(ListNode* node, int val) {
    if (!node) return;
    node->next = new ListNode(val, node->next); // O(1) pointer rewiring
  }
  \`\`\`
#### Deletion Operations (Head, Tail, Index, Node)
- **Delete Head Node**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* deleteHead(ListNode* head) {
    if (!head) return nullptr;
    ListNode* newHead = head->next;
    delete head; // Free heap memory
    return newHead;
  }
  \`\`\`
- **Delete Tail Node**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* deleteTail(ListNode* head) {
    if (!head || !head->next) { delete head; return nullptr; }
    ListNode* curr = head;
    while (curr->next->next) curr = curr->next;
    delete curr->next;
    curr->next = nullptr;
    return head;
  }
  \`\`\`
- **Delete at Arbitrary Index $K$**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* deleteAtIndex(ListNode* head, int index) {
    if (!head || index < 0) return head;
    if (index == 0) return deleteHead(head);
    ListNode* curr = head;
    for (int i = 0; i < index - 1 && curr->next; i++) curr = curr->next;
    if (!curr->next) return head;
    ListNode* target = curr->next;
    curr->next = target->next;
    delete target;
    return head;
  }
  \`\`\`
- **Delete Given Node Reference Without Head (LeetCode 237)**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void deleteGivenNode(ListNode* node) {
    if (!node || !node->next) return;
    ListNode* victim = node->next;
    node->val = victim->val;
    node->next = victim->next;
    delete victim;
  }
  \`\`\`
#### In-Place Reversal & Cycle Detection
- **Iterative 3-Pointer Reversal**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
      // [KEY IDEA] Preserve next pointer before reversing link to previous node:
      ListNode* nextTemp = curr->next;
      [hl]curr->next = prev[/hl];
      [hl]prev = curr[/hl];
      [hl]curr = nextTemp[/hl];
    }
    return prev;
  }
  \`\`\`
- **Floyd's Tortoise and Hare Cycle Detection (LeetCode 141)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
      // [KEY IDEA] Fast runner advances 2x; pointer convergence mathematically proves a cycle:
      slow = [hl]slow->next[/hl];
      fast = [hl]fast->next->next[/hl];
      if ([hl]slow == fast[/hl]) return true;
    }
    return false;
  }
  \`\`\`

### 3. Doubly Linked List Operations
#### Bidirectional Node Architecture & Sentinels
- **Bidirectional Links**: Each node maintains both \`prev\` and \`next\` pointers
- **Sentinel Nodes**: Dummy \`head\` and \`tail\` sentinels eliminate null-check edge cases
  \`\`\`cpp
  struct DoublyNode {
    int val;
    DoublyNode *prev = nullptr, *next = nullptr;
    DoublyNode(int val) : val(val) {}
  };
  \`\`\`
#### Doubly Linked List Implementation (Head, Tail, Remove)
- **Insert at Head**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void addFirst(DoublyNode* headSentinel, int val) {
    DoublyNode* node = new DoublyNode(val);
    node->next = headSentinel->next;
    node->prev = headSentinel;
    headSentinel->next->prev = node;
    headSentinel->next = node;
  }
  \`\`\`
- **Insert at Tail**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void addLast(DoublyNode* tailSentinel, int val) {
    DoublyNode* node = new DoublyNode(val);
    node->prev = tailSentinel->prev;
    node->next = tailSentinel;
    tailSentinel->prev->next = node;
    tailSentinel->prev = node;
  }
  \`\`\`
- **Delete Arbitrary Node Reference**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  void removeNode(DoublyNode* node) {
    // [KEY IDEA] O(1) node deletion by directly cross-wiring neighbor pointers:
    [hl]node->prev->next = node->next[/hl];
    [hl]node->next->prev = node->prev[/hl];
    node->prev = node->next = nullptr;
  }
  \`\`\`
#### LRU Cache Node Extraction & Insertion Pattern
- **$\\mathcal{O}(1)$ Extract and Move to Head**: Foundation of caching (LeetCode 146)
  \`\`\`cpp
  void moveToHead(DoublyNode* headSentinel, DoublyNode* node) {
    removeNode(node);
    node->next = headSentinel->next;
    node->prev = headSentinel;
    headSentinel->next->prev = node;
    headSentinel->next = node;
  }
  \`\`\`

### 4. Stack Operations & Memory Mechanics
#### Call Stack Architecture & Memory Layout
- **LIFO Discipline**: Last-In, First-Out memory semantics
- **Native Call Stack**: Each function call pushes a stack frame (return address + saved registers + local variables)
- **Stack Overflow / Segfault**: Triggered when unbounded recursion exhausts thread stack memory (typically 1–8 MB)
#### Array-Backed Stack Implementation
- **Direct Pointer Tracking**: $\\mathcal{O}(1)$ Push, Pop, Peek operations
  \`\`\`cpp
  class ArrayStack {
    std::vector<int> data;
    int top = -1, capacity;
  public:
    ArrayStack(int cap) : data(cap), capacity(cap) {}

    void push(int val) {
      if (top == capacity - 1) throw std::runtime_error("Stack Overflow");
      data[++top] = val;
    }
    int pop() {
      if (top == -1) throw std::runtime_error("Stack Underflow");
      return data[top--];
    }
    int peek() const {
      if (top == -1) throw std::runtime_error("Stack Underflow");
      return data[top];
    }
    bool isEmpty() const { return top == -1; }
    bool isFull() const { return top == capacity - 1; }
  };
  \`\`\`
#### Monotonic Stack Pattern (Next Greater Element)
- **Monotonic Decreasing Stack**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`cpp
  std::vector<int> nextGreaterElements(const std::vector<int>& nums) {
    int n = nums.size();
    std::vector<int> result(n, -1);
    std::stack<int> st; // Stores indices
    for (int i = 0; i < n; i++) {
      // [KEY IDEA] Pop smaller elements as new larger element resolves their Next Greater Element:
      while (!st.empty() && [hl]nums[i] > nums[st.top()][/hl]) {
        int idx = [hl]st.top()[/hl]; st.pop();
        [hl]result[idx] = nums[i][/hl];
      }
      st.push(i);
    }
    return result;
  }
  \`\`\`
#### Balanced Parentheses Validation (LeetCode 20)
- **Stack Matching**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`cpp
  bool isValidParentheses(const std::string& s) {
    std::stack<char> st;
    for (char c : s) {
      if (c == '(') st.push(')');
      else if (c == '{') st.push('}');
      else if (c == '[') st.push(']');
      else {
        if (st.empty() || st.top() != c) return false;
        st.pop();
      }
    }
    return st.empty();
  }
  \`\`\`

### 5. Queue & Circular Ring Buffer Operations
#### FIFO Operational Discipline
- **First-In, First-Out**: Elements enqueue at rear, dequeue from front (\`std::queue\` / \`std::deque\`)
- **Standard Operations**: \`enqueue()\`, \`dequeue()\`, \`front()\`, \`isEmpty()\`
- **Core Cost**: $\\mathcal{O}(1)$ Time | $\\mathcal{O}(1)$ Space
#### Circular Queue (Ring Buffer using Array)
- **Modulo Arithmetic**: Eliminates linear shifting on dequeue via index wrap-around
  \`\`\`cpp
  class CircularQueue {
    std::vector<int> data;
    int frontIdx = 0, rearIdx = -1, size = 0, capacity;
  public:
    CircularQueue(int k) : data(k), capacity(k) {}

    bool enqueue(int val) {
      if (isFull()) return false;
      // [KEY IDEA] Modular wrap-around advances rear to index 0 without element shifting:
      rearIdx = [hl](rearIdx + 1) % capacity[/hl];
      data[rearIdx] = val;
      size++;
      return true;
    }
    int dequeue() {
      if (isEmpty()) return -1;
      int removed = data[frontIdx];
      // [KEY IDEA] Front pointer advances cyclically with zero memory movement overhead:
      frontIdx = [hl](frontIdx + 1) % capacity[/hl];
      size--;
      return removed;
    }
    int front() const { return isEmpty() ? -1 : data[frontIdx]; }
    bool isEmpty() const { return size == 0; }
    bool isFull() const { return size == capacity; }
  };
  \`\`\`
#### Linked-List Backed Queue
- **Two-Pointer Model (\`head\` & \`tail\`)**: $\\mathcal{O}(1)$ Enqueue & $\\mathcal{O}(1)$ Dequeue
  \`\`\`cpp
  class LinkedQueue {
    ListNode *head = nullptr, *tail = nullptr;
  public:
    void enqueue(int val) {
      ListNode* node = new ListNode(val);
      if (!tail) head = tail = node;
      else { tail->next = node; tail = node; }
    }
    int dequeue() {
      if (!head) throw std::runtime_error("Queue Empty");
      int val = head->val;
      ListNode* old = head;
      head = head->next;
      if (!head) tail = nullptr;
      delete old;
      return val;
    }
  };
  \`\`\`
#### Implement Queue using Stacks (LeetCode 232)
- **Two-Stack Model (\`in\` & \`out\`)**: Amortized $\\mathcal{O}(1)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`cpp
  class MyQueue {
    std::stack<int> in, out;
  public:
    void push(int x) { in.push(x); }
    int pop() { int v = peek(); out.pop(); return v; }
    int peek() {
      if (out.empty()) {
        while (!in.empty()) { out.push(in.top()); in.pop(); }
      }
      return out.top();
    }
    bool empty() const { return in.empty() && out.empty(); }
  };
  \`\`\`
#### Sliding Window Maximum via Monotonic Deque (LeetCode 239)
- **Decreasing Deque Maintenance**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`cpp
  std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    if (nums.empty() || k <= 0) return {};
    int n = nums.size();
    std::vector<int> result;
    std::deque<int> dq;
    for (int i = 0; i < n; i++) {
      while (!dq.empty() && dq.front() < i - k + 1) dq.pop_front();
      while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();
      dq.push_back(i);
      if (i >= k - 1) result.push_back(nums[dq.front()]);
    }
    return result;
  }
  \`\`\`

## 🟣 Part II: Non-Linear Data Structures

### 6. Binary Tree & Binary Search Tree (BST) Operations
#### Node Definition & Architecture
- **Hierarchical Non-Linear Structure**: Nodes link dynamically to \`left\` and \`right\` subtrees
- **Standard Node Model**:
  \`\`\`cpp
  struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    TreeNode(int val) : val(val) {}
    TreeNode(int val, TreeNode* l, TreeNode* r) : val(val), left(l), right(r) {}
  };
  \`\`\`
#### BST Search & Insertion
- **BST Invariant**: \`left->val < root->val < right->val\` for every subtree
- **Iterative BST Search**: $\\mathcal{O}(H)$ Time ($\\mathcal{O}(\\log N)$ balanced) | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  TreeNode* searchBST(TreeNode* root, int val) {
    while (root && root->val != val) {
      root = (val < root->val) ? root->left : root->right;
    }
    return root;
  }
  \`\`\`
- **Iterative BST Insertion**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`cpp
  TreeNode* insertBST(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    TreeNode* curr = root;
    while (true) {
      if (val < curr->val) {
        if (!curr->left) { curr->left = new TreeNode(val); break; }
        curr = curr->left;
      } else {
        if (!curr->right) { curr->right = new TreeNode(val); break; }
        curr = curr->right;
      }
    }
    return root;
  }
  \`\`\`
#### BST Deletion (The 3 Classic Cases - LeetCode 450)
- **Node Removal Algorithm**: $\\mathcal{O}(H)$ Time | $\\mathcal{O}(H)$ Call Stack Space
  - **Case 1 & 2**: Target has 0 or 1 child $\\rightarrow$ Return non-null child directly
  - **Case 3**: Target has 2 children $\\rightarrow$ Swap with Inorder Successor (min in right subtree)
  \`\`\`cpp
  TreeNode* deleteNode(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {
      if (!root->left) return root->right;
      if (!root->right) return root->left;
      // [KEY IDEA] Inorder successor (leftmost in right subtree) maintains BST ordering invariant:
      TreeNode* successor = root->right;
      while ([hl]successor->left[/hl]) successor = successor->left;
      [hl]root->val = successor->val[/hl];
      [hl]root->right = deleteNode(root->right, successor->val)[/hl];
    }
    return root;
  }
  \`\`\`
#### Validate BST (Upper & Lower Bound Invariant - LeetCode 98)
- **Strict Bound Verification**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Stack Space (\`long long\` avoids \`INT_MIN\`/\`INT_MAX\` overflow)
  \`\`\`cpp
  bool validateBST(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return validateBST(node->left, lo, node->val) && validateBST(node->right, node->val, hi);
  }
  bool isValidBST(TreeNode* root) { return validateBST(root, LLONG_MIN, LLONG_MAX); }
  \`\`\`
#### Tree Height, Diameter & Inversion (LeetCode 104, 543, 226)
- **Maximum Depth / Height**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`cpp
  int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
  }
  \`\`\`
- **Diameter of Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`cpp
  int heightHelper(TreeNode* node, int& maxDiameter) {
    if (!node) return 0;
    int lh = heightHelper(node->left, maxDiameter);
    int rh = heightHelper(node->right, maxDiameter);
    maxDiameter = std::max(maxDiameter, lh + rh);
    return 1 + std::max(lh, rh);
  }
  int diameterOfBinaryTree(TreeNode* root) {
    int maxDiameter = 0;
    heightHelper(root, maxDiameter);
    return maxDiameter;
  }
  \`\`\`
- **Invert / Mirror Binary Tree**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`cpp
  TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    std::swap(root->left, root->right);
    invertTree(root->left);
    invertTree(root->right);
    return root;
  }
  \`\`\`
#### Tree Traversals (BFS & LCA - LeetCode 102 & 236)
- **Level-Order BFS (Queue Based)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(W)$ Space
  \`\`\`cpp
  std::vector<std::vector<int>> levelOrder(TreeNode* root) {
    std::vector<std::vector<int>> result;
    if (!root) return result;
    std::queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
      int sz = q.size();
      std::vector<int> level;
      for (int i = 0; i < sz; i++) {
        TreeNode* node = q.front(); q.pop();
        level.push_back(node->val);
        if (node->left) q.push(node->left);
        if (node->right) q.push(node->right);
      }
      result.push_back(std::move(level));
    }
    return result;
  }
  \`\`\`
- **Lowest Common Ancestor (LCA)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(H)$ Space
  \`\`\`cpp
  TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    // [KEY IDEA] If p and q are found in opposite subtrees, current root is their LCA:
    if ([hl]left && right[/hl]) return [hl]root[/hl];
    return left ? left : right;
  }
  \`\`\`

### 7. Binary Heap & Priority Queue Operations
#### Complete Binary Tree Array Index Math
- Parent and child indices in contiguous memory:
  - \`parent(i) = (i - 1) / 2\`
  - \`leftChild(i) = 2 * i + 1\`
  - \`rightChild(i) = 2 * i + 2\`
#### Min-Heap Implementation from Scratch
- **Array-Backed Binary Heap**: $\\mathcal{O}(\\log N)$ Insert & Extract | $\\mathcal{O}(1)$ Peek
  \`\`\`cpp
  class MinHeap {
    std::vector<int> heap;
    // [KEY IDEA] Sift-down restores min-heap invariant by swapping root with smallest child:
    void siftDown(int i) {
      int n = heap.size(), smallest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && [hl]heap[l] < heap[smallest][/hl]) smallest = l;
      if (r < n && [hl]heap[r] < heap[smallest][/hl]) smallest = r;
      if (smallest != i) { [hl]std::swap(heap[i], heap[smallest]);[/hl] siftDown(smallest); }
    }
  public:
    void insert(int val) {
      heap.push_back(val);
      int curr = (int)heap.size() - 1;
      while (curr > 0 && heap[curr] < heap[(curr - 1) / 2]) {
        std::swap(heap[curr], heap[(curr - 1) / 2]);
        curr = (curr - 1) / 2;
      }
    }
    int extractMin() {
      if (heap.empty()) throw std::runtime_error("Heap empty");
      int minVal = heap[0];
      heap[0] = heap.back(); heap.pop_back();
      if (!heap.empty()) siftDown(0);
      return minVal;
    }
    int peek() const { return heap.empty() ? -1 : heap[0]; }
  };
  \`\`\`
#### Floyd's In-Place $\\mathcal{O}(N)$ Heapify
- **Bottom-Up Sift-Down**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ In-Place Space (\`std::make_heap\`)
  \`\`\`cpp
  void heapify(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = (n / 2) - 1; i >= 0; i--) {
      int curr = i;
      while (2 * curr + 1 < n) {
        int sm = curr, l = 2 * curr + 1, r = 2 * curr + 2;
        if (l < n && arr[l] < arr[sm]) sm = l;
        if (r < n && arr[r] < arr[sm]) sm = r;
        if (sm == curr) break;
        std::swap(arr[curr], arr[sm]);
        curr = sm;
      }
    }
  }
  \`\`\`
#### Top-K Pattern & \`std::priority_queue\` Mechanics (LeetCode 215 / 347)
- **Kth Largest via Fixed-Size Min-Heap**: $\\mathcal{O}(N \\log K)$ Time | $\\mathcal{O}(K)$ Space
  \`\`\`cpp
  int findKthLargest(const std::vector<int>& nums, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int num : nums) {
      minHeap.push(num);
      // [KEY IDEA] Maintaining min-heap of size K guarantees top is the K-th largest element:
      if ([hl](int)minHeap.size() > k[/hl]) [hl]minHeap.pop();[/hl]
    }
    return [hl]minHeap.top()[/hl];
  }
  \`\`\`
- **Max-Heap in C++ (Default)**:
  \`\`\`cpp
  // std::priority_queue<int> is a Max-Heap by default; use std::greater<int> for Min-Heap
  std::priority_queue<int> maxHeap;
  \`\`\`

### 8. Trie (Prefix Tree) Operations
#### Trie Node Architecture & Memory Layout
- **26-Way Fixed Branching**: \`TrieNode* children[26]\` for \`'a'\`–\`'z'\` (\`idx = c - 'a'\`)
- **Frequency Counters**: \`countPrefix\` and \`countEndsWith\` power Trie II autocomplete metrics
  \`\`\`cpp
  struct TrieNode {
    TrieNode* children[26] = {};
    bool isEnd = false;
    int countPrefix = 0;
    int countEndsWith = 0;
  };
  \`\`\`
#### Complete Standard Trie Implementation (LeetCode 208)
- **Deterministic Prefix Lookup**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`cpp
  class Trie {
    TrieNode* root = new TrieNode();
    TrieNode* findPrefix(const std::string& s) const {
      TrieNode* curr = root;
      for (char c : s) {
        int idx = c - 'a';
        if (!curr->children[idx]) return nullptr;
        curr = curr->children[idx];
      }
      return curr;
    }
  public:
    void insert(const std::string& word) {
      TrieNode* curr = root;
      for (char c : word) {
        int idx = c - 'a';
        if (!curr->children[idx]) curr->children[idx] = new TrieNode();
        curr = curr->children[idx];
      }
      curr->isEnd = true;
    }
    bool search(const std::string& word) const {
      TrieNode* n = findPrefix(word);
      return n && n->isEnd;
    }
    bool startsWith(const std::string& prefix) const { return findPrefix(prefix) != nullptr; }
  };
  \`\`\`
#### Word Deletion with Recursive Branch Pruning
- **Memory Cleanup & Node Pruning**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Call Stack Space
  \`\`\`cpp
  bool hasNoChildren(TrieNode* node) {
    for (TrieNode* child : node->children) if (child) return false;
    return true;
  }
  bool deleteHelper(TrieNode* curr, const std::string& word, int depth) {
    if (!curr) return false;
    if (depth == (int)word.size()) {
      if (!curr->isEnd) return false;
      curr->isEnd = false;
      return hasNoChildren(curr);
    }
    int idx = word[depth] - 'a';
    if (deleteHelper(curr->children[idx], word, depth + 1)) {
      delete curr->children[idx];
      curr->children[idx] = nullptr;
      return !curr->isEnd && hasNoChildren(curr);
    }
    return false;
  }
  \`\`\`
#### Trie II: Prefix & Word Frequency Counter (LeetCode 1804)
- **Prefix and Terminal Frequency Tracking**: $\\mathcal{O}(L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`cpp
  class TrieII {
    TrieNode* root = new TrieNode();
  public:
    void insert(const std::string& word) {
      TrieNode* curr = root;
      for (char c : word) {
        int idx = c - 'a';
        if (!curr->children[idx]) curr->children[idx] = new TrieNode();
        curr = curr->children[idx];
        curr->countPrefix++;
      }
      curr->countEndsWith++;
    }
    int countWordsEqualTo(const std::string& word) const {
      TrieNode* curr = root;
      for (char c : word) {
        curr = curr->children[c - 'a'];
        if (!curr) return 0;
      }
      return curr->countEndsWith;
    }
    int countWordsStartingWith(const std::string& prefix) const {
      TrieNode* curr = root;
      for (char c : prefix) {
        curr = curr->children[c - 'a'];
        if (!curr) return 0;
      }
      return curr->countPrefix;
    }
    void erase(const std::string& word) {
      if (countWordsEqualTo(word) == 0) return;
      TrieNode* curr = root;
      for (char c : word) {
        curr = curr->children[c - 'a'];
        curr->countPrefix--;
      }
      curr->countEndsWith--;
    }
  };
  \`\`\`
#### Wildcard Search with Dot '.' Pattern (LeetCode 211)
- **DFS Backtracking on Wildcards**: $\\mathcal{O}(26^K \\times L)$ worst-case | $\\mathcal{O}(L)$ Space
  \`\`\`cpp
  bool dfsWildcard(const std::string& word, int index, TrieNode* curr) {
    if (!curr) return false;
    if (index == (int)word.size()) return curr->isEnd;
    if (word[index] == '.') {
      for (int i = 0; i < 26; i++) {
        if (curr->children[i] && dfsWildcard(word, index + 1, curr->children[i])) return true;
      }
      return false;
    }
    return dfsWildcard(word, index + 1, curr->children[word[index] - 'a']);
  }
  \`\`\`

### 9. Graph Representations & Traversal Operations
#### Graph Representations: Adjacency List vs Matrix
- **Adjacency List (\`vector<vector<int>>\`)**: $\\mathcal{O}(V + E)$ Space | Standard for sparse graphs
- **Adjacency Matrix (\`vector<vector<int>>\` $V \\times V$)**: $\\mathcal{O}(V^2)$ Space | $\\mathcal{O}(1)$ edge lookup
  \`\`\`cpp
  std::vector<std::vector<int>> buildGraph(int n, const std::vector<std::vector<int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (const auto& e : edges) {
      adj[e[0]].push_back(e[1]); // Directed edge u -> v
      // adj[e[1]].push_back(e[0]); // Uncomment for undirected
    }
    return adj;
  }
  \`\`\`
#### Breadth-First Search (BFS - Shortest Path)
- **Queue-Based Traversal**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`cpp
  void bfs(int start, const std::vector<std::vector<int>>& adj, int n) {
    std::vector<bool> visited(n, false);
    std::queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
      int u = q.front(); q.pop();
      for (int v : adj[u]) {
        if (!visited[v]) { visited[v] = true; q.push(v); }
      }
    }
  }
  \`\`\`
#### Depth-First Search (DFS - Traversal & Cycle Detection)
- **3-Color Cycle Detection in Directed Graph**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`cpp
  bool dfsCycle(int u, const std::vector<std::vector<int>>& adj, std::vector<int>& state) {
    state[u] = 1; // Visiting
    for (int v : adj[u]) {
      if (state[v] == 1) return true; // Back-edge -> cycle detected!
      if (state[v] == 0 && dfsCycle(v, adj, state)) return true;
    }
    state[u] = 2; // Visited
    return false;
  }
  bool hasCycleDirected(int n, const std::vector<std::vector<int>>& adj) {
    std::vector<int> state(n, 0);
    for (int i = 0; i < n; i++) {
      if (state[i] == 0 && dfsCycle(i, adj, state)) return true;
    }
    return false;
  }
  \`\`\`
#### Topological Sort (Kahn's In-Degree Algorithm - LeetCode 207 / 210)
- **BFS In-Degree Reduction**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`cpp
  std::vector<int> topoSortKahn(int numNodes, const std::vector<std::vector<int>>& prerequisites) {
    std::vector<int> inDegree(numNodes, 0), order;
    std::vector<std::vector<int>> adj(numNodes);
    for (const auto& p : prerequisites) {
      adj[p[1]].push_back(p[0]);
      inDegree[p[0]]++;
    }
    std::queue<int> q;
    for (int i = 0; i < numNodes; i++) if (inDegree[i] == 0) q.push(i);
    while (!q.empty()) {
      int curr = q.front(); q.pop();
      order.push_back(curr);
      for (int nxt : adj[curr]) {
        if (--inDegree[nxt] == 0) q.push(nxt);
      }
    }
    return (int)order.size() == numNodes ? order : std::vector<int>{};
  }
  \`\`\`

### 10. Disjoint Set Union (Union-Find)
#### Disjoint Set Forest Architecture
- **Path Compression**: Flattens node-to-root pointers on lookup to achieve nearly $\\mathcal{O}(1)$ query time
- **Union by Rank**: Attaches shorter tree under taller root to bound tree depth
#### Production Union-Find Implementation (LeetCode 547 / 684)
- **Ackermann Inverse Amortized Time**: $\\mathcal{O}(\\alpha(N)) \\approx \\mathcal{O}(1)$ Time per operation
  \`\`\`cpp
  class UnionFind {
    std::vector<int> parent, rank;
  public:
    int count;
    UnionFind(int n) : parent(n), rank(n, 0), count(n) {
      std::iota(parent.begin(), parent.end(), 0);
    }
    int find(int i) {
      if (parent[i] != i) {
        // [KEY IDEA] Path compression collapses multi-level tree pointers directly to root:
        [hl]parent[i] = find(parent[i])[/hl];
      }
      return parent[i];
    }
    bool unite(int i, int j) {
      int rI = find(i), rJ = find(j);
      if ([hl]rI == rJ[/hl]) return false;
      // [KEY IDEA] Union by rank attaches smaller tree under taller tree root to bound height:
      if (rank[rI] < rank[rJ]) [hl]parent[rI] = rJ[/hl];
      else if (rank[rI] > rank[rJ]) [hl]parent[rJ] = rI[/hl];
      else { [hl]parent[rJ] = rI[/hl]; rank[rI]++; }
      count--;
      return true;
    }
  };
  \`\`\`

### 11. Range Query Trees (Segment Tree & Fenwick Tree)
#### Segment Tree (Build, Point Update, Range Sum Query - LeetCode 307)
- **Interval Binary Representation**: $\\mathcal{O}(N)$ Build | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Query
  \`\`\`cpp
  class SegmentTree {
    std::vector<int> tree;
    int n;
    void build(const std::vector<int>& nums, int node, int start, int end) {
      if (start == end) { tree[node] = nums[start]; return; }
      int mid = start + (end - start) / 2;
      build(nums, 2 * node + 1, start, mid);
      build(nums, 2 * node + 2, mid + 1, end);
      tree[node] = tree[2 * node + 1] + tree[2 * node + 2];
    }
    void update(int node, int start, int end, int idx, int val) {
      if (start == end) { tree[node] = val; return; }
      int mid = start + (end - start) / 2;
      if (idx <= mid) update(2 * node + 1, start, mid, idx, val);
      else update(2 * node + 2, mid + 1, end, idx, val);
      tree[node] = tree[2 * node + 1] + tree[2 * node + 2];
    }
    int query(int node, int start, int end, int l, int r) const {
      if (r < start || end < l) return 0;
      if (l <= start && end <= r) return tree[node];
      int mid = start + (end - start) / 2;
      return query(2 * node + 1, start, mid, l, r) + query(2 * node + 2, mid + 1, end, l, r);
    }
  public:
    SegmentTree(const std::vector<int>& nums) : n(nums.size()), tree(4 * nums.size(), 0) {
      if (n > 0) build(nums, 0, 0, n - 1);
    }
    void update(int index, int val) { update(0, 0, n - 1, index, val); }
    int query(int left, int right) const { return query(0, 0, n - 1, left, right); }
  };
  \`\`\`
#### Binary Indexed Tree / Fenwick Tree (Bit Manipulation LSB)
- **Least Significant Bit (LSB) Mechanics**: $\\mathcal{O}(N)$ Space | $\\mathcal{O}(\\log N)$ Update | $\\mathcal{O}(\\log N)$ Range Query
  - \`LSB(x) = x & (-x)\`
  - \`add(i, delta)\`: Cascade upward (\`idx += idx & -idx\`)
  - \`query(i)\`: Accumulate downward (\`idx -= idx & -idx\`)
  \`\`\`cpp
  class FenwickTree {
    std::vector<int> bit;
    int n;
  public:
    FenwickTree(int n) : bit(n + 1, 0), n(n) {}
    void add(int i, int delta) {
      // [KEY IDEA] Adding LSB cascades update upward to all covering parent intervals:
      for (int idx = i + 1; idx <= n; [hl]idx += (idx & -idx)[/hl]) {
        [hl]bit[idx] += delta[/hl];
      }
    }
    int query(int i) const {
      int sum = 0;
      // [KEY IDEA] Subtracting LSB traverses downward accumulating prefix sum in O(log N):
      for (int idx = i + 1; idx > 0; [hl]idx -= (idx & -idx)[/hl]) {
        [hl]sum += bit[idx][/hl];
      }
      return sum;
    }
    int rangeQuery(int left, int right) const {
      return query(right) - (left > 0 ? query(left - 1) : 0);
    }
  };
  \`\`\`
`;
