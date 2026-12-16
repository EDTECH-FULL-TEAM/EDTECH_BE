'use strict';

/** English Book result summary (summary.logic.js): per concept / chapter, weak, forgotten, recommendations. */

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildSummary } = require('../src/services/english/summary.logic');

const concept = (id) => ({ id, title: { en: id, bn: id }, chapter: 'L0-05' });
const r = (itemId, c, correct, skipped = false) => ({ itemId, concept: c, correct, skipped });

test('per concept and chapter, weakest first; weak, forgotten and recommendations', () => {
  const results = [
    r('a1', 'A', true), r('a2', 'A', true), r('a3', 'A', false),
    r('b1', 'B', false), r('b2', 'B', false, true),
    r('c1', 'C', false),
    r('d1', 'D', true),
  ];
  const partOf = new Map([['a1', 'P1'], ['a2', 'P1'], ['a3', 'P1'], ['b1', 'P2'], ['b2', 'P2'], ['c1', 'P3'], ['d1', 'P1']]);
  const chapterOf = new Map([['P1', 'L0-05'], ['P2', 'L0-05'], ['P3', 'L0-06']]);
  const before = new Map([['C', { mastery: 0.9, correct: 5 }], ['B', { mastery: 0.2, correct: 1 }]]);
  const after = new Map([['A', { level: 2 }], ['B', { level: 1 }], ['C', { level: 2 }], ['D', { level: 1 }]]);
  const s = buildSummary({ results, partOf, chapterOf, concept, lessonOf: (_, parts) => parts[0] || null, before, after });

  assert.deepEqual(s.concepts.map((c) => [c.id, c.accuracy]), [['B', 0], ['C', 0], ['A', 67], ['D', 100]]);
  const b = s.concepts.find((c) => c.id === 'B');
  assert.deepEqual({ wrong: b.wrong, skipped: b.skipped, level: b.level, lesson: b.lesson }, { wrong: 1, skipped: 1, level: 1, lesson: 'P2' });
  assert.deepEqual(s.chapters, [{ chapterId: 'L0-05', total: 6, correct: 3, accuracy: 50 }, { chapterId: 'L0-06', total: 1, correct: 0, accuracy: 0 }]);
  assert.deepEqual(s.forgotten, ['C'], 'known before, wrong now');
  assert.deepEqual(s.weak, ['B', 'D'], 'B < 60 %; D still level 1 although right this time');
  assert.deepEqual(s.recommendations, [
    { partId: 'P3', chapterId: 'L0-06', reason: 'forgotten', concepts: ['C'] },
    { partId: 'P2', chapterId: 'L0-05', reason: 'weak', concepts: ['B'] },
    { partId: 'P1', chapterId: 'L0-05', reason: 'weak', concepts: ['D'] },
  ]);
});

test('guests: no states, so nothing is "forgotten"; one lesson is recommended once; at most 5', () => {
  const results = Array.from({ length: 8 }, (_, i) => r(`x${i}`, `K${i}`, false));
  const s = buildSummary({ results, concept, lessonOf: (id) => (id === 'K0' || id === 'K1' ? 'P1' : `P-${id}`) });
  assert.deepEqual(s.forgotten, []);
  assert.equal(s.weak.length, 8);
  assert.equal(s.recommendations.length, 5);
  assert.deepEqual(s.recommendations[0].concepts, ['K0', 'K1'], 'same lesson merged');
  assert.deepEqual(buildSummary({ results: [], concept }), { concepts: [], chapters: [], weak: [], forgotten: [], recommendations: [] });
});
