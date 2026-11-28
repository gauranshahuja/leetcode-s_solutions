'use strict';

const { test, summary } = require('../../lib/check');

// brute force: try every cut as the first one, recurse on the two pieces
function minCostBrute(n, cuts) {
  const go = (lo, hi, list) => {
    const inside = list.filter((c) => c > lo && c < hi);
    if (inside.length === 0) return 0;
    let best = Infinity;
    for (const c of inside) {
      best = Math.min(best, hi - lo + go(lo, c, inside) + go(c, hi, inside));
    }
    return best;
  };
  return go(0, n, cuts);
}

function minCost(n, cuts) {
  const points = [0, ...[...cuts].sort((a, b) => a - b), n];
  const m = points.length;
  // dp[i][j] = cheapest way to make every cut strictly between points[i] and points[j]
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));

  for (let gap = 2; gap < m; gap += 1) {
    for (let i = 0; i + gap < m; i += 1) {
      const j = i + gap;
      let best = Infinity;
      for (let k = i + 1; k < j; k += 1) {
        const cost = dp[i][k] + dp[k][j];
        if (cost < best) best = cost;
      }
      dp[i][j] = best + points[j] - points[i];
    }
  }

  return dp[0][m - 1];
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example 1: n = 7, cuts [1,3,4,5]', minCost(7, [1, 3, 4, 5]), 16);
test('example 2: n = 9, cuts [5,6,1,4,2]', minCost(9, [5, 6, 1, 4, 2]), 22);
test('one cut costs the whole stick', minCost(10, [3]), 10);
test('cuts given unsorted give the same answer as sorted', minCost(9, [6, 1, 5, 2, 4]), minCost(9, [1, 2, 4, 5, 6]));
test('two cuts: cut the middle-ish one first', minCost(10, [2, 8]), 18);

const rand = seeded(20261128);
const randomCases = Array.from({ length: 40 }, () => {
  const n = 10 + Math.floor(rand() * 30);
  const set = new Set();
  const count = 1 + Math.floor(rand() * 6);
  while (set.size < count) set.add(1 + Math.floor(rand() * (n - 1)));
  return [n, [...set]];
});
test(
  '40 random sticks: DP matches trying every first cut',
  randomCases.map(([n, c]) => minCost(n, c)),
  randomCases.map(([n, c]) => minCostBrute(n, c))
);

summary('Day 150 - Minimum Cost to Cut a Stick');

module.exports = { minCost, minCostBrute };
