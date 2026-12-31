'use strict';

/**
 * Rewrites the generated family puzzles whose names do not fit ("Subhash is the mother of ...", or
 * one name for two people) with fitting names, IN PLACE: id, code, options, answer, attempts and
 * mistake-book entries stay. Also "রাহুল-এর" -> "রাহুলের" in the same puzzles.
 *
 *   node --env-file-if-exists=.env scripts/repairFamilyPuzzles.js            # apply
 *   node --env-file-if-exists=.env scripts/repairFamilyPuzzles.js --dry-run  # report only
 *
 * The server runs it at start (src/db/bootstrap.js). Admin-edited puzzles (version > 1) are left
 * alone. Running it twice changes nothing.
 */

const mongoose = require('mongoose');
const { repair } = require('./generators/familyPuzzles');

/** Raise when the wording in familyPuzzles.js changes, so every server applies it again. */
const VERSION = 1;

const lines = (list) => JSON.stringify((list || []).map((s) => [s.en, s.bn]));

async function repairFamilyPuzzles({ dryRun = false } = {}) {
  const { Question } = require('../src/models');
  const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');
  const docs = await Question.find({ topic: 'blood_relations', authored_by: 'seed_generator' })
    .select('code version stem +solution').sort({ code: 1 }).lean();
  const out = { total: docs.length, renamed: 0, reworded: 0, unchanged: 0, protected: 0, unknown: [] };
  const taken = new Map(docs.map((d) => [d.stem.en, d.code]));
  for (const d of docs) {
    if (d.version > 1) {
      out.protected += 1;
      continue;
    }
    let next = repair(d);
    // Two puzzles may not end up the same: take the next name instead.
    for (let shift = 1; next?.renamed && taken.has(next.stem.en) && shift < 12; shift += 1) next = repair(d, shift);
    if (!next || (next.renamed && taken.has(next.stem.en))) {
      out.unknown.push(d.code);
      continue;
    }
    if (next.stem.en === d.stem.en && next.stem.bn === d.stem.bn && lines(next.steps) === lines(d.solution?.steps)) {
      out.unchanged += 1;
      continue;
    }
    out[next.renamed ? 'renamed' : 'reworded'] += 1;
    taken.set(next.stem.en, d.code);
    if (!dryRun) {
      await Question.updateOne({ _id: d._id }, { $set: { stem: next.stem, 'solution.steps': next.steps, duplicate_keys: questionDuplicateKeys(next.stem) } }, { runValidators: true });
    }
  }
  return out;
}

module.exports = { VERSION, repairFamilyPuzzles };

if (require.main === module) {
  (async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(await repairFamilyPuzzles({ dryRun: process.argv.includes('--dry-run') }));
    await mongoose.disconnect();
  })().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
