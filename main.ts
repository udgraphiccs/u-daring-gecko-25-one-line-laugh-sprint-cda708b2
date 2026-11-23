// One-Line Laugh Sprint — writes one original funny line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone's screen-time report says I spent six hours on my phone today, so I set a reminder to feel bad about it — on my phone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
