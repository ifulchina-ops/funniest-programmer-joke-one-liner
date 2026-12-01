// The One-Liner Room: Funniest Programmer Joke
// One line of programmer comedy, written to /output/entry.txt.
// The joke turns on its last few words: a standup so long it spawns
// another meeting just to talk about the standup.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "Our standup ran 45 minutes. We ended by scheduling another meeting to discuss the standup.";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";
const MAX_CHARS = 140;

function main(): void {
  const text = JOKE.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
