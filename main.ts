// The Funniest One-Line Thing Your Laptop Said Before Dying
// One line, 1-120 characters: a dying laptop's last words at 1% battery.
// The joke works in three beats: a noble farewell to the charger, a
// confession to the unsaved document, then the real culprit — Chrome's
// 47 tabs — which is why the battery died in the first place.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell the charger I waited, the unsaved doc I tried, and Chrome: it was never me, it was your 47 tabs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
