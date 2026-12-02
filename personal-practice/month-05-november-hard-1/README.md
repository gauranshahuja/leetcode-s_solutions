# Month 5 - November 2026 - Hard (tier 1)

| | |
|---|---|
| Dates | 1 November - 30 November 2026 |
| Problems | 30 (Day 123 - Day 152) |
| Level | Hard |
| Missed days | 0 |
| Status | done |

## What changed from October

Hard only. No medium padding.

The honest headline: **one a day has held all month, but the sessions are longer.**
July days were 10 to 35 minutes. This month has been 45 minutes to 3 hours, and
a few days I have only had the idea by the end of the session and written the
clean version the next morning before starting the new problem.

Second honest point: **seven of these needed outside help for the key idea** (days 124, 127, 134, 137, 145, 147 and 149), and on day 128 I read the editorial for the greedy version. I have noted it in each file
rather than quietly pretending I derived it. The code is mine; the insight was
not.

## Topics this month

| Topic | Days |
|---|---|
| Two pointers with an invariant argument | 123 |
| Binary search on a partition | 124 |
| Binary search on the answer | 152 |
| Stack / DP on strings | 125 |
| Monotonic stack | 144 |
| 2D DP | 126, 127, 128, 143 |
| Interval DP | 137, 150 |
| Memoised search | 140, 151 |
| BFS on an implicit graph | 129, 148 |
| Shortest paths | 142 |
| Graph theory: bridges | 147 |
| Trie + backtracking | 130 |
| Constraint backtracking | 131, 132 |
| Tree encoding | 133 |
| Design | 134 |
| Heaps | 135, 141, 145, 149 |
| Greedy | 136, 145 |
| Divide and conquer counting | 138, 139, 146 |

## Day index

| Day | Date | Problem | Topic |
|---|---|---|---|
| 123 | Sun 1 Nov | Trapping Rain Water | Two pointers |
| 124 | Mon 2 Nov | Median of Two Sorted Arrays | Binary search on partition |
| 125 | Tue 3 Nov | Longest Valid Parentheses | Stack, DP alternative |
| 126 | Wed 4 Nov | Edit Distance | 2D DP |
| 127 | Thu 5 Nov | Regular Expression Matching | 2D DP with wildcards |
| 128 | Fri 6 Nov | Wildcard Matching | DP + greedy |
| 129 | Sat 7 Nov | Word Ladder | BFS |
| 130 | Sun 8 Nov | Word Search II | Trie + backtracking |
| 131 | Mon 9 Nov | N-Queens | Diagonal sets |
| 132 | Tue 10 Nov | Sudoku Solver | Constraint sets |
| 133 | Wed 11 Nov | Serialize and Deserialize Binary Tree | Tree encoding |
| 134 | Thu 12 Nov | LFU Cache | Frequency buckets |
| 135 | Fri 13 Nov | Find Median from Data Stream | Two heaps |
| 136 | Sat 14 Nov | Candy | Greedy, two passes |
| 137 | Sun 15 Nov | Burst Balloons | Interval DP |
| 138 | Mon 16 Nov | Count of Smaller Numbers After Self | Merge sort counting |
| 139 | Tue 17 Nov | Count of Range Sum | Merge sort on prefix sums |
| 140 | Wed 18 Nov | Longest Increasing Path in a Matrix | DFS + memo |
| 141 | Thu 19 Nov | Sliding Window Median | Two heaps, lazy deletion |
| 142 | Fri 20 Nov | Swim in Rising Water | Dijkstra |
| 143 | Sat 21 Nov | Distinct Subsequences | 2D DP |
| 144 | Sun 22 Nov | Maximal Rectangle | Histogram + stack |
| 145 | Mon 23 Nov | Minimum Number of Refueling Stops | Greedy + heap |
| 146 | Tue 24 Nov | Reverse Pairs | Merge sort counting |
| 147 | Wed 25 Nov | Critical Connections in a Network | Tarjan's bridges |
| 148 | Thu 26 Nov | Shortest Path Visiting All Nodes | BFS with bitmask |
| 149 | Fri 27 Nov | The Skyline Problem | Sweep line + heap |
| 150 | Sat 28 Nov | Minimum Cost to Cut a Stick | Interval DP |
| 151 | Sun 29 Nov | Word Break II | Backtracking + memo |
| 152 | Mon 30 Nov | Split Array Largest Sum | Binary search on answer |

## End of month notes

- **Days 126 to 128 as a block was the right call.** Edit Distance, then regex,
  then wildcard. Three 2D DP problems in a row where the only thing that changes
  is what a cell is allowed to transition from. Doing them on consecutive days
  meant the third one took 65 minutes instead of three hours. I should have been
  grouping problems like this months ago.
- **On Day 137 the natural framing is wrong.**
  Thinking about which balloon to burst first leaves subproblems that depend on
  each other, so there is nothing to recurse on. Asking which balloon is burst
  *last* in a range makes the two sides independent. I did not find that myself.
- **Day 134 (LFU) was the hardest design problem so far.** Day 076's LRU was
  one ordered list. LFU is a map of frequency buckets plus a minimum-frequency
  pointer, and every operation has to keep three things in sync. Design problems
  remain my weakest area, which is annoying because they are the ones that come
  up in interviews.
- **Weekly lasted one day.** Days 138 and 139 both said I was switching to weekly. Day 140 says why I did not.
- **Days 138 and 139 as a pair.** Count of Smaller, then Count of Range Sum. Same merge sort, different thing counted in the merge step. The second one took less time than the first even though it is the harder problem.
- **Day 123 was a nice surprise.** Trapping Rain Water has been sitting on my
  "scary" list since July and the two-pointer version is eight lines. Most of the work is in believing the invariant, not in writing it.

## What is next

December stays Hard, tier 2. New problems on 1 and 2 December, then the re-solve
week from 7 December: no new problems that week, and the 21 days marked
"revisit" from a blank file, because I suspect a few of them I only
pattern-matched. Day 146 (Reverse Pairs, first try a week after Day 139) is the
kind of check I want more of.
