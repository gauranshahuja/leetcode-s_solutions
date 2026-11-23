# Day 145 - Minimum Number of Refueling Stops

LeetCode 871 · Hard · Greedy with a max-heap · Monday, 23 November 2026 · ~1 hr 10 min, 3 attempts

## Problem

A car starts at position 0 with `startFuel` litres and one litre per mile. There
are gas stations at increasing positions, each with some fuel. Reach `target`
using as few stops as possible, or return -1.

```
target = 100, startFuel = 10
stations = [[10,60], [20,30], [30,30], [60,40]]  ->  2

stop at 10 (+60, reach 70), stop at 60 (+40, reach 110)
```

Reaching a station or the target with exactly 0 fuel left is fine.

## Where I got stuck

My first instinct was a DP, and it works: `dp[k]` = the furthest I can get with
exactly `k` stops. For each station, walk `k` downwards and if `dp[k]` reaches
it, `dp[k + 1] = max(dp[k + 1], dp[k] + fuel)`. That is `O(n^2)` and I kept it
as the oracle.

Then I spent about 35 minutes trying to find a greedy that decides at each
station whether to stop there, and every version broke on some example. Stopping
at the first station is wrong, skipping it is wrong, "stop when you have to" is
wrong because by then the good station is behind you.

At that point I read a hint. The idea in it: **don't decide at the station.
Drive past everything, remember what you passed, and when you run dry, pretend
you stopped at the best one behind you.** Refuel retroactively.

## Why that is allowed

The order of stops does not matter, only which set of stations I stopped at.
If the car runs out at position `reach`, I must have stopped at one more station
somewhere in `[0, reach]`, and every station in that range is reachable with the
stops I already chose. The one with the most fuel is never a worse choice: it
pushes `reach` furthest, and that only lets me pass more stations. So pop the
max-heap, add it to `reach`, count a stop, keep going.

```js
while (reach < target) {
  while (i < stations.length && stations[i][0] <= reach) passed.push(stations[i++][1]);
  if (passed.isEmpty()) return -1;
  reach += passed.pop();
  stops += 1;
}
```

`PriorityQueue` from `lib/structures` with `(a, b) => b - a` for a max-heap.

## The bugs

Attempt 1 was the DP done upwards in `k`, which reused the same station twice
in one pass (same mistake as 0/1 knapsack, Day 090). Going downwards fixed it.

Attempt 2 was the greedy with `stations[i][0] < reach`. Strictly less meant a
station at exactly my range was never pushed, so `target 100, startFuel 50,
[[50, 50]]` came back -1 instead of 1. Arriving on fumes counts. `<=`.

## Complexity

| version | time | space |
| --- | --- | --- |
| DP over stops | `O(n^2)` | `O(n)` |
| max-heap greedy | `O(n log n)` | `O(n)` |

## Note to self

Second "decide later" greedy this month, after Day 136's two passes. When every
local decision looks wrong, ask whether the decision can be postponed until I
know more. I did not find that myself today, so it is on the revisit list.
