'use strict';

/**
 * A complete, valid English Book chapter for tests (not a test file itself: npm test runs test/*.test.js only).
 * fixtureChapter({ id, slug, level, status, parts, concept }) — every part uses all seven item types.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const bn = (n) => Array.from({ length: n }, () => 'আমরা সহজ বাংলায় ইংরেজি শিখি।').join(' ');

function fixturePart(P, n, concept) {
  const base = (q, extra) => ({ id: `${P}-q${String(q).padStart(2, '0')}`, difficulty: (q % 3) + 1, concept, explain: { bn: 'ইংরেজিতে আগে কর্তা, তারপর ক্রিয়া, তারপর কর্ম বসে।' }, ...extra });
  const tag = `${P} ${n}`; // keeps every question unique across parts and chapters
  const items = [
    base(1, { type: 'mcq', prompt: { bn: `"আমি ভাত খাই" বাক্যের ঠিক ইংরেজি কোনটি? (${tag})` }, options: ['I eat rice.', 'I rice eat.', 'Rice I eat.'], answer: 0, whyWrong: [null, 'ক্রিয়া কর্মের পরে বসেছে।', 'কর্ম শুরুতে বসেছে।'] }),
    base(2, { type: 'fill', prompt: { en: `She ___ a book. (${tag})` }, accept: ['reads'] }),
    base(3, { type: 'error', prompt: { bn: `ভুল অংশটি বেছে নাও। (${tag})` }, segments: ['They', 'football', 'play.'], wrong: 1, fix: 'play football' }),
    base(4, { type: 'correct', prompt: { en: `I rice eat ${n}.` }, accept: [`I eat rice ${n}.`] }),
    base(5, { type: 'translate', prompt: { bn: `আমি জল খাই। (${tag})` }, accept: ['I drink water.'] }),
    base(6, { type: 'build', prompt: { bn: `এই শব্দগুলো দিয়ে বাক্য বানাও: he, milk, drinks (${tag})` }, accept: ['He drinks milk.'] }),
    base(7, { type: 'order', prompt: { bn: `ঠিক ক্রমে সাজাও। (${tag})` }, answer: ['We', 'play', 'cricket.'] }),
  ];
  for (let q = 8; q <= 13; q += 1) items.push(base(q, { type: 'translate', prompt: { bn: `অনুশীলন ${q}: আমি বই পড়ি। (${tag})` }, accept: ['I read a book.', 'I read books.'] }));
  return {
    id: P,
    title: { en: `Word order ${n}`, bn: `শব্দের ক্রম ${n}` },
    minutes: 12,
    concepts: [concept],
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
  };
}

function fixtureChapter({ id = 'L0-05', level = Number(id[1]), status = 'DRAFT', parts = 1, concept = 'svo.order' } = {}) {
  const reviewed = status !== 'DRAFT';
  return {
    id,
    level,
    status,
    review: { by: reviewed ? 'owner' : null, at: reviewed ? '2026-12-16' : null, notes: '' },
    summary: { bn: 'কর্তা, ক্রিয়া আর কর্ম চেনা।', en: 'Subject, verb and object.' },
    prerequisites: ['L0-04'],
    parts: Array.from({ length: parts }, (_, i) => fixturePart(`${id}-p${String(i + 1).padStart(2, '0')}`, i + 1, concept)),
  };
}

/** Writes chapters into a fresh temporary folder named as course.js expects; returns the folder. */
function writeFixtureDir(chapters) {
  const { CHAPTERS } = require('../db/english/course');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'english-'));
  for (const ch of chapters) {
    const toc = CHAPTERS.find((c) => c.id === ch.id);
    fs.writeFileSync(path.join(dir, `${toc.id}-${toc.slug}.js`), `module.exports = ${JSON.stringify(ch, null, 1)};\n`);
  }
  return dir;
}

module.exports = { fixtureChapter, writeFixtureDir };
