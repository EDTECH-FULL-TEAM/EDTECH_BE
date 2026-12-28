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
const { POS_ITEMS } = require('../db/english/games/pos');
const pos = require('../src/services/english/pos.service');

const bookItems = () => [...content.load().items.values()].map((h) => h.item);
/** The right answer to a question, as the browser would send it. */
function solve(item) {
  switch (item.type) {
    case 'repair': return { segment: item.wrong, text: item.fix };
    case 'forms': return { texts: item.accept.map((f) => f[0]) };
    case 'order': return { words: item.answer };
    case 'pos_name': return { label: item.answer };
    case 'pos_tap': return { picks: item.answers };
    case 'pos_label': return { labels: item.tokens.map((t) => t.label) };
    case 'pos_pair': return { labels: item.lines.map((l) => l.label) };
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

// ---- Parts of Speech Detective

const P = (id) => POS_ITEMS.get(id);
/** A sentence's question by its text, so the tests do not depend on numbers. */
const ask = (text, rest) => [...POS_ITEMS.values()].find((it) => it.words?.join(' ') === text && it.id.endsWith(rest));

test('pos: the owner\'s own examples are marked as asked', () => {
  const quickly = ask('Rahul runs very quickly.', '-r2');
  assert.equal(gradeItem(quickly, { picks: [3] }).correct, true);
  assert.equal(gradeItem(quickly, { picks: [2] }).correct, false, 'very describes quickly, not runs');
  assert.equal(gradeItem(quickly, { picks: [2, 3] }).correct, false);
  const both = ask('Rahul runs very quickly.', '-a-adv');
  assert.equal(gradeItem(both, { picks: [3, 2] }).correct, true);
  assert.deepEqual(gradeItem(both, { picks: [3] }).feedback.missed, [2]);
  const adj = ask('The clever boy and his little sister walked to school.', '-a-adj');
  assert.equal(gradeItem(adj, { picks: [1, 5] }).correct, true);
  assert.equal(gradeItem(adj, { picks: [0, 1, 4, 5] }).correct, true, 'the and his are adjectives in many school books');
  const r = gradeItem(adj, { picks: [1, 5, 7] });
  assert.deepEqual([r.correct, r.feedback.extra, r.tags.includes('v>adj')], [false, [7], true]);
});

test('pos: another accepted name is right, an empty answer is skipped, a wrong one explains the difference', () => {
  const both = [...POS_ITEMS.values()].filter((it) => it.type === 'pos_name' && it.also.length);
  assert.ok(both.length > 20);
  for (const it of both) for (const label of it.also) if (it.choices.includes(label)) assert.equal(gradeItem(it, { label }).correct, true, it.id);
  const it = ask('She sings beautifully.', '-n3');
  const r = gradeItem(it, { label: 'adj' });
  assert.deepEqual([r.correct, r.tags, r.feedback.differences[0].pair], [false, ['adv>adj'], 'adj|adv']);
  assert.deepEqual([gradeItem(it, {}).skipped, gradeItem(it, {}).tags], [true, ['adv>-']]);
  assert.equal(gradeItem(it, { label: 'gerund' }).skipped, true, 'not one of the choices');
  const line = ask('He runs fast.', '-b');
  const l = gradeItem(line, { labels: ['pr', 'v', 'adj'] });
  assert.deepEqual([l.correct, l.feedback.right, l.feedback.of, l.feedback.ok], [false, 2, 3, [true, true, false]]);
  assert.equal(gradeItem(line, { labels: ['pr', 'v'] }).correct, false, 'every word is needed');
  const he = ask('Although he was tired, he finished the work carefully.', '-m4');
  assert.equal(gradeItem(he, { picks: [1] }).correct && gradeItem(he, { picks: [4] }).correct, true, 'both words are "he"');
});

test('pos: nothing a student sees before answering gives the answer away', () => {
  for (const it of POS_ITEMS.values()) {
    const pub = toPublic(it);
    if (pub.given) for (const g of pub.given) assert.ok(it.given.includes(g.at));
    assert.ok(!/"(label|why|answers?|also)":/.test(JSON.stringify({ ...pub, given: undefined })), it.id);
  }
});

const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const round = (options, over = {}) => pos.chooseRound(options, { size: 15, wrong: new Set(), recent: [], profile: pos.profile([], Date.now()), rng: seeded(11), ...over });

test('pos: options are kept, a sentence comes once in a round, and levels rise in length and difficulty', () => {
  for (const level of [1, 2, 3, 4]) {
    const r = round({ level });
    assert.equal(r.items.length, 15);
    assert.equal(new Set(r.items.map((it) => it.group)).size, 15);
    assert.ok(r.items.every((it) => it.level === level), `level ${level}`);
    assert.ok(new Set(r.items.map((it) => it.mode)).size >= 5, 'a mixed round has most kinds');
  }
  for (const part of pos.PARTS) {
    const r = round({ parts: [part] });
    assert.ok(r.items.length >= 12, `${part}: ${r.items.length}`);
    for (const it of r.items) assert.ok(it.parts.some((p) => pos.LABELS[p].base === part || ['gerund', 'part'].includes(p)), `${part}: ${it.id}`);
  }
  for (const mode of pos.MODES) assert.ok(round({ mode }).items.every((it) => it.mode === mode) && round({ mode }).items.length >= 6, mode);
  assert.ok(round({ timed: true }).setup.seconds > 300);
  const length = (level) => { const s = [...POS_ITEMS.values()].filter((it) => it.level === level && it.words); return s.reduce((n, it) => n + it.words.length, 0) / s.length; };
  assert.ok(length(1) < length(2) && length(2) < length(3) && length(3) < length(4));
  assert.ok(toPublic(ask('He runs fast.', '-n3')).choices.length === 4 && [...POS_ITEMS.values()].filter((it) => it.level === 4 && it.words).every((it) => !toPublic(it).bn), 'less help later');
});

const DAY = 24 * 60 * 60 * 1000;
test('pos: a mix-up comes back in new sentences, a weak part gets more questions, the level follows results', () => {
  const now = Date.now();
  const bad = [{ at: new Date(now - DAY), items: [{ id: 'G-P-002-n3', ok: false, tags: ['adv>adj'] }, { id: 'G-P-003-n5', ok: false, tags: ['adv>adj'] }, { id: 'G-P-008-n5', ok: false, tags: ['adv>adj'] }, { id: 'G-P-001-n1', ok: true, tags: ['n>n'] }] }];
  const p = pos.profile(bad, now);
  assert.deepEqual([p.weak, p.pairs.get('adv>adj'), p.level], [['adv'], 3, 1]);
  assert.ok(p.due.includes('adv'));
  const wrong = new Set(['G-P-002-n3']);
  const r = round({}, { profile: p, wrong });
  assert.ok(r.items.some((it) => it.id === 'G-P-002-n3'), 'the same question once more');
  const about = (x) => x.items.filter((it) => it.parts.includes('adv')).length;
  assert.ok(about(r) > about(round({})), `${about(r)} against ${about(round({}))}`);
  assert.ok(r.setup.why.pair >= 1 && r.setup.why.weak >= 1);
  assert.deepEqual(round({ focus: 'wrong' }, { profile: p, wrong }).items.length, 5, 'one mistake and four like it');
  const good = [1, 2, 3].map((d) => ({ at: new Date(now - d * DAY), items: Array.from({ length: 12 }, () => ({ id: 'G-P-001-n1', ok: true, tags: ['n>n'] })) }));
  assert.equal(pos.profile(good, now).level, 2);
});

test('API: a round of parts of speech is saved like any other, and the report compares with earlier days', async () => {
  const start = async (body = {}) => (await api('POST', '/games/pos/start', body, 'u9')).body.data;
  const d = await start({ level: 1 });
  assert.equal(d.items.length, 15);
  const target = d.items.find((it) => it.type === 'pos_name');
  const wrongLabel = target.choices.find((c) => c !== P(target.id).answer && !P(target.id).also.includes(c));
  const responses = d.items.map((it) => ({ itemId: it.id, response: it.id === target.id ? { label: wrongLabel } : solve(P(it.id)) }));
  const r = (await api('POST', '/quiz/submit', { quizToken: d.quizToken, responses }, 'u9')).body.data;
  assert.equal(r.score.correct, 14);
  assert.deepEqual(r.pos.pairs.map((p) => [p.want, p.got, p.times]), [[P(target.id).answer, wrongLabel, 1]]);
  assert.equal(r.pos.kept.length, 0);
  assert.ok(r.pos.lessons.every((l) => l.title.bn));
  assert.equal((await api('GET', '/mistakes', null, 'u9')).body.data.items[0].itemId, target.id);
  assert.ok(await models.EnglishConceptState.countDocuments({ user_id: 'u9' }) > 0, 'the course\'s own memory is updated');
  const me = (await api('GET', '/games/pos/profile', null, 'u9')).body.data;
  assert.deepEqual([me.rounds, me.wrong], [1, 1]);

  await models.EnglishAttempt.updateMany({ user_id: 'u9' }, { $set: { submitted_at: new Date(Date.now() - 3 * DAY) } });
  const again = await start({ focus: 'wrong' });
  assert.ok(again.items.some((it) => it.id === target.id));
  const second = (await api('POST', '/quiz/submit', { quizToken: again.quizToken, responses: again.items.map((it) => ({ itemId: it.id, response: solve(P(it.id)) })) }, 'u9')).body.data;
  assert.equal(second.pos.fixed, 1);
  assert.ok(second.pos.kept.length > 0 && second.pos.kept.every((k) => k.days === 3));
  assert.equal((await api('GET', '/games/pos/profile', null, 'u9')).body.data.wrong, 0);
  assert.equal((await api('GET', '/games/pos/profile')).body.data.rounds, 0, 'a guest starts empty');
  assert.equal((await api('POST', '/games/pos/start', { level: 7 })).status, 400);
});
