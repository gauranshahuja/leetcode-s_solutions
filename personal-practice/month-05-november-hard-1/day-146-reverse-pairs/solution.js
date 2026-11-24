'use strict';

const { test, summary } = require('../../lib/check');

function reversePairsBrute(nums) {
  let count = 0;
  for (let i = 0; i < nums.length; i += 1) {
    for (let j = i + 1; j < nums.length; j += 1) {
      if (nums[i] > 2 * nums[j]) count += 1;
    }
  }
  return count;
}

function reversePairs(nums) {
  const arr = nums.slice();
  const buffer = new Array(arr.length);

  function sortCount(lo, hi) {
    if (hi - lo <= 1) return 0;

    const mid = lo + ((hi - lo) >> 1);
    let count = sortCount(lo, mid) + sortCount(mid, hi);

    // count first, on the two sorted halves, before the merge mixes them
    let j = mid;
    for (let i = lo; i < mid; i += 1) {
      while (j < hi && arr[i] > 2 * arr[j]) j += 1;
      count += j - mid;
    }

    let i = lo;
    let k = mid;
    let out = lo;
    while (i < mid || k < hi) {
      if (k >= hi || (i < mid && arr[i] <= arr[k])) buffer[out++] = arr[i++];
      else buffer[out++] = arr[k++];
    }
    for (let t = lo; t < hi; t += 1) arr[t] = buffer[t];

    return count;
  }

  return sortCount(0, arr.length);
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example: [1,3,2,3,1]', reversePairs([1, 3, 2, 3, 1]), 2);
test('example: [2,4,3,5,1]', reversePairs([2, 4, 3, 5, 1]), 3);
test('empty and single', [reversePairs([]), reversePairs([7])], [0, 0]);
test('exactly double is not a pair', reversePairs([4, 2]), 0);
test('negatives: -1 > 2 * -1', reversePairs([-1, -1]), 1);
test(
  'values at the 32-bit edge do not overflow',
  reversePairs([2147483647, 2147483647, 2147483647, 2147483647, 2147483647, 2147483647]),
  0
);
test('input array is not mutated', (() => {
  const a = [5, 1, 4, 2];
  reversePairs(a);
  return a;
})(), [5, 1, 4, 2]);

const rand = seeded(20261124);
const big = Array.from({ length: 2000 }, () => Math.floor(rand() * 400) - 200);
test('2000 values: merge sort matches the O(n^2) oracle', reversePairs(big), reversePairsBrute(big));

summary('Day 146 - Reverse Pairs');

module.exports = { reversePairs, reversePairsBrute };
