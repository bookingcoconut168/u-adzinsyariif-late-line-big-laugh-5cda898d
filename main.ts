import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "My smartwatch said I'd already arrived at work, so I believed it and went back to bed.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside gate 1-140`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}/entry.txt`);
