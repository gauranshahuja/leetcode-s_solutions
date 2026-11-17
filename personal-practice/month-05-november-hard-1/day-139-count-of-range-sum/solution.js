'use strict';

const { test, summary } = require('../../lib/check');

function countRangeSumBrute(nums, lower, upper) {
  let count = 0;
  for (let i = 0; i < nums.length; i += 1) {
    let sum = 0;
    for (let j = i; j < nums.length; j += 1) {
      sum += nums[j];
      if (sum >= lower && sum <= upper) count += 1;
    }
  }
  return count;
}

function countRangeSum(nums, lower, upper) {
  const prefix = new Array(nums.length + 1);
  prefix[0] = 0;
  for (let i = 0; i < nums.length; i += 1) prefix[i + 1] = prefix[i] + nums[i];

  const buffer = new Array(prefix.length);

  function sortCount(lo, hi) {
    if (hi - lo <= 1) return 0;

    const mid = lo + ((hi - lo) >> 1);
    let count = sortCount(lo, mid) + sortCount(mid, hi);

    // both halves sorted: for each left prefix, the right prefixes that land
    // in [left + lower, left + upper] form one contiguous window
    let from = mid;
    let to = mid;
    for (let i = lo; i < mid; i += 1) {
      while (from < hi && prefix[from] - prefix[i] < lower) from += 1;
      while (to < hi && prefix[to] - prefix[i] <= upper) to += 1;
      count += to - from;
    }

    let i = lo;
    let j = mid;
    let out = lo;
    while (i < mid || j < hi) {
      if (j >= hi || (i < mid && prefix[i] <= prefix[j])) {
        buffer[out] = prefix[i];
        i += 1;
      } else {
        buffer[out] = prefix[j];
        j += 1;
      }
      out += 1;
    }
    for (let t = lo; t < hi; t += 1) prefix[t] = buffer[t];

    return count;
  }

  return sortCount(0, prefix.length);
}

function countRangeSumBIT(nums, lower, upper) {
  const prefix = [0];
  for (const v of nums) prefix.push(prefix[prefix.length - 1] + v);

  const sorted = [...new Set(prefix)].sort((a, b) => a - b);
  const tree = new Array(sorted.length + 1).fill(0);

  // first index in sorted with value >= x (0..sorted.length)
  const lowerBound = (x) => {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const bump = (i) => {
    for (let k = i; k < tree.length; k += k & -k) tree[k] += 1;
  };
  const seenUpTo = (i) => {
    let total = 0;
    for (let k = i; k > 0; k -= k & -k) total += tree[k];
    return total;
  };

  let count = 0;
  for (const p of prefix) {
    // earlier prefixes q with p - upper <= q <= p - lower
    const left = lowerBound(p - upper);
    const right = lowerBound(p - lower + 1);
    count += seenUpTo(right) - seenUpTo(left);
    bump(lowerBound(p) + 1);
  }
  return count;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example: [-2,5,-1], [-2,2]', countRangeSum([-2, 5, -1], -2, 2), 3);
test('single zero, range [0,0]', countRangeSum([0], 0, 0), 1);
test('empty array has no ranges', countRangeSum([], -5, 5), 0);
test('every range of [0,0,0] sums to 0', countRangeSum([0, 0, 0], 0, 0), 6);
test('range starting at index 0 is counted (the prefix[0] bug)', countRangeSum([3, -1], 3, 3), 1);
test('nothing fits', countRangeSum([1, 2, 3], 100, 200), 0);
test(
  'differences past the 32-bit range stay exact',
  countRangeSum([2147483647, -2147483648, -1, 0], -1, 0),
  4
);
test(
  'Fenwick version agrees on the small cases',
  [
    [[-2, 5, -1], -2, 2],
    [[0, 0, 0], 0, 0],
    [[3, -1], 3, 3],
    [[1, 2, 3], 100, 200],
    [[2147483647, -2147483648, -1, 0], -1, 0],
  ].map(([a, lo, hi]) => countRangeSumBIT(a, lo, hi)),
  [3, 6, 1, 0, 4]
);

const rand = seeded(20261117);
const big = Array.from({ length: 1500 }, () => Math.floor(rand() * 41) - 20);
test('1500 values: merge sort matches the O(n^2) oracle', countRangeSum(big, -7, 12), countRangeSumBrute(big, -7, 12));
test('1500 values: Fenwick matches the merge sort', countRangeSumBIT(big, -7, 12), countRangeSum(big, -7, 12));

summary('Day 139 - Count of Range Sum');

module.exports = { countRangeSum, countRangeSumBIT, countRangeSumBrute };
