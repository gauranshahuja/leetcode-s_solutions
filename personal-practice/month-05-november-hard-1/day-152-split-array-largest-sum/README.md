# Day 152 - Split Array Largest Sum

LeetCode 410 · Hard · Binary search on the answer · Monday, 30 November 2026 · ~40 min, 2 attempts

## Problem

Split `nums` into `k` non-empty contiguous pieces so that the largest piece sum
is as small as possible. Return that sum.

```
nums = [7, 2, 5, 10, 8], k = 2  ->  18      ([7,2,5] and [10,8])
```

## I have done this one before

This is Day 069 (Capacity to Ship Packages) with the words changed. There it
was days and a ship capacity, here it is pieces and a cap on the piece sum. And
Day 068 (Koko) before that. Same shape all three times:

1. Guess an answer `cap`.
2. Greedily check it: walk left to right, start a new piece whenever adding the
   next value would go over `cap`. Count pieces.
3. If the count is `<= k`, the cap works, and so does anything bigger. So the
   answer is monotone and I can binary search it.

Bounds: `lo = max(nums)`, because a piece has to hold its biggest element.
`hi = sum(nums)`, one piece with everything.

Recognised it in about five minutes. It is tagged Hard and it is the easiest
day this month.

## The bug

`lo = 0` in the first attempt instead of `max(nums)`. With a cap smaller than
some element, `piecesNeeded` starts a new piece for that element and then puts
it in anyway, over the cap. So the count comes out too low and the search
happily settles below the true answer. `[1, 4, 4], k = 3` gave 3 instead of 4.
The greedy check is only valid for caps that can hold every single element, and
the lower bound is what guarantees that.

The annoying part: Day 069's note explains exactly why `lo = max(weights)`, and
I still started from 0. Writing it down again so it maybe sticks.

## The DP version

The test oracle is the DP `dp[i][p]` = best largest-sum for the first `i`
elements in `p` pieces. `O(n^2 * k)`, fine for small random arrays and a good
check on the greedy, which is the part I would not trust without one.

## Complexity

| version       | time                      | space      |
| ------------- | ------------------------- | ---------- |
| DP            | `O(n^2 * k)`              | `O(n * k)` |
| binary search | `O(n log(sum - max))`     | `O(1)`     |

## End of November

Last day of the month. Thirty problems, all Hard. I will write the month up
properly in its README.
