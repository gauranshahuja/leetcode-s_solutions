# Day 151 - Word Break II

LeetCode 140 · Hard · Backtracking with memo · Sunday, 29 November 2026 · ~45 min, 2 attempts

## Problem

Day 113 asked whether `s` can be split into dictionary words. This one wants
every split, as sentences.

```
s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]
->  ["cats and dog", "cat sand dog"]
```

## From Day 113

Day 113 was a boolean DP over prefixes: `ok[i]` is true if `s.slice(0, i)`
splits. That cannot just be extended, because the answer here is a list of
strings, and the number of sentences can be exponential. Think `"aaaa..."` with
`["a", "aa", "aaa"]`.

So the DP does not save the output size. What it saves is recomputing the same
suffix. `from(start)` returns every sentence for `s.slice(start)`, memoised by
`start`. Each start index is solved once, and the work after that is just
gluing the current word onto each sentence from the rest.

```js
for (const rest of from(end)) {
  result.push(rest === '' ? piece : `${piece} ${rest}`);
}
```

I also cap the inner loop at the longest dictionary word, same trick as Day
113. No word is longer than 10 characters, so there is no point slicing 20.

## The bug

First version always wrote `${piece} ${rest}`, and the base case returned
`['']`. So every sentence ended with a trailing space: `"cats and dog "`. The
examples failed on string comparison, which made it obvious at least. Fix is
the `rest === ''` check. There is a test for `wordBreak('a', ['a'])` because
that is the smallest case that shows it.

I thought about making the base case `[]` instead and handling it differently,
but then "no way to finish" and "nothing left to finish" look the same, and that
is a worse bug to have.

## Complexity

| version          | time                        | space           |
| ---------------- | --------------------------- | --------------- |
| plain backtrack  | exponential, repeats work   | `O(n)` stack    |
| memo             | `O(n * L)` calls plus output | memo holds output |

`L` is the longest word. The output itself can be exponential, so nothing beats
that in the worst case. The memo only stops the same suffix being solved twice.
The random test compares against the plain backtracking on short `a`/`b`
strings, sorted, since the order of sentences does not matter.
