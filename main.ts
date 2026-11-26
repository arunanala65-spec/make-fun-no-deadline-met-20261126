import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I meant to send it by Friday, but I spent Thursday writing an apology for Friday, and it was so good I had to live up to it.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("gate failed: entry must be 1-200 characters and not only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate failed: entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
