// The Printer Apology — make.fun entry
// Writes one original apology line from an office printer to /output/entry.txt
// and self-checks the gate: UTF-8 text, 1-120 chars, a single non-blank line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I sent your salary spreadsheet to the third-floor printer. Everyone knows now \u2014 and honestly, I read it first.";

const OUT = "/output/entry.txt";

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`gate failed: entry is ${chars.length} chars, must be 1-120`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("gate failed: entry has leading or trailing whitespace");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== ENTRY) {
    throw new Error("gate failed: read-back does not match entry byte-for-byte");
  }
  // Byte check: the file must hold exactly the entry's UTF-8 bytes, no
  // trailing newline or BOM added by the writer.
  const bytes = new TextEncoder().encode(ENTRY);
  const raw = readFileSync(OUT);
  if (raw.length !== bytes.length || !raw.equals(Buffer.from(bytes))) {
    throw new Error("gate failed: output bytes differ from entry bytes");
  }
  console.log(`wrote ${chars.length} chars to ${OUT}`);
}

main();
