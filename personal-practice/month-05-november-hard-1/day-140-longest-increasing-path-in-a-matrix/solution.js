'use strict';

const { test, summary } = require('../../lib/check');

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function longestIncreasingPathBrute(matrix) {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;

  function walk(r, c) {
    let best = 1;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      if (matrix[nr][nc] > matrix[r][c]) best = Math.max(best, 1 + walk(nr, nc));
    }
    return best;
  }

  let best = 0;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) best = Math.max(best, walk(r, c));
  }
  return best;
}

function longestIncreasingPath(matrix) {
  const rows = matrix.length;
  if (rows === 0) return 0;
  const cols = matrix[0].length;
  const memo = Array.from({ length: rows }, () => new Array(cols).fill(0));

  function dfs(r, c) {
    if (memo[r][c] !== 0) return memo[r][c];
    let best = 1;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      if (matrix[nr][nc] > matrix[r][c]) best = Math.max(best, 1 + dfs(nr, nc));
    }
    memo[r][c] = best;
    return best;
  }

  let best = 0;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) best = Math.max(best, dfs(r, c));
  }
  return best;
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
  longestIncreasingPath([
    [9, 9, 4],
    [6, 6, 8],
    [2, 1, 1],
  ]),
  4
);
test(
  'example 2',
  longestIncreasingPath([
    [3, 4, 5],
    [3, 2, 6],
    [2, 2, 1],
  ]),
  4
);
test('single cell', longestIncreasingPath([[1]]), 1);
test('empty matrix', longestIncreasingPath([]), 0);
test(
  'all equal: no step is allowed',
  longestIncreasingPath([
    [7, 7],
    [7, 7],
  ]),
  1
);
test(
  'snake through the whole grid',
  longestIncreasingPath([
    [1, 2, 3],
    [6, 5, 4],
    [7, 8, 9],
  ]),
  9
);

const rand = seeded(20261118);
const grids = Array.from({ length: 30 }, () => {
  const r = 1 + Math.floor(rand() * 5);
  const c = 1 + Math.floor(rand() * 5);
  return Array.from({ length: r }, () => Array.from({ length: c }, () => Math.floor(rand() * 10)));
});
test(
  '30 random small grids: memo matches plain DFS',
  grids.map(longestIncreasingPath),
  grids.map(longestIncreasingPathBrute)
);

const n = 120;
const spiral = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => (r % 2 === 0 ? r * n + c : r * n + (n - 1 - c))));
test('120x120 snake: one path through every cell, no blow-up', longestIncreasingPath(spiral), n * n);

summary('Day 140 - Longest Increasing Path in a Matrix');

module.exports = { longestIncreasingPath, longestIncreasingPathBrute };
