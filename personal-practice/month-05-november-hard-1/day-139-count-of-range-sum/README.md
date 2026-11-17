# Day 139 - Count of Range Sum

LeetCode 327 · Hard · Merge sort on prefix sums · Tuesday, 17 November 2026 · ~1 hr 15 min, 2 attempts

## Why there is a day 139

Yesterday I wrote "weekly rather than daily from here". I still mean it. But
yesterday's merge sort trick was fresh and this problem is the same trick one
step further, so it would have been silly to wait a week and lose it. Last daily
one for now.

## Problem

Given `nums` and a range `[lower, upper]`, count the subarrays whose sum lands
inside the range, both ends inclusive.

```
nums = [-2, 5, -1], lower = -2, upper = 2  ->  3

[-2]          = -2   yes
[-1]          = -1   yes
[-2, 5, -1]   =  2   yes
everything else is out of range
```

`n` goes up to 10^5, so the obvious `O(n^2)` double loop is out.

## Turn it into pairs

With prefix sums `P[0] = 0`, `P[k] = nums[0] + ... + nums[k-1]`, the sum of
`nums[i..j-1]` is `P[j] - P[i]`. So the question becomes: how many pairs
`i < j` have

```
lower <= P[j] - P[i] <= upper
```

That is yesterday's shape exactly. "Count pairs with `i < j` where the later
value relates to the earlier value somehow." Yesterday the relation was
"smaller", today it is "difference inside a window".

## The merge step

Same recursion as Day 138: sort the prefix array, and while merging two sorted
halves, count the pairs that cross from left half to right half. Every pair
`i < j` crosses at exactly one level, so every pair is counted once.

The counting is the new part. Left half and right half are both sorted. For a
left value `P[i]`, the right values that work are the ones in
`[P[i] + lower, P[i] + upper]`, and in a sorted array that is one contiguous
window. As `P[i]` grows, both edges of that window only move right. So two
pointers, `from` and `to`, that never go backwards:

```js
for (let i = lo; i < mid; i += 1) {
  while (from < hi && prefix[from] - prefix[i] < lower) from += 1;
  while (to < hi && prefix[to] - prefix[i] <= upper) to += 1;
  count += to - from;
}
```

Linear per merge, so the whole thing stays `O(n log n)`. I count first and merge
after, as two separate loops. Trying to do both in one loop is how I would get
it wrong.

No index tracking this time, which is nice. Yesterday I had to sort indices
because the answer was per element. Today the answer is one number, so I can
sort the prefix values in place and not care where they came from.

## The bug

First attempt built the prefix array without the leading zero:

```js
const prefix = nums.map(...running sum...);   // wrong - P[0] = 0 is missing
```

That drops every subarray that starts at index 0, because those are exactly
the pairs `(0, j)`. On the example it returned 1 instead of 3: `[-2]` and
`[-2, 5, -1]` both start at 0. The fix is `n + 1` prefix values with `P[0] = 0`,
and I added `[3, -1]` with range `[3, 3]` as a test because its only answer is
a range starting at 0.

Worth noting it is the same lesson as Day 037 (Subarray Sum Equals K), where the
map had to start with `{0: 1}`. I apparently need to learn this one per problem.

## Overflow, briefly

In Java or C++ the prefix sums need `long`, because `n * 2^31` does not fit in
32 bits. In JS every number is a double and integers are exact up to `2^53`.
The worst case here is about `10^5 * 2^31 ≈ 2 * 10^14`, far below that. There
is a test with values near the 32-bit limit anyway, so I would notice if that
reasoning were wrong.

## The Fenwick alternative

Same as yesterday, from the other end. Walk the prefix array left to right and
keep a frequency table of the prefixes already seen. For the current `P[j]`, the
earlier `P[i]` that work are the ones in `[P[j] - upper, P[j] - lower]`, which is
a range query on the table.

Compress the prefix values to ranks first. The query bounds `P[j] - upper` and
`P[j] - lower` are usually not prefix values themselves, so I binary search them
into the sorted list rather than looking them up in a map. That was the one
thing that needed thought: a `Map` lookup like yesterday would just return
`undefined` for a value that is not in the array.

This is the problem where the BIT starts to earn its keep, because the question
is a range `[a, b]` instead of "everything below". Yesterday I wrote that this
was when I would reach for it. I still wrote the merge sort first.

## Complexity

| version     | time         | space  |
| ----------- | ------------ | ------ |
| brute force | `O(n^2)`     | `O(1)` |
| merge sort  | `O(n log n)` | `O(n)` |
| Fenwick     | `O(n log n)` | `O(n)` |

## Note to self

Days 138 and 139 back to back were the right call, same as the 126 to 128 block.
Merge-sort counting is now a pattern I can name instead of a trick I read once.
Reverse Pairs (493) is the third problem in the family and I am leaving it for
the weekly sessions on purpose, as a check that it stuck.
