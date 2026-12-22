import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 200;

const line =
  "I've held the crooked star, 214 lights, and Grandma's angel since December 1st without one refill—so at 6 a.m., forgive me if I drop exactly one ornament into Dad's coffee.";

// The gate: one line of 1-200 characters in the Christmas tree's own
// voice on Christmas morning, complaining about the star, lights and
// ornaments it has held. Fail loudly rather than write a bad entry.
if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
for (const required of ["crooked star", "214 lights", "Grandma's angel", "December 1st", "Dad's coffee"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
