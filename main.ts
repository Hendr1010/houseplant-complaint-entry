// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the plant's one-line text message to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Week without water. You checked your phone 96 times. I am the green thing beside it, dying of thirst.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify the gate: 1-140 chars, at most 20 words.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written.length < 1 || written.length > 140) {
  throw new Error("entry.txt outside 1-140 chars");
}
if (written.split(/\s+/).length > 20) {
  throw new Error("entry.txt over 20 words");
}
