// Missed the 9 AM Call? — a one-line excuse, written as a tiny program.
//
// My angle: the funniest excuse is not "I overslept" but a whole paper
// trail that somehow never reached the one person it was about. So the
// alarm clock stops being a device and becomes a clerk. It does not
// ring; it files paperwork. The snooze button is the next desk over,
// and it does not wake anyone either — it stamps forms.
//
// "In triplicate" is doing quiet work here: it implies copies existed,
// offices existed, a process existed. Somebody, somewhere, had a copy
// of my morning. Just not me.
//
// "Pending review" is the bureaucratic heart of the joke. Nothing was
// denied, nothing was approved; my wake-up call simply entered a queue
// with no deadline, which is exactly how a 9 AM call gets missed while
// everyone involved technically did their job.
//
// The last clause lands the blame where it belongs: on a notification
// chain that notified everyone except the sleeper. I am not lazy in
// this story; I am the missing recipient.
//
// Length matters as much as the gag. The limit is 120 characters, so
// every word has to earn its place: clerk, form, triplicate, stamp,
// pending, notified. Cut any one of them and the chain of absurd
// responsibility breaks. What remains is one sentence, one line, and
// a completely documented failure to wake up.

const entry: string =
  "My alarm sent snooze a form in triplicate, snooze stamped it 'pending review,' and the person never notified was me.";

// Guard rails, checked before anything is written: the excuse must be
// between 1 and 120 characters and must live on exactly one line.
// If either rule breaks, fail loudly instead of shipping a bad entry.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(
    `Entry must be 1-120 characters; got ${entry.length}.`,
  );
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line with no line breaks.");
}

// Write the validated line to entry.txt inside the output directory
// provided by the runner, falling back to /output when none is set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

// Echo the final line so a human running this can see exactly what
// was submitted, along with its character count for a quick sanity
// check against the 120-character ceiling.
console.log(entry);
console.log(`(${entry.length} characters)`);

