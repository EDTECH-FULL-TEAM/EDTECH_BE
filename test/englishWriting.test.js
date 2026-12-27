'use strict';

/**
 * Writing path (improvement plan §5): task content, the no-AI report checker and its measured quality, how help is
 * reduced, passage alignment, and the API (open to guests; drafts, results and mistakes for a signed-in student).
 */

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

process.env.ENGLISH_CHAPTERS_DIR = writeFixtureDir([
  fixtureChapter({ id: 'L2-02', status: 'PUBLISHED', parts: 1, concept: 'tense.consistency' }),
]);

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const models = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const { validateWriting } = require('../db/english/writing/validate');
const { checkReport, usesPoint } = require('../src/services/english/report.logic');
const { analyzeRules } = require('../src/services/english/ai/rules');
const { helpFor, splitSentences, alignSentences, TASKS, PAPERS } = require('../src/services/english/writing.service');
const { PASSAGES } = require('../db/english/writing/passages');
const { checkPrecis, copiedRuns, targetOf } = require('../src/services/english/precis.logic');
const { compareDrafts } = require('../src/services/english/draft.logic');
const { evaluate } = require('../scripts/englishReportEval');

const report = (id) => TASKS.find((t) => t.id === id);

test('content: every task is complete, its model passes its own checks and accepted answers have no known mistake', () => {
  assert.deepEqual(validateWriting(), []);
  assert.ok(TASKS.filter((t) => t.stage === 5).some((t) => t.kind === 'official'));
});

// A floor against getting worse, not the goal. First run on this set: structure 24/26 (92%), language 76/161 (47%),
// false alarms 2 of 78. The goal for language is 50%, so it is missed; see the plan, section 5.
test('report checker on the unseen sample reports: structure 90%, language at least 45%, few false alarms', () => {
  const r = evaluate(require('../db/english/report-eval-unseen').REPORTS);
  assert.ok(r.structure[0] / r.structure[1] >= 0.9, `structure ${r.structure}`);
  assert.ok(r.grammar[0] / r.grammar[1] >= 0.45, `grammar ${r.grammar}`);
  assert.ok(r.falseFlags / r.flags < 0.05, `false alarms ${r.wrong.join(' | ')}`);
});

test('checker: parts, points, opinion, length; a misspelt key word still counts as using the point', () => {
  const t = report('W5-01');
  const full = checkReport(t, t.model);
  assert.ok(full.checks.every((c) => c.ok) && full.points.every((p) => p.ok));
  const weak = checkReport(t, 'In my opinion drivers are very careless. A bus hit a tree near the market. Five passenger was injure.');
  const bad = weak.checks.filter((c) => !c.ok).map((c) => c.id);
  for (const id of ['headline', 'dateline', 'lead', 'length', 'opinion']) assert.ok(bad.includes(id), id);
  assert.ok(weak.errors.some((e) => e.wrong === 'passenger' && e.right === 'passengers'));
  assert.ok(usesPoint('The accidant killed nobody', [['accident']]));
  assert.ok(usesPoint('Goods worth Rs 20,000 were lost', [['20000']]));
  assert.ok(!usesPoint('The bus stopped', [['injur*', 'hurt']]));
});

test('checker: present facts, quotes and noun uses are not called mistakes', () => {
  for (const s of ['The road connects the village with the town.', 'A vaccination drive was held on Sunday.', '"We hear a noise every night," said a villager.', 'Police have started an inquiry.', 'He could not do it.', 'Many window panes broke last night.', 'The owner of the two shops was present.', 'The police seized a stolen mobile phone.', 'The boy was found at the bus stand the next morning.', 'He got a phone call from a man.', 'He lodged a complaint on the 1930 helpline.', 'The camp was a great help to them.', 'I visited the school on 7 August and submit the following report.', 'Mutual trust among neighbours makes life safe.', 'Most of the books in it are old.']) {
    assert.deepEqual(analyzeRules({ text: s, past: true }).errors.map((e) => e.wrong), [], s);
  }
});

test('checker: the same words are still caught when they are wrong', () => {
  for (const [s, wrong] of [['The crowd disperse after the police came.', 'disperse'], ['The villagers helped to the police.', 'helped to'], ['It are old.', 'are']]) {
    assert.ok(analyzeRules({ text: s, past: true }).errors.some((e) => e.wrong === wrong), s);
  }
});

test('help drops one step after two good reports, not after seeing the model or a weak one', () => {
  const good = (help, extra = {}) => ({ help, good: true, seen_model: false, ...extra });
  assert.equal(helpFor([]), 1);
  assert.equal(helpFor([good(1)]), 1);
  assert.equal(helpFor([good(1), { ...good(1), good: false }, good(1)]), 2);
  assert.equal(helpFor([good(1), good(1, { seen_model: true })]), 1);
  assert.equal(helpFor([good(1), good(1), good(2), good(2), good(3), good(3), good(4), good(4)]), 4);
  assert.equal(helpFor([good(3), good(3)]), 4); // the student chose less help themselves
});

test('passage: sentences are matched in order, a skipped one stays empty', () => {
  assert.deepEqual(splitSentences('It was 8.30 a.m. on Monday. Mr. Das came. He sat down'), ['It was 8.30 a.m. on Monday.', 'Mr. Das came.', 'He sat down']);
  const p = PASSAGES[0];
  const mine = p.sentences.filter((_, i) => i !== 2).map((s) => s.accept[0]);
  const map = alignSentences(mine, p.sentences);
  assert.equal(map[2], null);
  assert.deepEqual(map.filter((x) => x !== null), mine.map((_, i) => i));
});

test('précis: title, one paragraph, a third of the length, main ideas, own words and no opinion', () => {
  const t = report('W7-01');
  const full = checkPrecis(t, { headline: t.model.title, text: t.model.text });
  assert.ok(full.checks.every((x) => x.ok) && full.points.every((p) => p.ok));
  const bad = (answers) => checkPrecis(t, answers).checks.filter((x) => !x.ok).map((x) => x.id);
  assert.deepEqual(bad({ headline: '', text: t.model.text }), ['title']);
  assert.deepEqual(bad({ headline: 'A title.', text: t.model.text }), ['title']);
  assert.deepEqual(bad({ headline: 'A title', text: `${t.model.text}\n\n` }), [], 'a blank line at the end is not a second paragraph');
  const words = t.source.split(/\s+/);
  const copy = words.slice(0, targetOf(t.source).min + 1).join(' ');
  assert.ok(bad({ headline: 'A title', text: copy }).includes('own_words'));
  assert.ok(bad({ headline: 'A title', text: t.source }).includes('length'));
  assert.ok(bad({ headline: 'A title', text: `In my opinion this is good. ${t.model.text}` }).includes('opinion'));
  const run = copiedRuns('We say one two three four five six seven eight now', 'Here one two three four five six seven eight ends');
  assert.deepEqual(run.map((x) => x.words), [8]);
  assert.deepEqual(copiedRuns('one two three four five six seven', 'one two three four five six seven'), []);
});

test('second version: mistakes put right, still there and new ones are told apart', () => {
  const e = (wrong, right) => ({ wrong, right });
  const side = (errors, points, ok) => ({ words: 100, errors, points, checks: [{ id: 'headline', ok }] });
  const x = compareDrafts(side([e('go', 'went'), e('a', 'an'), e('a', 'an')], [true, false, false], false), side([e('a', 'an'), e('childs', 'children')], [true, true, false], true));
  assert.deepEqual(x.gone.map((m) => m.wrong), ['go', 'a']);
  assert.deepEqual(x.again.map((m) => m.wrong), ['a']);
  assert.deepEqual(x.fresh.map((m) => m.wrong), ['childs']);
  assert.deepEqual([x.pointsAdded, x.partsFixed, x.before.per100, x.after.per100], [[1], ['headline'], 3, 2]);
});

test('papers: two for each exam, with that exam\'s marks and time', () => {
  const of = (exam) => PAPERS.filter((p) => p.exam === exam).map((p) => [p.marks, p.minutes, p.sections.length]);
  assert.deepEqual(of('clerkship'), [[50, 30, 3], [50, 30, 3]]);
  assert.deepEqual(of('misc'), [[150, 90, 5], [150, 90, 5]]);
  assert.deepEqual(of('police'), [[50, 60, 5], [50, 60, 5]]);
});

// ---- API

let mongod;
let server;
let base;
async function api(method, url, body, user) {
  const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
}

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_writing'));
  await Promise.all(['EnglishWriting', 'EnglishSubmission', 'EnglishMistake', 'EnglishConceptState'].map((m) => models[m].init()));
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});
test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

test('API: guests can read and hand in; answers and models never leave before that', async () => {
  const list = (await api('GET', '/writing/tasks')).body.data;
  assert.deepEqual(list.stages.map((s) => s.stage), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(list.stages[5].tasks.length, 16);
  assert.equal(list.stages[6].tasks.length, 12);
  assert.ok(list.passages.some((p) => p.id === 'P-T01') && list.passages.some((p) => p.id === 'P-E01'));
  assert.ok(list.stages.flatMap((s) => s.tasks).every((t) => t.words === null || (t.words.min > 0 && t.words.max > t.words.min)), 'a word range or nothing');
  for (const id of [...TASKS.map((t) => t.id), 'P-T01']) {
    const { status, body } = await api('GET', `/writing/tasks/${id}`);
    assert.equal(status, 200, id);
    const sent = JSON.stringify(body.data);
    assert.ok(!/"(?:model|accept|keys|datelineKeys)"/.test(sent), `${id} hides its answers`);
    const model = (await api('POST', `/writing/tasks/${id}/give-up`)).body.data.model;
    const first = String(model.text || model.lead).split('\n').pop().slice(0, 60);
    if (!'56'.includes(id[1])) assert.ok(!sent.includes(first), `${id} model text`);
  }
  assert.equal((await api('GET', '/writing/tasks/W5-99')).status, 404);
  assert.equal((await api('POST', '/writing/submit', { id: 'W5-01', answers: { text: '   ' } })).status, 400);
  const t = report('W1-01');
  const r = (await api('POST', '/writing/submit', { id: t.id, answers: { items: [t.prompts[0].accept[0], 'zzz yyy', '', t.prompts[3].accept[1]] } })).body.data;
  assert.equal(r.recorded, false);
  assert.deepEqual(r.result.sentences.map((s) => s.verdict), ['correct', 'wrong', 'missing', 'correct']);
  assert.equal(r.done, 2);
  assert.ok(r.model.text);
});

test('API: a draft follows the student to another device and an older copy never replaces it', async () => {
  const u = 'wr_draft';
  assert.equal((await api('PUT', '/writing/drafts/W5-01', { answers: { text: 'x' } })).status, 401);
  const at = (s) => new Date(Date.now() - s * 1000).toISOString();
  assert.equal((await api('PUT', '/writing/drafts/W5-01', { answers: { text: 'Bus hits' }, help: 2, ms: 9000, at: at(60) }, u)).body.data.saved, true);
  assert.equal((await api('PUT', '/writing/drafts/W5-01', { answers: { text: 'old' }, at: at(600) }, u)).body.data.saved, false);
  const task = (await api('GET', '/writing/tasks/W5-01', null, u)).body.data;
  assert.equal(task.state.draft.answers.text, 'Bus hits');
  assert.equal(task.state.draft.help, 2);
  assert.equal((await api('GET', '/writing/tasks', null, u)).body.data.stages[4].tasks[0].state.draft, true);
  assert.equal((await api('GET', '/writing/tasks/W5-01', null, 'someone_else')).body.data.state, null);
});

test('API: handing in a report stores it, clears the draft, feeds the notebook and lowers help after two good ones', async () => {
  const u = 'wr_report';
  await api('PUT', '/writing/drafts/W5-01', { answers: { text: 'half' }, help: 1 }, u);
  const t = report('W5-01');
  const text = t.model.replace('were injured', 'was injure');
  const r = (await api('POST', '/writing/submit', { id: t.id, answers: { text }, help: 1, ms: 600000 }, u)).body.data;
  assert.equal(r.recorded, true);
  assert.equal(r.seenModel, false);
  assert.ok(r.result.errors.length >= 1);
  assert.ok(r.result.skills.some((s) => s.id === 'points' && s.done === t.points.length));
  assert.equal(r.good, true);
  assert.equal(r.suggestedHelp, 1);
  assert.ok(await models.EnglishMistake.countDocuments({ user_id: u }) >= 1);
  const state = (await api('GET', `/writing/tasks/${t.id}`, null, u)).body.data.state;
  assert.equal(state.draft, null);
  assert.equal(state.attempts, 1);
  // the same task again is "after the model", so it does not count towards less help; another task does
  const again = (await api('POST', '/writing/submit', { id: t.id, answers: { text: t.model }, help: 1 }, u)).body.data;
  assert.equal(again.seenModel, true);
  assert.equal(again.suggestedHelp, 1);
  const two = report('W5-02');
  assert.equal((await api('POST', '/writing/submit', { id: two.id, answers: { text: two.model }, help: 1 }, u)).body.data.suggestedHelp, 2);
  const history = (await api('GET', '/write/history', null, u)).body.data;
  assert.equal(history.length, 3);
  const last = await models.EnglishSubmission.find({ user_id: u, task_id: t.id }).sort({ created_at: 1 }).lean();
  assert.equal(last[1].previous, String(last[0]._id));
  assert.equal((await api('GET', `/write/${last[0]._id}`, null, u)).status, 200);
});

test('API: whole passage; paragraph progress is merged and the best score kept', async () => {
  const u = 'wr_passage';
  const p = PASSAGES[0];
  const mine = p.sentences.map((s) => s.accept[0]);
  mine[1] = mine[1].replace(/ (a|the|was|about) /, ' ');
  mine.splice(4, 1);
  const r = (await api('POST', '/writing/submit', { id: p.id, answers: { text: mine.join(' ') } }, u)).body.data;
  assert.equal(r.result.sentences[4].verdict, 'missing');
  assert.equal(r.result.sentences[1].verdict, 'close');
  assert.equal(r.done, p.sentences.length - 2);
  const one = { results: { 0: { first: 'correct', right: true } }, best: 1, total: 2, at: '2026-12-20T00:00:00.000Z' };
  await api('PUT', '/writing/paragraph-progress', { paragraphs: { 'P-E01': one } }, u);
  const older = { results: {}, best: 2, total: 2, at: '2026-12-01T00:00:00.000Z' };
  const merged = (await api('PUT', '/writing/paragraph-progress', { paragraphs: { 'P-E01': older } }, u)).body.data.paragraphs['P-E01'];
  assert.equal(merged.best, 2);
  assert.deepEqual(merged.results, one.results);
});

test('API: the second version of a report is compared with the first, for a student and for a guest', async () => {
  const t = report('W6-01');
  const weak = t.model.split('\n').slice(0, -1).join('\n').replace(/ were /, ' was ');
  const u = 'wr_second';
  const send = (text, user, before) => api('POST', '/writing/submit', { id: t.id, answers: { text }, ...(before && { before: { text: before } }) }, user);
  assert.equal((await send(weak, u)).body.data.compare, null);
  const second = (await send(t.model, u)).body.data.compare;
  assert.equal(second.after.points, t.points.length);
  assert.ok(second.before.points <= second.after.points);
  assert.equal((await send(t.model)).body.data.compare, null);
  assert.deepEqual((await send(t.model, undefined, weak)).body.data.compare, second);
});

test('API: a practice paper hides its answers, takes each question, and shows what is done', async () => {
  const u = 'wr_paper';
  assert.equal((await api('GET', '/writing/papers/X-C9')).status, 404);
  for (const p of PAPERS) {
    const { status, body } = await api('GET', `/writing/papers/${p.id}`);
    assert.equal(status, 200);
    assert.ok(!/"(?:model|accept|keys|why_bn|hint_bn)"/.test(JSON.stringify(body.data)), p.id);
  }
  assert.ok(!JSON.stringify((await api('GET', '/writing/tasks')).body.data.passages).includes('X-'), 'paper passages are not in the practice list');
  const p = PAPERS.find((x) => x.id === 'X-P1');
  const usage = p.sections[2].tasks[0];
  const items = usage.items.map((x, i) => (i === 0 ? 'zzz' : i === 1 ? '' : x.en.replace('___', x.accept[0])));
  const r = (await api('POST', '/writing/submit', { id: usage.id, answers: { items } }, u)).body.data;
  assert.deepEqual(r.result.sentences.map((s) => s.verdict), ['wrong', 'missing', 'correct', 'correct', 'correct']);
  assert.equal(r.model, null);
  assert.ok(await models.EnglishMistake.countDocuments({ user_id: u }) >= 1);
  const own = p.sections[3].tasks[0];
  const made = (await api('POST', '/writing/submit', { id: own.id, answers: { items: [own.items[0].accept[0], 'He go to school every day.'] } }, u)).body.data.result.sentences;
  assert.deepEqual([made[0].verdict, made[0].maybe, made[1].verdict], ['correct', true, 'wrong']);
  const fix = p.sections[4].tasks[0];
  const fixed = (await api('POST', '/writing/submit', { id: fix.id, answers: { items: fix.items.map((x, i) => (i ? x.accept[0] : x.en)) } }, u)).body.data;
  assert.equal(fixed.done, fix.items.length - 1);
  const passage = p.sections[1].tasks[0];
  assert.equal((await api('POST', '/writing/submit', { id: passage.id, answers: { text: passage.sentences.map((s) => s.accept[0]).join(' ') } }, u)).body.data.done, passage.sentences.length);
  const precis = p.sections[0].tasks[1];
  assert.equal((await api('POST', '/writing/submit', { id: precis.id, answers: { headline: precis.model.title, text: precis.model.text } }, u)).body.data.good, true);
  const list = (await api('GET', '/writing/tasks', null, u)).body.data.papers.find((x) => x.id === 'X-P1');
  assert.deepEqual(list.state, { done: 5, draft: false });
});
