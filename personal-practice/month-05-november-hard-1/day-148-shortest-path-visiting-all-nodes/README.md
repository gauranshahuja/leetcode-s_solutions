# Day 148 - Shortest Path Visiting All Nodes

LeetCode 847 · Hard · BFS over (node, mask) · Thursday, 26 November 2026 · ~1 hr, 3 attempts

## Problem

Undirected connected graph, `n <= 12`. Find the length of the shortest walk that
visits every node. I can start and end anywhere, and revisit nodes and edges as
often as I like.

```
graph = [[1,2,3],[0],[0],[0]]  ->  4      1 -> 0 -> 2 -> 0 -> 3
```

## The constraint is the hint

`n <= 12` is screaming bitmask. `2^12 = 4096`. The thing a plain BFS cannot
handle is that "have I been at node 3 before" is not enough to prune a path:
being at node 3 having seen `{0, 3}` and being at node 3 having seen
`{0, 1, 2, 3}` are different situations.

So the state is the pair `(node, visitedMask)`. That makes at most
`12 * 4096 ≈ 49k` states, every edge costs 1, and BFS over that state graph gives
the shortest number of steps to any state whose mask is full.

Same idea as Day 129's Word Ladder (BFS on a graph I never build, I just
generate neighbours) and Day 057's rotting oranges (multi-source start), put
together.

## The bugs

Attempt 1 started the BFS from node 0 only. Wrong because the start is free:
on the path `0-1-2-3` it is fine, but on a star centred on 0 I would be forced
to start in the middle. Seeding the queue with every `(u, 1 << u)` at distance
0 fixes it. That is the multi-source part.

Attempt 2 kept a single `seen` per node instead of per `(node, mask)`, out of
habit from normal BFS. It refused to walk back through the centre of the star,
because node 0 was "already seen", and returned -1. The whole point of the mask
is that coming back to a node with a bigger mask is a new state.

Third attempt passed. `seen` is `n` typed arrays of size `2^n`, which is cheaper
than a `Set` of string keys like `"3,1011"` that I wrote first and then replaced
without it ever failing.

## Checking it

For the oracle I used something slower but obviously right: BFS all-pairs
distances, then try every order of visiting the nodes and sum the distances
between consecutive ones. A shortest walk is always some order of first visits
joined by shortest paths, so that is exact. `O(n! * n)`, so the random tests
stay at 7 nodes.

## Complexity

| version | time | space |
| --- | --- | --- |
| all orderings | `O(n! * n)` | `O(n^2)` |
| BFS over (node, mask) | `O(2^n * n^2)` | `O(2^n * n)` |

The `n^2` is `2^n * n` states, each looking at up to `n` neighbours.

## Note to self

No help today, and the idea came in the first ten minutes from the constraint
alone. The hour went on the two bugs, both of which were me writing a normal
BFS on autopilot. When the state is bigger than the node, every piece of BFS
bookkeeping has to be keyed on the whole state.
