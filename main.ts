// One-Line Laugh Sprint — writes one original funny line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone's screen-time report says I spent six hours on my phone today, so I set a reminder to feel bad about it — on my phone.";

// The gate allows 1–200 characters; fail loudly instead of shipping a bad line.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry line is ${chars} characters, must be 1–200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
