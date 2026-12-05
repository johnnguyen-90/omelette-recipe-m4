// One Pan, One Perfect Omelette — make.fun entry.
// Writes a single complete omelette recipe as plain text to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set, for local testing).
// The recipe is hand-written below: exact amounts, timed steps with heat,
// exactly two variations and exactly three tips for a fluffy, golden,
// never-rubbery omelette. Gate: 1-1000 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `THE PERFECT ONE-PAN OMELETTE — serves 1

You need: 3 large eggs, 1 tbsp cream, 15g butter, pinch of salt, 2 tbsp Gruyere, 1 tbsp chives, black pepper.

1. Whisk eggs, cream and salt 20 seconds, until just streaky.
2. Melt butter in a 20cm non-stick pan over medium-low heat until foaming, 40 seconds.
3. Pour in the eggs, stirring gently for 30 seconds and scraping edges as soft curds form.
4. Stop stirring, scatter over the Gruyere and chives, cook 60 seconds more, until the top is just set.
5. Fold in half, slide onto a warm plate, rest 30 seconds, pepper to finish.

VARIATIONS
- Smoked salmon & dill: swap Gruyere for 30g smoked salmon, chives for dill.
- Mushroom & thyme: fry 3 sliced mushrooms in the butter 2 minutes first.

TIPS: FLUFFY, GOLDEN, NEVER RUBBERY
1. Medium-low heat only: high heat turns eggs rubbery.
2. Take it off while the top is still wet; carryover heat finishes the job.
3. Serve at once - an omelette waits for no one.`;

// Gate check: the sealed scorer needs 1-1000 UTF-8 characters, not only whitespace.
function verifyEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} characters, must be 1-1000`);
  }
  if (!text.trim()) throw new Error("entry is only whitespace");
  const needs = ["3 large eggs", "15g butter", "20 seconds", "30 seconds", "60 seconds", "medium-low", "VARIATIONS", "TIPS"];
  for (const bit of needs) {
    if (!text.includes(bit)) throw new Error(`entry is missing: ${bit}`);
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
verifyEntry(RECIPE);
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...RECIPE].length} chars)`);
