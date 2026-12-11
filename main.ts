import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const ENTRY = SENTENCE;

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (/\s$/.test(ENTRY)) {
  throw new Error("entry must not have trailing whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("entry must use printable ASCII only");
}

mkdirSync(dirname(outputPath), { recursive: true });
console.log(ENTRY);
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

console.log(ENTRY.length);