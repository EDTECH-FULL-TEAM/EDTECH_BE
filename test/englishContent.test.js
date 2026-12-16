'use strict';

/** English Book content (db/english): the real files are valid, and the validator enforces the lesson standard. */

const test = require('node:test');
const assert = require('node:assert/strict');
const { CHAPTERS, LEVELS } = require('../db/english/course');
const { CONCEPTS } = require('../db/english/concepts');
const { loadChapterFiles } = require('../db/english');
const { validateAll, validateChapter, validateCourse, MIN } = require('../db/english/validate');
const { normalize, matches, variants } = require('../src/services/english/normalize');

const bn = (n) => Array.from({ length: n }, () => 'আমরা সহজ বাংলায় ইংরেজি শিখি।').join(' ');

/** A complete, valid one-part chapter using every item type. */
function fixtureChapter() {
  const P = 'L0-05-p01';
  const base = (n, extra) => ({ id: `${P}-q${String(n).padStart(2, '0')}`, difficulty: (n % 3) + 1, concept: 'svo.order', explain: { bn: 'ইংরেজিতে আগে কর্তা, তারপর ক্রিয়া, তারপর কর্ম বসে।' }, ...extra });
  const items = [
    base(1, { type: 'mcq', prompt: { bn: '"আমি ভাত খাই" বাক্যের ঠিক ইংরেজি কোনটি?' }, options: ['I eat rice.', 'I rice eat.', 'Rice I eat.'], answer: 0, whyWrong: [null, 'ক্রিয়া কর্মের পরে বসেছে।', 'কর্ম শুরুতে বসেছে।'] }),
    base(2, { type: 'fill', prompt: { en: 'She ___ a book.' }, accept: ['reads'] }),
    base(3, { type: 'error', prompt: { bn: 'ভুল অংশটি বেছে নাও।' }, segments: ['They', 'football', 'play.'], wrong: 1, fix: 'play football' }),
    base(4, { type: 'correct', prompt: { en: 'I rice eat.' }, accept: ['I eat rice.'] }),
    base(5, { type: 'translate', prompt: { bn: 'আমি জল খাই।' }, accept: ['I drink water.'] }),
    base(6, { type: 'build', prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য বানাও: he, milk, drinks' }, accept: ['He drinks milk.'] }),
    base(7, { type: 'order', prompt: { bn: 'ঠিক ক্রমে সাজাও।' }, answer: ['We', 'play', 'cricket.'] }),
  ];
  for (let n = 8; n <= 13; n += 1) items.push(base(n, { type: 'translate', prompt: { bn: `প্রশ্ন ${n}: আমি বই পড়ি।`.replace('প্রশ্ন', `অনুশীলন ${n}`) }, accept: ['I read a book.', 'I read books.'] }));
  return {
    id: 'L0-05',
    level: 0,
    status: 'DRAFT',
    review: { by: null, at: null, notes: '' },
    summary: { bn: 'কর্তা, ক্রিয়া আর কর্ম চেনা।', en: 'Subject, verb and object.' },
    prerequisites: ['L0-04'],
    parts: [{
      id: P,
      title: { en: 'Word order', bn: 'শব্দের ক্রম' },
      minutes: 12,
      concepts: ['svo.order', 'svo.subject'],
      learn: bn(10), why: bn(10), concept: bn(10), explain: bn(15), realLife: bn(2),
      rules: [{ formula: 'Subject + Verb + Object', note: 'আগে কর্তা, তারপর ক্রিয়া, তারপর কর্ম।' }],
      examples: Array.from({ length: 6 }, (_, i) => ({ bn: `আমি ভাত খাই ${i}।`, en: `I eat rice ${i}.`, breakdown: [['আমি', 'I', 'Subject'], ['খাই', 'eat', 'Verb'], ['ভাত', 'rice', 'Object']] })),
      translate: Array.from({ length: 4 }, (_, i) => ({ bn: `সে বই পড়ে ${i}।`, en: `He reads a book ${i}.`, literal: `He book reads ${i}.` })),
      rightWrong: [
        { wrong: 'I rice eat.', right: 'I eat rice.', why: 'ক্রিয়া কর্তার ঠিক পরে বসে।' },
        { wrong: 'He book reads.', right: 'He reads a book.', why: 'ক্রিয়া কর্মের আগে বসে।' },
        { wrong: 'They football play.', right: 'They play football.', why: 'ইংরেজিতে S-V-O ক্রম।' },
      ],
      mistakes: [{ title: 'বাংলার ক্রমে লেখা', body: 'বাংলায় ক্রিয়া শেষে বসে, ইংরেজিতে মাঝখানে।' }, { title: 'ক্রিয়া বাদ দেওয়া', body: 'ইংরেজি বাক্যে ক্রিয়া লাগবেই।' }],
      revision: ['কর্তা আগে।', 'ক্রিয়া মাঝে।', 'কর্ম শেষে।'],
      items,
    }],
  };
}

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
  assert.match(errorsOf((_, p) => { item(p, 'correct').accept = ['i rice eat'] ; }), /already matches an accepted answer/);
  assert.match(errorsOf((_, p) => { item(p, 'error').fix = 'football'; }), /fix is the same as the wrong segment/);
  assert.match(errorsOf((_, p) => { item(p, 'translate').prompt = { bn: 'I drink water.' }; }), /must be in Bengali/);
  assert.match(errorsOf((_, p) => { item(p, 'order').alsoAccept = [['We', 'cricket.']]; }), /exactly the same words/);
  assert.match(errorsOf((_, p) => { item(p, 'build').source = 'pyq'; }), /never PYQ/);
  assert.match(errorsOf((_, p) => { p.items[1].id = p.items[0].id; }), /duplicate item id/);
  assert.match(errorsOf((_, p) => { p.items[12] = { ...p.items[11], id: p.items[12].id }; }), /same question as/);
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
  assert.ok(!matches('I rice eat.', ['I eat rice.']));
  assert.ok(!matches('Yes I do', ['Yes, I do.'], { keepPunctuation: true }));
  assert.ok(matches('Yes, I do.', ['Yes, I do.'], { keepPunctuation: true }));
});
