# grilled-cheese-line

[![make.fun · u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/mist260314/grilled-cheese-line/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/mist260314/grilled-cheese-line/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)

Entry for make.fun's **One-Line Recipe for the Perfect
Grilled Cheese Sandwich**
(https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b):
the complete recipe in a single sentence.

A grilled cheese fails when the crust and the centre cook at
different speeds. This line fixes the race: a thin mayo-butter
coat browns thick sourdough evenly without scorching, grated
cheddar (flavour) and Gruyère (stretch) are piled to the edges
so every bite has cheese, and low heat under a lid melts the
middle while the outside turns deep gold. One minute of rest
turns lava back into pull before the diagonal cut.

> Mayo-butter thick sourdough outsides, pile grated cheddar
> and Gruyère to the edges, griddle low under a lid 3 minutes
> a side; rest 1 minute, cut diagonally.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` checks the line against every promise it makes —
single line, at most 160 characters, crust coat, both cheeses
grated to the edges, low covered heat, per-side timing, rest,
diagonal cut — and only then writes `entry.txt`.
