# Day 150 - Minimum Cost to Cut a Stick

LeetCode 1547 · Hard · Interval DP · Saturday, 28 November 2026 · ~50 min, 2 attempts

## Problem

A stick of length `n`, a list of positions to cut at. Each cut costs the length
of the piece being cut at that moment. I choose the order. Return the cheapest
total.

```
n = 7, cuts = [1, 3, 4, 5]  ->  16

order 3, 5, 1, 4:  7 + 4 + 3 + 2 = 16
```

## The part I am pleased about

This is Day 137 again with different furniture. On Burst Balloons I spent an
hour and forty minutes asking "which one goes first" and then needed the
editorial to turn it round. Today I asked "which one goes first" for about ten
minutes, noticed the pieces after the first cut are independent, and wrote it
down that way.

Here "first" actually works, which is the interesting difference. After the
first cut inside a segment, the left part and the right part never interact
again, so

```
dp[i][j] = (points[j] - points[i]) + min over k of dp[i][k] + dp[k][j]
```

where `points` is `[0, ...sorted cuts, n]` and `dp[i][j]` covers every cut
strictly between `points[i]` and `points[j]`. On Burst Balloons the first
choice left neighbours that changed, so it had to be "last". Here the segment
ends are fixed walls, so either framing would work. The question I learned to
ask on Day 137 was not "first or last" but "which choice splits it into two
independent halves". I got there myself this time. That is the whole point of
this day for me.

## The bug

First attempt indexed the DP by stick position instead of by cut index:
`dp[0..n][0..n]`. Correct on the examples, but `n` goes up to 10^6 and the cuts
list is only up to 100 long. That is a 10^12 table. Compressing to the
`cuts.length + 2` points fixes it, and the triple loop is then about 10^6
steps, trivial.

Also had to remember to sort the cuts. The input is not sorted, and an unsorted
`points` array makes `points[j] - points[i]` negative on some segments. There
is a test that passes the same cuts unsorted and sorted.

## Order of filling

Like Day 137, fill by gap size, so both halves are ready before the segment
that uses them. `gap = 1` segments contain no cuts and stay 0.

## Complexity

| version           | time       | space    |
| ----------------- | ---------- | -------- |
| brute force       | exponential | `O(m)`  |
| interval DP       | `O(m^3)`   | `O(m^2)` |

`m` is the number of cuts plus two. The brute force tries every first cut and
recurses, and the random test checks the DP against it on small sticks.
