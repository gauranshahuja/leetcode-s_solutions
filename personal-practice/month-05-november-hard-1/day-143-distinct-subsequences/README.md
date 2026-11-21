# Day 143 - Distinct Subsequences

LeetCode 115 · Hard · 2D DP · Saturday, 21 November 2026 · ~55 min, 3 attempts

## Problem

Count how many distinct subsequences of `s` are equal to `t`. "Distinct" means
different sets of positions, not different strings.

```
s = "rabbbit", t = "rabbit"  ->  3   (which of the three b's to drop)
s = "babgbag", t = "bag"     ->  5
```

## The state

`dp[i][j]` = number of ways to build `t[0..j)` out of `s[0..i)`.

Look at the last character of the `s` prefix, `s[i-1]`. Two choices:

- **skip it**: `dp[i-1][j]` ways, it plays no part.
- **use it** to match `t[j-1]`, only if the characters are equal:
  `dp[i-1][j-1]` ways to build the rest.

```js
dp[i][j] = dp[i - 1][j];
if (s[i - 1] === t[j - 1]) dp[i][j] += dp[i - 1][j - 1];
```

Base cases: `dp[i][0] = 1` for every `i` (the empty `t` is built once, by
picking nothing), and `dp[0][j] = 0` for `j > 0`.

This is the same table shape as Day 126 (Edit Distance) and Days 127-128.
Coming back to it after two weeks of other things, the transition took me about
ten minutes to state. In early November that would have been an hour. The
2D DP block did stick.

## The bugs

1. Forgot the base case column. Left `dp[i][0]` at 0, so everything was 0. Every
   answer came out 0, which at least made it obvious.
2. In the one-row version I looped `j` left to right. Then `dp[j - 1]` has
   already been updated for the current character of `s`, so one `s` character
   gets used for two positions of `t`. `"aaaaaa"` and `"aaa"` gave 56 instead
   of 20. Right to left fixes it, the same reason the 0/1 knapsack on Day 090
   loops backwards. I keep relearning this one.

## Big numbers

The problem says the answer fits in 32 bits, but intermediate cells can be much
larger in other test cases on the site. In JS that is fine up to `2^53`. If it
ever was not, `BigInt` for the row would be the fix. Not needed for these tests.

## Complexity

| version          | time         | space      |
| ---------------- | ------------ | ---------- |
| enumerate picks  | exponential  | `O(n)`     |
| 2D table         | `O(m n)`     | `O(m n)`   |
| one row          | `O(m n)`     | `O(n)`     |
