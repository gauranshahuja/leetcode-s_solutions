'use strict';

const { test, summary } = require('../../lib/check');
const { PriorityQueue } = require('../../lib/structures');

// dp[k] = furthest distance reachable using exactly k stops, O(n^2)
function minRefuelStopsDP(target, startFuel, stations) {
  const n = stations.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = startFuel;
  for (let i = 0; i < n; i += 1) {
    const [pos, fuel] = stations[i];
    for (let k = i; k >= 0; k -= 1) {
      if (dp[k] >= pos) dp[k + 1] = Math.max(dp[k + 1], dp[k] + fuel);
    }
  }
  for (let k = 0; k <= n; k += 1) {
    if (dp[k] >= target) return k;
  }
  return -1;
}

function minRefuelStops(target, startFuel, stations) {
  const passed = new PriorityQueue((a, b) => b - a);   // fuel of stations driven past
  let reach = startFuel;
  let stops = 0;
  let i = 0;

  while (reach < target) {
    while (i < stations.length && stations[i][0] <= reach) {
      passed.push(stations[i][1]);
      i += 1;
    }
    if (passed.isEmpty()) return -1;
    reach += passed.pop();   // pretend I stopped at the best one I already passed
    stops += 1;
  }

  return stops;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('already enough fuel', minRefuelStops(1, 1, []), 0);
test('cannot reach the first station', minRefuelStops(100, 1, [[10, 100]]), -1);
test(
  'example: two stops',
  minRefuelStops(100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]),
  2
);
test('arriving with exactly zero fuel still counts', minRefuelStops(100, 50, [[50, 50]]), 1);
test(
  'best station is not the nearest one',
  minRefuelStops(100, 25, [[5, 10], [10, 75], [20, 10], [25, 5]]),
  1
);
test('runs dry between stations', minRefuelStops(100, 10, [[10, 10], [30, 100]]), -1);

const rand = seeded(20261123);
const cases = Array.from({ length: 300 }, () => {
  const n = Math.floor(rand() * 12);
  const target = 20 + Math.floor(rand() * 200);
  const positions = [...new Set(Array.from({ length: n }, () => 1 + Math.floor(rand() * (target - 1))))].sort(
    (a, b) => a - b
  );
  const stations = positions.map((p) => [p, 1 + Math.floor(rand() * 60)]);
  return [target, 1 + Math.floor(rand() * 60), stations];
});
test(
  '300 random trips: heap greedy matches the O(n^2) DP',
  cases.map((c) => minRefuelStops(...c)),
  cases.map((c) => minRefuelStopsDP(...c))
);

summary('Day 145 - Minimum Number of Refueling Stops');

module.exports = { minRefuelStops, minRefuelStopsDP };
