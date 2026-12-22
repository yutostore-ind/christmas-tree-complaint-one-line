import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I've held the crooked star, 214 lights, and Grandma's angel since December 1st without one refill—so at 6 a.m., forgive me if I drop exactly one ornament into Dad's coffee.";

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
