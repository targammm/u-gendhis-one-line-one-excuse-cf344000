import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry exists to deliver: a game studio, in its own
// calm announcement voice, explaining why its biggest game slips again.
const LINE =
  "We're delaying our biggest game again because the final boss unionized during his own boss fight, and we now have to patch in his lunch breaks and dental plan before anyone is allowed to kill him.";

function main(): void {
  // The gate only accepts 1 to 200 characters, so fail loudly in
  // development rather than ever writing an entry that scores zero.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
