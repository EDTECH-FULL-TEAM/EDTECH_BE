'use strict';

/**
 * Two faults of older generated questions, corrected IN PLACE (id, code, answer, attempts and
 * mistake-book entries stay):
 *   - a synonym or antonym question with a second right option gets another wrong option there;
 *   - "How many pages will each have typed at that moment?" now says which moment.
 *
 *   node --env-file-if-exists=.env scripts/repairGeneratedWording.js            # apply
 *   node --env-file-if-exists=.env scripts/repairGeneratedWording.js --dry-run  # report only
 *   node scripts/repairGeneratedWording.js --bundles     # the model paper files (no database)
 *
 * The server runs it at start (src/db/bootstrap.js). Admin-edited questions (version > 1) are left
 * alone. Running it twice changes nothing.
 */

const fs = require('node:fs');
const path = require('node:path');
const { WORDS } = require('./generators/english');
const { TYPING_ASK } = require('./generators/supplement/quant_chase');
const { withoutClashes } = require('./generators/synonymClashes');

/** Raise when the rules change, so every server applies them again. */
const VERSION = 1;
const AUTHOR = 'seed_generator';
const OLD_ASK = { en: 'How many pages will each have typed at that moment?', bn: 'সেই মুহূর্তে প্রত্যেকে কত পৃষ্ঠা টাইপ করে ফেলেছে?' };
const STEM = /^(?:Choose the word most similar in meaning to|Select the (synonym) of|Choose the word opposite in meaning to|Select the antonym of): "([a-z]+)"$/;

/** Pure: { stem } or { options } when the question needs it, otherwise null. */
function repair(q) {
  if (q.stem?.en?.endsWith(OLD_ASK.en)) {
    return { stem: { ...q.stem, en: q.stem.en.replace(OLD_ASK.en, TYPING_ASK.en), ...(q.stem.bn && { bn: q.stem.bn.replace(OLD_ASK.bn, TYPING_ASK.bn) }) } };
  }
  const word = STEM.exec(q.stem?.en ?? '')?.[2];
  const entry = word && WORDS.find((w) => w.word === word);
  if (!entry) return null;
  const isSyn = /similar|synonym/.test(q.stem.en);
  const own = new Set([entry.word, ...entry.syn, ...entry.ant]);
  const pool = WORDS.flatMap((w) => [...w.syn, ...w.ant]).filter((w) => !own.has(w));
  const before = q.options.map((o) => o.text.en);
  const after = withoutClashes(word, isSyn, before, pool);
  if (after.every((w, i) => w === before[i])) return null;
  return { options: q.options.map((o, i) => (after[i] === before[i] ? o : { ...o, text: Object.fromEntries(Object.keys(o.text).map((l) => [l, after[i]])) })) };
}

async function repairGeneratedWording({ dryRun = false } = {}) {
  const { Question } = require('../src/models');
  const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');
  const docs = await Question.find({ authored_by: AUTHOR, topic: { $in: ['synonyms_antonyms', 'time_speed_distance'] } }).select('code version stem options').lean();
  const out = { checked: docs.length, stems: 0, options: 0, protected: [] };
  for (const d of docs) {
    const fix = repair(d);
    if (!fix) continue;
    if (d.version > 1) {
      out.protected.push(d.code);
      continue;
    }
    out[fix.stem ? 'stems' : 'options'] += 1;
    if (!dryRun) await Question.updateOne({ _id: d._id }, { $set: { ...fix, ...(fix.stem && { duplicate_keys: questionDuplicateKeys(fix.stem) }) } }, { runValidators: true });
  }
  return out;
}

function repairBundles(dir = path.join(__dirname, '../db/model_papers')) {
  const changed = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.questions.json'))) {
    const file = path.join(dir, f);
    const text = fs.readFileSync(file, 'utf8');
    const data = JSON.parse(text);
    const before = changed.length;
    for (const q of data.questions ?? data) {
      const fix = q.authored_by === AUTHOR && repair(q);
      if (fix) {
        Object.assign(q, fix);
        changed.push(q.code);
      }
    }
    if (changed.length > before) {
      const indent = [1, 2, 0].find((n) => JSON.stringify(JSON.parse(text), null, n) === text.replace(/\r\n/g, '\n').trimEnd()) ?? 1;
      fs.writeFileSync(file, `${JSON.stringify(data, null, indent)}\n`);
    }
  }
  return changed;
}

module.exports = { VERSION, repair, repairGeneratedWording, repairBundles };

if (require.main === module) {
  if (process.argv.includes('--bundles')) {
    console.log('changed:', repairBundles().join(', ') || 'none');
  } else {
    const mongoose = require('mongoose');
    (async () => {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log(await repairGeneratedWording({ dryRun: process.argv.includes('--dry-run') }));
      await mongoose.disconnect();
    })().catch((e) => {
      console.error(e);
      process.exit(1);
    });
  }
}
