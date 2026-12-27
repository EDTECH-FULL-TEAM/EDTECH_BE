'use strict';

process.env.NODE_ENV = 'test';
process.env.ALLOW_DEV_USER_HEADER = 'true';
process.env.AI_PROVIDER = 'none';

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const models = require('../src/models');
const content = require('../src/services/english/content');
const logic = require('../src/services/english/games.logic');
const { gradeItem, toPublic, isWritten } = require('../src/services/english/grading');
const { startGame } = require('../src/services/english/games.service');
const { validateGames } = require('../db/english/games/validate');
const { GAMES, OWN_ITEMS, STORIES, TRANSFORMS } = require('../db/english/games');

const bookItems = () => [...content.load().items.values()].map((h) => h.item);
/** The right answer to a question, as the browser would send it. */
function solve(item) {
  switch (item.type) {
    case 'repair': return { segment: item.wrong, text: item.fix };
    case 'forms': return { texts: item.accept.map((f) => f[0]) };
    case 'order': return { words: item.answer };
    default: return { text: item.accept[0] };
  }
}

test('content: every game question is complete and its answers have no known mistake', () => {
  assert.deepEqual(validateGames(), []);
});

test('detective: the wrong part must be found and typed correctly; the public question hides both', () => {
  const pool = bookItems().filter(logic.canRepair);
  assert.ok(pool.length > 500);
  for (const it of pool) {
    const q = logic.playItem('detective', it);
    assert.equal(q.type, 'repair');
    assert.equal(gradeItem(q, solve(q)).correct, true, it.id);
    assert.equal(gradeItem(q, { segment: q.wrong, text: q.segments[q.wrong] }).correct, false, `${it.id}: unchanged part`);
    const pub = JSON.stringify(toPublic(q));
    assert.ok(!('fix' in toPublic(q)) && !('wrong' in toPublic(q)), pub);
  }
  const q = { id: 'x', type: 'repair', concept: 'sva.basic', segments: ['He', 'go', 'to school.'], wrong: 1, fix: 'goes', explain: { bn: 'x' } };
  assert.equal(gradeItem(q, { segment: 1, text: 'He goes to school.' }).correct, true, 'the whole sentence is also fine');
  assert.equal(gradeItem(q, { segment: 0, text: 'He' }).feedback.found, false);
  assert.equal(gradeItem(q, { segment: 1 }).skipped, true);
  assert.equal(isWritten(q), true);
});

test('builder: extra words never make another accepted sentence, and any accepted wording counts', () => {
  const pool = bookItems().filter(logic.canBuild);
  assert.ok(pool.length > 200);
  for (const it of pool) {
    const q = logic.playItem('builder', it);
    assert.equal(gradeItem(q, solve(q)).correct, true, it.id);
    assert.equal(toPublic(q).tiles.length, q.answer.length + q.extra.length);
    assert.equal(gradeItem(q, { words: [...q.answer, q.extra[0]] }).correct, false, it.id);
    for (const w of q.extra) assert.ok(!q.answer.some((a) => a.toLowerCase() === w), `${it.id}: ${w}`);
  }
});

test('forms, chains and stories: right answers pass, both forms are needed, an own ending is never counted', () => {
  for (const it of OWN_ITEMS.values()) {
    const r = gradeItem(it, solve(it));
    if (it.type === 'free') assert.deepEqual([r.correct, r.unsure, r.feedback.errors.length], [false, true, 0], it.id);
    else assert.equal(r.correct, true, it.id);
  }
  const go = OWN_ITEMS.get('G-V-go');
  assert.deepEqual(gradeItem(go, { texts: ['went', 'went'] }).feedback.ok, [true, false]);
  assert.equal(gradeItem(go, { texts: [' Went ', 'GONE'] }).correct, true);
  const said = OWN_ITEMS.get('G-T13-1');
  assert.equal(gradeItem(said, { text: 'He said he was ill.' }).correct, true, '"that" may be left out');
  assert.equal(gradeItem(said, { text: 'She said that she was ill.' }).correct, false);
  const end = STORIES[0].items.at(-1);
  assert.equal(gradeItem(end, { text: 'Mita thank the shopkeeper. She go home.' }).feedback.errors.length > 0, true);
});

let mongod;
let server;
let base;
async function api(method, url, body, user) {
  const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
}
const full = (game, id) => logic.playItem(game, logic.findItem(id).item);

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_games'));
  await Promise.all(['EnglishAttempt', 'EnglishMistake', 'EnglishConceptState'].map((m) => models[m].init()));
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});
test.after(async () => {
  await new Promise((r) => server.close(r));
  await mongoose.disconnect();
  await mongod.stop();
});

test('API: a guest can play every game; no question is multiple choice and no answer is sent early', async () => {
  const list = (await api('GET', '/games')).body.data.games;
  assert.deepEqual(list.map((g) => g.id), GAMES.map((g) => g.id));
  for (const g of GAMES) {
    const r = await api('POST', `/games/${g.id}/start`, {});
    assert.equal(r.status, 200, g.id);
    const { items, quizToken } = r.body.data;
    assert.ok(items.length >= 12 && items.length <= 30, `${g.id}: ${items.length}`);
    for (const it of items) {
      assert.ok(!['mcq'].includes(it.type) && !it.options, `${g.id} ${it.type}`);
      assert.ok(!it.accept && !it.fix && !it.answer && !it.explain, 'no answers before checking');
    }
    const check = await api('POST', '/quiz/check-item', { quizToken, itemId: items[0].id });
    assert.equal(check.body.data.skipped, true);
  }
  assert.equal((await api('POST', '/games/chess/start', {})).status, 400);
});

test('API: chains hide the next sentence, since it is the answer to the step before', async () => {
  const d = (await api('POST', '/games/change/start', {})).body.data;
  assert.equal(d.chains.length, 4);
  for (const it of d.items) assert.equal(Boolean(it.prompt.en), it.id.endsWith('-1'), it.id);
});

test('API: a round updates memory for the right rules, fills the notebook, and a right answer later clears it', async () => {
  const d = (await api('POST', '/games/detective/start', {}, 'u1')).body.data;
  const responses = d.items.map((it, i) => {
    const shown = it.type === 'repair' ? { segment: 0, text: 'something else' } : { text: 'something else' };
    if (i === 0) return { itemId: it.id, response: shown };
    const q = full('detective', it.id);
    return { itemId: it.id, response: q.type === 'repair' ? { segment: it.segments.findIndex((s) => s === q.segments[q.wrong]), text: q.fix } : solve(q) };
  });
  const r = (await api('POST', '/quiz/submit', { quizToken: d.quizToken, responses }, 'u1')).body.data;
  assert.equal(r.recorded, true);
  assert.equal(r.game, 'detective');
  assert.equal(r.score.correct, d.items.length - 1);
  const attempt = await models.EnglishAttempt.findOne({ user_id: 'u1' }).lean();
  assert.deepEqual([attempt.kind, attempt.game], ['game', 'detective']);
  const { skillOf } = require('../db/english/skills');
  const states = await models.EnglishConceptState.find({ user_id: 'u1' }).lean();
  assert.deepEqual(new Set(states.map((s) => s.concept)), new Set(d.items.map((it) => skillOf(it.concept))));
  assert.ok(states.some((s) => s.written_days > 0), 'typed answers count as written');
  const [mistake] = await models.EnglishMistake.find({ user_id: 'u1', resolved_at: null }).lean();
  assert.equal(mistake.item, d.items[0].id);
  assert.match((await api('GET', `/results/${r.attemptId}`, null, 'u1')).body.data.items[0].right, /\S/);

  // The missed question comes back in the next round.
  const again = (await api('POST', '/games/detective/start', {}, 'u1')).body.data;
  assert.ok(again.items.some((it) => it.id === mistake.item));
  const q = full('detective', mistake.item);
  const it = again.items.find((x) => x.id === mistake.item);
  await api('POST', '/quiz/submit', { quizToken: again.quizToken, responses: [{ itemId: it.id, response: q.type === 'repair' ? { segment: it.segments.indexOf(q.segments[q.wrong]), text: q.fix } : solve(q) }] }, 'u1');
  assert.equal(await models.EnglishMistake.countDocuments({ user_id: 'u1', item: mistake.item, resolved_at: null }), 0);
  const mine = (await api('GET', '/games', null, 'u1')).body.data.games.find((g) => g.id === 'detective');
  assert.deepEqual([mine.rounds, mine.today], [2, true]);
});

test('API: verbs keep their own place in the notebook; the ending of a story gives its own mistakes', async () => {
  const d = (await api('POST', '/games/forms/start', {}, 'u2')).body.data;
  await api('POST', '/quiz/submit', { quizToken: d.quizToken, responses: [{ itemId: d.items[0].id, response: { texts: ['goed', 'goed'] } }] }, 'u2');
  const list = (await api('GET', '/mistakes', null, 'u2')).body.data;
  assert.equal(list.items.length, 1);
  assert.equal(list.items[0].wrong, 'goed, goed');
  assert.ok(list.items[0].lesson, 'the lesson on verb forms');

  const s = (await api('POST', '/games/story/start', {}, 'u2')).body.data;
  assert.ok(s.stories.length === 2 && s.stories[0].text.includes('{1}'));
  const end = s.items.at(-1);
  const r = (await api('POST', '/quiz/submit', { quizToken: s.quizToken, responses: [{ itemId: end.id, response: { text: 'He go to the market yesterday. She are happy.' } }] }, 'u2')).body.data;
  assert.equal(r.score.unsure, 1);
  assert.ok(await models.EnglishMistake.countDocuments({ user_id: 'u2', source: 'sentence' }) > 0);
});

test('rounds differ: chains and stories just played wait their turn', async () => {
  const seen = new Set();
  const played = [];
  for (let i = 0; i < STORIES.length; i += 1) {
    const r = await startGame('story', { exclude: played });
    r.stories.forEach((s) => seen.add(s.title.en));
    played.push(...r.items.map((it) => it.id));
  }
  assert.equal(seen.size, STORIES.length);
  assert.ok(STORIES.length * 8 >= 148, 'the owner asked for 100+ more gaps');
  const ids = STORIES.map((s) => s.items.map((it) => it.id));
  const again = await startGame('story', { exclude: ids.flat() }); // newest round first
  assert.equal(again.items[0].id, ids.at(-1)[0], 'all played: the one played longest ago comes back');
  const first = await startGame('change', {});
  const second = await startGame('change', { exclude: first.items.map((it) => it.id) });
  assert.ok(!second.chains.some((c) => first.chains.some((f) => f.steps[0] === c.steps[0])));
  assert.ok(TRANSFORMS.length >= 40);
  for (const g of GAMES) {
    const r = await startGame(g.id, {});
    assert.ok(r.items.length >= 12 && r.items.length <= 30, `${g.id}: ${r.items.length}`);
    assert.equal(new Set(r.items.map((it) => it.id)).size, r.items.length);
  }
});
