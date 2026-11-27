'use strict';

const { test, summary } = require('../../lib/check');
const { PriorityQueue } = require('../../lib/structures');

// height at every relevant x, then keep the points where it changes
function getSkylineBrute(buildings) {
  const xs = [...new Set(buildings.flatMap(([l, r]) => [l, r]))].sort((a, b) => a - b);
  const out = [];
  for (const x of xs) {
    let h = 0;
    for (const [l, r, height] of buildings) {
      if (l <= x && x < r) h = Math.max(h, height);
    }
    if (!out.length || out[out.length - 1][1] !== h) out.push([x, h]);
  }
  return out;
}

function getSkyline(buildings) {
  // [x, height, right]: starts carry their right edge, ends have height 0
  const events = [];
  for (const [l, r, h] of buildings) {
    events.push([l, h, r]);
    events.push([r, 0, 0]);
  }
  // equal x: process starts before ends, and taller starts first
  events.sort((a, b) => a[0] - b[0] || b[1] - a[1]);

  const live = new PriorityQueue((a, b) => b[0] - a[0]);   // [height, right]
  live.push([0, Infinity]);
  const out = [];

  for (const [x, h, r] of events) {
    if (h > 0) live.push([h, r]);
    // lazy delete: drop buildings that already ended at or before x
    while (live.peek()[1] <= x) live.pop();

    const top = live.peek()[0];
    if (!out.length || out[out.length - 1][1] !== top) out.push([x, top]);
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
  'example 1',
  getSkyline([[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]),
  [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]
);
test('example 2: same height side by side merges', getSkyline([[0, 2, 3], [2, 5, 3]]), [[0, 3], [5, 0]]);
test('single building', getSkyline([[1, 4, 7]]), [[1, 7], [4, 0]]);
test('two starts at the same x: only the taller one shows', getSkyline([[1, 5, 3], [1, 3, 8]]), [[1, 8], [3, 3], [5, 0]]);
test('one ends where a taller one starts', getSkyline([[0, 2, 3], [2, 4, 5]]), [[0, 3], [2, 5], [4, 0]]);
test('one ends where a shorter one starts', getSkyline([[0, 2, 5], [2, 4, 3]]), [[0, 5], [2, 3], [4, 0]]);
test('nested building is invisible', getSkyline([[0, 10, 9], [2, 4, 5]]), [[0, 9], [10, 0]]);
test('gap between buildings drops to 0', getSkyline([[0, 1, 2], [3, 4, 2]]), [[0, 2], [1, 0], [3, 2], [4, 0]]);

const rand = seeded(20261127);
const cities = Array.from({ length: 300 }, () =>
  Array.from({ length: 1 + Math.floor(rand() * 10) }, () => {
    const l = Math.floor(rand() * 20);
    return [l, l + 1 + Math.floor(rand() * 8), 1 + Math.floor(rand() * 6)];
  }).sort((a, b) => a[0] - b[0])
);
test('300 random cities: sweep matches the brute force', cities.map(getSkyline), cities.map(getSkylineBrute));

summary('Day 149 - The Skyline Problem');

module.exports = { getSkyline, getSkylineBrute };
