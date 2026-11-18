# Day 140 - Longest Increasing Path in a Matrix

LeetCode 329 · Hard · DFS with memo on a grid · Wednesday, 18 November 2026 · ~50 min, 2 attempts

## So much for weekly

Day 138 said weekly from here, Day 139 said "last daily one for now". That
lasted exactly one day. This morning I opened the folder before I had decided
anything, which says it all. The streak matters to me more than I admitted in
those notes. What I will keep from that thought is the part that was actually
true: if a day is costing more than it teaches, a shorter problem is fine. It
just still has to be a problem.

## Problem

Grid of integers. From any cell I can move up, down, left or right, but only to
a strictly larger value. Return the length of the longest such path.

```
9 9 4
6 6 8      ->  4   (1 -> 2 -> 6 -> 9)
2 1 1
```

## Why memo works here when it usually does not on grids

On most grid problems a DFS needs a `visited` set, and once you have a visited
set the answer from a cell depends on how you got there, so you cannot cache it.

Here the path is strictly increasing. I can never come back to a cell, because
that would need a value larger than itself. So there are no cycles, the grid is
really a DAG, and "longest increasing path starting at `(r, c)`" is a fixed
number no matter who asks. Compute it once, store it, done.

```js
function dfs(r, c) {
  if (memo[r][c] !== 0) return memo[r][c];
  let best = 1;
  for (const [dr, dc] of DIRS) {
    ...
    if (matrix[nr][nc] > matrix[r][c]) best = Math.max(best, 1 + dfs(nr, nc));
  }
  memo[r][c] = best;
  return best;
}
```

`0` works as "not computed" because every real answer is at least 1.

## The bug

First attempt had a `visited` set out of habit from Day 056 (Number of Islands)
and Day 071 (Word Search). It marked cells visited and never unmarked them, so
the second starting cell could not walk through anything the first one had
touched. Example 1 came back as 3.

Removing it entirely is the fix, and the reasoning above is why it is safe. I
spent a few minutes convinced I needed to unmark on the way out, like
backtracking, before realising the strict `>` already does that job.

## Recursion depth

Worst case the path covers every cell, so the recursion can go `rows * cols`
deep. Constraints are 200 x 200, so 40,000 frames. Node handled the 120 x 120
snake test (14,400 deep) without complaint. If it ever did not, the fix is
Kahn's algorithm from Day 117: peel cells with no smaller neighbour layer by
layer, and the number of layers is the answer. I did not write it today.

## Complexity

| version          | time                       | space          |
| ---------------- | -------------------------- | -------------- |
| DFS without memo | exponential in the worst case | `O(rows * cols)` stack |
| DFS with memo    | `O(rows * cols)`           | `O(rows * cols)` |

Each cell is solved once and looks at four neighbours.
