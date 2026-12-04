// Planet Earth v2.0 Patch Notes — make.fun entry
//
// The joke, in one line: the dryer has been silently eating one sock per
// pair since launch, and the changelog finally admits the missing-sock
// dimension exists — then closes it as won't-fix, like a real engineer
// would. Dry, straight-faced, and true for anyone who has ever done
// laundry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fixed a bug where dryers returned one sock per pair; the dimension that ate the other one is marked won't-fix.";

const OUTPUT_FILE = "entry.txt";

function resolveOutputDirs(): string[] {
  // Prefer a harness-provided directory, but always keep /output as the
  // fallback so the line lands somewhere checkable either way.
  const dirs = ["/output"];
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured !== "/output") {
    dirs.unshift(configured);
  }
  return dirs;
}

function saveLine(line: string): void {
  for (const dir of resolveOutputDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, OUTPUT_FILE), line, "utf8");
    } catch {
      // A directory we cannot write to is not fatal; try the next one.
    }
  }
}

saveLine(LINE);

