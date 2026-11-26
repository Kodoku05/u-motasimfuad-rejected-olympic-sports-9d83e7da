import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = '100m dash for the last charger: phone at 1%, elbows legal, family fair game.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  const codePoints = [...entry].length;
  // Reserve one code point for the newline written to the output file.
  if (codePoints < 1 || codePoints > 199 || /[\r\n]/u.test(entry) || !entry.trim()) {
    throw new Error('Entry must be nonblank, single-line text of at most 199 code points.');
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`, { encoding: 'utf8' });
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Unable to write entry: ${message}\n`);
  process.exitCode = 1;
}
