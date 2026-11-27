# Day 149 - The Skyline Problem

LeetCode 218 · Hard · Sweep line with a max-heap · Friday, 27 November 2026 · ~2 hr 10 min, 4 attempts

## Problem

Buildings are `[left, right, height]` rectangles standing on the ground. Return
the outline as key points `[x, height]`: every x where the height of the
skyline changes, with the new height. No two consecutive points with the same
height.

```
[[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]
->  [[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]
```

## The idea I had

Sweep left to right over every left and right edge. Keep the set of buildings
currently "alive". At each event the skyline height is the tallest alive
building, and if that differs from the last key point, emit a new one.

"Tallest alive" with inserts and deletes is a max-heap. JS has no heap with
delete-by-value, so I do **lazy deletion**: push `[height, right]`, and before
reading the top, pop anything whose `right <= x`. A building buried in the heap
that has already ended does no harm until it reaches the top, and then it gets
thrown away. `[0, Infinity]` sits in the heap permanently as the ground.

That part I got on my own, in about half an hour, and I thought I was done.

## Where it went wrong: equal x

Everything that broke over the next hour and a half was about several events at
the same x.

- Attempt 1 processed events in input order at equal x. `[[0,2,3],[2,5,3]]`
  gave `[[0,3],[2,0],[2,3],[5,0]]`: the first building ended, the height dipped
  to 0 for a moment, and the dip got printed.
- Attempt 2 grouped all events at one x and only emitted after the whole group.
  That fixed the dip but I broke the lazy delete while doing it, and a building
  ending at x stayed on top for that x.
- Attempt 3 sorted ends before starts. Exactly backwards: the dip came back.

After the third failure I read the editorial for the event ordering at equal x.
The rule: at the same x, starts go before ends, and among starts the taller one
goes first. Encoding ends as height 0 makes that a single sort,
`a[0] - b[0] || b[1] - a[1]`, since any real start is taller than 0.

Why it works: a start at x is pushed before anything reads the top, so the new
building is already standing when the old one is removed, and the lazy delete
(`right <= x`) clears the ended ones in the same step. The height read at x is
the final height at x, so there is no momentary dip to print. Taller starts
first means the shorter one at the same x never gets its own key point.

Attempt 4 with that ordering passed everything, including the random cross-check.

## Checking it

The brute force is almost insultingly simple and I should have written it
before attempt 1: for every distinct edge x, height = max over buildings with
`l <= x < r`, then keep the points where height changes. `O(n^2)`. It is
exactly the definition, and it caught every one of the bugs above in the random
test.

## Complexity

| version | time | space |
| --- | --- | --- |
| brute force | `O(n^2)` | `O(n)` |
| sweep + lazy heap | `O(n log n)` | `O(n)` |

## Note to self

The algorithm was not the hard part. The hard part was ties, same as the `<=`
on Day 138 and Day 145. Next time a sweep line has events at the same
coordinate, decide the tie order on paper before writing the sort, and write the
brute force first. On the revisit list for the ordering.
