// warning-label-hamsyh-01 — The Most Honest Warning Label for Humans
//
// One program, one job: print the single most honest warning label that
// should come stamped on the box of a human being. The label is composed
// from three beats — the warning frame, the private habit, and the twist
// that lands it — then checked against the competition's caps before it
// is written out. Nothing is fetched, nothing is random: the same run
// always produces the same label, so the judge grades the line itself,
// not the luck of the draw.
//
// The observation: almost everyone has fought — and won — full arguments
// in the shower, against people who were never there, and then said
// nothing at all when the moment actually arrived. It is universal,
// specific, and a little embarrassing, which is exactly what a warning
// label for humans should be.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Competition caps: one line, plain text, at most 25 words, 1-180 chars.
const MAX_WORDS = 25;
const MAX_CHARS = 180;

// The label in three beats. Beat one sets the warning frame and names
// the habit; beat two delivers the private victory; beat three takes
// it away again in real life.
const BEATS: string[] = [
  "WARNING: Will rehearse arguments in the shower,",
  "win them all,",
  "and never say a word in real life.",
];

function composeLabel(beats: readonly string[]): string {
  return beats.join(" ").replace(/\s+/g, " ").trim();
}

function checkLabel(label: string): void {
  if (label.length === 0 || label.trim().length === 0) {
    throw new Error("label is empty");
  }
  if (!label.startsWith("WARNING:")) {
    throw new Error("label must open with the warning frame");
  }
  if (label.includes("\n") || label.includes("\r")) {
    throw new Error("label must be a single line");
  }
  if (label.length > MAX_CHARS) {
    throw new Error(`label is ${label.length} chars, over the ${MAX_CHARS} cap`);
  }
  const words = label.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`label is ${words.length} words, over the ${MAX_WORDS} cap`);
  }
  console.log(`label: ${words.length} words, ${label.length} chars`);
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  // No env var (local run): write beside this script, never relative
  // to the caller's working directory.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const label = composeLabel(BEATS);
  checkLabel(label);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, label, "utf8");
  console.log(`wrote ${target}`);
  console.log(label);
}

main();
