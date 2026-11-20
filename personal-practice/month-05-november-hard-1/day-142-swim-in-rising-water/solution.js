'use strict';

const { test, summary } = require('../../lib/check');
const { PriorityQueue } = require('../../lib/structures');

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

// oracle: try every t from small to large, flood fill with cells <= t
function swimInWaterBrute(grid) {
  const n = grid.length;
  for (let t = grid[0][0]; ; t += 1) {
    const seen = Array.from({ length: n }, () => new Array(n).fill(false));
    const stack = [[0, 0]];
    seen[0][0] = true;
    while (stack.length) {
      const [r, c] = stack.pop();
      if (r === n - 1 && c === n - 1) return t;
      for (const [dr, dc] of DIRS) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc] || grid[nr][nc] > t) continue;
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
  }
}

function swimInWater(grid) {
  const n = grid.length;
  const done = Array.from({ length: n }, () => new Array(n).fill(false));
  const pq = new PriorityQueue((a, b) => a[0] - b[0]);
  pq.push([grid[0][0], 0, 0]);

  while (!pq.isEmpty()) {
    const [t, r, c] = pq.pop();
    if (done[r][c]) continue;
    done[r][c] = true;
    if (r === n - 1 && c === n - 1) return t;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || done[nr][nc]) continue;
      pq.push([Math.max(t, grid[nr][nc]), nr, nc]);
    }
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

function shuffledGrid(n, rand) {
  const vals = Array.from({ length: n * n }, (_, i) => i);
  for (let i = vals.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [vals[i], vals[j]] = [vals[j], vals[i]];
  }
  return Array.from({ length: n }, (_, r) => vals.slice(r * n, r * n + n));
}

test(
  'example 1',
  swimInWater([
    [0, 2],
    [1, 3],
  ]),
  3
);
test(
  'example 2: the spiral',
  swimInWater([
    [0, 1, 2, 3, 4],
    [24, 23, 22, 21, 5],
    [12, 13, 14, 15, 16],
    [11, 17, 18, 19, 20],
    [10, 9, 8, 7, 6],
  ]),
  16
);
test('1x1 grid: already there at time grid[0][0]', swimInWater([[0]]), 0);
test(
  'start cell is the highest',
  swimInWater([
    [3, 0],
    [1, 2],
  ]),
  3
);

const rand = seeded(20261120);
const grids = Array.from({ length: 30 }, () => shuffledGrid(1 + Math.floor(rand() * 7), rand));
test('30 random permutation grids: Dijkstra matches the try-every-t oracle', grids.map(swimInWater), grids.map(swimInWaterBrute));

summary('Day 142 - Swim in Rising Water');

module.exports = { swimInWater, swimInWaterBrute };
