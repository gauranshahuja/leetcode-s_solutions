# Day 146 - Reverse Pairs

LeetCode 493 · Hard · Merge sort counting · Tuesday, 24 November 2026 · ~35 min, 1 attempt

## Why this one, today

On Day 139 I left Reverse Pairs alone on purpose, as a check a week later that
the merge-sort counting pattern had actually stuck and was not just yesterday's
code still warm in my head. A week later: first try, 35 minutes. I'll take it.

## Problem

Count pairs `i < j` with `nums[i] > 2 * nums[j]`.

```
[1, 3, 2, 3, 1]  ->  2      (3, 1) at indices 1,4 and 3,4
[2, 4, 3, 5, 1]  ->  3
```

## The shape

Third time this family has shown up, so I wrote it down before touching code:
"pairs `i < j` where the later value relates to the earlier one" means sort,
and count the cross pairs between the two sorted halves at every merge. Every
pair crosses at exactly one level.

Day 138 counted "smaller". Day 139 counted "difference in a window". Today it is
"more than double".

## The one thing that is different

The comparison used for counting is not the comparison used for merging. I
cannot count inside the merge loop like Day 138 did, because `a > 2b` and
`a > b` disagree: the merge decides order with `<=`, the count needs `> 2 *`.
So the `2 * nums[j]` comparison runs as its own pass on the two sorted halves,
**before** merging:

```js
let j = mid;
for (let i = lo; i < mid; i += 1) {
  while (j < hi && arr[i] > 2 * arr[j]) j += 1;
  count += j - mid;
}
```

Left half ascending means the threshold only moves right, so `j` never resets.
Linear per level. Then an ordinary merge.

This is exactly what I did on Day 139 (count first, merge after, two loops), and
the note there said doing both in one loop is how I would get it wrong. Glad I
listened to myself.

## Things I checked instead of finding them as bugs

- `2 * nums[j]` overflows 32-bit ints in Java/C++, which is the classic trap on
  this problem. In JS it is a double and exact, so no `long` needed. There is a
  test with six copies of `2^31 - 1` anyway.
- Negatives: `-1 > 2 * -1` is `-1 > -2`, true. The sorted-window argument still
  holds because doubling is monotonic.
- I copy the input, since the merge sort reorders it in place and the caller
  should not get a sorted array back.

## Complexity

| version | time | space |
| --- | --- | --- |
| brute force | `O(n^2)` | `O(1)` |
| merge sort | `O(n log n)` | `O(n)` |

A Fenwick version works too (compress all `nums` and `2 * nums` values together)
but I did not write it. Day 139 already has one, and the point today was the
merge sort from memory.
