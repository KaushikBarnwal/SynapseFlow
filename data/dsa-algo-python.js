// Auto-generated from subjects/dsa-algo-python-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-algo-python'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 440
---

# ⚡ Algorithm Design & Problem-Solving Patterns in Python

## 1. Two Pointers, Sliding Window & Prefix Sums
### Opposite-Direction Two Pointers (Inward Convergence)
- **Convergence Principle**: Pointers initialize at boundaries (\`0\` and \`N - 1\`), converging inward based on monotonic conditions
- **Two Sum II - Input Array Is Sorted (LeetCode 167)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def two_sum_sorted(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
      s = numbers[left] + numbers[right]
      # [KEY IDEA] Inward convergence based on target comparison:
      if s == target: return [left + 1, right + 1]  # 1-based index
      elif s < target: [hl]left += 1[/hl]  # Need larger sum
      else: [hl]right -= 1[/hl]            # Need smaller sum
    return [-1, -1]
  \`\`\`
- **Container With Most Water (LeetCode 11)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def max_area(height):
    left, right, max_water = 0, len(height) - 1, 0
    while left < right:
      h = min(height[left], height[right])
      max_water = max(max_water, h * (right - left))
      # [KEY IDEA] Greedy bottleneck elimination: always advance the shorter pillar:
      if height[left] < height[right]: [hl]left += 1[/hl]
      else: [hl]right -= 1[/hl]
    return max_water
  \`\`\`
- **3-Sum Problem (LeetCode 15)**: $\\mathcal{O}(N^2)$ Time | $\\mathcal{O}(1)$ Extra Space
  \`\`\`python
  def three_sum(nums):
    nums.sort()
    result, n = [], len(nums)
    for i in range(n - 2):
      if nums[i] > 0: break  # Cannot sum to 0 if smallest > 0
      # [KEY IDEA] Skip duplicate anchor to prevent identical triplets:
      if i > 0 and nums[i] == nums[i - 1]: continue
      left, right = i + 1, n - 1
      while left < right:
        s = nums[i] + nums[left] + nums[right]
        if s == 0:
          result.append([nums[i], nums[left], nums[right]])
          # [KEY IDEA] Skip duplicate inner pairs:
          while left < right and nums[left] == nums[left + 1]: left += 1
          while left < right and nums[right] == nums[right - 1]: right -= 1
          left += 1; right -= 1
        elif s < 0: left += 1
        else: right -= 1
    return result
  \`\`\`
- **Valid Palindrome with Alphanumeric Filtering (LeetCode 125)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
      # [KEY IDEA] Skip non-alphanumeric chars dynamically:
      while left < right and not s[left].isalnum(): left += 1
      while left < right and not s[right].isalnum(): right -= 1
      if s[left].lower() != s[right].lower(): return False
      left += 1; right -= 1
    return True
  \`\`\`
### Same-Direction Fast & Slow Pointers (Runner Pattern)
- **In-Place Array Deduplication (LeetCode 26)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def remove_duplicates(nums):
    if not nums: return 0
    slow = 0
    for fast in range(1, len(nums)):
      # [KEY IDEA] Fast runner writes to slow pointer only on distinct element discovery:
      if nums[fast] != nums[slow]:
        slow += 1
        nums[slow] = nums[fast]
    return slow + 1
  \`\`\`
### Fixed & Dynamic Sliding Window
- **Fixed-Size Sliding Window**: Max sum subarray of size $K$: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def max_subarray_sum_fixed(nums, k):
    window_sum, max_sum = 0, float('-inf')
    for i, val in enumerate(nums):
      window_sum += val
      if i >= k - 1:
        max_sum = max(max_sum, window_sum)
        # [KEY IDEA] Discard leftmost element as window slides:
        window_sum -= [hl]nums[i - k + 1][/hl]
    return max_sum
  \`\`\`
- **Dynamic Variable Window (LeetCode 3 - Longest Substring Without Repeating)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(\\min(N, M))$ Space
  \`\`\`python
  def length_of_longest_substring(s):
    last_index, max_len, left = {}, 0, 0
    for right, c in enumerate(s):
      # [KEY IDEA] Jump left pointer past previous occurrence of duplicate:
      if c in last_index and last_index[c] >= left:
        left = [hl]last_index[c] + 1[/hl]
      last_index[c] = right
      max_len = max(max_len, right - left + 1)
    return max_len
  \`\`\`
- **Minimum Size Subarray Sum (LeetCode 209)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def min_sub_array_len(target, nums):
    left, s, min_len = 0, 0, float('inf')
    for right, val in enumerate(nums):
      s += val
      # [KEY IDEA] Shrink window from left while target sum is satisfied:
      while s >= target:
        min_len = min(min_len, right - left + 1)
        s -= [hl]nums[left][/hl]
        left += 1
    return 0 if min_len == float('inf') else min_len
  \`\`\`
### Prefix Sums & Difference Arrays
- **Subarray Sum Equals K (LeetCode 560)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  from collections import defaultdict

  def subarray_sum(nums, k):
    count, prefix_sum = 0, 0
    freq = defaultdict(int, {0: 1})
    for num in nums:
      prefix_sum += num
      # [KEY IDEA] If (prefix_sum - k) seen before, a valid subarray exists:
      count += freq[[hl]prefix_sum - k[/hl]]
      freq[prefix_sum] += 1
    return count
  \`\`\`
- **2D Matrix Range Sum Query (LeetCode 304 - Inclusion-Exclusion)**: $\\mathcal{O}(1)$ Query | $\\mathcal{O}(M \\times N)$ Space
  \`\`\`python
  class NumMatrix:
    def __init__(self, matrix):
      m, n = len(matrix), len(matrix[0]) if matrix else 0
      self.p = [[0] * (n + 1) for _ in range(m + 1)]
      for r in range(m):
        for c in range(n):
          self.p[r + 1][c + 1] = matrix[r][c] + self.p[r][c + 1] + self.p[r + 1][c] - self.p[r][c]

    # [KEY IDEA] 2D Inclusion-Exclusion formula for O(1) rectangular query:
    def sum_region(self, r1, c1, r2, c2):
      return self.p[r2 + 1][c2 + 1] - self.p[r1][c2 + 1] - self.p[r2 + 1][c1] + self.p[r1][c1]
  \`\`\`
- **Difference Array (Range Updates in $\\mathcal{O}(1)$)**: $\\mathcal{O}(N + Q)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  class DifferenceArray:
    def __init__(self, nums):
      self.diff = [nums[0]] + [nums[i] - nums[i - 1] for i in range(1, len(nums))]

    # [KEY IDEA] O(1) boundary updates: add at L, subtract at R + 1:
    def update(self, i, j, val):
      self.diff[i] += val
      if j + 1 < len(self.diff): self.diff[j + 1] -= val

    def result(self):
      res = [self.diff[0]]
      for i in range(1, len(self.diff)): res.append(res[-1] + self.diff[i])
      return res
  \`\`\`

## 2. Searching, Sorting & Divide-and-Conquer
### Binary Search on Monotonic Predicates (Search on Answer)
- **Universal Predicate Framework**: Map candidate space to $[\\text{low}, \\text{high}]$ and binary search for boundary
- **Capacity To Ship Packages Within D Days (LeetCode 1011)**: $\\mathcal{O}(N \\log(\\sum W))$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def ship_within_days(weights, days):
    def can_ship(cap):
      needed, load = 1, 0
      for w in weights:
        if load + w > cap:
          needed += 1; load = 0
        load += w
      return needed <= days

    low, high = max(weights), sum(weights)
    ans = high
    while low <= high:
      mid = low + ((high - low) >> 1)
      # [KEY IDEA] Feasible mid found: record answer and try smaller capacity:
      if can_ship(mid):
        [hl]ans = mid; high = mid - 1[/hl]
      else:
        [hl]low = mid + 1[/hl]
    return ans
  \`\`\`
- **Koko Eating Bananas (LeetCode 875)**: $\\mathcal{O}(N \\log(\\max P))$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def min_eating_speed(piles, h):
    low, high = 1, max(piles)
    speed = high
    while low <= high:
      mid = low + ((high - low) >> 1)
      # [KEY IDEA] Ceil division for eating speed hours: (p + mid - 1) // mid:
      total_hours = sum((p + mid - 1) // mid for p in piles)
      if total_hours <= h:
        speed = mid; high = mid - 1
      else:
        low = mid + 1
    return speed
  \`\`\`
### Divide and Conquer: MergeSort & 3-Way QuickSort
- **Merge Sort (Stable Sorting)**: $\\mathcal{O}(N \\log N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def merge_sort(arr, l=0, r=None):
    if r is None: r = len(arr) - 1
    if l >= r: return
    mid = l + ((r - l) >> 1)
    merge_sort(arr, l, mid)
    merge_sort(arr, mid + 1, r)
    # [KEY IDEA] Merge two sorted halves; stable comparison retains original order:
    temp, i, j = [], l, mid + 1
    while i <= mid and j <= r:
      if arr[i] <= arr[j]: temp.append(arr[i]); i += 1
      else: temp.append(arr[j]); j += 1
    temp.extend(arr[i:mid + 1]); temp.extend(arr[j:r + 1])
    arr[l:r + 1] = temp
  \`\`\`
- **QuickSort with 3-Way Dutch National Flag Partitioning**: $\\mathcal{O}(N \\log N)$ Avg Time | $\\mathcal{O}(\\log N)$ Stack Space
  \`\`\`python
  def quick_sort_3way(arr, l=0, r=None):
    if r is None: r = len(arr) - 1
    if l >= r: return
    lt, gt, i, pivot = l, r, l + 1, arr[l]
    # [KEY IDEA] 3-Way Dutch National Flag: partition into < pivot, == pivot, > pivot:
    while i <= gt:
      if arr[i] < pivot: arr[lt], arr[i] = arr[i], arr[lt]; lt += 1; i += 1
      elif arr[i] > pivot: arr[i], arr[gt] = arr[gt], arr[i]; gt -= 1
      else: i += 1
    quick_sort_3way(arr, l, lt - 1)
    quick_sort_3way(arr, gt + 1, r)
  \`\`\`
- **Quickselect (K-th Largest Element - LeetCode 215)**: Average $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def find_kth_largest_quickselect(nums, k):
    target, left, right = len(nums) - k, 0, len(nums) - 1
    while left <= right:
      pivot, p_idx = nums[right], left
      for i in range(left, right):
        if nums[i] <= pivot:
          nums[i], nums[p_idx] = nums[p_idx], nums[i]
          p_idx += 1
      nums[p_idx], nums[right] = nums[right], nums[p_idx]
      # [KEY IDEA] Quickselect: only recurse into partition containing target rank:
      if p_idx == target: return nums[p_idx]
      elif p_idx < target: left = p_idx + 1
      else: right = p_idx - 1
    return -1
  \`\`\`
### Non-Comparison Sorting: Counting & Radix Sort
- **Counting Sort**: $\\mathcal{O}(N + K)$ Time | $\\mathcal{O}(K)$ Space ($K$ = value range)
  \`\`\`python
  def counting_sort(arr, min_v, max_v):
    rng = max_v - min_v + 1
    count = [0] * rng
    # [KEY IDEA] Shift values by min_v offset to handle non-zero based integers:
    for x in arr: count[x - min_v] += 1
    idx = 0
    for i, c in enumerate(count):
      for _ in range(c):
        arr[idx] = i + min_v; idx += 1
  \`\`\`
- **Radix Sort (LSD for Non-Negative Integers)**: $\\mathcal{O}(D \\times (N + B))$ Time | $\\mathcal{O}(N + B)$ Space
  \`\`\`python
  def radix_sort(arr):
    if not arr: return
    mx, exp = max(arr), 1
    while mx // exp > 0:
      output, count = [0] * len(arr), [0] * 10
      for x in arr: count[(x // exp) % 10] += 1
      for i in range(1, 10): count[i] += count[i - 1]
      for i in range(len(arr) - 1, -1, -1):
        # [KEY IDEA] Stable LSD sorting by digit bucket: (arr[i] // exp) % 10:
        d = (arr[i] // exp) % 10
        count[d] -= 1
        output[count[d]] = arr[i]
      arr[:] = output
      exp *= 10
  \`\`\`

## 3. Recursion & Backtracking Mastery
### The Universal Backtracking Framework
- **State Machine Lifecycle**:
  - \`1. Base Case\`: Target state reached $\\rightarrow$ clone/record solution (\`path[:]\`)
  - \`2. Explore Choices\`: Loop through candidates
  - \`3. Choose & Prune\`: Apply candidate + validate constraints
  - \`4. Recurse\`: Move to next depth level
  - \`5. Unchoose (Backtrack)\`: Revert state to restore caller context
### Subsets & Combinations (LeetCode 78, 90, 39)
- **Subsets with Duplicates (LeetCode 90)**: $\\mathcal{O}(2^N)$ Time | $\\mathcal{O}(N)$ Stack Space
  \`\`\`python
  def subsets_with_dup(nums):
    nums.sort()
    res = []
    def backtrack(start, path):
      res.append(path[:])
      for i in range(start, len(nums)):
        # [KEY IDEA] Skip duplicate choices at the same recursion depth:
        if i > start and nums[i] == nums[i - 1]: continue
        path.append(nums[i])          # 1. Choose
        backtrack(i + 1, path)        # 2. Recurse
        path.pop()                    # 3. Unchoose (Backtrack)
    backtrack(0, [])
    return res
  \`\`\`
- **Combination Sum (Unlimited Reuse - LeetCode 39)**: $\\mathcal{O}(2^{\\text{target}})$ Time | $\\mathcal{O}(\\frac{\\text{target}}{\\min})$ Space
  \`\`\`python
  def combination_sum(candidates, target):
    candidates.sort()
    res = []
    def backtrack(start, remain, path):
      if remain == 0: res.append(path[:]); return
      for i in range(start, len(candidates)):
        if candidates[i] > remain: break
        path.append(candidates[i])
        # [KEY IDEA] Pass 'i' instead of 'i + 1' to allow unlimited reuse of candidate:
        backtrack(i, remain - candidates[i], path)
        path.pop()
    backtrack(0, target, [])
    return res
  \`\`\`
### Permutations (LeetCode 46)
- **Permutations with Boolean Used Array**: $\\mathcal{O}(N! \\times N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def permute(nums):
    res, used = [], [False] * len(nums)
    def backtrack(path):
      if len(path) == len(nums): res.append(path[:]); return
      for i, val in enumerate(nums):
        if used[i]: continue
        # [KEY IDEA] Boolean array tracks visited elements in current path:
        used[i] = True; path.append(val)
        backtrack(path)
        used[i] = False; path.pop()
    backtrack([])
    return res
  \`\`\`
### 2D Grid & Constraint Backtracking: Word Search, N-Queens, Sudoku
- **Word Search in 2D Board (LeetCode 79)**: $\\mathcal{O}(M \\times N \\times 3^L)$ Time | $\\mathcal{O}(L)$ Space
  \`\`\`python
  def exist(board, word):
    m, n = len(board), len(board[0])
    def dfs(r, c, idx):
      if idx == len(word): return True
      if r < 0 or r >= m or c < 0 or c >= n or board[r][c] != word[idx]: return False
      temp = board[r][c]
      # [KEY IDEA] In-place grid marking and state restoration (Backtrack):
      board[r][c] = '#'
      found = dfs(r+1, c, idx+1) or dfs(r-1, c, idx+1) or dfs(r, c+1, idx+1) or dfs(r, c-1, idx+1)
      board[r][c] = temp
      return found
    return any(dfs(r, c, 0) for r in range(m) for c in range(n))
  \`\`\`
- **N-Queens Solver (LeetCode 51)**: $\\mathcal{O}(N!)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def solve_n_queens(n):
    cols, d1, d2, res = set(), set(), set(), []
    board = [['.'] * n for _ in range(n)]
    def backtrack(r):
      if r == n: res.append([''.join(row) for row in board]); return
      for c in range(n):
        # [KEY IDEA] 3-way conflict check: column, diagonal (r-c), anti-diagonal (r+c):
        if c in cols or [hl](r - c) in d1 or (r + c) in d2[/hl]: continue
        board[r][c] = 'Q'; cols.add(c); d1.add(r - c); d2.add(r + c)
        backtrack(r + 1)
        board[r][c] = '.'; cols.remove(c); d1.remove(r - c); d2.remove(r + c)
    backtrack(0)
    return res
  \`\`\`
- **Sudoku Solver (LeetCode 37)**: $\\mathcal{O}(9^M)$ Time ($M$ = empty cells) | $\\mathcal{O}(1)$ Extra Space
  \`\`\`python
  def solve_sudoku(board):
    def is_valid(r, c, val):
      for i in range(9):
        if board[r][i] == val or board[i][c] == val: return False
        # [KEY IDEA] Validate 3x3 sub-box index mapping: 3*(r//3) + i//3, 3*(c//3) + i%3:
        if board[3 * (r // 3) + i // 3][3 * (c // 3) + i % 3] == val: return False
      return True

    for r in range(9):
      for c in range(9):
        if board[r][c] == '.':
          for ch in '123456789':
            if is_valid(r, c, ch):
              board[r][c] = ch
              if solve_sudoku(board): return True
              board[r][c] = '.'
          return False
    return True
  \`\`\`

## 4. Graph Traversals, Shortest Paths & Spanning Trees
### Graph Flood Fill, BFS & 0-1 BFS
- **Connected Components via Grid DFS (LeetCode 200)**: $\\mathcal{O}(M \\times N)$ Time | $\\mathcal{O}(M \\times N)$ Space
  \`\`\`python
  def num_islands(grid):
    if not grid: return 0
    m, n, islands = len(grid), len(grid[0]), 0
    def sink(r, c):
      if r < 0 or r >= m or c < 0 or c >= n or grid[r][c] != '1': return
      grid[r][c] = '0'  # Sink island in-place
      sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)
    for r in range(m):
      for c in range(n):
        if grid[r][c] == '1': islands += 1; sink(r, c)
    return islands
  \`\`\`
- **0-1 BFS via \`collections.deque\`**: Shortest path on binary weights: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  from collections import deque

  def zero_one_bfs(n, adj, src, dest):
    dist = [float('inf')] * n
    dist[src] = 0
    dq = deque([src])
    while dq:
      u = dq.popleft()
      if u == dest: return dist[dest]
      for v, wt in adj[u]:
        if dist[u] + wt < dist[v]:
          dist[v] = dist[u] + wt
          # [KEY IDEA] 0-weight edges pushed to FRONT, 1-weight edges pushed to BACK:
          if wt == 0: [hl]dq.appendleft(v)[/hl]
          else: [hl]dq.append(v)[/hl]
    return -1
  \`\`\`
### Topological Sorting & Dependency Graphs
- **Kahn's BFS In-Degree Algorithm (LeetCode 207 - Course Schedule)**: $\\mathcal{O}(V + E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def can_finish_courses(num_courses, prerequisites):
    in_degree = [0] * num_courses
    adj = [[] for _ in range(num_courses)]
    for dest, src in prerequisites:
      adj[src].append(dest)
      in_degree[dest] += 1
    q = deque([i for i in range(num_courses) if in_degree[i] == 0])
    resolved = 0
    while q:
      u = q.popleft()
      resolved += 1
      for v in adj[u]:
        # [KEY IDEA] Push to queue only when in-degree reaches ZERO:
        in_degree[v] -= 1
        if in_degree[v] == 0: q.append(v)
    return resolved == num_courses
  \`\`\`
### Shortest Path Algorithms: Dijkstra, Bellman-Ford, Floyd-Warshall
- **Dijkstra's Single-Source Shortest Path (LeetCode 743)**: $\\mathcal{O}((V + E) \\log V)$ Time | $\\mathcal{O}(V + E)$ Space
  \`\`\`python
  import heapq

  def network_delay_time(times, n, k):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times: adj[u].append((v, w))
    dist = [float('inf')] * (n + 1)
    dist[k] = 0
    pq = [(0, k)]
    while pq:
      d, u = heapq.heappop(pq)
      if d > dist[u]: continue
      for v, wt in adj[u]:
        # [KEY IDEA] Edge relaxation: update dist and push shorter candidate to Min-Heap:
        if d + wt < dist[v]:
          dist[v] = [hl]d + wt[/hl]
          heapq.heappush(pq, ([hl]dist[v][/hl], v))
    ans = max(dist[1:])
    return -1 if ans == float('inf') else ans
  \`\`\`
- **Bellman-Ford (Negative Weights & Cycle Detection)**: $\\mathcal{O}(V \\cdot E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def bellman_ford(n, edges, src):
    dist = [float('inf')] * n
    dist[src] = 0
    for _ in range(n - 1):
      for u, v, wt in edges:
        if dist[u] != float('inf') and dist[u] + wt < dist[v]:
          dist[v] = dist[u] + wt
    # [KEY IDEA] V-th relaxation cycle check: if any dist decreases, negative cycle exists:
    for u, v, wt in edges:
      if dist[u] != float('inf') and dist[u] + wt < dist[v]:
        raise RuntimeError("Negative cycle detected")
    return dist
  \`\`\`
- **Floyd-Warshall All-Pairs Shortest Path**: $\\mathcal{O}(V^3)$ Time | $\\mathcal{O}(V^2)$ Space
  \`\`\`python
  def floyd_warshall(dist, n):
    # [KEY IDEA] Intermediate vertex 'k' loop must be outermost:
    for k in range(n):
      for i in range(n):
        for j in range(n):
          dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
  \`\`\`
### Minimum Spanning Trees (MST): Kruskal & Prim's
- **Kruskal's Algorithm with DSU**: $\\mathcal{O}(E \\log E)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def kruskal_mst(n, edges):
    edges.sort(key=lambda e: e[2])
    parent = list(range(n))
    def find(i):
      if parent[i] != i: parent[i] = find(parent[i])
      return parent[i]

    total, count = 0, 0
    for u, v, wt in edges:
      ru, rv = find(u), find(v)
      # [KEY IDEA] Cycle prevention: union only if endpoints have different DSU roots:
      if ru != rv:
        parent[ru] = rv; total += wt; count += 1
        if count == n - 1: break
    return total if count == n - 1 else -1
  \`\`\`
- **Prim's Algorithm with \`heapq\`**: $\\mathcal{O}(E \\log V)$ Time | $\\mathcal{O}(V)$ Space
  \`\`\`python
  def prim_mst(n, adj):
    in_mst, pq = [False] * n, [(0, 0)]
    total = count = 0
    while pq and count < n:
      wt, u = heapq.heappop(pq)
      # [KEY IDEA] Greedy vertex expansion: mark visited and push non-MST neighbor edges:
      if in_mst[u]: continue
      in_mst[u] = True; total += wt; count += 1
      for v, edge_wt in adj[u]:
        if not in_mst[v]: heapq.heappush(pq, (edge_wt, v))
    return total if count == n else -1
  \`\`\`

## 5. Dynamic Programming (DP) Mastery
### The 5-Step DP Formulation Engine
- **Framework Checklist**:
  - \`1. State Definition\`: What does \`dp[i]\` or \`dp[i][j]\` represent mathematically?
  - \`2. Recurrence Relation\`: Transition from subproblems to current state
  - \`3. Base Cases\`: Smallest solvable inputs
  - \`4. Direction of Computation\`: Ensure subproblems are solved before dependent states
  - \`5. Space Optimization\`: Can $\\mathcal{O}(N)$ reduce to $\\mathcal{O}(1)$ by retaining only previous states? (\`@functools.lru_cache(None)\` for top-down memoization!)
### 1D Dynamic Programming: House Robber, Coin Change, LIS
- **House Robber (LeetCode 198)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def rob(nums):
    prev1 = prev2 = 0  # prev1 = dp[i-1], prev2 = dp[i-2]
    for num in nums:
      # [KEY IDEA] Space optimization: only track dp[i-1] and dp[i-2]:
      prev2, prev1 = prev1, max(prev1, prev2 + num)
    return prev1
  \`\`\`
- **Coin Change (Fewest Coins - LeetCode 322)**: $\\mathcal{O}(\\text{amount} \\times N)$ Time | $\\mathcal{O}(\\text{amount})$ Space
  \`\`\`python
  def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
      for coin in coins:
        # [KEY IDEA] Unbounded state transition: 1 + min coins for remaining amount:
        if i >= coin: dp[i] = min(dp[i], 1 + dp[i - coin])
    return -1 if dp[amount] > amount else dp[amount]
  \`\`\`
- **Longest Increasing Subsequence (LIS - LeetCode 300 via Patience Sort)**: $\\mathcal{O}(N \\log N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  from bisect import bisect_left

  def length_of_lis(nums):
    tails = []
    for x in nums:
      # [KEY IDEA] Binary search on tails array for smallest tail >= x (Patience Sort):
      idx = [hl]bisect_left(tails, x)[/hl]
      if idx == len(tails): tails.append(x)
      else: tails[idx] = x
    return len(tails)
  \`\`\`
### 2D Grid DP: Unique Paths & Minimum Path Sum
- **Unique Paths (LeetCode 62)**: $\\mathcal{O}(M \\times N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
      # [KEY IDEA] 1D row rolling array: dp[c] accumulates top + left:
      for c in range(1, n): dp[c] += dp[c - 1]
    return dp[-1]
  \`\`\`
- **Minimum Path Sum (LeetCode 64)**: $\\mathcal{O}(M \\times N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    dp = [0] * n
    dp[0] = grid[0][0]
    for c in range(1, n): dp[c] = dp[c - 1] + grid[0][c]
    for r in range(1, m):
      dp[0] += grid[r][0]
      for c in range(1, n):
        # [KEY IDEA] Choose minimum between top and left incoming paths:
        dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]
    return dp[-1]
  \`\`\`
### Knapsack Patterns: 0/1 vs Unbounded
- **0/1 Knapsack (Partition Equal Subset Sum - LeetCode 416)**: $\\mathcal{O}(N \\times \\text{target})$ Time | $\\mathcal{O}(\\text{target})$ Space
  \`\`\`python
  def can_partition(nums):
    total = sum(nums)
    if total & 1: return False
    target = total // 2
    dp = [True] + [False] * target
    for num in nums:
      # [KEY IDEA] 0/1 Knapsack: REVERSE iteration (target down to num) prevents reuse:
      for j in range(target, num - 1, -1):
        dp[j] = dp[j] or dp[j - num]
    return dp[target]
  \`\`\`
- **Unbounded Knapsack (Coin Change II - LeetCode 518)**: $\\mathcal{O}(N \\times \\text{amount})$ Time | $\\mathcal{O}(\\text{amount})$ Space
  \`\`\`python
  def change(amount, coins):
    dp = [1] + [0] * amount
    for coin in coins:
      # [KEY IDEA] Unbounded Knapsack: FORWARD iteration (coin up to amount) enables reuse:
      for j in range(coin, amount + 1):
        dp[j] += dp[j - coin]
    return dp[amount]
  \`\`\`
### String DP: Longest Common Subsequence & Edit Distance
- **Longest Common Subsequence (LCS - LeetCode 1143)**: $\\mathcal{O}(M \\times N)$ Time | $\\mathcal{O}(M \\times N)$ Space
  \`\`\`python
  def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
      for j in range(1, n + 1):
        # [KEY IDEA] If characters match, extend diagonal; else take max of subproblems:
        if text1[i - 1] == text2[j - 1]: dp[i][j] = 1 + dp[i - 1][j - 1]
        else: dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
  \`\`\`
- **Edit Distance / Levenshtein (LeetCode 72)**: $\\mathcal{O}(M \\times N)$ Time | $\\mathcal{O}(M \\times N)$ Space
  \`\`\`python
  def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
      for j in range(1, n + 1):
        # [KEY IDEA] If match: no cost; else take 1 + min(replace, delete, insert):
        if word1[i - 1] == word2[j - 1]: dp[i][j] = dp[i - 1][j - 1]
        else: dp[i][j] = 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
  \`\`\`
### Advanced DP Paradigms: State Machine & Interval DP
- **State Machine DP: Stock with Cooldown (LeetCode 309)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def max_profit_cooldown(prices):
    if len(prices) <= 1: return 0
    hold, sold, rest = -prices[0], 0, 0
    for p in prices[1:]:
      prev_sold = sold
      # [KEY IDEA] Tri-state machine with mandatory 1-day rest after sell:
      sold = hold + p
      hold = max(hold, rest - p)
      rest = max(rest, prev_sold)
    return max(sold, rest)
  \`\`\`
- **Interval DP: Burst Balloons (LeetCode 312)**: $\\mathcal{O}(N^3)$ Time | $\\mathcal{O}(N^2)$ Space
  \`\`\`python
  def max_coins(nums):
    arr = [1] + nums + [1]
    n = len(nums)
    dp = [[0] * (n + 2) for _ in range(n + 2)]
    for length in range(1, n + 1):
      for l in range(1, n - length + 2):
        r = l + length - 1
        for k in range(l, r + 1):
          # [KEY IDEA] Interval DP: 'k' is chosen as the LAST balloon to burst in [l, r]:
          coins = arr[l - 1] * arr[k] * arr[r + 1] + dp[l][k - 1] + dp[k + 1][r]
          dp[l][r] = max(dp[l][r], coins)
    return dp[1][n]
  \`\`\`

## 6. Bit Manipulation & Number Theory Math
### Bitwise Hacks & Idioms
- **Brian Kernighan's Algorithm (Number of 1 Bits - LeetCode 191)**: $\\mathcal{O}(\\text{set bits})$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def hamming_weight(n):
    count = 0
    while n:
      # [KEY IDEA] n & (n - 1) clears the lowest set bit in O(1):
      n &= (n - 1)
      count += 1
    return count
  \`\`\`
- **Single Number via XOR Cancellation (LeetCode 136)**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def single_number(nums):
    unique = 0
    for num in nums:
      # [KEY IDEA] XOR cancellation: x ^ x = 0 leaves only the unique element:
      unique ^= num
    return unique
  \`\`\`
- **Subset Generation via Bitmasking**: $\\mathcal{O}(2^N \\times N)$ Time | $\\mathcal{O}(1)$ Extra Space
  \`\`\`python
  def subsets_bitmask(nums):
    n = len(nums)
    # [KEY IDEA] Test if i-th bit is set to include element in current subset:
    return [[nums[i] for i in range(n) if (mask & (1 << i))] for mask in range(1 << n)]
  \`\`\`
### Number Theory & Prime Mathematics
- **Euclidean GCD & Overflow-Safe LCM**: $\\mathcal{O}(\\log(\\min(A, B)))$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def gcd(a, b):
    while b:
      a, b = b, a % b
    return a

  def lcm(a, b):
    if a == 0 or b == 0: return 0
    # [KEY IDEA] Divide first by GCD before multiplying:
    return (a // gcd(a, b)) * b
  \`\`\`
- **Sieve of Eratosthenes (Count Primes - LeetCode 204)**: $\\mathcal{O}(N \\log(\\log N))$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def count_primes(n):
    if n <= 2: return 0
    prime = [True] * n
    prime[0] = prime[1] = False
    for i in range(2, int(n ** 0.5) + 1):
      if prime[i]:
        # [KEY IDEA] Start marking multiples from i * i up to n:
        [hl]prime[i * i : n : i][/hl] = [False] * len(range(i * i, n, i))
    return sum(prime)
  \`\`\`
- **Binary Fast Exponentiation (LeetCode 50 - \`pow(x, n)\`)**: $\\mathcal{O}(\\log N)$ Time | $\\mathcal{O}(1)$ Space
  \`\`\`python
  def my_pow(x, n):
    if n < 0: x, n = 1.0 / x, -n
    ans = 1.0
    while n > 0:
      # [KEY IDEA] Multiply x when LSB is 1, square x on each bit shift:
      if n & 1: ans *= x
      x *= x
      n >>= 1
    return ans
  \`\`\`

## 7. Advanced String Matching & Parsing Patterns
### Knuth-Morris-Pratt (KMP) Algorithm (LeetCode 28)
- **Longest Proper Prefix which is also Suffix (LPS)**: $\\mathcal{O}(M)$ Precomputation
- **Linear String Search**: $\\mathcal{O}(N + M)$ Time | $\\mathcal{O}(M)$ Space
  \`\`\`python
  def str_str_kmp(haystack, needle):
    if not needle: return 0
    lps = build_lps(needle)
    i = j = 0
    while i < len(haystack):
      if haystack[i] == needle[j]:
        i += 1; j += 1
      if j == len(needle):
        return i - j
      elif i < len(haystack) and haystack[i] != needle[j]:
        # [KEY IDEA] On mismatch, backtrack pattern index via LPS without moving text pointer:
        if j != 0: j = [hl]lps[j - 1][/hl]
        else: i += 1
    return -1

  def build_lps(pat):
    lps, length, i = [0] * len(pat), 0, 1
    while i < len(pat):
      if pat[i] == pat[length]:
        length += 1; lps[i] = length; i += 1
      elif length != 0:
        length = lps[length - 1]
      else:
        lps[i] = 0; i += 1
    return lps
  \`\`\`
### Rabin-Karp Rolling Hash (Modulo-Safe)
- **Polynomial Rolling Hash Function**: Average $\\mathcal{O}(N + M)$ Time | $\\mathcal{O}(1)$ Extra Space
  \`\`\`python
  def rabin_karp(text, pattern):
    n, m = len(text), len(pattern)
    if m > n: return -1
    base, mod = 256, 1_000_000_007
    pat_hash = win_hash = 0
    power = pow(base, m - 1, mod)

    for i in range(m):
      pat_hash = (pat_hash * base + ord(pattern[i])) % mod
      win_hash = (win_hash * base + ord(text[i])) % mod

    for i in range(n - m + 1):
      if pat_hash == win_hash and text[i : i + m] == pattern:
        return i
      if i < n - m:
        # [KEY IDEA] Constant-time rolling hash: subtract high-order char, shift, add new char:
        win_hash = (win_hash - ord(text[i]) * power) % mod
        win_hash = (win_hash * base + ord(text[i + m])) % mod
    return -1
  \`\`\`
### Z-Algorithm (Linear Exact String Matching)
- **Z-Array Construction**: $Z[i]$ stores length of longest substring from $s[i]$ matching prefix of $s$: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def build_z_array(s):
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
      # [KEY IDEA] Reuse precomputed Z-values inside the current [L, R] Z-box:
      if i <= r:
        z[i] = min(r - i + 1, z[i - l])
      while i + z[i] < n and s[z[i]] == s[i + z[i]]:
        z[i] += 1
      if i + z[i] - 1 > r:
        l, r = i, i + z[i] - 1
    return z
  \`\`\`
### Manacher's Linear Palindromic Algorithm (LeetCode 5)
- **Centering & Symmetry Radius Optimization**: $\\mathcal{O}(N)$ Time | $\\mathcal{O}(N)$ Space
  \`\`\`python
  def longest_palindrome_manacher(s):
    if len(s) < 2: return s
    t = '^#' + '#'.join(s) + '#$'
    p = [0] * len(t)
    center = right = max_len = center_idx = 0
    for i in range(1, len(t) - 1):
      mirror = 2 * center - i
      # [KEY IDEA] Mirror symmetry optimization: borrow radius from mirror across center:
      if right > i: p[i] = min(right - i, p[mirror])
      while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
        p[i] += 1
      if i + p[i] > right:
        center, right = i, i + p[i]
      if p[i] > max_len:
        max_len, center_idx = p[i], i
    start = (center_idx - 1 - max_len) // 2
    return s[start : start + max_len]
  \`\`\`
`;
