// The Most Honest Warning Label for Humans
// make.fun bounty: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// The whole submission is one warning label for the box of a human being:
// a single line of plain text, at most 25 words, funny and painfully
// accurate. This program writes that label to /output/entry.txt, where
// the grader reads it. Run it with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The label: twenty words, one line, no notes or formatting.
const LABEL =
  "WARNING: Contents will apologize to a robot, argue with a GPS, and insist they are fine while visibly falling apart.";

// Fail loudly instead of writing an invalid entry: the grader wants one
// non-empty line, so a label that is empty or wraps would score nothing.
if (!LABEL || LABEL.includes("\n")) {
  throw new Error("label must be a single non-empty line");
}

// The grader reads /output/entry.txt. A local run may point somewhere
// else with OUTPUT_PATH, but the submitted run uses the default.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LABEL + "\n", "utf8");
console.log(LABEL);
