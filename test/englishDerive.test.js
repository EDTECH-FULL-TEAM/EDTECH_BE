'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const content = require('../src/services/english/content');
const { CHAPTERS_DIR } = require('../db/english');
const { deriveItems } = require('../src/services/english/derive.logic');
const { LEAVE_OUT, ALSO_RIGHT, NOT_WRONG } = require('../db/english/derived');
const { gradeItem, toPublic } = require('../src/services/english/grading');
const { normalize } = require('../src/services/english/normalize');
const { selectEarlier } = require('../src/services/english/revision.logic');
const quiz = require('../src/services/english/quiz.service');
const { verifySignedToken } = require('../src/services/signedToken');

const c = content.load({ dir: CHAPTERS_DIR, fresh: true });
const parts = [...c.parts.values()].map((h) => h.part);
const made = parts.flatMap((p) => p.items.filter((it) => !/-q\d\d$/.test(it.id)).map((it) => ({ it, part: p })));

test('questions made from the lessons: many, unique, and their own answers are graded right', () => {
  assert.ok(made.length > 2800, String(made.length));
  assert.equal(new Set(parts.flatMap((p) => p.items.map((i) => i.id))).size, parts.reduce((n, p) => n + p.items.length, 0));
  for (const { it, part } of made) {
    assert.match(it.id, new RegExp(`^${part.id}-[xtr]\\d\\d$`));
    assert.ok(part.concepts.includes(it.concept) || part.items.some((q) => q.concept === it.concept), it.id);
    const response = it.type === 'mcq' ? { choice: it.answer } : it.type === 'order' ? { words: it.answer } : { text: it.accept[0] };
    assert.equal(gradeItem(it, response).correct, true, it.id);
    for (const leak of ['accept', 'answer', 'whyWrong', 'explain']) assert.ok(!(leak in toPublic(it)), `${it.id} ${leak}`);
  }
});

test('right/wrong questions: one right option, and no option is the right sentence of its own lesson row', () => {
  for (const { it, part } of made.filter((m) => m.it.type === 'mcq')) {
    assert.equal(new Set(it.options).size, it.options.length, it.id);
    const rights = new Set(part.rightWrong.map((r) => r.right));
    assert.equal(it.options.filter((o) => rights.has(o)).length, 1, it.id);
  }
});

test('hand-checked exceptions point at real rows; another tile order uses the same words and is accepted', () => {
  const rows = { x: 'examples', t: 'translate', r: 'rightWrong' };
  for (const id of [...LEAVE_OUT, ...NOT_WRONG, ...Object.keys(ALSO_RIGHT)]) {
    const [, partId, kind, n] = id.match(/^(L\d-\d\d-p\d\d)-([xtr])(\d\d)$/);
    assert.ok(c.parts.get(partId).part[rows[kind]][Number(n) - 1], id);
  }
  const byId = new Map(made.map((m) => [m.it.id, m.it]));
  const words = (s) => normalize(s).split(' ').sort().join(' ');
  for (const [id, others] of Object.entries(ALSO_RIGHT)) {
    const it = byId.get(id);
    assert.ok(it, `${id} is a question`);
    for (const other of others) {
      if (it.type === 'order') assert.equal(words(other), words(it.accept[0]), id);
      assert.equal(gradeItem(it, it.type === 'order' ? { words: other.split(' ') } : { text: other }).correct, true, `${id}: ${other}`);
    }
  }
});

test('a lesson that mixes several skills gets no made questions: a wrong answer would blame the wrong skill', () => {
  const part = parts.find((p) => p.items.length > 20);
  assert.equal(deriveItems({ ...part, concepts: ['a', 'b'] }).length, 0);
});

test('earlier questions: one per skill first, then a second round until there are enough', () => {
  const pool = ['a1', 'a2', 'a3', 'b1'].map((id) => ({ item: { id, concept: id[0], difficulty: 1 }, partId: 'p' }));
  const got = selectEarlier(pool, new Map(), { count: 3, now: new Date(), rng: () => 0.5 });
  assert.deepEqual(got.map((e) => e.item.concept).slice(0, 2).sort(), ['a', 'b']);
  assert.equal(got.length, 3);
  assert.equal(selectEarlier(pool, new Map(), { count: 9, now: new Date() }).length, 4);
});

test('quizzes grow with the lessons finished, to 40 and 60, and the longest token still verifies', async () => {
  const order = content.readingOrder(false);
  const size = async (n) => (await quiz.createPartQuiz({ partId: order[n], studied: order.slice(0, n) })).items.length;
  const sizes = [];
  for (const n of [1, 5, 10, 200]) sizes.push(await size(n) - Math.min(20, c.parts.get(order[n]).part.items.length));
  assert.deepEqual(sizes, [2, 10, 20, 20]);
  const last = await quiz.createChapterQuiz({ chapterId: 'L6-15', studied: order });
  assert.ok(last.items.length > 50 && last.items.length <= quiz.MAX_ITEMS, String(last.items.length));
  assert.equal(new Set(last.items.map((it) => it.id)).size, last.items.length);
  assert.ok(last.quizToken.length < 4096);
  assert.ok(verifySignedToken(quiz.TOKEN_PURPOSE, last.quizToken));
});
