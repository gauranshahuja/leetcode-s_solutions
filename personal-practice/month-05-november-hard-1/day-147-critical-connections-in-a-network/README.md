# Day 147 - Critical Connections in a Network

LeetCode 1192 · Hard · Tarjan's bridges · Wednesday, 25 November 2026 · ~1 hr 30 min, 3 attempts

## Problem

`n` servers, undirected connections, the whole thing connected. An edge is
critical if removing it disconnects some server from the rest. Return all of
them. In graph terms: find the bridges.

```
n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]  ->  [[1,3]]
```

The triangle 0-1-2 survives losing any one edge. The edge to 3 is the only way
to reach 3.

## What I had on my own

The brute force is easy: remove each edge, run a DFS, see if everything is still
reachable. `O(E * (V + E))`, which is hopeless at `10^5` but is a perfect oracle,
so I wrote it first.

I also had the right intuition: an edge is a bridge exactly when it is not on
any cycle. But turning "not on any cycle" into one DFS was where I stalled. I
tried marking cycle edges by walking back up the DFS stack every time I hit a
visited node, which is correct and also `O(V * E)` in the worst case.

About 40 minutes in I read about low-link values (Tarjan). Not the code, the
definition, and that was enough.

## Low-link

During a DFS, give each node a discovery time `disc[u]`. Then
`low[u]` = the smallest discovery time reachable from `u`'s subtree using tree
edges down and **at most one** back edge up.

For a tree edge `p -> u`:

```
low[u] > disc[p]   =>   p-u is a bridge
```

because nothing in `u`'s subtree can get back to `p` or above without using
that edge. If some back edge from the subtree lands on `p` or higher, there is a
cycle through `p-u` and it is not a bridge.

Updates, in the order they happen:

- back edge `u - v` to an already visited node: `low[u] = min(low[u], disc[v])`
- finishing child `u` of `p`: `low[p] = min(low[p], low[u])`, then the bridge check

## The bugs

Attempt 1 skipped the parent by **node**: `if (v === parent) continue`. That
breaks on a doubled edge, `[[0,1],[1,0]]`, where the second edge to the parent is
a real back edge and the pair is not a bridge. I returned `[[0,1]]`. The fix is
to skip the **edge id** I came in on, not the node. LeetCode says no duplicate
connections, but I would rather the code be right about multigraphs than rely on
that.

Attempt 2 was recursive and correct on everything small, then threw
`Maximum call stack size exceeded` on a path of `10^5` nodes, which is the worst
case for DFS depth and a valid input. Rewrote it with an explicit stack where each
frame is `[node, edgeIdUsedToEnter, nextNeighbourIndex]`. The post-order part
(update the parent's `low`, check the bridge) moves to the moment a frame is
popped. That rewrite took longer than the algorithm.

## Complexity

| version | time | space |
| --- | --- | --- |
| remove each edge + DFS | `O(E * (V + E))` | `O(V + E)` |
| Tarjan | `O(V + E)` | `O(V + E)` |

## Note to self

Every graph day before this was a traversal, Dijkstra or Kahn. This
is the first one where the DFS has to carry information back up the tree, and
it is the same post-order shape as Day 109's max path sum. On the revisit list,
since the low-link definition came from outside.
