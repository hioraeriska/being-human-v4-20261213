import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Review of Being Human Wins (hamsyh) — v4 final-pick.
// One line only: concrete dog/steak/noodles detail, cause-effect chain
// (cried at ad -> cooked for dog -> noodles over sink), review punch.
const line =
  "Cried at a dog food ad, cooked my dog a steak, ate instant noodles over the sink — would human again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), line + "\n", "utf8");
console.log(line);
