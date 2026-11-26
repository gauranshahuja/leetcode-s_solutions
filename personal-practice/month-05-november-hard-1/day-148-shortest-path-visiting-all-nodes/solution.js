'use strict';

const { test, summary } = require('../../lib/check');

// all-pairs BFS distances, then try every visiting order: O(n! * n), fine for n <= 8
function shortestPathLengthBrute(graph) {
  const n = graph.length;
  const dist = graph.map((_, s) => {
    const d = new Array(n).fill(Infinity);
    d[s] = 0;
    const q = [s];
    for (let h = 0; h < q.length; h += 1) {
      for (const v of graph[q[h]]) {
        if (d[v] === Infinity) {
          d[v] = d[q[h]] + 1;
          q.push(v);
        }
      }
    }
    return d;
  });

  let best = Infinity;
  const used = new Array(n).fill(false);
  function go(u, count, len) {
    if (len >= best) return;
    if (count === n) {
      best = len;
      return;
    }
    for (let v = 0; v < n; v += 1) {
      if (!used[v]) {
        used[v] = true;
        go(v, count + 1, len + dist[u][v]);
        used[v] = false;
      }
    }
  }
  for (let s = 0; s < n; s += 1) {
    used[s] = true;
    go(s, 1, 0);
    used[s] = false;
  }
  return best;
}

function shortestPathLength(graph) {
  const n = graph.length;
  if (n <= 1) return 0;

  const full = (1 << n) - 1;
  const seen = Array.from({ length: n }, () => new Uint8Array(1 << n));
  let queue = [];

  // multi-source: every node is a valid starting point
  for (let u = 0; u < n; u += 1) {
    seen[u][1 << u] = 1;
    queue.push([u, 1 << u]);
  }

  for (let steps = 0; queue.length; steps += 1) {
    const next = [];
    for (const [u, mask] of queue) {
      if (mask === full) return steps;
      for (const v of graph[u]) {
        const m = mask | (1 << v);
        if (!seen[v][m]) {
          seen[v][m] = 1;
          next.push([v, m]);
        }
      }
    }
    queue = next;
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

test('example: star', shortestPathLength([[1, 2, 3], [0], [0], [0]]), 4);
test('example: [[1],[0,2,4],[1,3,4],[2],[1,2]]', shortestPathLength([[1], [0, 2, 4], [1, 3, 4], [2], [1, 2]]), 4);
test('single node', shortestPathLength([[]]), 0);
test('two nodes', shortestPathLength([[1], [0]]), 1);
test('a path is walked end to end, not from the middle', shortestPathLength([[1], [0, 2], [1, 3], [2]]), 3);

const n12 = Array.from({ length: 12 }, (_, i) => [...Array(12).keys()].filter((j) => j !== i));
test('complete graph on 12 nodes: 11 steps', shortestPathLength(n12), 11);

const rand = seeded(20261126);
const graphs = Array.from({ length: 120 }, () => {
  const size = 1 + Math.floor(rand() * 7);
  const adj = Array.from({ length: size }, () => new Set());
  const link = (a, b) => {
    if (a === b) return;
    adj[a].add(b);
    adj[b].add(a);
  };
  for (let v = 1; v < size; v += 1) link(Math.floor(rand() * v), v);
  for (let e = Math.floor(rand() * size); e > 0; e -= 1) link(Math.floor(rand() * size), Math.floor(rand() * size));
  return adj.map((s) => [...s]);
});
test(
  '120 random connected graphs: BFS over masks matches brute-force orderings',
  graphs.map(shortestPathLength),
  graphs.map(shortestPathLengthBrute)
);

summary('Day 148 - Shortest Path Visiting All Nodes');

module.exports = { shortestPathLength, shortestPathLengthBrute };
