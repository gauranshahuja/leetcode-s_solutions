'use strict';

const { test, summary } = require('../../lib/check');

// brute force: plain backtracking, no memo
function wordBreakBrute(s, wordDict) {
  const words = new Set(wordDict);
  const out = [];
  const walk = (start, parts) => {
    if (start === s.length) {
      out.push(parts.join(' '));
      return;
    }
    for (let end = start + 1; end <= s.length; end += 1) {
      const piece = s.slice(start, end);
      if (words.has(piece)) walk(end, [...parts, piece]);
    }
  };
  walk(0, []);
  return out;
}

function wordBreak(s, wordDict) {
  const words = new Set(wordDict);
  let maxLen = 0;
  for (const w of words) maxLen = Math.max(maxLen, w.length);

  const memo = new Map(); // start index -> every sentence for s.slice(start)

  const from = (start) => {
    if (start === s.length) return [''];
    if (memo.has(start)) return memo.get(start);

    const result = [];
    const limit = Math.min(s.length, start + maxLen);
    for (let end = start + 1; end <= limit; end += 1) {
      const piece = s.slice(start, end);
      if (!words.has(piece)) continue;
      for (const rest of from(end)) {
        result.push(rest === '' ? piece : `${piece} ${rest}`);
      }
    }

    memo.set(start, result);
    return result;
  };

  return from(0);
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

const opts = { unordered: true };

test(
  'example 1: catsanddog',
  wordBreak('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog']),
  ['cats and dog', 'cat sand dog'],
  opts
);
test(
  'example 2: pineapplepenapple',
  wordBreak('pineapplepenapple', ['apple', 'pen', 'applepen', 'pine', 'pineapple']),
  ['pine apple pen apple', 'pineapple pen apple', 'pine applepen apple'],
  opts
);
test('example 3: no sentence at all', wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), []);
test('whole string is one word', wordBreak('leetcode', ['leetcode']), ['leetcode']);
test('the trailing-space bug case: one word, no extra space', wordBreak('a', ['a']), ['a']);
test(
  'aaaa with a, aa: every composition of 4',
  wordBreak('aaaa', ['a', 'aa']).length,
  5
);

const rand = seeded(20261129);
const alphabet = ['a', 'b'];
const dict = ['a', 'b', 'ab', 'ba', 'aab', 'bba', 'abab'];
const strings = Array.from({ length: 30 }, () => {
  const len = 1 + Math.floor(rand() * 12);
  return Array.from({ length: len }, () => alphabet[Math.floor(rand() * 2)]).join('');
});
test(
  '30 random strings: memo version matches plain backtracking',
  strings.map((s) => wordBreak(s, dict).sort()),
  strings.map((s) => wordBreakBrute(s, dict).sort())
);

summary('Day 151 - Word Break II');

module.exports = { wordBreak, wordBreakBrute };
