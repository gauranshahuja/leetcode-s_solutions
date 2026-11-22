'use strict';

const { test, summary } = require('../../lib/check');

function maximalRectangleBrute(matrix) {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;
  let best = 0;
  for (let r1 = 0; r1 < rows; r1 += 1) {
    for (let c1 = 0; c1 < cols; c1 += 1) {
      for (let r2 = r1; r2 < rows; r2 += 1) {
        for (let c2 = c1; c2 < cols; c2 += 1) {
          let full = true;
          for (let r = r1; r <= r2 && full; r += 1) {
            for (let c = c1; c <= c2; c += 1) {
              if (matrix[r][c] !== '1') {
                full = false;
                break;
              }
            }
          }
          if (full) best = Math.max(best, (r2 - r1 + 1) * (c2 - c1 + 1));
        }
      }
    }
  }
  return best;
}

// Day 102, unchanged in spirit
function largestRectangleArea(heights) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= heights.length; i += 1) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] + 1 : 0;
      best = Math.max(best, height * (i - left));
    }
    stack.push(i);
  }
  return best;
}

function maximalRectangle(matrix) {
  if (matrix.length === 0) return 0;
  const heights = new Array(matrix[0].length).fill(0);
  let best = 0;
  for (const row of matrix) {
    for (let c = 0; c < row.length; c += 1) {
      heights[c] = row[c] === '1' ? heights[c] + 1 : 0;
    }
    best = Math.max(best, largestRectangleArea(heights));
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
  maximalRectangle([
    ['1', '0', '1', '0', '0'],
    ['1', '0', '1', '1', '1'],
    ['1', '1', '1', '1', '1'],
    ['1', '0', '0', '1', '0'],
  ]),
  6
);
test('single 0', maximalRectangle([['0']]), 0);
test('single 1', maximalRectangle([['1']]), 1);
test('empty matrix', maximalRectangle([]), 0);
test(
  'all ones 3x4',
  maximalRectangle([
    ['1', '1', '1', '1'],
    ['1', '1', '1', '1'],
    ['1', '1', '1', '1'],
  ]),
  12
);
test(
  'a tall thin one beats a short wide one',
  maximalRectangle([
    ['1', '1', '0'],
    ['0', '1', '0'],
    ['0', '1', '0'],
  ]),
  3
);

const rand = seeded(20261122);
const grids = Array.from({ length: 40 }, () => {
  const r = 1 + Math.floor(rand() * 6);
  const c = 1 + Math.floor(rand() * 6);
  return Array.from({ length: r }, () => Array.from({ length: c }, () => (rand() < 0.7 ? '1' : '0')));
});
test('40 random grids: histogram rows match checking every rectangle', grids.map(maximalRectangle), grids.map(maximalRectangleBrute));

summary('Day 144 - Maximal Rectangle');

module.exports = { maximalRectangle, largestRectangleArea, maximalRectangleBrute };
