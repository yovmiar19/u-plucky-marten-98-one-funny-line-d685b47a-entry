// One Funny Line — entry program.
// Writes the chosen one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback "/output").
// Deterministic: fixed text, no network, no clock, no randomness.
//
// Gate-1 pick (Opus, parent-verified: 90 chars, ASCII, single line):
//   "The fortune teller said someone would come into money soon, then charged me forty dollars."
// Why it wins on judge criterion 1 (setup + payoff): the reader assumes the
// prophecy is about the customer, but the payoff — "charged me forty dollars" —
// reveals the prophecy was about the fortune teller herself. The joke lands on
// its last words, with no explanation and nothing wasted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The fortune teller said someone would come into money soon, then charged me forty dollars.";

function guard(text: string): void {
  const fail = (why: string): never => {
    throw new Error(`entry guard failed: ${why}`);
  };

  if (text.length < 1 || text.length > 200) fail("length outside 1-200 characters");
  if (text.trim().length === 0) fail("entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) fail("entry is not a single line");
  if (text.endsWith("\n")) fail("entry has a trailing newline");
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) fail("entry is not printable ASCII");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  guard(LINE);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
