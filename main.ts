import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Your session has expired. Please log in again. Your draft is fine; it just lives with a different family now.";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("entry must use printable ASCII only");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

console.log(ENTRY.length);