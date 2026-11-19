'use strict';

const { test, summary } = require('../../lib/check');
const { PriorityQueue } = require('../../lib/structures');

function medianSlidingWindowBrute(nums, k) {
  const out = [];
  for (let i = 0; i + k <= nums.length; i += 1) {
    const w = nums.slice(i, i + k).sort((a, b) => a - b);
    out.push(k % 2 ? w[k >> 1] : (w[k / 2 - 1] + w[k / 2]) / 2);
  }
  return out;
}

function medianSlidingWindow(nums, k) {
  const low = new PriorityQueue((a, b) => b - a); // max-heap, lower half
  const high = new PriorityQueue((a, b) => a - b); // min-heap, upper half
  const delayed = new Map(); // value -> how many stale copies are still in a heap
  let lowSize = 0; // live elements only
  let highSize = 0;

  const prune = (heap) => {
    while (!heap.isEmpty() && delayed.get(heap.peek())) {
      const v = heap.pop();
      delayed.set(v, delayed.get(v) - 1);
    }
  };

  const rebalance = () => {
    if (lowSize > highSize + 1) {
      high.push(low.pop());
      lowSize -= 1;
      highSize += 1;
      prune(low);
    } else if (lowSize < highSize) {
      low.push(high.pop());
      highSize -= 1;
      lowSize += 1;
      prune(high);
    }
  };

  const add = (v) => {
    if (low.isEmpty() || v <= low.peek()) {
      low.push(v);
      lowSize += 1;
    } else {
      high.push(v);
      highSize += 1;
    }
    rebalance();
  };

  const remove = (v) => {
    delayed.set(v, (delayed.get(v) || 0) + 1);
    if (v <= low.peek()) {
      lowSize -= 1;
      if (v === low.peek()) prune(low);
    } else {
      highSize -= 1;
      if (v === high.peek()) prune(high);
    }
    rebalance();
  };

  const median = () => (k % 2 ? low.peek() : (low.peek() + high.peek()) / 2);

  const out = [];
  for (let i = 0; i < nums.length; i += 1) {
    add(nums[i]);
    if (i >= k) remove(nums[i - k]);
    if (i >= k - 1) out.push(median());
  }
  return out;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test(
  'example 1, k = 3',
  medianSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3),
  [1, -1, -1, 3, 5, 6]
);
test(
  'example 2, k = 4',
  medianSlidingWindow([1, 2, 3, 4, 2, 3, 1, 4, 2], 4),
  [2.5, 2.5, 3, 2.5, 2.5, 2.5]
);
test('k = 1 is the array itself', medianSlidingWindow([5, -2, 9], 1), [5, -2, 9]);
test('k = n is one median', medianSlidingWindow([4, 1, 3, 2], 4), [2.5]);
test('duplicates leaving and entering', medianSlidingWindow([2, 2, 2, 1, 1, 2, 2], 3), [2, 2, 1, 1, 2]);
test(
  'extreme values: average without overflow trouble',
  medianSlidingWindow([2147483647, 2147483647], 2),
  [2147483647]
);

const rand = seeded(20261119);
const cases = Array.from({ length: 40 }, () => {
  const len = 1 + Math.floor(rand() * 60);
  const k = 1 + Math.floor(rand() * len);
  const a = Array.from({ length: len }, () => Math.floor(rand() * 15) - 7);
  return [a, k];
});
test(
  '40 random windows with lots of duplicates: heaps match sort-every-window',
  cases.map(([a, k]) => medianSlidingWindow(a, k)),
  cases.map(([a, k]) => medianSlidingWindowBrute(a, k))
);

const big = Array.from({ length: 3000 }, () => Math.floor(rand() * 200) - 100);
test('3000 values, k = 37', medianSlidingWindow(big, 37), medianSlidingWindowBrute(big, 37));

summary('Day 141 - Sliding Window Median');

module.exports = { medianSlidingWindow, medianSlidingWindowBrute };
