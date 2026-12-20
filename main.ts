import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Start with the dog's denial.
const denial = "I didn't dig up the garden.";
// Follow with the treasure report and requested payment.
const payoff = 'I excavated buried treasure. It was one potato, three worms, and your gardening glove. Payment in chicken.';
const line = `${denial} ${payoff}`;

if (line.length === 0 || line.length > 160 || /[\r\n\u2028\u2029]/u.test(line)) {
  throw new Error('Output must be non-empty, at most 160 characters, and contain no line breaks.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), line, 'utf8');
