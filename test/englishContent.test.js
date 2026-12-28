'use strict';

/** English Book content (db/english): the real files are valid, and the validator enforces the lesson standard. */

const test = require('node:test');
const assert = require('node:assert/strict');
const { CHAPTERS, LEVELS } = require('../db/english/course');
const { CONCEPTS } = require('../db/english/concepts');
const { loadChapterFiles } = require('../db/english');
const { validateAll, validateChapter, validateCourse, MIN } = require('../db/english/validate');
const { normalize, matches, variants } = require('../src/services/english/normalize');

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

const errorsOf = (mutate) => {
  const ch = fixtureChapter();
  mutate(ch, ch.parts[0]);
  return validateChapter(ch).join('\n');
};

test('course: 7 levels, 98 chapters, valid table of contents and concept map', () => {
  assert.equal(LEVELS.length, 7);
  assert.equal(CHAPTERS.length, 98);
  assert.ok(CONCEPTS.length >= 70);
  assert.deepEqual(validateAll({ files: [] }), []);
});

test('every written chapter file is valid', () => {
  assert.deepEqual(validateAll({ files: loadChapterFiles() }), []);
});

test('a complete chapter with every item type passes', () => {
  assert.deepEqual(validateChapter(fixtureChapter()), []);
});

test('the lesson standard is enforced', () => {
  assert.match(errorsOf((_, p) => { p.explain = 'short'; }), /explain: must be written in Bengali/);
  assert.match(errorsOf((_, p) => { p.learn = 'অল্প'; p.why = 'অল্প'; p.concept = 'অল্প'; p.explain = 'অল্প'; }), new RegExp(`needs at least ${MIN.bengaliWords}`));
  assert.match(errorsOf((_, p) => { p.examples = p.examples.slice(0, 2); }), /examples needs at least 6/);
  assert.match(errorsOf((_, p) => { p.rightWrong = p.rightWrong.slice(0, 1); }), /rightWrong needs at least 3/);
  assert.match(errorsOf((_, p) => { p.items = p.items.slice(0, 5); }), /items needs at least 12/);
  assert.match(errorsOf((_, p) => { p.items.forEach((i) => { i.difficulty = 1; }); }), /difficulty 2 too/);
  assert.match(errorsOf((_, p) => { p.items = p.items.filter((i) => i.type === 'translate').concat(p.items.filter((i) => i.type === 'translate').map((i, n) => ({ ...i, id: `${p.id}-q${20 + n}`, prompt: { bn: `নতুন বাক্য ${n}।` } }))); }), /at least 3 different types/);
  assert.match(errorsOf((_, p) => { p.concepts = ['svo.nothing']; }), /"svo.nothing" is not in concepts.js/);
});

test('item rules are enforced', () => {
  const item = (p, type) => p.items.find((i) => i.type === type);
  assert.match(errorsOf((_, p) => { item(p, 'mcq').answer = 5; }), /answer must be the index/);
  assert.match(errorsOf((_, p) => { item(p, 'mcq').whyWrong[1] = null; }), /whyWrong\[1\]: missing/);
  assert.match(errorsOf((_, p) => { item(p, 'mcq').options[2] = 'None of these'; }), /all\/none of the above/);
  assert.match(errorsOf((_, p) => { item(p, 'fill').prompt = { en: 'She reads a book.' }; }), /needs a blank/);
  assert.match(errorsOf((_, p) => { item(p, 'correct').accept = ['i rice eat 1']; }), /already matches an accepted answer/);
  assert.match(errorsOf((_, p) => { item(p, 'error').fix = 'football'; }), /fix is the same as the wrong segment/);
  assert.deepEqual(errorsOf((_, p) => { Object.assign(item(p, 'error'), { segments: ['i', 'drink', 'water.'], wrong: 0, fix: 'I' }); }), '', 'a capital letter can be the error');
  assert.deepEqual(errorsOf((_, p) => { p.rightWrong[0] = { wrong: 'I eat rice\u0964', right: 'I eat rice.', why: 'ইংরেজিতে দাঁড়ি নয়, full stop বসে।' }; }), '', 'punctuation can be the error');
  assert.match(errorsOf((_, p) => { item(p, 'translate').prompt = { bn: 'I drink water.' }; }), /must be in Bengali/);
  assert.match(errorsOf((_, p) => { item(p, 'order').alsoAccept = [['We', 'cricket.']]; }), /exactly the same words/);
  assert.match(errorsOf((_, p) => { item(p, 'build').source = 'pyq'; }), /never PYQ/);
  assert.match(errorsOf((_, p) => { p.items[1].id = p.items[0].id; }), /duplicate item id/);
  assert.match(errorsOf((_, p) => { p.items[12] = { ...p.items[11], id: p.items[12].id }; }), /same question as/);
  assert.deepEqual(errorsOf((_, p) => { item(p, 'mcq').options = ['i like tea.', 'I like tea.', 'I like tea\u0964']; }), '', 'options may differ only by a capital or a full stop');
  assert.match(errorsOf((_, p) => { item(p, 'mcq').options = ['I like tea.', 'I like tea.', 'I like milk.']; }), /options must be distinct/);
  assert.deepEqual(errorsOf((_, p) => {
    const mcq = item(p, 'mcq');
    p.items[12] = { ...mcq, id: p.items[12].id, options: ['We eat rice.', 'We rice eat.', 'Rice we eat.'] };
  }), '', 'the same prompt with other options is another question');
});

test('chapter rules are enforced', () => {
  assert.match(errorsOf((ch) => { ch.status = 'PUBLISHED'; }), /needs review.by and review.at/);
  assert.match(errorsOf((ch) => { ch.prerequisites = ['L9-01']; }), /prerequisite L9-01 is not in course.js/);
  assert.match(errorsOf((ch) => { ch.level = 2; }), /level must be 0/);
  assert.match(errorsOf((_, p) => { p.id = 'L0-05-p02'; }), /id must be L0-05-p01/);
  assert.deepEqual(validateChapter({ ...fixtureChapter(), id: 'L9-99' }), ['L9-99: id is not in course.js']);
  assert.match(validateChapter(fixtureChapter(), '/x/L0-05-wrong-name.js').join('\n'), /file must be named L0-05-subject-verb-object.js/);
});

test('course rules are enforced', () => {
  const bad = CHAPTERS.map((c) => (c.id === 'L0-02' ? { ...c, id: 'L0-03' } : c));
  assert.match(validateCourse(LEVELS, bad).join('\n'), /duplicate id/);
  const badTopic = CHAPTERS.map((c) => (c.id === 'L0-01' ? { ...c, examTopics: ['algebra'] } : c));
  assert.match(validateCourse(LEVELS, badTopic).join('\n'), /"algebra" is not an English topic/);
});

test('typed answers: forgiving about form, strict about words', () => {
  assert.equal(normalize('  He DOESN’T  go to school. '), 'he does not go to school');
  assert.equal(normalize('"Yes," I can\'t!'), 'yes i cannot');
  assert.deepEqual([...variants("She's gone.")], ['she is gone', 'she has gone']);
  assert.ok(matches('he does not go to school', ["He doesn't go to school."]));
  assert.ok(matches("She's reading", ['She is reading.']));
  assert.ok(matches("He'd left", ['He had left.']));
  assert.ok(!matches('He go to school.', ['He goes to school.']));
  // Quoted speech: a full stop left out or put outside the closing quote is forgiven; another tense is not.
  for (const g of ['He said, "I am ill"', 'He said "I am ill".', 'He said, “I am ill.”']) assert.ok(matches(g, ['He said, "I am ill."']), g);
  assert.ok(!matches('He said, "I was ill."', ['He said, "I am ill."']));
  assert.ok(!matches('I rice eat.', ['I eat rice.']));
  assert.ok(!matches('Yes I do', ['Yes, I do.'], { keepPunctuation: true }));
  assert.ok(matches('Yes, I do.', ['Yes, I do.'], { keepPunctuation: true }));
});

test('in development, saved, added and removed chapter files are picked up without a restart', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const { CHAPTERS: TOC } = require('../db/english/course');
  const { load } = require('../src/services/english/content');
  const dir = writeFixtureDir([fixtureChapter({ id: 'L0-05' })]);
  const again = () => { load({ dir, watch: true }).checkedAt = 0; return load({ dir, watch: true }); };
  assert.deepEqual([...load({ dir, fresh: true }).files.keys()], ['L0-05']);

  const toc = TOC.find((c) => c.id === 'L2-02');
  const file = path.join(dir, `${toc.id}-${toc.slug}.js`);
  fs.writeFileSync(file, `module.exports = ${JSON.stringify(fixtureChapter({ id: 'L2-02', level: 2 }))};\n`);
  assert.deepEqual([...again().files.keys()].sort(), ['L0-05', 'L2-02'], 'added file');

  const edited = fixtureChapter({ id: 'L2-02', level: 2 });
  edited.summary.en = 'Edited summary, longer than before.';
  fs.writeFileSync(file, `module.exports = ${JSON.stringify(edited)};\n`);
  assert.equal(again().files.get('L2-02').summary.en, 'Edited summary, longer than before.', 'edited file');

  fs.unlinkSync(file);
  assert.deepEqual([...again().files.keys()], ['L0-05'], 'removed file');
  assert.equal(load({ dir, watch: false }).files.size, 1, 'outside development the cache is kept');
});
