'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { checkSet, readSet, SETS_DIR } = require('../scripts/seedQuestionSets');
const { validateLesson } = require('../db/lessons/validate');
const { validatePatterns } = require('../db/patterns/validate');
const { validateSummaries } = require('../db/seed/topic-summaries/validate');
const lesson = require('../db/lessons/english/sentence_order');
const patterns = require('../db/patterns/english/sentence_order');
const sheets = require('../db/seed/topic-summaries/english_sentence_order');

const set = readSet(path.join(SETS_DIR, 'english/sentence_order.json'));
const FORMAL = /আপনি|আপনার|আপনাকে|করুন|নিন(?![ঀ-৿])/;
const lettered = (text) => [...text.matchAll(/^([A-DP-S])\. (.+)$/gm)].map((m) => [m[1], m[2]]);

test('the set is valid and has 120 questions of the three types', () => {
  assert.deepEqual(checkSet(set), []);
  assert.equal(set.questions.length, 120);
  const byType = {};
  for (const q of set.questions) byType[q.sub] = (byType[q.sub] || 0) + 1;
  assert.deepEqual(byType, { sentences: 75, sentence_parts: 25, fixed_ends: 20 });
  assert.deepEqual([1, 2, 3, 4].map((d) => set.questions.filter((q) => q.d === d).length), [24, 42, 36, 18]);
});

test('every letter has its sentence, the same in both languages, and options reorder those letters', () => {
  for (const q of set.questions) {
    const en = lettered(q.q.en);
    assert.deepEqual(en, lettered(q.q.bn), q.k);
    assert.equal(en.length, 4, q.k);
    const letters = en.map(([l]) => l).join('');
    assert.equal(letters, q.sub === 'sentences' ? 'ABCD' : 'PQRS', q.k);
    for (const o of q.o) assert.equal([...o].sort().join(''), letters, q.k);
    assert.equal(q.q.en.slice(q.q.en.indexOf('\n\n')), q.q.bn.slice(q.q.bn.indexOf('\n\n')), q.k);
    assert.ok(q.why.en.startsWith(`Correct order: ${q.o[0]}.`), q.k);
    assert.ok(q.why.bn.startsWith(`সঠিক ক্রম: ${q.o[0]}।`), q.k);
  }
});

test('the right orders are spread and no paragraph repeats', () => {
  for (const letters of ['ABCD', 'PQRS']) {
    const answers = set.questions.map((q) => q.o[0]).filter((a) => [...a].sort().join('') === letters);
    const count = {};
    for (const a of answers) count[a] = (count[a] || 0) + 1;
    assert.ok(Object.keys(count).length >= 20, `${letters}: ${Object.keys(count).length} orders`);
    assert.ok(Math.max(...Object.values(count)) <= 6, letters);
    assert.ok(!count[letters], 'no item is already in order');
  }
  const paragraphs = set.questions.map((q) => lettered(q.q.en).map(([, s]) => s).sort().join('|'));
  assert.equal(new Set(paragraphs).size, paragraphs.length);
});

test('Bengali uses the tumi form', () => {
  const bn = [];
  const walk = (v, key) => {
    if (typeof v === 'string') { if (key === 'bn') bn.push(v); } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk([set, lesson, patterns, sheets]);
  for (const s of bn) assert.doesNotMatch(s, FORMAL);
});

test('lesson, patterns and sheet are valid', () => {
  assert.deepEqual(validateLesson(lesson, path.join(__dirname, '../db/lessons/english/sentence_order.js')), []);
  assert.deepEqual(validatePatterns(patterns, path.join(__dirname, '../db/patterns/english/sentence_order.js')), []);
  assert.deepEqual(validateSummaries(sheets), []);
});
