# Day 153 - Bus Routes

LeetCode 815 · Hard · BFS over routes · Tuesday, 1 December 2026 · ~1 hr, 3 attempts

## Before the problem

The plan was a re-solve week at the start of December, no new problems. I am
pushing it to the week of 7 December. I want a few more new ones first this
week while the graph stuff is warm, and a clean Monday start is easier to stick
to anyway.

## Problem

Each `routes[i]` is a bus loop through some stops. Starting at stop `source`,
what is the fewest number of buses to reach `target`? `-1` if impossible.

```
routes = [[1, 2, 7], [3, 6, 7]], source = 1, target = 6  ->  2
```

## What a node is

The obvious BFS is over stops, with an edge between any two stops on the same
route. That is the wrong graph: one route with 10^5 stops is 10^10 edges, and
it also counts stops, not buses.

The answer counts buses, so the node should be a bus. BFS level `b` is "every
route I can be on after taking `b` buses". Start with every route through
`source` at level 1. From a route, every stop on it leads to every other route
through that stop, at the next level. The first level that contains a route
through `target` is the answer.

To do that I need `stop -> routes through it`, built once.

## The bugs

Three attempts, so two of them.

1. **Time limit.** First version marked routes visited but not stops. A busy
   stop shared by many routes got scanned once per route that reached it, and
   each scan walked all its routes again. Adding `seenStop` means each stop's
   route list is walked once, total. That took it from timing out to fine.
2. **`source === target`.** The answer is 0, even when that stop is on no route
   at all. My version returned `-1` there, because the early check for
   "source has no routes" ran first. Moved the `source === target` check to
   the very top.

## Oracle

Round-by-round relaxation over stops: in round `r`, any route touching a stop
reached in round `r - 1` makes all its stops reachable in `r` buses. Slow and
obviously correct. The random test runs both on small networks.

## Complexity

| version        | time                        | space             |
| -------------- | --------------------------- | ----------------- |
| relaxation     | `O(R * total stops)` rounds | `O(stops)`        |
| BFS on routes  | `O(total stops)`            | `O(total stops)`  |

Each route enters the queue once and each stop's list is walked once.
