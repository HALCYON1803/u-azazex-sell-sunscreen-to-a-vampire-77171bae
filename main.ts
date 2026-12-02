// Sell Sunscreen to a Vampire — make.fun entry
// Competition: u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Harness: node, no network. Writes exactly one line of plain UTF-8
// text (1-199 chars) to $OUTPUT_DIR/entry.txt.
//
// The line is built to the judge's weighted criteria, in order:
//  (1) On-subject: sunscreen AND vampire both unmistakable — the pitch
//      names the product (SPF 5000, $9 bottle) and the buyer (six
//      centuries of hiding from the sun, the undead).
//  (2) Funnier: the twist is the vampire's own problem turned inside
//      out — six hundred years of dread, solved by a drugstore bottle.
//  (3) More convincing: proof by track record — dermatologist-tested on
//      the undead, zero burns since 1897 — so by the end the vampire
//      would actually buy it, and the last words are the purchase:
//      daylight errands start today.
//  (4) More original: no coffin, mirror or garlic joke; the angle is
//      longevity-as-testimonial and errands, not the gothic props.
//  (5) Tighter craft: one breath, countable hook ($9, SPF 5000, 1897),
//      twist landing in the final words.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Six centuries hiding from the sun, and the fix was a $9 bottle: SPF 5000, dermatologist-tested on the undead, zero burns since 1897. Your daylight errands start today.";

const outputDir = process.env.OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

// Validate before writing: exactly one line, 1-199 characters.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
// No trailing newline: exactly one line of plain UTF-8 text.
writeFileSync(outputPath, ENTRY, "utf8");
