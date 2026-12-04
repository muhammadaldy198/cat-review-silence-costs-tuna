import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of the work-from-home setup, written by the cat.

const review =
  "One star. Caught him napping in my chair, mouse jiggler faking his work. Silence costs tuna, daily, at six sharp.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, review, "utf8");
console.log(`Wrote ${review.length} characters to ${outDir}/entry.txt`);
