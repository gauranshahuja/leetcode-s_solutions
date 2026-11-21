'use strict';

const { test, summary } = require('../../lib/check');

function numDistinctBrute(s, t) {
  let count = 0;
  function pick(i, j) {
    if (j === t.length) {
      count += 1;
      return;
    }
    if (s.length - i < t.length - j) return;
    for (let k = i; k < s.length; k += 1) {
      if (s[k] === t[j]) pick(k + 1, j + 1);
    }
  }
  pick(0, 0);
  return count;
}

// dp[i][j] = ways to form t[0..j) from s[0..i)
function numDistinct2D(s, t) {
  const m = s.length;
  const n = t.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = 1;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      dp[i][j] = dp[i - 1][j];
      if (s[i - 1] === t[j - 1]) dp[i][j] += dp[i - 1][j - 1];
    }
  }
  return dp[m][n];
}

// one row, j walks right to left so dp[j - 1] is still the old row
function numDistinct(s, t) {
  const n = t.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (const ch of s) {
    for (let j = n; j >= 1; j -= 1) {
      if (ch === t[j - 1]) dp[j] += dp[j - 1];
    }
  }
  return dp[n];
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example 1: rabbbit / rabbit', numDistinct('rabbbit', 'rabbit'), 3);
test('example 2: babgbag / bag', numDistinct('babgbag', 'bag'), 5);
test('empty t is matched once', numDistinct('abc', ''), 1);
test('t longer than s', numDistinct('ab', 'abc'), 0);
test('all same letter: C(6, 3)', numDistinct('aaaaaa', 'aaa'), 20);
test(
  '2D table agrees',
  [numDistinct2D('rabbbit', 'rabbit'), numDistinct2D('babgbag', 'bag'), numDistinct2D('aaaaaa', 'aaa')],
  [3, 5, 20]
);

const rand = seeded(20261121);
const word = (len) => Array.from({ length: len }, () => 'ab'[Math.floor(rand() * 2)]).join('');
const pairs = Array.from({ length: 40 }, () => [word(1 + Math.floor(rand() * 12)), word(Math.floor(rand() * 4))]);
test(
  '40 random pairs over {a, b}: 1D row matches brute-force enumeration',
  pairs.map(([s, t]) => numDistinct(s, t)),
  pairs.map(([s, t]) => numDistinctBrute(s, t))
);
test(
  '40 random pairs: 1D row matches the 2D table',
  pairs.map(([s, t]) => numDistinct(s, t)),
  pairs.map(([s, t]) => numDistinct2D(s, t))
);

summary('Day 143 - Distinct Subsequences');

module.exports = { numDistinct, numDistinct2D, numDistinctBrute };
