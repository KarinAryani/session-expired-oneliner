// Session Expired — the one-line version that hurts.
//
// What the scorer sees: a single line, 128 characters, that opens with
// the familiar "your session has expired, please log in again" notice
// and then turns the lost work into the one doing the leaving. Bag
// packed, dog taken, off to someone who actually saves. The comedy
// is the breakup; the pain is that the reader has been the one left
// behind by a login screen before.
//
// This program exists to put that line, and only that line, into
// /output/entry.txt — and to refuse to write anything else. The gate
// it checks first is the same gate the scorer applies: exactly one
// non-blank line, between 1 and 199 characters, UTF-8.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Do not touch a single character of it: 128 chars,
// and every one of them is doing work — the notice up front, the
// punchline ("someone who saves") at the very end, where it lands.
const ENTRY_LINE =
  "Your session has expired, please log in again. Your unsaved work packed a bag, took the dog, and left you for someone who saves.";

// Gate the sealed scorer enforces: one line, 1–199 characters.
// The entry sits at 128 characters — comfortably inside the gate,
// with room to spare and no wasted words.
const GATE = { min: 1, max: 199 } as const;

// Where the line goes. The --output flag wins; then the environment;
// otherwise the harness default of /output.
function resolveOutputDir(argv: string[]): string {
  const flagIndex = argv.indexOf("--output");
  if (flagIndex !== -1 && argv[flagIndex + 1]) {
    return argv[flagIndex + 1];
  }
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Fail loudly instead of writing a line the scorer would reject.
function assertGateOk(line: string): void {
  const length = line.length;
  if (length < GATE.min || length > GATE.max) {
    throw new Error(
      `entry is ${length} characters; the gate allows ${GATE.min}-${GATE.max}`,
    );
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be exactly one non-blank line");
  }
}

function main(): void {
  assertGateOk(ENTRY_LINE);
  const dir = resolveOutputDir(process.argv);
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${ENTRY_LINE.length} characters to ${target}`);
}

main();
