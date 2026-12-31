'use strict';

/**
 * Writes generated Reasoning chapters to db/question_sets/reasoning/*.json. Production never runs the
 * generators (src/db/bootstrap.js), so chapters whose generator was added after the bank was built reach
 * students only as committed files. Same seed, same questions; a file that exists is kept unless --rebuild.
 *
 *   node scripts/exportReasoningSets.js [--rebuild] [--only <topic>]
 */

const fs = require('node:fs');
const path = require('node:path');
const { seed } = require('./generators/common');
const { SETS_DIR, checkSet } = require('./seedQuestionSets');

const PER_CHAPTER = 180;
const CHAPTERS = [['alphabet_test', 'alph'], ['classification', 'clas'], ['ranking_order', 'rank'],
  ['mathematical_operations', 'mops'], ['inequality', 'ineq'], ['venn_diagram', 'venn'], ['figure_reasoning', 'figr', 240], ['clock', 'clok'], ['calendar', 'cald']];
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();

function buildSet(topic, prefix, n = PER_CHAPTER) {
  seed(20261228);
  const { topics } = require(`./generators/supplement/reasoning_${topic}`);
  const gens = topics.flatMap((t) => t.gens);
  const stems = new Set();
  const questions = [];
  for (let i = 0, misses = 0; questions.length < n && misses < 5000; i++) {
    const b = gens[i % gens.length]();
    // Two questions with the same words but other options ("Find the odd one out") would be taken for copies.
    if (!b || b.options.length !== 4 || stems.has(norm(b.stem.en))) { misses += 1; continue; }
    stems.add(norm(b.stem.en));
    const opts = [...b.options].sort((x, y) => (y.oid === b.correct_option_id) - (x.oid === b.correct_option_id));
    const bn = opts.map((o) => o.text.bn);
    const en = opts.map((o) => o.text.en);
    questions.push({
      k: `${prefix}-${String(questions.length + 1).padStart(3, '0')}`,
      c: `${b.pattern ?? b.subtopic} ${questions.length + 1}`,
      d: b.difficulty,
      q: b.stem,
      o: en,
      ...(bn.some((t, j) => t !== en[j]) && { obn: bn }),
      steps: b.solution.steps,
      ...(b.solution.shortcut && { short: b.solution.shortcut }),
      ...(b.subtopic && { sub: b.subtopic }),
      ...(b.pattern && { pattern: b.pattern }),
      time: b.expected_time_sec,
    });
  }
  return { subject: 'reasoning', topic, questions };
}

module.exports = { buildSet, CHAPTERS };

if (require.main === module) {
  const dir = path.join(SETS_DIR, 'reasoning');
  fs.mkdirSync(dir, { recursive: true });
  for (const [topic, prefix, n] of CHAPTERS) {
    if (process.argv.includes('--only') && process.argv.at(-1) !== topic) continue;
    const file = path.join(dir, `${topic}.json`);
    if (fs.existsSync(file) && !process.argv.includes('--rebuild')) { console.log(`${topic}: kept`); continue; }
    const set = buildSet(topic, prefix, n);
    const errors = checkSet(set, topic);
    if (errors.length) { console.error(errors.slice(0, 10).join('\n')); process.exitCode = 1; continue; }
    fs.writeFileSync(file, `${JSON.stringify(set, null, 1)}\n`);
    console.log(`${topic}: ${set.questions.length} questions`);
  }
}
