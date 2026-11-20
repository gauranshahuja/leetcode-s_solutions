# Day 142 - Swim in Rising Water

LeetCode 778 · Hard · Dijkstra on the max edge · Friday, 20 November 2026 · ~45 min, 2 attempts

## Problem

`n x n` grid, every value distinct, `0 .. n*n - 1`. At time `t` the water is at
level `t`, and I can swim between adjacent cells if both are at most `t`.
Swimming itself is instant. What is the smallest `t` that lets me get from the
top-left to the bottom-right?

```
0 2
1 3     ->  3   (have to stand on the 3 at the end, so nothing below 3 works)
```

## It is a path cost, just not a sum

The cost of a path is the **largest** cell on it. I want the path with the
smallest such maximum. That is a shortest path problem with a different way of
combining edges: instead of `dist + w` it is `max(dist, w)`.

Dijkstra from Day 119 still works with that change, because `max` never makes
a path cheaper as it gets longer. That property (costs only go up along a path)
is what Dijkstra actually needs, not specifically addition. Took me a minute to
convince myself of that, but once I did the code is Day 119 with one line
changed:

```js
pq.push([Math.max(t, grid[nr][nc]), nr, nc]);
```

Pop the cheapest cell, mark it done, push its neighbours with the max. The first
time the target is popped, its `t` is the answer.

## Other ways I thought about

- **Binary search on `t`** plus a flood fill per guess. `O(n^2 log n)` too, and
  the oracle in `solution.js` is the dumb linear version of this.
- **Union-find** from Day 120: add cells in increasing order of height, union
  with neighbours already added, stop when the two corners connect. Probably
  the neatest. Did not write it today.

## The bug

Started the queue with `[0, 0, 0]` instead of `[grid[0][0], 0, 0]`. I was
thinking "time starts at zero" and forgot I am standing in the water from the
start. The `[[3, 0], [1, 2]]` test, where the start is the highest cell, is
there for that: answer is 3, I returned 2.

## Complexity

| version              | time              | space    |
| -------------------- | ----------------- | -------- |
| try every t + flood  | `O(n^4)`          | `O(n^2)` |
| Dijkstra on max      | `O(n^2 log n)`    | `O(n^2)` |
