// Typing Dots, Then Nothing entry.
// Writes one plain-text line to /output/entry.txt, per the bounty gate
// (one line, at most 140 characters). The line: the typing dots stop,
// so the writer eats the second fortune cookie saved in case she came
// over — one of them had to commit to a future.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Three dots, then nothing — so I ate the second fortune cookie " +
  "I'd been saving in case she came over. One of us had to commit " +
  "to a future.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MIN_CHARS = 1;
const MAX_CHARS = 140; // bounty limit: at most 140 characters

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `gate: entry is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("gate: entry must not contain a URL");
  }
  if (text.includes("#")) {
    throw new Error("gate: entry must not contain a hashtag");
  }
}

function main(): void {
  validate(ENTRY);
  // UTF-8 round-trip: the gate reads the file as UTF-8 text, so prove
  // the entry (em dash included) survives an encode/decode cycle
  // unchanged before writing it.
  const roundTripped = Buffer.from(ENTRY, "utf8").toString("utf8");
  if (roundTripped !== ENTRY) {
    throw new Error("gate: entry does not round-trip as UTF-8");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read back and verify the bytes on disk are exactly the entry, one
  // line, no trailing newline sneaking past the character gate.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("gate: written file does not match the entry");
  }
  validate(written);
  console.log(`wrote ${[...ENTRY].length} characters to ${OUT_PATH}`);
}

main();
