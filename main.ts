// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's apology to /output/entry.txt (1-200 chars, one sentence).
import { writeFileSync, mkdirSync } from "node:fs";

// Where the grader reads the entry, and the gate it must pass.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 200;

const ENTRY =
  "Apologies for the coffee on your keyboard — the cup was in my way, the keyboard was in my way, and frankly the spacebar had it coming.";

// The gate refuses anything outside 1-200 chars, so fail loudly here first.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-${MAX_CHARS}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
