// Auto-generated from subjects/dsa-algo-python-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['dsa-algo-python'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# ⚡ Algorithm Design & Problem-Solving Patterns in Python

## 1. Two Pointers, Sliding Window & Prefix Sums
### Opposite-Direction Two Pointers
- **3Sum (LeetCode 15)**: Sort + fix \`i\` + inward convergence (\`l\`, \`r\`), skipping duplicates
  \`\`\`python
  def three_sum(nums):
    nums.sort()
    res = []
    for i in range(len(nums) - 2):
      if i > 0 and nums[i] == nums[i - 1]: continue
      l, r = i + 1, len(nums) - 1
      while l < r:
        s = nums[i] + nums[l] + nums[r]
        if s < 0: l += 1
        elif s > 0: r -= 1
        else:
          res.append([nums[i], nums[l], nums[r]])
          while l < r and nums[l] == nums[l + 1]: l += 1
          while l < r and nums[r] == nums[r - 1]: r -= 1
          l += 1; r -= 1
    return res
  \`\`\`
- **Trapping Rain Water (LeetCode 42)**:
  \`\`\`python
  def trap(h):
    l, r, lmax, rmax, water = 0, len(h) - 1, 0, 0, 0
    while l < r:
      # [KEY IDEA] Advance the side with the smaller wall; it bounds trapped water:
      if [hl]h[l] <= h[r][/hl]:
        lmax = max(lmax, h[l])
        water += lmax - h[l]; l += 1
      else:
        rmax = max(rmax, h[r])
        water += rmax - h[r]; r -= 1
    return water
  \`\`\`
### Fast & Slow Pointers (Runner Pattern)
- **Find Duplicate Number (LeetCode 287 - Floyd's Cycle on Index Graph)**:
  \`\`\`python
  def find_duplicate(nums):
    slow = fast = nums[0]
    while True:
      slow, fast = nums[slow], nums[nums[fast]]
      if [hl]slow == fast[/hl]: break
    slow = nums[0]
    while slow != fast:
      slow, fast = nums[slow], nums[fast]
    return slow
  \`\`\`
### Fixed & Dynamic Sliding Window
- **Longest Substring Without Repeating Characters (LeetCode 3)**:
  \`\`\`python
  def length_of_longest_substring(s):
    seen, l, best = {}, 0, 0
    for r, ch in enumerate(s):
      if ch in seen and seen[ch] >= l:
        # [KEY IDEA] Jump left pointer directly past last occurrence:
        l = [hl]seen[ch] + 1[/hl]
      seen[ch] = r
      best = max(best, r - l + 1)
    return best
  \`\`\`
### Prefix Sums & Difference Arrays
- **Subarray Sum Equals K (LeetCode 560)**:
  \`\`\`python
  from collections import defaultdict

  def subarray_sum(nums, k):
    freq = defaultdict(int, {0: 1})
    prefix = count = 0
    for x in nums:
      prefix += x
      # [KEY IDEA] Count prior prefixes equal to (prefix - k):
      count += [hl]freq[prefix - k][/hl]
      freq[prefix] += 1
    return count
  \`\`\`
- **Difference Array ($O(1)$ Range Add)**: \`diff[l] += val; diff[r + 1] -= val\`, then prefix-sum \`diff\`

## 2. Searching, Sorting & Divide-and-Conquer
### Binary Search on Monotonic Predicates (Search on Answer)
- **Koko Eating Bananas (LeetCode 875)**:
  \`\`\`python
  import math

  def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
      mid = (lo + hi) // 2
      hours = sum(math.ceil(p / mid) for p in piles)
      # [KEY IDEA] First True binary search on monotonic predicate:
      if [hl]hours <= h[/hl]: hi = mid
      else: lo = mid + 1
    return lo
  \`\`\`
### Divide & Conquer: MergeSort & 3-Way QuickSort
- **MergeSort (Stable $\\mathcal{O}(n \\log n)$ & Inversion Count)**:
  \`\`\`python
  def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    L, R = merge_sort(arr[:mid]), merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(L) and j < len(R):
      if L[i] <= R[j]: res.append(L[i]); i += 1
      else: res.append(R[j]); j += 1
    return res + L[i:] + R[j:]
  \`\`\`
### Non-Comparison Sorting: Counting & Radix Sort
- **Counting Sort**: $\\mathcal{O}(n + k)$ when keys are bounded integers \`[0..k]\`
- **Radix Sort**: $\\mathcal{O}(d \\cdot (n + b))$ stable digit-by-digit sort from LSD to MSD

## 3. Recursion & Backtracking Mastery
### Subsets & Combinations (LeetCode 78, 39)
- **Combination Sum (Unlimited Reuse)**:
  \`\`\`python
  def combination_sum(cands, target):
    res = []
    def dfs(start, rem, path):
      if rem == 0: res.append(path[:]); return
      for i in range(start, len(cands)):
        if cands[i] > rem: continue
        path.append(cands[i])
        [hl]dfs(i, rem - cands[i], path)[/hl]  # Pass i (not i+1) for reuse
        path.pop()
    dfs(0, target, [])
    return res
  \`\`\`
### Permutations (LeetCode 46) & N-Queens (LeetCode 51)
- **Permutations**: Track \`used\` boolean array or swap in-place
- **N-Queens Constraint Sets**: Track \`cols\`, \`diag1\` (\`r - c\`), and \`diag2\` (\`r + c\`) sets in **$\\mathcal{O}(1)$** per check
  \`\`\`python
  def solve_n_queens(n):
    cols, d1, d2, res = set(), set(), set(), []
    board = [['.'] * n for _ in range(n)]
    def backtrack(r):
      if r == n: res.append([''.join(row) for row in board]); return
      for c in range(n):
        if c in cols or [hl](r - c) in d1 or (r + c) in d2[/hl]: continue
        cols.add(c); d1.add(r - c); d2.add(r + c); board[r][c] = 'Q'
        backtrack(r + 1)
        cols.remove(c); d1.remove(r - c); d2.remove(r + c); board[r][c] = '.'
    backtrack(0)
    return res
  \`\`\`

## 4. Graph Traversals, Shortest Paths & MST
### 0-1 BFS (Edge Weights $\\in \\{0, 1\\}$)
- **Deque Trick**: Push weight-\`0\` neighbors to \`appendleft()\`, weight-\`1\` to \`append()\` for **$\\mathcal{O}(V + E)$** shortest path
### Dijkstra's Algorithm (Non-Negative Weights)
- **Syntax Example**:
  \`\`\`python
  import heapq

  def dijkstra(n, adj, src):
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
      d, u = heapq.heappop(pq)
      # [KEY IDEA] Skip stale heap entries in lazy deletion Dijkstra:
      if [hl]d > dist[u][/hl]: continue
      for v, w in adj[u]:
        if d + w < dist[v]:
          dist[v] = d + w
          heapq.heappush(pq, (dist[v], v))
    return dist
  \`\`\`
### Bellman-Ford & Floyd-Warshall
- **Bellman-Ford ($\\mathcal{O}(VE)$)**: Relax all edges $V - 1$ times; $V$-th relaxation detects **negative cycles**
- **Floyd-Warshall ($\\mathcal{O}(V^3)$)**: All-pairs shortest path (\`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])\`, \`k\` loop outermost!)
### Minimum Spanning Tree (Kruskal's & Prim's)
- **Kruskal's ($\\mathcal{O}(E \\log E)$)**: Sort edges by weight + \`DSU.union(u, v)\` until $V - 1$ edges selected
- **Prim's ($\\mathcal{O}(E \\log V)$)**: Grow tree from start vertex via min-heap \`(weight, node)\`

## 5. Dynamic Programming (DP) Mastery
### 1D DP: House Robber, Coin Change & LIS
- **Coin Change (Min Coins - LeetCode 322)**:
  \`\`\`python
  def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
      for c in coins:
        if a >= c:
          dp[a] = min(dp[a], [hl]dp[a - c] + 1[/hl])
    return dp[amount] if dp[amount] != float('inf') else -1
  \`\`\`
- **LIS in $\\mathcal{O}(n \\log n)$ (\`bisect_left\`)**:
  \`\`\`python
  from bisect import bisect_left

  def length_of_lis(nums):
    tails = []
    for x in nums:
      idx = [hl]bisect_left(tails, x)[/hl]
      if idx == len(tails): tails.append(x)
      else: tails[idx] = x
    return len(tails)
  \`\`\`
### Knapsack: 0/1 vs Unbounded Loop Order
- **0/1 Knapsack**: Iterate capacity **backwards** (\`range(W, w - 1, -1)\`) to avoid reusing the same item
- **Unbounded Knapsack**: Iterate capacity **forwards** (\`range(w, W + 1)\`) to allow unlimited reuse
### String DP: Edit Distance (LeetCode 72) & LCS
- **Edit Distance**: \`dp[i][j]\` = min ops to convert \`w1[:i]\` $\\rightarrow$ \`w2[:j]\` (match: \`dp[i-1][j-1]\`, else \`1 + min(insert, delete, replace)\`)
### State Machine & Interval DP
- **Best Time to Buy/Sell Stock with Cooldown (LeetCode 309)**: Track \`hold\`, \`sold\`, \`rest\` states per day in $\\mathcal{O}(n)$ time, $\\mathcal{O}(1)$ space
- **\`@functools.lru_cache(None)\`**: Instant top-down memoization in Python interviews!

## 6. Bit Manipulation & Number Theory Math
### Bitwise Hacks & Idioms
- **Check Power of 2**: \`n > 0 and (n & (n - 1)) == 0\` (clears lowest set bit)
- **Isolate Lowest Set Bit (LSB)**: \`n & -n\`
- **Single Number (XOR - LeetCode 136)**: \`x ^ x == 0\`, \`x ^ 0 == x\`
### Number Theory & Prime Mathematics
- **Sieve of Eratosthenes ($\\mathcal{O}(n \\log \\log n)$)**:
  \`\`\`python
  def count_primes(n):
    if n < 2: return 0
    prime = [True] * n
    prime[0] = prime[1] = False
    for p in range(2, int(n ** 0.5) + 1):
      if prime[p]:
        # [KEY IDEA] Start marking from p*p using slice assignment:
        [hl]prime[p * p : n : p][/hl] = [False] * len(range(p * p, n, p))
    return sum(prime)
  \`\`\`
- **Fast Modular Exponentiation**: Built-in \`pow(base, exp, mod)\` runs in $\\mathcal{O}(\\log \\text{exp})$!

## 7. Advanced String Matching Patterns
### Knuth-Morris-Pratt (KMP) LPS Table (LeetCode 28)
- **Syntax Example**:
  \`\`\`python
  def kmp_search(text, pat):
    lps = [0] * len(pat)
    j = 0
    for i in range(1, len(pat)):
      while j > 0 and pat[i] != pat[j]: j = lps[j - 1]
      if pat[i] == pat[j]: j += 1; lps[i] = j
    j = 0
    for i, ch in enumerate(text):
      while j > 0 and ch != pat[j]: j = [hl]lps[j - 1][/hl]
      if ch == pat[j]: j += 1
      if j == len(pat): return i - len(pat) + 1
    return -1
  \`\`\`
### Rabin-Karp, Z-Algorithm & Manacher's
- **Rabin-Karp**: Rolling polynomial hash modulo prime (\`10**9 + 7\`) for $\\mathcal{O}(n + m)$ expected matching
- **Z-Algorithm**: \`z[i]\` = length of longest common prefix between \`s\` and \`s[i:]\` in $\\mathcal{O}(n)$
- **Manacher's (LeetCode 5)**: Longest palindromic substring in $\\mathcal{O}(n)$ using \`#\` sentinel interleaving + mirror radius expansion
`;
