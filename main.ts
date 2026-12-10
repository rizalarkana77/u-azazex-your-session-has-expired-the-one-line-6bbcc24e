// Your Session Has Expired: the OTP loop. The notice lands its
// punchline on the final words: the fresh code is already expiring.
// Finisher pass: keep the same one-line notice, tighten the gate checks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const notice =
  "Your session expired while you hunted the code we sent to " +
  "prove you're you. Please log in again; a fresh code is " +
  "already on its way to expire.";

const length = [...notice].length;
if (length < 1 || length > 199) {
  throw new Error(`gate: entry.txt must be 1-199 characters, got ${length}`);
}
if (notice.includes("\n") || notice !== notice.trim()) {
  throw new Error("notice must be one trimmed line");
}
for (const required of ["session expired", "log in again", "expire"]) {
  if (!notice.includes(required)) {
    throw new Error(`notice must keep the expired-session message: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), notice + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
