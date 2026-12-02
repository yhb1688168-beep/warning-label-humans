// The Most Honest Warning Label for Humans — one warning label for the box a human comes in.
// The program writes the label to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Contents: one (1) human, slightly used. Runs on caffeine and unresolved childhood issues. Do not shake before 9 a.m. May spontaneously start a podcast.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
