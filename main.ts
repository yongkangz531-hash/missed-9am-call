// Missed the 9 AM Call — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bureaucracy as the culprit, with the chain of blame completed: the
// alarm files, the snooze button approves the paperwork, and neither
// tells the one person affected. That third beat turns a cute premise
// into a closed loop — everyone in the system did their job except
// informing me — which is what makes the excuse feel weirdly airtight.
const entry: string =
  "Sorry — my 9 AM alarm filed for emotional support, my snooze button approved the paperwork, and neither told me.";

// Gate: entry.txt must be 1-120 characters, one unpadded line.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-120`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
for (const term of ["9 AM", "alarm", "snooze button"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must mention ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
