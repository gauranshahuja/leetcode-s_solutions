'use strict';

const { test, summary } = require('../../lib/check');

// which cells the blank can swap with, indexing the 2x3 board as 0..5
const NEIGHBOURS = [
  [1, 3],
  [0, 2, 4],
  [1, 5],
  [0, 4],
  [1, 3, 5],
  [2, 4],
];

const SOLVED = '123450';

function swapped(state, i, j) {
  const chars = state.split('');
  [chars[i], chars[j]] = [chars[j], chars[i]];
  return chars.join('');
}

function slidingPuzzle(board) {
  const start = board.flat().join('');
  if (start === SOLVED) return 0;

  const seen = new Set([start]);
  let frontier = [start];
  let moves = 0;

  while (frontier.length > 0) {
    moves += 1;
    const next = [];
    for (const state of frontier) {
      const zero = state.indexOf('0');
      for (const nb of NEIGHBOURS[zero]) {
        const after = swapped(state, zero, nb);
        if (after === SOLVED) return moves;
        if (seen.has(after)) continue;
        seen.add(after);
        next.push(after);
      }
    }
    frontier = next;
  }
  return -1;
}

// oracle: BFS once backwards from the solved board, giving the distance of every reachable state
function distancesFromSolved() {
  const dist = new Map([[SOLVED, 0]]);
  let frontier = [SOLVED];
  while (frontier.length > 0) {
    const next = [];
    for (const state of frontier) {
      const zero = state.indexOf('0');
      for (const nb of NEIGHBOURS[zero]) {
        const after = swapped(state, zero, nb);
        if (dist.has(after)) continue;
        dist.set(after, dist.get(state) + 1);
        next.push(after);
      }
    }
    frontier = next;
  }
  return dist;
}

function toBoard(state) {
  const d = state.split('').map(Number);
  return [d.slice(0, 3), d.slice(3)];
}

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

test('example 1: one move', slidingPuzzle([[1, 2, 3], [4, 0, 5]]), 1);
test('example 2: unsolvable', slidingPuzzle([[1, 2, 3], [5, 4, 0]]), -1);
test('example 3: five moves', slidingPuzzle([[4, 1, 2], [5, 0, 3]]), 5);
test('already solved', slidingPuzzle([[1, 2, 3], [4, 5, 0]]), 0);

const dist = distancesFromSolved();
test('exactly half of the 720 boards are reachable', dist.size, 360);
test('hardest reachable board takes 21 moves', Math.max(...dist.values()), 21);

const rand = seeded(20261202);
const boards = Array.from({ length: 40 }, () => {
  const d = [0, 1, 2, 3, 4, 5];
  for (let i = d.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d.join('');
});
test(
  '40 random boards: forward BFS matches the backward distance table',
  boards.map((b) => slidingPuzzle(toBoard(b))),
  boards.map((b) => (dist.has(b) ? dist.get(b) : -1))
);

summary('Day 154 - Sliding Puzzle');

module.exports = { slidingPuzzle };
