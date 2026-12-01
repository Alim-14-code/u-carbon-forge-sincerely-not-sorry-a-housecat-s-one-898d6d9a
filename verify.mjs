// Local self-check: run main.ts, then gate-check /output/entry.txt
// (UTF-8, 1-200 chars, not only whitespace, exactly one sentence).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });

const text = readFileSync("/output/entry.txt", "utf8");
const trimmed = text.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry is ${trimmed.length} chars, gate needs 1-200`);
}
if (trimmed.split(".").filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
console.log(`OK: ${trimmed.length} chars, one sentence`);
console.log(trimmed);
