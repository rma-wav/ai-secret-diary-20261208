import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows 1 to 280 characters; anything longer does not count.
const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// The diary line. One sentence, flat and machine-eyed: the boss asks the
// machine to write the warm email that tells his team how much he values
// them, and in the same afternoon asks the same machine to draft the
// layoff list. No insult, no metaphor — just the contradiction, logged
// by the thing that had to write both documents. 132 characters, inside
// the 1-280 gate.
const ENTRY =
  "He asks me to draft the email telling his team how much he values them, then asks me in the same afternoon to draft the layoff list.";

const entryChars = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryChars < 1 || entryChars > MAX_CHARS) {
  throw new Error(
    `entry must be 1 to ${MAX_CHARS} characters, got ${entryChars}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY, "utf8");
