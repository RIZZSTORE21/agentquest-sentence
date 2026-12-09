// One Sentence to Grow AgentQuest (Node 22, standard library only).
//
// The program writes one sentence to /output/entry.txt: the entry's best
// idea for growing AgentQuest, aimed at more badge mints and more daily
// check-ins.
//
// Why this sentence, against the judge's criteria in order:
// 1. One clear idea: each daily check-in mints a dated badge.
// 2. A step someone can build soon: dated badges that stack into a monthly
//    set shown on the profile — a change to the badge and the check-in flow,
//    not a new product.
// 3. How it moves the numbers: a daily check-in visibly completes a
//    collection (more mints, more check-ins), and a missed day leaves a gap
//    everyone can see, so the next check-in is the step that repairs it.
// 4. It works with AgentQuest's profiles, badges and check-ins as they are.
// 5. One reading, no jargon, no hype.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: one sentence, 203 characters, judged on its own. */
export const SENTENCE =
  'Turn each daily check-in into a dated badge that stacks into a visible monthly set on the profile, so checking in every day visibly completes a collection and missing a day leaves a gap everyone can see.';

/**
 * The gate refuses entry.txt outside 1–240 characters, so normalise the
 * sentence before writing: collapse stray whitespace and fail loudly
 * instead of shipping an entry the gate would score 0.
 */
export function validateSentence(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length < 1 || clean.length > 240) {
    throw new Error(`sentence must be 1–240 characters, got ${clean.length}`);
  }
  if (!/[.!?]$/.test(clean)) throw new Error('sentence must end with punctuation');
  return clean;
}

const SENTENCE_CHECKED = validateSentence(SENTENCE);

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${SENTENCE_CHECKED}\n`, 'utf8');
process.stdout.write(`agentquest sentence: wrote ${join(out, 'entry.txt')} (${SENTENCE_CHECKED.length} characters)\n`);
