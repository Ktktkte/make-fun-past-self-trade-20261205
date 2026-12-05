import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The warning: the revenge trade after a small loss is the one that wipes you out.
const LINE =
  "Past me: the $200 you just lost is tuition — the revenge trade you're about to open at 3 a.m. is the one that actually wipes you out, so close the app and go to sleep.";

function oneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  return trimmed;
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), oneLine(LINE) + "\n", "utf8");
