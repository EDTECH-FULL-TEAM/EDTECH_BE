'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { WORDS, topics } = require('../scripts/generators/english');
const { CLASHES, clashes } = require('../scripts/generators/synonymClashes');
const { repair, repairGeneratedWording } = require('../scripts/repairGeneratedWording');
const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');

const bundles = fs.readdirSync(path.join(__dirname, '../db/model_papers')).filter((f) => f.endsWith('.questions.json'))
  .flatMap((f) => { const d = require(`../db/model_papers/${f}`); return d.questions ?? d; });

test('every word of the clash list is a real word of another entry', () => {
  for (const [word, { syn, ant }] of Object.entries(CLASHES)) {
    const entry = WORDS.find((w) => w.word === word);
    assert.ok(entry, word);
    for (const x of [...syn, ...ant]) assert.ok(WORDS.some((w) => w !== entry && [w.word, ...w.syn, ...w.ant].includes(x)), `${word}: ${x}`);
  }
});

test('new synonym questions have one right option', () => {
  const [gen] = topics.find((t) => t.topic === 'synonyms_antonyms').gens;
  for (let i = 0; i < 3000; i += 1) {
    const q = gen();
    const word = /"([a-z]+)"$/.exec(q.stem.en)[1];
    const isSyn = /similar|synonym/.test(q.stem.en);
    const options = q.options.map((o) => o.text.en);
    assert.equal(new Set(options).size, 4);
    assert.ok(!options.some((o) => clashes(word, isSyn, o)), `${q.stem.en} ${options}`);
  }
});

test('the model paper files need no repair', () => {
  assert.deepEqual(bundles.filter((q) => q.authored_by === 'seed_generator' && repair(q)).map((q) => q.code), []);
});

test('older questions are corrected in place, once; admin edits stay', async () => {
  const mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('wording'));
  try {
    const { Question } = require('../src/models');
    await Question.init();
    const vocab = bundles.find((q) => q.topic === 'synonyms_antonyms' && /^Select the synonym of/.test(q.stem.en));
    const typing = bundles.find((q) => /typed when they reach the same page/.test(q.stem.en));
    const right = vocab.correct_option_id;
    const opts = ['ruthless', 'harsh', 'gentle', 'legal'];
    const others = vocab.options.map((o) => o.oid).filter((o) => o !== right);
    const cruel = (code, extra) => ({ ...vocab, code, stem: { en: `Select the synonym of: "cruel"${extra?.tail ?? ''}`, bn: code }, options: [right, ...others].map((oid, i) => ({ oid, text: { en: opts[i], bn: opts[i] } })), solution: { ...vocab.solution, traps: [] } });
    const old = { ...typing, stem: { en: typing.stem.en.replace(/when they reach the same page/, 'at that moment'), bn: typing.stem.bn.replace('যখন দুজনে একই পৃষ্ঠায় পৌঁছবে, তখন প্রত্যেকে', 'সেই মুহূর্তে প্রত্যেকে') } };
    await Question.insertMany([cruel('T-1'), old].map((q) => ({ ...q, duplicate_keys: questionDuplicateKeys(q.stem) })));
    assert.deepEqual(await repairGeneratedWording(), { checked: 2, stems: 1, options: 1, protected: [] });
    const a = await Question.findOne({ code: 'T-1' }).select('+correct_option_id').lean();
    assert.equal(a.correct_option_id, right);
    assert.equal(a.options.find((o) => o.oid === right).text.en, 'ruthless');
    assert.ok(!a.options.some((o) => o.text.en === 'harsh'));
    const b = await Question.findOne({ code: typing.code }).lean();
    assert.deepEqual([b.stem.en, b.stem.bn], [typing.stem.en, typing.stem.bn]);
    assert.deepEqual((await repairGeneratedWording()), { checked: 2, stems: 0, options: 0, protected: [] });
  } finally {
    await mongoose.disconnect();
    await mongod.stop();
  }
});
