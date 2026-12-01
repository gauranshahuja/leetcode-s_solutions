'use strict';

const { test, summary } = require('../../lib/check');

// brute force: Bellman-Ford style relaxation over stops, one bus ride per round
function numBusesBrute(routes, source, target) {
  if (source === target) return 0;
  const best = new Map([[source, 0]]);
  for (let round = 1; round <= routes.length; round += 1) {
    const next = new Map(best);
    for (const route of routes) {
      if (!route.some((s) => best.has(s) && best.get(s) === round - 1)) continue;
      for (const s of route) if (!next.has(s)) next.set(s, round);
    }
    if (next.has(target)) return next.get(target);
    if (next.size === best.size) return -1;
    best.clear();
    for (const [k, v] of next) best.set(k, v);
  }
  return -1;
}

function numBusesToDestination(routes, source, target) {
  if (source === target) return 0;

  // stop -> list of routes that pass through it
  const routesAt = new Map();
  routes.forEach((route, r) => {
    for (const stop of route) {
      if (!routesAt.has(stop)) routesAt.set(stop, []);
      routesAt.get(stop).push(r);
    }
  });
  if (!routesAt.has(source) || !routesAt.has(target)) return -1;

  // BFS where a node is a route, not a stop
  const usedRoute = new Array(routes.length).fill(false);
  const seenStop = new Set([source]);
  let frontier = [];
  for (const r of routesAt.get(source)) {
    usedRoute[r] = true;
    frontier.push(r);
  }

  let buses = 1;
  while (frontier.length > 0) {
    const next = [];
    for (const r of frontier) {
      for (const stop of routes[r]) {
        if (stop === target) return buses;
        if (seenStop.has(stop)) continue;
        seenStop.add(stop);
        for (const other of routesAt.get(stop)) {
          if (usedRoute[other]) continue;
          usedRoute[other] = true;
          next.push(other);
        }
      }
    }
    frontier = next;
    buses += 1;
  }
  return -1;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example 1: two buses via stop 7', numBusesToDestination([[1, 2, 7], [3, 6, 7]], 1, 6), 2);
test(
  'example 2: target unreachable',
  numBusesToDestination([[7, 12], [4, 5, 15], [6], [15, 19], [9, 12, 13]], 15, 12),
  -1
);
test('source equals target: zero buses, even if no route has it', numBusesToDestination([[1, 2]], 9, 9), 0);
test('same route: one bus', numBusesToDestination([[1, 2, 3, 4]], 1, 4), 1);
test('target on no route at all', numBusesToDestination([[1, 2], [2, 3]], 1, 99), -1);
test(
  'chain of four routes',
  numBusesToDestination([[1, 2], [2, 3], [3, 4], [4, 5]], 1, 5),
  4
);

const rand = seeded(20261201);
const cases = Array.from({ length: 50 }, () => {
  const count = 1 + Math.floor(rand() * 6);
  const routes = Array.from({ length: count }, () => {
    const len = 1 + Math.floor(rand() * 4);
    return [...new Set(Array.from({ length: len }, () => Math.floor(rand() * 12)))];
  });
  return [routes, Math.floor(rand() * 12), Math.floor(rand() * 12)];
});
test(
  '50 random networks: route BFS matches round-by-round relaxation',
  cases.map(([r, s, t]) => numBusesToDestination(r, s, t)),
  cases.map(([r, s, t]) => numBusesBrute(r, s, t))
);

summary('Day 153 - Bus Routes');

module.exports = { numBusesToDestination, numBusesBrute };
