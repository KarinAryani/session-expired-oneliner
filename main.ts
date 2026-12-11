// Your Session Has Expired: The One-Line Version That Hurts
//
// The entry program writes exactly one line to /output/entry.txt.
// The line keeps the notice itself up front, then lets the lost work
// do the leaving: it packs a bag, takes the dog, and walks out for
// someone who saves. The joke is a breakup, and the sting is that
// the reader has lived it — every unsaved paragraph, gone because
// a login screen timed out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate limits for the sealed scorer: 1 to 199 characters, one line.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// The line, 128 characters. The notice stays verbatim at the front;
// the punchline lands on the last words, where the reader recognises
// their own unsaved work in the one walking out the door.
const LINE =
  "Your session has expired, please log in again. Your unsaved work packed a bag, took the dog, and left you for someone who saves.";

function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag >= 0 && process.argv[flag + 1]) return process.argv[flag + 1];
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  return "/output";
}

function checkLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be exactly one non-blank line");
  }
}

function main(): void {
  // Refuse to write anything that would fail the gate: the scorer only
  // accepts a single non-blank line of 1-199 characters.
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote ${LINE.length} characters to ${join(dir, "entry.txt")}`);
}

main();
