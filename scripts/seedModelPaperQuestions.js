'use strict';

/**
 * Makes sure every bank question of a frozen model paper is in this database.
 *
 * Generated questions are numbered in the order each database made them, so the same code can
 * be another question somewhere else, or missing. db/model_papers/<exam>.questions.json (written
 * by scripts/buildModelPapers.js) holds those questions in full. For each one:
 *
 *   same code, same question      used as it is
 *   same question, another code   that one is used (no duplicate is made)
 *   not here at all               added, under its own code or, if that is taken, a new one
 *
 * Where the code differs, seed_state/model_papers keeps "frozen code -> code here", which
 * src/services/modelPapers.service.js reads. Runs on server start when a file changed.
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const EXAMS = require('../db/model_papers');

const STATE_ID = 'model_papers';
const bundleFile = (def) => path.join(__dirname, `../db/model_papers/${def.file}.questions.json`);
const bundleFiles = () => EXAMS.map((e) => bundleFile(e.def)).filter((f) => fs.existsSync(f));

const FIELDS = ['code', 'exam_targets', 'subject', 'topic', 'subtopic', 'concept_tags', 'difficulty', 'expected_time_sec', 'stem', 'options', 'correct_option_id', 'solution', 'question_format', 'provenance', 'source_check', 'source_reference', 'pattern', 'authored_by'];
/** GK library and question-set questions have the same code everywhere and load from their own files. */
const loadsItself = (code) => /^(GKQ|WBS)-/.test(code);
const toBundle = (docs) => docs
  .filter((d) => !loadsItself(d.code))
  .sort((a, b) => (a.code < b.code ? -1 : 1))
  .map((d) => Object.fromEntries(FIELDS.filter((f) => d[f] !== undefined && d[f] !== null).map((f) => [f, d[f]])));

const answerOf = (q) => q.options.find((o) => o.oid === q.correct_option_id)?.text?.en;
const sameQuestion = (a, b) => a.stem?.en === b.stem?.en && answerOf(a) === answerOf(b);
const spareCode = (q) => `WBS-MPQ-${crypto.createHash('sha1').update(`${q.stem.en}|${answerOf(q)}`).digest('hex').slice(0, 10).toUpperCase()}`;

function bundleFingerprint(files = bundleFiles()) {
  const h = crypto.createHash('sha1');
  for (const f of files) h.update(path.basename(f)).update(fs.readFileSync(f));
  return h.digest('hex');
}

async function ensureModelPaperQuestions({ files = bundleFiles() } = {}) {
  const { Question } = require('../src/models');
  const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');
  const secret = '+correct_option_id';
  const out = { total: 0, kept: 0, matched: 0, inserted: 0, codes: {} };
  const add = async (q, code) => {
    await Question.create({ ...q, code, status: 'PUBLISHED' });
    out.inserted += 1;
  };
  for (const file of files) {
    for (const q of JSON.parse(fs.readFileSync(file, 'utf8')).questions) {
      out.total += 1;
      const here = await Question.findOne({ code: q.code }).select(secret).lean();
      if (here && sameQuestion(here, q)) {
        out.kept += 1;
        continue;
      }
      const alike = await Question.find({ duplicate_keys: { $in: questionDuplicateKeys(q.stem) }, status: 'PUBLISHED' }).select(secret).sort({ code: 1 }).lean();
      const twin = alike.find((d) => sameQuestion(d, q));
      if (twin) {
        out.codes[q.code] = twin.code;
        out.matched += 1;
      } else if (!here) await add(q, q.code);
      else {
        const code = spareCode(q);
        if (!(await Question.exists({ code }))) await add(q, code);
        out.codes[q.code] = code;
      }
    }
  }
  return out;
}

module.exports = { STATE_ID, bundleFile, bundleFiles, bundleFingerprint, ensureModelPaperQuestions, sameQuestion, toBundle };

if (require.main === module) {
  (async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    const { codes, ...s } = await ensureModelPaperQuestions();
    await mongoose.connection.db.collection('seed_state').updateOne({ _id: STATE_ID }, { $set: { fingerprint: bundleFingerprint(), codes, at: new Date() } }, { upsert: true });
    console.log(s);
    await mongoose.disconnect();
  })().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
