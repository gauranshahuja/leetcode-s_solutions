'use strict';

const { test, summary } = require('../../lib/check');

const norm = (edges) => edges.map(([a, b]) => (a < b ? [a, b] : [b, a])).sort((x, y) => x[0] - y[0] || x[1] - y[1]);

// remove each edge, check if the graph is still connected: O(E * (V + E))
function criticalConnectionsBrute(n, connections) {
  const out = [];
  connections.forEach((skip, s) => {
    const adj = Array.from({ length: n }, () => []);
    connections.forEach(([a, b], e) => {
      if (e === s) return;
      adj[a].push(b);
      adj[b].push(a);
    });
    const seen = new Array(n).fill(false);
    const stack = [0];
    seen[0] = true;
    let count = 1;
    while (stack.length) {
      const u = stack.pop();
      for (const v of adj[u]) {
        if (!seen[v]) {
          seen[v] = true;
          count += 1;
          stack.push(v);
        }
      }
    }
    if (count < n) out.push(skip);
  });
  return out;
}

function criticalConnections(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  connections.forEach(([a, b], id) => {
    adj[a].push([b, id]);
    adj[b].push([a, id]);
  });

  const disc = new Array(n).fill(-1);   // discovery time
  const low = new Array(n).fill(0);     // earliest disc reachable using one back edge
  const bridges = [];
  let time = 0;

  // iterative DFS: a path of 10^5 nodes blows the recursion stack
  for (let root = 0; root < n; root += 1) {
    if (disc[root] !== -1) continue;
    disc[root] = low[root] = time++;
    const stack = [[root, -1, 0]];   // node, edge id used to enter it, next neighbour index

    while (stack.length) {
      const top = stack[stack.length - 1];
      const [u, parentEdge] = top;

      if (top[2] < adj[u].length) {
        const [v, id] = adj[u][top[2]];
        top[2] += 1;
        if (id === parentEdge) continue;   // skip the edge I came in on, not the parent node
        if (disc[v] === -1) {
          disc[v] = low[v] = time++;
          stack.push([v, id, 0]);
        } else {
          low[u] = Math.min(low[u], disc[v]);
        }
      } else {
        stack.pop();
        if (stack.length) {
          const p = stack[stack.length - 1][0];
          low[p] = Math.min(low[p], low[u]);
          if (low[u] > disc[p]) bridges.push(connections[parentEdge]);
        }
      }
    }
  }

  return bridges;
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example: one bridge out of a triangle', norm(criticalConnections(4, [[0, 1], [1, 2], [2, 0], [1, 3]])), [[1, 3]]);
test('single edge', norm(criticalConnections(2, [[0, 1]])), [[0, 1]]);
test('a cycle has no bridges', criticalConnections(5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]), []);
test(
  'two triangles joined by one edge',
  norm(criticalConnections(6, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3]])),
  [[2, 3]]
);
test('a doubled edge is not a bridge', criticalConnections(2, [[0, 1], [1, 0]]), []);

const n = 100000;
const path = Array.from({ length: n - 1 }, (_, i) => [i, i + 1]);
test('path of 100000 nodes: every edge is a bridge, no stack overflow', criticalConnections(n, path).length, n - 1);

const rand = seeded(20261125);
const graphs = Array.from({ length: 150 }, () => {
  const size = 2 + Math.floor(rand() * 12);
  const edges = [];
  for (let v = 1; v < size; v += 1) edges.push([Math.floor(rand() * v), v]);   // spanning tree keeps it connected
  const extra = Math.floor(rand() * size);
  for (let e = 0; e < extra; e += 1) {
    const a = Math.floor(rand() * size);
    const b = Math.floor(rand() * size);
    if (a !== b) edges.push([a, b]);
  }
  return [size, edges];
});
test(
  '150 random connected graphs: Tarjan matches remove-and-check',
  graphs.map(([s, e]) => norm(criticalConnections(s, e))),
  graphs.map(([s, e]) => norm(criticalConnectionsBrute(s, e)))
);

summary('Day 147 - Critical Connections in a Network');

module.exports = { criticalConnections, criticalConnectionsBrute };
