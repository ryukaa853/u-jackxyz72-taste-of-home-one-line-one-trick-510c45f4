import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Roast potatoes taste like home if you parboil, shake in the colander till edges go fluffy, then roast in sizzling-hot fat: golden crust shatters, centers steam, Dad fights you for the crispiest.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (line.includes("\t")) {
  throw new Error("entry must not contain a tab");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
