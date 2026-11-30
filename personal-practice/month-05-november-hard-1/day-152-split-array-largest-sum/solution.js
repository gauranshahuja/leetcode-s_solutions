'use strict';

const { test, summary } = require('../../lib/check');

// brute force: DP over (prefix length, pieces used)
function splitArrayBrute(nums, k) {
  const n = nums.length;
  const prefix = [0];
  for (const v of nums) prefix.push(prefix[prefix.length - 1] + v);

  const dp = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(Infinity));
  dp[0][0] = 0;
  for (let i = 1; i <= n; i += 1) {
    for (let p = 1; p <= Math.min(i, k); p += 1) {
      for (let j = p - 1; j < i; j += 1) {
        const largest = Math.max(dp[j][p - 1], prefix[i] - prefix[j]);
        if (largest < dp[i][p]) dp[i][p] = largest;
      }
    }
  }
  return dp[n][k];
}

// how many pieces do I need if no piece may exceed cap?
function piecesNeeded(nums, cap) {
  let pieces = 1;
  let running = 0;
  for (const v of nums) {
    if (running + v > cap) {
      pieces += 1;
      running = v;
    } else {
      running += v;
    }
  }
  return pieces;
}

function splitArray(nums, k) {
  let lo = Math.max(...nums); // every piece holds at least its biggest element
  let hi = nums.reduce((a, b) => a + b, 0); // one piece holds everything

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (piecesNeeded(nums, mid) <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example 1: [7,2,5,10,8], k = 2', splitArray([7, 2, 5, 10, 8], 2), 18);
test('example 2: [1,2,3,4,5], k = 2', splitArray([1, 2, 3, 4, 5], 2), 9);
test('k = 1 is the whole sum', splitArray([1, 4, 4], 1), 9);
test('k = n is the biggest element', splitArray([1, 4, 4], 3), 4);
test('zeros are allowed', splitArray([0, 0, 0, 5, 0], 2), 5);
test('single element', splitArray([10], 1), 10);

const rand = seeded(20261130);
const cases = Array.from({ length: 60 }, () => {
  const n = 1 + Math.floor(rand() * 12);
  const nums = Array.from({ length: n }, () => Math.floor(rand() * 50));
  const k = 1 + Math.floor(rand() * n);
  return [nums, k];
});
test(
  '60 random arrays: binary search matches the DP',
  cases.map(([a, k]) => splitArray(a, k)),
  cases.map(([a, k]) => splitArrayBrute(a, k))
);

summary('Day 152 - Split Array Largest Sum');

module.exports = { splitArray, splitArrayBrute, piecesNeeded };
