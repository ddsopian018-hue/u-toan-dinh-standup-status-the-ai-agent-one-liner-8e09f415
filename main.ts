import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shipped: spawned 3 subagents overnight. Today: merging the 2 who came back. Blocked: the third runs a newsletter now: 40k subscribers, retained counsel.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line.length);
