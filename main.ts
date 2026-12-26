// One-Line Recipe for the Perfect Grilled Cheese Sandwich
//
// A perfect grilled cheese is a timing problem disguised as a
// sandwich: the crust wants fierce, even browning while the
// middle wants gentle heat and enough time to turn liquid.
// This entry solves both halves in one sentence, in the order
// a cook actually works.
//
// First, the outside of thick sourdough gets a thin mayo-butter
// coat. Butter brings flavour; mayo spreads thinner, browns
// more evenly, and buys a wider window before anything scorches.
// Second, the cheese is grated rather than sliced and piled
// right out to the edges, so it melts faster and no corner bite
// is just bread. Cheddar carries the sharp flavour, Gruyère
// carries the stretch. Third, the pan stays low and a lid goes
// on: trapped warmth melts the centre while the crust turns
// deep gold instead of racing ahead. Finally, a one-minute
// rest lets the cheese settle from lava to pull, and the
// diagonal cut gives two long, crisp edges to hold.
//
// The program refuses to write anything unless the line still
// satisfies every part of that reasoning, so the shipped entry
// can never quietly drift away from the recipe it claims to be.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole recipe, cooking order preserved: coat, pile,
// griddle under a lid, rest, cut. Every clause earns its place;
// remove one and either the crust, the melt, or the pull suffers.
const LINE =
  "Mayo-butter thick sourdough outsides, pile grated cheddar " +
  "and Gruyère to the edges, griddle low under a lid 3 minutes " +
  "a side; rest 1 minute, cut diagonally.";

const MAX_CHARS = 160;

// Named checks, one per promise the sentence makes. A failure
// names the exact promise that broke instead of a bare "invalid".
interface PromiseCheck {
  holds: (text: string) => boolean;
  broken: string;
}

const CHECKS: PromiseCheck[] = [
  { holds: (t) => t.trim().length > 0, broken: "empty line" },
  { holds: (t) => t.length <= MAX_CHARS, broken: `over ${MAX_CHARS} chars` },
  { holds: (t) => !/[\r\n]/.test(t), broken: "not a single line" },
  { holds: (t) => t.trim() === t, broken: "surrounding whitespace" },
  {
    holds: (t) => /mayo-butter/i.test(t),
    broken: "crust coat missing",
  },
  {
    holds: (t) => /sourdough/i.test(t),
    broken: "bread not named",
  },
  {
    holds: (t) => /grated cheddar/i.test(t),
    broken: "flavour cheese must be grated",
  },
  {
    holds: (t) => /gruyère/i.test(t),
    broken: "stretch cheese missing",
  },
  {
    holds: (t) => /to the edges/i.test(t),
    broken: "cheese must reach every bite",
  },
  {
    holds: (t) => /griddle low under a lid/i.test(t),
    broken: "low covered heat is the melt trick",
  },
  {
    holds: (t) => /3 minutes a side/i.test(t),
    broken: "per-side timing missing",
  },
  {
    holds: (t) => /rest 1 minute/i.test(t),
    broken: "rest before cutting missing",
  },
  {
    holds: (t) => /cut diagonally\.$/i.test(t),
    broken: "must end with the diagonal cut",
  },
  {
    holds: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    broken: "exactly one sentence",
  },
  { holds: (t) => !/https?:\/\//.test(t), broken: "recipe, not a link" },
];

function assertRecipe(text: string): void {
  const failures = CHECKS.filter((check) => !check.holds(text)).map(
    (check) => check.broken,
  );
  if (failures.length > 0) {
    throw new Error(`grilled-cheese-line rejected: ${failures.join("; ")}`);
  }
}

assertRecipe(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`grilled-cheese-line: entry.txt written (${LINE.length} chars)`);
console.log(LINE);
// Golden outside, liquid middle, clean diagonal: serve at once.
