# Day 154 - Sliding Puzzle

LeetCode 773 · Hard · BFS over board states · Wednesday, 2 December 2026 · ~40 min, 2 attempts

## Problem

A 2x3 board with tiles 1 to 5 and a blank `0`. A move swaps the blank with a
neighbour. Fewest moves to reach `[[1,2,3],[4,5,0]]`, or `-1` if it cannot be
done.

```
[[4,1,2],[5,0,3]]  ->  5
```

## Small state space, so just BFS it

There are only `6! = 720` boards. That is the whole problem: every board is a
node, every move is an edge, shortest path in an unweighted graph is BFS. Same
idea as Day 129 (Word Ladder), where the node was a word and the edge was a
one-letter change.

I store a board as a six-character string, `"412503"`, because strings go into
a `Set` by value. An array would not: two equal arrays are two different keys.

The neighbour table is written out by hand for the six positions instead of
computing row and column each time. Six lines, harder to get wrong.

## The bug

First attempt swapped in place on a shared array and then joined it. Every
neighbour was built from the board left behind by the previous swap, not from
the board I popped. Answers were too big or `-1`. Fixed by building each
neighbour from the original string with a fresh copy (`swapped` returns a new
string). I knew this one from backtracking days, and still did it.

## Unsolvable boards

Exactly half of the 720 boards are reachable. A swap with the blank keeps a
parity invariant, so the other half can never get there. I did not use that,
BFS just runs out of states and returns `-1`. But it made a nice test: BFS
backwards once from the solved board, check it finds exactly 360 states, and
use that table as the oracle for random boards. It also says the hardest
solvable board is 21 moves.

## Complexity

| version  | time                   | space        |
| -------- | ---------------------- | ------------ |
| BFS      | `O(6! * 6)` per query  | `O(6!)`      |

Constant, really, since the board size is fixed.
