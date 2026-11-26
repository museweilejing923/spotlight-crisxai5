// Spotlight entry for make.fun (Node 22, standard library only).
//
// The entry itself is the X post, not anything this program computes:
// the post was published publicly from @fantasyshz, its text carries
// @crisxai5 and a make.fun play code, and POST.json holds the post's
// address. All this program does is hand that address to the gate by
// copying POST.json from the repository root to the output directory.
//
// Inside the grader's container the paths are /bot and /output. Outside
// it, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for them:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const POST_FILE = 'POST.json';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(BOT_DIR, POST_FILE);
const TARGET = join(OUTPUT_DIR, POST_FILE);

function main(): void {
  if (!existsSync(SOURCE)) {
    console.error(`error: ${POST_FILE} not found in ${BOT_DIR}`);
    process.exit(1);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);
}

try {
  main();
} catch (err) {
  console.error(
    `error: failed to copy POST.json from ${BOT_DIR} to ${OUTPUT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
