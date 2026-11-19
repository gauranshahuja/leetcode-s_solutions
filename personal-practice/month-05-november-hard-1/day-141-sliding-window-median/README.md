# Day 141 - Sliding Window Median

LeetCode 480 · Hard · Two heaps with lazy deletion · Thursday, 19 November 2026 · ~1 hr 50 min, 4 attempts

## Problem

Slide a window of size `k` across `nums` and return the median of every window.
Odd `k`: the middle value. Even `k`: the average of the two middle values.

```
nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3  ->  [1, -1, -1, 3, 5, 6]
```

## Starting from Day 135

Find Median from Data Stream was two heaps: a max-heap for the lower half, a
min-heap for the upper half, sizes kept equal or the lower one bigger by one.
The median is then sitting on the heap tops.

Today adds one operation that day never needed: **remove** the element leaving
the window. And a binary heap cannot remove an arbitrary value. You can only
take the top.

## Lazy deletion

The trick I worked out (slowly) is to not remove anything right away. Write the
leaving value into a `delayed` map, `value -> how many stale copies`, and only
throw it away when it surfaces at the top of a heap. Stale values buried in the
middle of a heap do no harm, as long as I never read them.

The catch is that `heap.size` now lies. It counts the stale copies too. So I
keep my own `lowSize` and `highSize` that count live elements only, and do all
the balancing on those.

Rules that made it work:

1. After anything that can change a heap's top, `prune` that heap: pop while
   the top is in `delayed`.
2. To decide which side a leaving value belongs to, compare with `low.peek()`.
   Values `<= low.peek()` are in the lower half. This only works because rule 1
   guarantees `low.peek()` is live.
3. Rebalance on the live counts, and prune the heap I just popped from.

## The bugs, in order

Four attempts, so this section is long.

1. **Rebalanced on `heap.size`.** The heaps drifted further out of balance with
   every slide, because stale elements still counted. Medians were right for
   the first two windows and wrong after. That is what made me add the live
   counters.
2. **Forgot to prune after moving an element across.** Popping `low` to feed
   `high` can expose a stale value on top of `low`. Next median read garbage.
3. **Wrong expected value in my own test.** For example 2 I had typed
   `[2.5, 2.5, 3, 3, ...]` from memory. Window `[4, 2, 3, 1]` has median 2.5,
   not 3. Twenty minutes looking for a bug in correct code. The random
   cross-check against the brute force is what convinced me the code was fine
   and my test was not.
4. Mixed up the remove-side test as `v < low.peek()`. A leaving value equal to
   the lower top went into the wrong counter. Showed up only on the
   duplicates test, which is why that test exists.

## Overflow

Not an issue in JS. `(2147483647 + 2147483647) / 2` is exact as a double. In
Java this is the classic trap and you would write `a / 2.0 + b / 2.0`.

## Complexity

| version             | time           | space  |
| ------------------- | -------------- | ------ |
| sort every window   | `O(n k log k)` | `O(k)` |
| two heaps, lazy     | `O(n log n)`   | `O(n)` |

The heaps can hold up to `n` values in the worst case, because stale ones are
only cleared when they reach the top. Fine in practice.

## Note to self

This is the hardest "add one operation to a known structure" problem I have
done. Day 134 (LFU) was the same kind of hard: the idea is small, keeping
everything in sync is the work.
