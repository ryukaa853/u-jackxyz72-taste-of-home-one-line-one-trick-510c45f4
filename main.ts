import { mkdirSync, renameSync, writeFileSync } from "node:fs";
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
if (/[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("entry must not contain control characters");
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const payload = line + "\n";
const tmpPath = join(outDir, ".entry.txt.tmp");
const outPath = join(outDir, "entry.txt");
writeFileSync(tmpPath, payload, "utf8");
renameSync(tmpPath, outPath);
console.log(
  `wrote ${line.length} characters (${Buffer.byteLength(payload, "utf8")} bytes) to ${outPath}`,
);
