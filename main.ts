// Your Session Has Expired: The One-Line Version That Hurts
// Entry: a single line — the expired-session notice, rewritten as funny
// and as painful as possible. Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). No dependencies, Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your session expired like a magician's rabbit: one second here, next second gone, and the hat wants your password again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate before writing: non-empty, single line, 1-199 chars.
// The joke lands on its final words — the hat demanding the password —
// so the text is kept exactly as written: no trimming, no padding.
if (ENTRY.length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} chars, over the 199-char limit`);
}
// UTF-8 round-trip guard: encode and decode must be lossless, so no
// mojibake can sneak into the entry.
const roundTrip = Buffer.from(ENTRY, "utf8").toString("utf8");
if (roundTrip !== ENTRY) {
  throw new Error("entry is not valid UTF-8 round-trip text");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outFile}`);
