// SOL Tomorrow: The Sharpest One-Line Call — one-line entry for make.fun.
// Writes the call to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 72 characters, within the 160-character cap in RULES.txt (gate: 1–160).
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "SOL to $65 — the chart said so, and the chart has never once apologized.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
