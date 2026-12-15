// Missed the 9 AM Call — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bureaucracy as the culprit: the alarm did not fail, it filed paperwork,
// and the snooze button approved it — the excuse is absurd but the chain
// of blame is weirdly complete, which is what makes it land in one line.
const entry: string =
  "Sorry — my 9 AM alarm filed for emotional support, and my snooze button approved it without telling me.";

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
