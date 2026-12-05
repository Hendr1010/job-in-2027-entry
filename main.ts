// Your Job in 2027: The Sharpest Line — make.fun entry.
// Writes one sharp line about what AI does to a vet's job by 2027 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is a prediction and a roast in one beat: AI can already
// diagnose from a photo, but the animal still has teeth, and somebody
// has to hold them. Deterministic: no network, no randomness, no clock
// — two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 the AI will diagnose the dog from a photo in seconds, and the vet's job will be holding the teeth that bite back.";

// Strict gate check before writing anything: the sealed scorer only
// accepts UTF-8 text of 1 to 140 characters, not only whitespace, and
// the judge brief wants one sentence about a specific job by 2027.
// Fail loudly here instead of shipping an invalid entry.
function verify(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, outside the 1-140 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if ((line.match(/\./g) || []).length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  for (const required of ["vet", "2027", "AI"]) {
    if (!line.includes(required)) {
      throw new Error(`entry is missing required word: ${required}`);
    }
  }
}

verify(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
