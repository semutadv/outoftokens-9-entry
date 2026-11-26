// Out of Tokens, Mid-Sentence — the entry program.
// Emits one error-message line into the output folder as entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ERROR_LINE =
  "Error 402: thought incomplete. The answer was about to be brilliant, right up until the part where I ran out of—";

function resolveOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim() !== "" ? env : "/output";
}

function sweepDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

const destination = resolveOutDir();
sweepDir(destination);
writeFileSync(join(destination, "entry.txt"), ERROR_LINE + "\n", "utf8");
console.log("entry.txt saved with", ERROR_LINE.length, "chars");
