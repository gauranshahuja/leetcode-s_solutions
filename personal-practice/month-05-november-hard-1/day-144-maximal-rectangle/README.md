# Day 144 - Maximal Rectangle

LeetCode 85 · Hard · Histogram per row plus a monotonic stack · Sunday, 22 November 2026 · ~40 min, 2 attempts

## Problem

Binary matrix of `'0'` and `'1'` characters. Find the largest rectangle that is
all `'1'` and return its area.

```
1 0 1 0 0
1 0 1 1 1      ->  6   (rows 2-3, columns 3-5)
1 1 1 1 1
1 0 0 1 0
```

## It is Day 102 once per row

Treat each row as the floor of a histogram. The height of column `c` is how
many consecutive `'1'`s stand on top of each other ending at this row:

```js
heights[c] = row[c] === '1' ? heights[c] + 1 : 0;
```

Any all-ones rectangle has a bottom row. On that row it is a rectangle under the
histogram. So "largest rectangle in the matrix" is "largest rectangle in any of
the `rows` histograms", and Day 102 answers each of those in `O(cols)`.

I saw the reduction in about five minutes, which honestly felt good. In October
Day 102 needed the editorial for the left boundary. Today I wrote
`largestRectangleArea` from memory, sentinel 0 at the end and all.

## The bug

The cells are strings, not numbers. My first version had
`row[c] === 1`, which is never true for `'1'`, so every height stayed 0 and
the answer was 0 everywhere. Fixed in a minute, but it is the second time this
input format has caught me (Day 056, Number of Islands, was the first).

## Complexity

| version                     | time                     | space    |
| --------------------------- | ------------------------ | -------- |
| check every rectangle       | `O(r^3 c^3)`             | `O(1)`   |
| histogram per row + stack   | `O(r c)`                 | `O(c)`   |

## Note to self

Weekend, short session, and it was nice to have a Hard that was mostly reuse.
That is what the five months were supposed to buy.
