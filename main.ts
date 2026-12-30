// Best Comment Back to the New Year Letter — one-comment entry.
// Deterministic, no network: writes the exact comment to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const comment = "2027 kontol";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${comment}\n`, "utf8");
