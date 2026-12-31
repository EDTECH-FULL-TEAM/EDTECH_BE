'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { NAMES_M, NAMES_F, T } = require('../scripts/generators/common');
const { repair, of, FORMS } = require('../scripts/generators/familyPuzzles');
const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');

const M = new Set(NAMES_M.map((n) => n.en));
const F = new Set(NAMES_F.map((n) => n.en));
const ALL = [...NAMES_M, ...NAMES_F];

/** Reads the English statements on its own: each "X is the ROLE of Y" fixes X's gender and one link. */
function check(stem) {
  const male = /^(father|brother|son|maternal uncle)$/;
  const problems = [];
  const links = [];
  for (const [, x, role, y] of stem.matchAll(/(\w+) is the ([a-z ]+?) of (\w+)\./g)) {
    if (!(male.test(role) ? M : F).has(x)) problems.push(`${x} is the ${role}`);
    if (x === y) problems.push(`${x} of ${y}`);
    links.push([x, role, y]);
  }
  const sisters = /^(\w+) and (\w+) are sisters/.exec(stem);
  if (sisters && !(F.has(sisters[1]) && F.has(sisters[2]) && sisters[1] !== sisters[2])) problems.push('sisters');
  const ask = /How is (\w+) related to (\w+)\?$/.exec(stem);
  if (ask && ask[1] === ask[2]) problems.push('asks about one person');
  const speaker = /^Pointing to a (man|woman) in a photograph, (\w+)/.exec(stem);
  if (speaker && !(speaker[1] === 'man' ? M : F).has(speaker[2])) problems.push('speaker');
  return { problems, links, ask, sisters };
}

/** Walks the family tree from the person asked about to the other one. */
function solve(stem) {
  const { links, ask, sisters } = check(stem);
  if (!ask) return null;
  const [, a, b] = ask;
  if (/is married to/.test(stem)) return M.has(a) ? 'Husband' : 'Wife';
  const kin = (x, rel) => links.filter(([p, r]) => p === x && r === rel).map(([, , y]) => y);
  const parentsOf = (y) => links.filter(([, r, c]) => (r === 'father' || r === 'mother') && c === y).map(([p]) => p)
    .concat(links.filter(([c, r]) => (r === 'son' || r === 'daughter') && c === y).map(([, , p]) => p));
  const siblings = (x) => {
    const seen = new Set([x]);
    for (let grew = true; grew;) {
      grew = false;
      for (const [p, r, q] of [...links, ...(sisters ? [[sisters[1], 'sister', sisters[2]]] : [])]) {
        if (!/^(brother|sister)$/.test(r) || seen.has(p) === seen.has(q)) continue;
        seen.add(p).add(q);
        grew = true;
      }
    }
    return [...seen];
  };
  const up = (x) => siblings(x).flatMap(parentsOf);
  if (up(a).some((p) => parentsOf(p).includes(b))) return 'Grandson';
  if (up(b).some((p) => siblings(p).flatMap(parentsOf).includes(a))) return up(b).some((p) => F.has(p)) ? 'Maternal grandfather' : 'Paternal grandfather';
  const parent = parentsOf(b).find((p) => siblings(p).includes(a));
  if (parent) return M.has(parent) ? 'Paternal uncle (father’s brother)' : 'Maternal uncle';
  if (kin(a, 'maternal uncle').some((n) => parentsOf(n).some((p) => siblings(p).includes(b)))) return 'Brother';
  return '?';
}

const ANSWER = { uncle: ['Paternal uncle (father’s brother)', 'Maternal uncle'], grandfather: ['Maternal grandfather'], grandson: ['Grandson'], brother: ['Brother'], husband: ['Husband'] };
const VARIANTS = { uncle: ['father', 'mother'], grandfather: ['son', 'daughter'], photograph: ['man', 'woman'] };

test('every form with any names, repaired: names fit, nobody appears twice, the answer still follows', () => {
  let renamed = 0;
  let seed = 7;
  const next = () => ALL[(seed = (seed * 1103515245 + 12345) % 2147483648) % ALL.length];
  for (const [form, f] of Object.entries(FORMS)) {
    for (const [i, v] of (VARIANTS[form] ?? [undefined]).entries()) {
      for (let k = 0; k < 300; k += 1) {
        const old = f.write(f.genders(v).map(next), v);
        const fixed = repair({ stem: old.stem, solution: { steps: old.steps } });
        assert.ok(fixed, old.stem.en);
        const { problems } = check(fixed.stem.en);
        assert.deepEqual(problems, [], fixed.stem.en);
        const people = [...new Set(fixed.stem.en.match(/\b[A-Z][a-z]+\b/g))].filter((n) => M.has(n) || F.has(n));
        assert.equal(people.length, f.genders(v).length, fixed.stem.en);
        if (ANSWER[form]) assert.equal(solve(fixed.stem.en), ANSWER[form][i] ?? ANSWER[form][0], fixed.stem.en);
        for (const n of people) assert.ok(fixed.stem.bn.includes(ALL.find((x) => x.en === n).bn.replace(/ৎ$/, '')), `${n}: ${fixed.stem.bn}`);
        assert.doesNotMatch(fixed.stem.bn + fixed.steps.map((s) => s.bn).join(), /-এর|-ও/);
        if (!fixed.renamed) assert.equal(fixed.stem.en, old.stem.en, 'fitting names stay');
        else renamed += 1;
        const again = repair({ stem: fixed.stem, solution: { steps: fixed.steps } });
        assert.deepEqual([again.renamed, again.stem, again.steps], [false, fixed.stem, fixed.steps]);
      }
    }
  }
  assert.ok(renamed > 500);
});

test('Bengali "of": after a vowel sign, a consonant and ৎ', () => {
  const bn = (en) => of(ALL.find((n) => n.en === en));
  assert.deepEqual(['Mita', 'Tanushree', 'Rahul', 'Biswajit', 'Priya', 'Anirban'].map(bn), ['মিতার', 'তনুশ্রীর', 'রাহুলের', 'বিশ্বজিতের', 'প্রিয়ার', 'অনির্বাণের']);
});

test('the generator and the model papers have no puzzle with a wrong name', () => {
  const [relPhraseQ, relChainQ] = require('../scripts/generators/reasoning').topics.find((x) => x.topic === 'blood_relations').gens;
  for (let i = 0; i < 400; i += 1) {
    const q = relChainQ();
    if (q) {
      assert.deepEqual(check(q.stem.en).problems, [], q.stem.en);
      const answer = q.options.find((o) => o.oid === q.correct_option_id).text.en;
      const solved = solve(q.stem.en);
      if (!/^Pointing/.test(q.stem.en)) assert.equal(solved, answer, q.stem.en);
    }
    assert.doesNotMatch(relPhraseQ()?.stem.bn ?? '', /-এর/);
  }
  const dir = path.join(__dirname, '../db/model_papers');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.questions.json'))) {
    for (const q of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).questions.filter((x) => x.topic === 'blood_relations' && x.authored_by === 'seed_generator')) {
      assert.deepEqual(check(q.stem.en).problems, [], q.code);
      assert.doesNotMatch(q.stem.bn, /-এর/, q.code);
    }
  }
});

test('in a database: in place, once, never two alike, admin edits left alone', async (t) => {
  const mongod = await MongoMemoryServer.create();
  t.after(async () => {
    await mongoose.disconnect();
    await mongod.stop();
  });
  await mongoose.connect(mongod.getUri('family'));
  const { repairFamilyPuzzles } = require('../scripts/repairFamilyPuzzles');
  const col = mongoose.connection.db.collection('questions');
  const doc = (code, mother, version = 1) => {
    const stem = T(`Rajesh is the brother of Sandip. ${mother} is the mother of Sandip. Rahul is the father of ${mother}. How is Rajesh related to Rahul?`, 'রাজেশ সন্দীপ-এর ভাই।');
    return { code, version, topic: 'blood_relations', subject: 'reasoning', authored_by: 'seed_generator', status: 'PUBLISHED', stem, options: [{ oid: 'a', text: T('Grandson', 'নাতি') }, { oid: 'b', text: T('Son', 'ছেলে') }], correct_option_id: 'a', solution: { steps: [T('x', 'y')], shortcut: T('s', 'স') }, duplicate_keys: questionDuplicateKeys(stem) };
  };
  // Subhash becomes Swati, which the second puzzle already has.
  await col.insertMany([doc('Q1', 'Subhash'), doc('Q2', 'Swati'), doc('Q3', 'Tapan', 2), { ...doc('Q4', 'Tapan'), authored_by: 'import:x' }]);
  const before = await col.find().sort({ code: 1 }).toArray();
  assert.deepEqual(await repairFamilyPuzzles({ dryRun: true }), { total: 3, renamed: 1, reworded: 1, unchanged: 0, protected: 1, unknown: [] });
  assert.deepEqual(await col.find().sort({ code: 1 }).toArray(), before, 'a dry run writes nothing');
  await repairFamilyPuzzles();
  const [q1, q2, q3, q4] = await col.find().sort({ code: 1 }).toArray();
  assert.deepEqual(check(q1.stem.en).problems, []);
  assert.notEqual(q1.stem.en, q2.stem.en);
  assert.deepEqual([String(q1._id), q1.options, q1.correct_option_id, q1.solution.shortcut], [String(before[0]._id), before[0].options, 'a', before[0].solution.shortcut]);
  assert.deepEqual([...q1.duplicate_keys].sort(), questionDuplicateKeys(q1.stem).sort());
  assert.equal(q2.stem.en, before[1].stem.en);
  assert.deepEqual([q3, q4], [before[2], before[3]]);
  const again = await repairFamilyPuzzles();
  assert.deepEqual([again.renamed, again.reworded, again.unchanged], [0, 0, 2]);
});
