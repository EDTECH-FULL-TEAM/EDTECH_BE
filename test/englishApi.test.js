'use strict';

/**
 * English Book API (/api/v1/english): table of contents, chapters, parts and reading progress.
 * Content comes from a fixture folder: L0-05 (published, 2 parts), L0-06 (published, 1 part), L2-02 (draft).
 */

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

process.env.ENGLISH_CHAPTERS_DIR = writeFixtureDir([
  fixtureChapter({ id: 'L0-05', status: 'PUBLISHED', parts: 2 }),
  fixtureChapter({ id: 'L0-06', status: 'PUBLISHED', parts: 1, concept: 'sentence.be_complement' }),
  fixtureChapter({ id: 'L2-02', status: 'DRAFT', parts: 1, concept: 'tense.present_simple.positive' }),
]);

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const { EnglishProgress, EnglishAttempt, EnglishConceptState, EnglishMistake } = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const content = require('../src/services/english/content');

let mongod;
let server;
let base;

async function api(method, url, body, user = 'student_e') {
  const res = await fetch(base + url, {
    method,
    headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json(), cache: res.headers.get('cache-control') };
}

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_api'));
  await Promise.all([EnglishProgress.init(), EnglishAttempt.init(), EnglishConceptState.init(), EnglishMistake.init()]);
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

test('fixture content loads without errors', () => {
  assert.deepEqual(content.load().errors, []);
});

test('course lists all 98 chapters; only published ones are available, nothing is locked', async () => {
  const { status, body, cache } = await api('GET', '/course', null, null);
  assert.equal(status, 200);
  assert.match(cache, /public/);
  const chapters = body.data.levels.flatMap((l) => l.chapters);
  assert.equal(body.data.levels.length, 7);
  assert.equal(chapters.length, 98);
  assert.deepEqual(chapters.filter((c) => c.available).map((c) => c.id), ['L0-05', 'L0-06']);
  assert.deepEqual(body.data.totals, { chapters: 98, available: 2, parts: 3 });
  const l005 = chapters.find((c) => c.id === 'L0-05');
  assert.deepEqual(l005.parts.map((p) => p.id), ['L0-05-p01', 'L0-05-p02']);
  assert.equal(chapters.find((c) => c.id === 'L2-02').available, false, 'a draft is hidden from students');
  assert.ok(!JSON.stringify(body).includes('"items"'), 'no practice items in the course list');
});

test('a chapter overview: parts, concepts, neighbours; an unwritten chapter is "coming soon", an unknown one 404', async () => {
  const { body } = await api('GET', '/chapters/L0-05');
  assert.equal(body.data.available, true);
  assert.equal(body.data.title.en, 'Subject, Verb and Object');
  assert.equal(body.data.parts.length, 2);
  assert.equal(body.data.parts[0].itemCount, 26, '13 written questions and 13 from the lesson\'s own sentences');
  assert.equal(body.data.parts[0].concepts[0].id, 'svo.order');
  assert.equal(body.data.previous.id, 'L0-04');
  assert.equal(body.data.next.id, 'L0-06');
  assert.deepEqual(body.data.examTopics.map((t) => t.code), ['sentence_basics']);
  assert.match(body.data.examTopics[0].title.bn, /[\u0980-\u09FF]/);

  const soon = await api('GET', '/chapters/L1-01');
  assert.equal(soon.status, 200);
  assert.equal(soon.body.data.available, false);
  assert.deepEqual(soon.body.data.parts, []);

  assert.equal((await api('GET', '/chapters/L9-01')).status, 400);
  assert.equal((await api('GET', '/chapters/L6-99')).status, 404);
});

test('a part has all teaching content but never its answers; previous / next cross chapters', async () => {
  const { status, body } = await api('GET', '/parts/L0-05-p02');
  assert.equal(status, 200);
  const p = body.data;
  assert.equal(p.number, 2);
  assert.equal(p.of, 2);
  for (const f of ['learn', 'why', 'concept', 'explain', 'realLife']) assert.ok(p[f], f);
  assert.equal(p.examples.length, 6);
  assert.equal(p.itemCount, 26);
  assert.equal(p.items, undefined);
  for (const secret of ['"accept"', '"answer"', '"whyWrong"', '"fix"']) assert.ok(!JSON.stringify(body).includes(secret), `${secret} leaked`);
  assert.equal(p.previous.id, 'L0-05-p01');
  assert.equal(p.next.id, 'L0-06-p01');
  assert.equal(p.next.chapterTitle.en, 'Basic Sentence Structure');

  assert.equal((await api('GET', '/parts/L2-02-p01')).status, 404, 'draft parts are hidden');
  assert.equal((await api('GET', '/parts/L0-05-p09')).status, 404);
});

test('drafts are visible in preview (owner reading new content)', () => {
  assert.equal(content.getPart('L2-02-p01', { preview: true }).chapter.draft, true);
  assert.equal(content.getCourse({ preview: true }).totals.available, 3);
  assert.equal(content.getPart('L2-02-p01'), null);
});

test('progress needs sign-in', async () => {
  assert.equal((await api('GET', '/progress', null, null)).status, 401);
  assert.equal((await api('PUT', '/progress', { parts: [] }, null)).status, 401);
});

test('progress: complete, bookmark, last part; suggested next; unknown parts ignored', async () => {
  const empty = await api('GET', '/progress');
  assert.equal(empty.status, 200);
  assert.deepEqual(empty.body.data.summary, { completed: 0, total: 3, byChapter: { 'L0-05': { completed: 0, total: 2 }, 'L0-06': { completed: 0, total: 1 } }, bookmarks: [], suggestedNext: 'L0-05-p01' });

  // Free navigation: completing a later part first is allowed.
  const saved = await api('PUT', '/progress', {
    parts: [{ id: 'L0-06-p01', completed: true, seen: true }, { id: 'L0-05-p02', bookmarked: true }, { id: 'L2-02-p01', completed: true }, { id: 'L0-05-p07', completed: true }],
    last: 'L0-06-p01',
  });
  assert.equal(saved.status, 200);
  const d = saved.body.data;
  assert.deepEqual(d.ignored.sort(), ['L0-05-p07', 'L2-02-p01']);
  assert.equal(d.summary.completed, 1);
  assert.deepEqual(d.summary.byChapter['L0-06'], { completed: 1, total: 1 });
  assert.deepEqual(d.summary.bookmarks, ['L0-05-p02']);
  assert.equal(d.summary.suggestedNext, 'L0-05-p01');
  assert.equal(d.last.part, 'L0-06-p01');
  assert.ok(d.parts['L0-06-p01'].completedAt);
  assert.ok(d.parts['L0-06-p01'].lastSeenAt);

  // Un-complete and un-bookmark.
  const undone = await api('PUT', '/progress', { parts: [{ id: 'L0-06-p01', completed: false }, { id: 'L0-05-p02', bookmarked: false }] });
  assert.equal(undone.body.data.summary.completed, 0);
  assert.deepEqual(undone.body.data.summary.bookmarks, []);
  assert.equal(undone.body.data.last.part, 'L0-06-p01', 'last part is kept');

  // Another student's progress is separate.
  assert.equal((await api('GET', '/progress', null, 'student_other')).body.data.summary.completed, 0);
});

test('guest merge keeps the earliest real completion time and refuses future times', async () => {
  const user = 'student_merge';
  const early = '2026-12-01T10:00:00.000Z';
  await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true }] }, user);
  const merged = await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true, completedAt: early }, { id: 'L0-05-p02', completed: true, completedAt: '2099-01-01T00:00:00.000Z' }] }, user);
  const parts = merged.body.data.parts;
  assert.equal(new Date(parts['L0-05-p01'].completedAt).toISOString(), early);
  assert.ok(new Date(parts['L0-05-p02'].completedAt) <= new Date(), 'a future time becomes now');
  assert.equal(await EnglishProgress.countDocuments({ user_id: user }), 1);
});

test('invalid progress input is rejected', async () => {
  assert.equal((await api('PUT', '/progress', { parts: [{ id: 'bad id', completed: true }] })).status, 400);
  assert.equal((await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completedAt: 'yesterday' }] })).status, 400);
  assert.equal((await api('PUT', '/progress', { last: 'L0-05' })).status, 400);
});

// ---- Part quiz (Mock A)

/** Options are shuffled per quiz, so tests pick by text: the index of `text` in the item as shown. */
const pick = (shown, text) => {
  const choice = shown.options.indexOf(text);
  assert.ok(choice >= 0, `"${text}" is among the options shown`);
  return { choice };
};
const WRONG = 'I rice eat.'; // a wrong option in every fixture mcq

/** A correct response for a fixture item (the fixture file is the answer key), as `shown` in the quiz. */
function rightAnswer(item, shown) {
  if (item.type === 'mcq') return pick(shown, item.options[item.answer]);
  if (item.type === 'error') return { segment: item.wrong };
  if (item.type === 'order') return { words: item.answer };
  return { text: item.accept[0] };
}
const keyOf = (partId) => new Map(content.partWithItems(partId).part.items.map((it) => [it.id, it]));
/** The fixture's own mcq: 'I eat rice.', with WRONG as an option. */
const mcqOf = (items) => items.find((it) => it.type === 'mcq' && it.options.includes(WRONG) && it.id.includes('-q'));
/** The questions made from the lesson's sentences: excluded, all 13 written ones are in the quiz. */
const made = (partId) => [...keyOf(partId).keys()].filter((id) => !id.includes('-q'));

test('quiz: a guest gets 20 items, every type, easy to hard, and no answers', async () => {
  const { status, body, cache } = await api('POST', '/quiz/part', { partId: 'L0-05-p01' }, null);
  assert.equal(status, 200);
  assert.match(cache, /no-store/);
  const q = body.data;
  assert.equal(q.mode, 'practice');
  assert.equal(q.chapterId, 'L0-05');
  assert.equal(q.items.length, 20);
  assert.equal(new Set(q.items.map((it) => it.type)).size, 7);
  const diffs = q.items.map((it) => it.difficulty);
  assert.deepEqual(diffs, [...diffs].sort((a, b) => a - b));
  const json = JSON.stringify(q.items);
  for (const leak of ['"answer"', '"accept"', '"whyWrong"', '"fix"', '"wrong"', '"explain"']) assert.ok(!json.includes(leak), leak);
  assert.equal((await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 40 })).body.data.items.length, 26, 'capped by the part');
});

test('quiz: recently seen items are avoided while others remain', async () => {
  const ids = [...keyOf('L0-05-p01').keys()];
  const { body } = await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 13, exclude: ids.slice(0, 20) });
  const got = body.data.items.map((it) => it.id);
  for (const fresh of ids.slice(20)) assert.ok(got.includes(fresh), `${fresh} is fresh and should be picked`);
});

test('quiz: drafts, unknown parts and bad input are refused', async () => {
  assert.equal((await api('POST', '/quiz/part', { partId: 'L2-02-p01' })).status, 404);
  assert.equal((await api('POST', '/quiz/part', { partId: 'L0-07-p01' })).status, 404);
  assert.equal((await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 9 })).status, 400);
  assert.equal((await api('POST', '/quiz/part', { partId: 'L0-05-p01', mode: 'exam' })).status, 400);
  assert.equal((await api('POST', '/quiz/part', { partId: 'nope' })).status, 400);
});

test('quiz: practice mode checks one item; test mode does not; only issued items', async () => {
  const key = keyOf('L0-05-p01');
  const { body } = await api('POST', '/quiz/part', { partId: 'L0-05-p01', exclude: made('L0-05-p01') });
  const { quizToken, items } = body.data;
  const mcq = mcqOf(items);
  const ok = await api('POST', '/quiz/check-item', { quizToken, itemId: mcq.id, response: rightAnswer(key.get(mcq.id), mcq) });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.correct, true);
  assert.ok(ok.body.data.reveal.explain);
  const wrong = await api('POST', '/quiz/check-item', { quizToken, itemId: mcq.id, response: pick(mcq, WRONG) });
  assert.equal(wrong.body.data.correct, false);
  assert.ok(wrong.body.data.feedback.whyWrong);

  const notIssued = [...key.keys()].find((id) => !items.some((it) => it.id === id)) || 'L0-05-p02-q01';
  assert.equal((await api('POST', '/quiz/check-item', { quizToken, itemId: notIssued, response: { choice: 0 } })).body.error.code, 'ITEM_NOT_IN_QUIZ');
  assert.equal((await api('POST', '/quiz/check-item', { quizToken: `${quizToken.slice(0, -2)}xx`, itemId: mcq.id, response: { choice: 0 } })).body.error.code, 'QUIZ_TOKEN_INVALID');

  const t = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', mode: 'test' })).body.data;
  const r = await api('POST', '/quiz/check-item', { quizToken: t.quizToken, itemId: t.items[0].id, response: { choice: 0 } });
  assert.equal(r.status, 403);
  assert.equal(r.body.error.code, 'CHECK_NOT_ALLOWED');
});

test('quiz: submit grades every issued item — right, wrong and unanswered', async () => {
  const key = keyOf('L0-05-p01');
  const { quizToken, items } = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', mode: 'test' }, null)).body.data;
  const [wrongOne, skippedOne, ...rest] = items;
  const responses = rest.map((it) => ({ itemId: it.id, response: rightAnswer(key.get(it.id), it) }));
  responses.push({ itemId: wrongOne.id, response: wrongOne.type === 'mcq' ? { choice: wrongOne.options.findIndex((o) => o !== key.get(wrongOne.id).options[key.get(wrongOne.id).answer]) } : wrongOne.type === 'error' ? { segment: 0 } : wrongOne.type === 'order' ? { words: ['cricket.', 'play', 'We'] } : { text: 'zzz' } });
  const { status, body } = await api('POST', '/quiz/submit', { quizToken, responses }, null);
  assert.equal(status, 200);
  const d = body.data;
  assert.deepEqual(d.score, { total: 20, correct: 18, wrong: 1, skipped: 1, unsure: 0, percent: 90 });
  assert.equal(d.results.length, 20);
  assert.equal(d.results.find((r) => r.itemId === skippedOne.id).skipped, true);
  assert.ok(d.results.every((r) => r.reveal && 'explain' in r.reveal));
  assert.equal(d.summary.concepts[0].id, 'svo.order');
  assert.ok(d.summary.concepts[0].title.bn);
  assert.equal(d.summary.concepts[0].accuracy, 90);
  assert.equal(d.summary.concepts[0].lesson, 'L0-05-p01');
  assert.deepEqual(d.summary.chapters, [{ chapterId: 'L0-05', total: 20, correct: 18, accuracy: 90 }]);

  const foreign = await api('POST', '/quiz/submit', { quizToken, responses: [{ itemId: 'L0-05-p02-q01', response: { choice: 0 } }] });
  assert.equal(foreign.body.error.code, 'ITEM_NOT_IN_QUIZ');
  assert.equal((await api('POST', '/quiz/submit', { quizToken, responses: [{ itemId: items[0].id, response: { text: 'x'.repeat(501) } }] })).status, 400);
});

test('quiz: a signed-in submit stores the attempt, concept state and mistakes — once per quiz', async () => {
  const user = 'student_quiz';
  const key = keyOf('L0-05-p01');
  const { quizToken, items } = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', exclude: made('L0-05-p01') }, user)).body.data;
  const mcq = mcqOf(items);
  const order = items.find((it) => it.type === 'order');
  const responses = items
    .filter((it) => it !== mcq && it !== order)
    .map((it) => ({ itemId: it.id, response: rightAnswer(key.get(it.id), it) }));
  responses.push({ itemId: mcq.id, response: pick(mcq, WRONG) }); // wrong; order is skipped
  const first = (await api('POST', '/quiz/submit', { quizToken, responses }, user)).body.data;
  assert.equal(first.recorded, true);
  assert.equal(first.duplicate, false);
  assert.ok(first.attemptId);

  const attempt = await EnglishAttempt.findById(first.attemptId).lean();
  assert.equal(attempt.user_id, user);
  assert.equal(attempt.part, 'L0-05-p01');
  assert.equal(attempt.items.length, 20);
  assert.equal(attempt.items.find((it) => it.id === mcq.id).given, 'I rice eat.');
  assert.equal(attempt.items.find((it) => it.id === order.id).given, null);
  assert.deepEqual(attempt.score, { total: 20, correct: 18, wrong: 1, skipped: 1, unsure: 0, percent: 90 });

  const state = await EnglishConceptState.findOne({ user_id: user, concept: 'svo.order' }).lean();
  assert.equal(state.seen, 20);
  assert.equal(state.correct, 18);
  assert.equal(state.wrong, 1);
  assert.equal(state.skipped, 1);
  assert.ok(state.due_at);

  const mistakes = await EnglishMistake.find({ user_id: user }).lean();
  assert.equal(mistakes.length, 1, 'skipped items are not mistakes');
  assert.equal(mistakes[0].item, mcq.id);
  assert.equal(mistakes[0].text_wrong, 'I rice eat.');
  assert.equal(mistakes[0].text_right, 'I eat rice.');
  assert.equal(mistakes[0].resolved_at, null);

  const again = (await api('POST', '/quiz/submit', { quizToken, responses }, user)).body.data;
  assert.equal(again.duplicate, true);
  assert.equal(again.attemptId, first.attemptId);
  assert.equal(await EnglishAttempt.countDocuments({ user_id: user }), 1);
  assert.equal((await EnglishConceptState.findOne({ user_id: user, concept: 'svo.order' }).lean()).seen, 20, 'not counted twice');
  assert.equal((await api('POST', '/quiz/submit', { quizToken, responses }, null)).body.data.recorded, false, 'guests are never stored');
});

test('quiz: a signed-in student gets fresh items first, and a later right answer resolves the mistake', async () => {
  const user = 'student_quiz2';
  const key = keyOf('L0-05-p01');
  const q1 = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 13, exclude: made('L0-05-p01') }, user)).body.data;
  const mcq = mcqOf(q1.items);
  await api('POST', '/quiz/submit', { quizToken: q1.quizToken, responses: [{ itemId: mcq.id, response: pick(mcq, WRONG) }] }, user);
  assert.equal(await EnglishMistake.countDocuments({ user_id: user, resolved_at: null }), 1);

  const q2 = (await api('POST', '/quiz/part', { partId: 'L0-05-p01' }, user)).body.data;
  const fresh = [...key.keys()].filter((id) => !q1.items.some((it) => it.id === id));
  for (const id of fresh) assert.ok(q2.items.some((it) => it.id === id), `${id} was not seen and should come first`);

  const all = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 40 }, user)).body.data;
  const mcq2 = mcqOf(all.items);
  await api('POST', '/quiz/submit', { quizToken: all.quizToken, responses: [{ itemId: mcq.id, response: rightAnswer(key.get(mcq.id), mcq2) }] }, user);
  const m = await EnglishMistake.findOne({ user_id: user, item: mcq.id }).lean();
  assert.ok(m.resolved_at, 'resolved by a right answer');
  assert.equal(m.count, 1);
});

test('quiz: an answer that may be right is neither a mistake nor a mark against the student', async () => {
  const user = 'student_unsure';
  const { quizToken, items } = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', exclude: made('L0-05-p01') }, user)).body.data;
  const water = items.find((it) => it.type === 'translate' && /জল খাই/.test(it.prompt.bn)) || items.find((it) => it.type === 'translate');
  const text = /জল খাই/.test(water.prompt.bn) ? 'I sip water.' : 'I study a book.';
  const d = (await api('POST', '/quiz/submit', { quizToken, responses: [{ itemId: water.id, response: { text } }] }, user)).body.data;
  assert.equal(d.results.find((r) => r.itemId === water.id).unsure, true);
  assert.deepEqual(d.score, { total: 20, correct: 0, wrong: 0, skipped: 19, unsure: 1, percent: 0 });
  assert.equal(await EnglishMistake.countDocuments({ user_id: user }), 0);
  assert.equal((await EnglishConceptState.findOne({ user_id: user, concept: 'svo.order' }).lean()).seen, 19);
  const stored = (await api('GET', `/results/${d.attemptId}`, null, user)).body.data;
  assert.equal(stored.items.find((it) => it.itemId === water.id).unsure, true);
});

test('revision (Mock B): sign-in needed; nothing to revise until something was studied', async () => {
  assert.equal((await api('POST', '/mock/revision', {}, null)).status, 401);
  const none = await api('POST', '/mock/revision', {}, 'student_new');
  assert.equal(none.status, 422);
  assert.equal(none.body.error.code, 'NOTHING_TO_REVISE');
  assert.equal((await api('POST', '/mock/revision', { size: 5 }, 'student_new')).status, 400);
});

test('revision (Mock B): draws from completed and quizzed parts, grades and stores as kind "revision"', async () => {
  const user = 'student_rev';
  await api('PUT', '/progress', { parts: [{ id: 'L0-06-p01', completed: true }] }, user);
  const q = (await api('POST', '/quiz/part', { partId: 'L0-05-p02' }, user)).body.data;
  await api('POST', '/quiz/submit', { quizToken: q.quizToken, responses: [] }, user); // all skipped: weak everywhere

  const { status, body } = await api('POST', '/mock/revision', { size: 20 }, user);
  assert.equal(status, 200);
  const r = body.data;
  assert.equal(r.kind, 'revision');
  assert.equal(r.mode, 'test');
  assert.equal(r.items.length, 20);
  assert.deepEqual(new Set(r.items.map((it) => it.partId)), new Set(['L0-05-p02', 'L0-06-p01']));
  assert.ok(!JSON.stringify(r.items).includes('"accept"'));
  assert.ok(new Set(r.items.map((it) => it.type)).size >= 3);

  const mcq = r.items.find((it) => it.type === 'mcq');
  const res = (await api('POST', '/quiz/submit', { quizToken: r.quizToken, responses: [{ itemId: mcq.id, response: { choice: mcq.options.findIndex((o) => o !== content.itemWithContext(mcq.id).item.options[content.itemWithContext(mcq.id).item.answer]) } }] }, user)).body.data;
  assert.equal(res.kind, 'revision');
  assert.equal(res.score.total, 20);
  assert.equal(res.recorded, true);
  const stored = await EnglishAttempt.findById(res.attemptId).lean();
  assert.equal(stored.kind, 'revision');
  assert.equal(stored.part, null);
  const mistake = await EnglishMistake.findOne({ user_id: user, item: mcq.id }).lean();
  assert.equal(mistake.part, mcq.partId, 'a revision mistake remembers its own part');

  // A part draft is never drawn for students without preview.
  assert.ok(r.items.every((it) => !it.id.startsWith('L2-02')));
});

test('results: the summary is stored with the attempt; list and detail are the owner\'s only', async () => {
  const user = 'student_res';
  const key = keyOf('L0-05-p01');
  // First quiz all right (builds mastery), second all wrong: the concept is "forgotten", not just weak.
  const q1 = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', size: 40 }, user)).body.data;
  await api('POST', '/quiz/submit', { quizToken: q1.quizToken, responses: q1.items.map((it) => ({ itemId: it.id, response: rightAnswer(key.get(it.id), it) })) }, user);
  const q2 = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', exclude: made('L0-05-p01') }, user)).body.data;
  const wrongs = q2.items.map((it) => ({ itemId: it.id, response: { text: 'zzz', segment: 0, words: ['x', 'y', 'z'], ...(it.type === 'mcq' && { choice: it.options.findIndex((o) => o !== key.get(it.id).options[key.get(it.id).answer]) }) } }));
  const sub = (await api('POST', '/quiz/submit', { quizToken: q2.quizToken, responses: wrongs }, user)).body.data;
  assert.deepEqual(sub.summary.forgotten, ['svo.order']);
  assert.deepEqual(sub.summary.weak, []);
  assert.deepEqual(sub.summary.recommendations, [{ partId: 'L0-05-p01', chapterId: 'L0-05', reason: 'forgotten', concepts: ['svo.order'] }]);

  const list = (await api('GET', '/results', null, user)).body.data;
  assert.equal(list.length, 2);
  assert.equal(list[0].id, sub.attemptId, 'newest first');

  const detail = await api('GET', `/results/${sub.attemptId}`, null, user);
  assert.equal(detail.status, 200);
  assert.match(detail.cache, /no-store/);
  assert.deepEqual(detail.body.data.summary, sub.summary);
  const item = detail.body.data.items.find((it) => it.type === 'mcq');
  assert.ok(item.given && item.given !== item.right);
  assert.equal(item.right, content.itemWithContext(item.itemId).item.options[content.itemWithContext(item.itemId).item.answer]);
  assert.ok(item.explain);
  assert.ok(item.question.options);

  assert.equal((await api('GET', `/results/${sub.attemptId}`, null, 'someone_else')).status, 404);
  assert.equal((await api('GET', '/results/not-an-id', null, user)).status, 404);
  assert.equal((await api('GET', '/results', null, null)).status, 401);
});

test('mistake notebook: owner lists open / resolved by concept with lesson links, resolves, reopens, notes', async () => {
  const user = 'student_book';
  assert.equal((await api('GET', '/mistakes', null, null)).status, 401);
  for (const partId of ['L0-05-p01', 'L0-06-p01']) {
    const q = (await api('POST', '/quiz/part', { partId, exclude: made(partId) }, user)).body.data;
    const mcq = mcqOf(q.items);
    await api('POST', '/quiz/submit', { quizToken: q.quizToken, responses: [{ itemId: mcq.id, response: pick(mcq, WRONG) }] }, user);
  }

  const { status, body, cache } = await api('GET', '/mistakes', null, user);
  assert.equal(status, 200);
  assert.match(cache, /no-store/);
  const book = body.data;
  assert.equal(book.status, 'open');
  assert.deepEqual(book.counts, { open: 2, resolved: 0 });
  assert.deepEqual(book.concepts.map((k) => k.id).sort(), ['sentence.be_complement', 'svo.order']);
  assert.ok(book.concepts.every((k) => k.open === 1 && k.title && k.lesson));
  const svo = book.items.find((m) => m.concept.id === 'svo.order');
  assert.equal(svo.wrong, 'I rice eat.');
  assert.equal(svo.right, 'I eat rice.');
  assert.ok(svo.explain);
  assert.equal(svo.note, '');
  assert.deepEqual(svo.lesson, { partId: 'L0-05-p01', chapterId: 'L0-05' });
  assert.ok(!JSON.stringify(book).includes('"accept"'));

  const one = (await api('GET', '/mistakes?concept=svo.order', null, user)).body.data;
  assert.deepEqual(one.items.map((m) => m.id), [svo.id]);

  const done = await api('PATCH', `/mistakes/${svo.id}`, { resolved: true, note: '  verb before object  ' }, user);
  assert.equal(done.status, 200);
  assert.ok(done.body.data.resolvedAt);
  assert.equal(done.body.data.note, 'verb before object');
  assert.equal((await api('GET', '/mistakes', null, user)).body.data.items.length, 1);
  const resolved = (await api('GET', '/mistakes?status=resolved', null, user)).body.data;
  assert.deepEqual(resolved.items.map((m) => m.id), [svo.id]);
  assert.deepEqual(resolved.counts, { open: 1, resolved: 1 });
  assert.equal((await api('GET', '/mistakes?status=all', null, user)).body.data.items.length, 2);

  const reopened = (await api('PATCH', `/mistakes/${svo.id}`, { resolved: false }, user)).body.data;
  assert.equal(reopened.resolvedAt, null);
  assert.equal(reopened.note, 'verb before object', 'a note survives reopening');

  assert.equal((await api('PATCH', `/mistakes/${svo.id}`, { resolved: true }, 'someone_else')).status, 404);
  assert.equal((await api('PATCH', '/mistakes/not-an-id', { resolved: true }, user)).status, 404);
  assert.equal((await api('PATCH', `/mistakes/${svo.id}`, {}, user)).status, 400);
  assert.equal((await api('PATCH', `/mistakes/${svo.id}`, { note: 'x'.repeat(501) }, user)).status, 400);
  assert.equal((await api('GET', '/mistakes?status=bad', null, user)).status, 400);
});

test('revision (Mock B) on chosen concepts: "practise these" from the notebook', async () => {
  const user = 'student_book';
  const r = (await api('POST', '/mock/revision', { concepts: ['sentence.be_complement'] }, user)).body.data;
  assert.ok(r.items.length > 0);
  assert.ok(r.items.every((it) => it.partId === 'L0-06-p01'), 'only items on the chosen concept');
  const none = await api('POST', '/mock/revision', { concepts: ['tense.present_simple.positive'] }, user);
  assert.equal(none.body.error.code, 'NOTHING_TO_REVISE');
  assert.equal((await api('POST', '/mock/revision', { concepts: ['Bad Id!'] }, user)).status, 400);
});

test('today: a sentence of the day from published lessons for everyone; revision due, weak topics, mistakes and week for a student', async () => {
  const guest = await api('GET', '/today', null, null);
  assert.equal(guest.status, 200);
  assert.match(guest.cache, /no-store/);
  assert.match(guest.body.data.sentence.en, /^I eat rice \d\.$/);
  assert.match(guest.body.data.sentence.lesson.partId, /^L0-0[56]-p0\d$/, 'never from the draft chapter');
  assert.equal(guest.body.data.student, null);

  const now = Date.now();
  await EnglishConceptState.create([
    { user_id: 'student_today', concept: 'svo.order', due_at: new Date(now - 3600e3), seen: 4, mastery: 0.4, shaky: true },
    { user_id: 'student_today', concept: 'sentence.be_complement', due_at: new Date(now + 86400e3 * 3), seen: 5, streak: 3, mastery: 0.9 },
  ]);
  await EnglishMistake.create({ user_id: 'student_today', concept: 'svo.order', item: 'L0-05-p01-q01', part: 'L0-05-p01', last_at: new Date(now), source: 'book' }).catch(() => {});
  await EnglishAttempt.create({ user_id: 'student_today', kind: 'part', token_hash: 'th-today-1', submitted_at: new Date(now) }).catch(() => {});

  const { body } = await api('GET', '/today', null, 'student_today');
  const s = body.data.student;
  assert.equal(s.due.count, 1);
  assert.equal(s.due.concepts[0].id, 'svo.order');
  assert.deepEqual(s.due.concepts[0].lesson, { partId: 'L0-05-p01', chapterId: 'L0-05' });
  assert.deepEqual(s.weak.map((c) => c.id), ['svo.order']);
  assert.equal(s.weak[0].mastery, 40);
  assert.deepEqual(s.memory, { new: 0, weak: 1, due: 0, learning: 1, strong: 0, mastered: 0 });
  assert.equal(s.week.active.length, 7);
  assert.equal(typeof s.mistakes.open, 'number');

  const { plan } = body.data;
  assert.deepEqual(Object.keys(plan.sizes), ['15', '30', '60']);
  const recall = plan.sizes[15].find((b) => b.id === 'recall');
  assert.equal(recall.concepts[0].id, 'svo.order');
  assert.ok(recall.concepts[0].title.bn);
  assert.equal(plan.sizes[15].find((b) => b.id === 'lesson').lesson.partId, 'L0-05-p01');
  assert.equal(guest.body.data.plan.sizes[30].some((b) => b.id === 'recall'), false);
  assert.match(body.data.sentence.lesson.partId, /^L0-05/, 'nothing finished yet: a sentence from the first chapter');
});

test('today: any practice counts for the week, and a finished lesson ticks its block', async () => {
  const user = 'student_plan';
  await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true }] }, user);
  const { student, plan, sentence } = (await api('GET', '/today', null, user)).body.data;
  assert.equal(student.week.streak, 1);
  assert.equal(student.week.active[6], true);
  const lesson = plan.sizes[30].find((b) => b.id === 'lesson');
  assert.equal(lesson.done, true);
  assert.equal(sentence.lesson.partId, 'L0-05-p01', 'only from finished lessons');
});

test('a finished lesson starts its review tomorrow, without counting as memory; undoing it removes the schedule', async () => {
  const user = 'student_sched';
  const save = (completed) => api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed }] }, user);
  await save(true);
  const s = await EnglishConceptState.findOne({ user_id: user, concept: 'svo.order' }).lean();
  assert.equal(s.seen, 0);
  assert.ok(s.due_at > new Date() && s.due_at - Date.now() <= 86400e3);
  assert.equal((await api('GET', '/today', null, user)).body.data.student.memory.new, 1);
  await save(false);
  assert.equal(await EnglishConceptState.countDocuments({ user_id: user }), 0);
});

test('lesson quiz: grows by 2 questions for every earlier lesson studied, for guests too', async () => {
  const user = 'student_mix';
  const ask = (u) => api('POST', '/quiz/part', { partId: 'L0-06-p01' }, u).then((r) => r.body.data);
  assert.ok((await ask(user)).items.every((it) => it.id.startsWith('L0-06')), 'nothing studied yet');
  await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true }] }, user);
  const quizData = await ask(user);
  const old = quizData.items.filter((it) => it.review);
  assert.equal(quizData.items.length, 22);
  assert.deepEqual(old.map((it) => it.partId), ['L0-05-p01', 'L0-05-p01']);
  assert.ok(!quizData.items[0].review && !quizData.items.at(-1).review, 'spread between the new questions');
  assert.ok((await ask(null)).items.every((it) => !it.review));
  const guest = (await api('POST', '/quiz/part', { partId: 'L0-06-p01', studied: ['L0-05-p01', 'L0-05-p02', 'L0-06-p01', 'L6-01-p01'] }, null)).body.data;
  assert.equal(guest.items.filter((it) => it.review).length, 4, 'only lessons before this one count');
  const short = (await api('POST', '/quiz/part', { partId: 'L0-06-p01', size: 10, studied: ['L0-05-p01', 'L0-05-p02'] }, null)).body.data;
  assert.equal(short.items.length, 10);
  assert.equal(short.items.filter((it) => it.review).length, 3);

  // An earlier-lesson answer updates its own concept, and a miss is filed under its own lesson.
  const r = (await api('POST', '/quiz/submit', { quizToken: quizData.quizToken, responses: [{ itemId: old[0].id, response: { text: 'zzz', choice: 1, segment: 0, words: ['x'] } }] }, user)).body.data;
  const row = r.summary.concepts.find((c) => c.id === 'svo.order');
  assert.ok(['weak', 'learning'].includes(row.memory));
  assert.ok(await EnglishConceptState.findOne({ user_id: user, concept: 'aux.be_forms' }), 'sentence.be_complement is kept under its skill');
});

test('recall: 3 written questions right after a lesson, answers shown only at the end', async () => {
  const user = 'student_recall';
  const q = (await api('POST', '/quiz/part', { partId: 'L0-05-p01', recall: true }, user)).body.data;
  assert.equal(q.kind, 'recall');
  assert.equal(q.mode, 'test');
  assert.equal(q.items.length, 3);
  assert.ok(q.items.every((it) => ['fill', 'correct', 'translate', 'build'].includes(it.type) && !it.options));
  assert.equal((await api('POST', '/quiz/check-item', { quizToken: q.quizToken, itemId: q.items[0].id, response: { text: 'x' } }, user)).status, 403);
  const key = keyOf('L0-05-p01');
  const r = (await api('POST', '/quiz/submit', { quizToken: q.quizToken, responses: q.items.map((it) => ({ itemId: it.id, response: rightAnswer(key.get(it.id), it) })) }, user)).body.data;
  assert.equal(r.kind, 'recall');
  assert.equal(r.score.correct, 3);
  assert.equal(r.summary.concepts[0].memory, 'learning', 'one day is never strong');
  const s = await EnglishConceptState.findOne({ user_id: user, concept: 'svo.order' }).lean();
  assert.equal(s.written_days, 1);
});

test('chapter test: 30 questions from every lesson of the chapter, and 3 more for each earlier chapter studied', async () => {
  const user = 'student_chapter';
  const ask = (body, u = null) => api('POST', '/quiz/chapter', body, u);
  assert.equal((await ask({ chapterId: 'L0-07' })).status, 404);
  assert.equal((await ask({ chapterId: 'L2-02' })).status, 404, 'a draft');
  const first = (await ask({ chapterId: 'L0-05' })).body.data;
  assert.equal(first.mode, 'test');
  assert.equal(first.items.length, 30);
  const from = (q, id) => q.items.filter((it) => it.partId === id).length;
  assert.deepEqual([from(first, 'L0-05-p01'), from(first, 'L0-05-p02')], [15, 15], 'shared evenly');
  assert.ok(!JSON.stringify(first.items).includes('"accept"'));

  await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true }] }, user);
  const next = (await ask({ chapterId: 'L0-06' }, user)).body.data;
  assert.equal(next.items.filter((it) => it.review).length, 3);
  const key = new Map(['L0-05-p01', ...content.load().files.get('L0-06').parts.map((p) => p.id)].flatMap((id) => [...keyOf(id)]));
  const r = (await api('POST', '/quiz/submit', { quizToken: next.quizToken, responses: next.items.map((it) => ({ itemId: it.id, response: rightAnswer(key.get(it.id), it) })) }, user)).body.data;
  assert.equal(r.kind, 'chapter');
  assert.equal(r.chapterId, 'L0-06');
  assert.equal(r.score.correct, next.items.length);
  const stored = await EnglishAttempt.findById(r.attemptId).lean();
  assert.deepEqual([stored.kind, stored.chapter, stored.part], ['chapter', 'L0-06', null]);
});
