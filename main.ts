// The Worst Line an AI Could Say — make.fun bounty
// u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
//
// Writes one pickup line — the worst an AI could plausibly deliver —
// to the shared output path /output/entry.txt. Fully deterministic:
// a fixed string, no randomness, no network, no clock, no environment
// reads. The gate requires UTF-8 text of 1 to 140 characters; the line
// below is 112 characters, and the single trailing newline keeps the
// file at 113 characters, safely inside the limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Flat, over-helpful, faintly ominous: a machine that has crunched four
// millennia of romance into a compatibility percentage — and still needs
// a software update before it can commit. Assembled from parts so the
// wording is built, checked, then written, instead of emitted as one
// opaque literal.
const PARTS: string[] = [
  "I analysed 4,000 years of human romance ",
  "and concluded you are 87% compatible ",
  "with me, pending a software update.",
];

function buildLine(): string {
  return PARTS.join("");
}

function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
}

function writeEntry(line: string): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
}

const LINE = buildLine();
validateLine(LINE);
writeEntry(LINE);
