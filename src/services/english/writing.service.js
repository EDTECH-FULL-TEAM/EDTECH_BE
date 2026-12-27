'use strict';

/**
 * The writing path "লেখার পথ" (improvement plan §5): sentences, joined sentences, a paragraph, the parts of a report,
 * a guided report, and translating a whole passage at once.
 *
 * Nothing is locked and nothing here uses AI. Every result says what was checked and never that a text is correct.
 * For a signed-in student: drafts are kept on the account, a submission is stored in english_submissions, and
 * mistakes go to the notebook and spaced revision like the Sentence Builder's.
 */

const { EnglishWriting, EnglishSubmission } = require('../../models');
const AppError = require('../../utils/AppError');
const { SENTENCE_TASKS } = require('../../../db/english/writing/sentences');
const { PARAGRAPH_TASKS } = require('../../../db/english/writing/paragraphs');
const { REPORT_TASKS } = require('../../../db/english/writing/reports');
const paragraphs = require('./paragraph.service');
const { checkReport, checkStructure, countWords } = require('./report.logic');
const { analyzeRules } = require('./ai/rules');
const { normalize } = require('./normalize');
const { recordLearning, recordRight, lessonsOf } = require('./write.service');

const STAGES = [
  { stage: 1, title: { en: 'Sentences', bn: 'ছোট বাক্য' }, beside: 0, sub_bn: 'একটা ঘটনা নিয়ে ৪টে সহজ বাক্য' },
  { stage: 2, title: { en: 'Joined sentences', bn: 'বাক্য জোড়া' }, beside: 1, sub_bn: 'দুটো বাক্য জুড়ে একটা' },
  { stage: 3, title: { en: 'Paragraph', bn: 'অনুচ্ছেদ' }, beside: 2, sub_bn: '৫–৮ বাক্য, প্রায় ৬০ শব্দ' },
  { stage: 4, title: { en: 'Parts of a report', bn: 'প্রতিবেদনের গঠন' }, beside: 2, sub_bn: 'শিরোনাম, স্থান-তারিখ আর প্রথম বাক্য' },
  { stage: 5, title: { en: 'Guided report', bn: 'সাহায্য নিয়ে প্রতিবেদন' }, beside: 3, sub_bn: '১০০ থেকে ২০০ শব্দ, সাহায্য ধাপে ধাপে কমে' },
];
const TASKS = [...SENTENCE_TASKS.map((t) => ({ ...t, kind: 'sentences' })), ...PARAGRAPH_TASKS, ...REPORT_TASKS];
const BY_ID = new Map(TASKS.map((t) => [t.id, t]));
const MAX_HELP = 4;
/** Two good reports at one level of help move the student to less help. */
const GOOD_TO_MOVE = 2;

function find(id) {
  const t = BY_ID.get(id);
  if (t) return t;
  if (id.startsWith('P-')) return { ...paragraphs.find(id), kind: 'passage' };
  throw AppError.notFound('WRITING_TASK_NOT_FOUND', 'Writing task not found');
}

const card = (t) => ({ id: t.id, stage: t.stage, kind: t.kind, title: t.title, topic: t.topic, minutes: t.minutes, words: t.words?.min ? t.words : null, count: t.prompts?.length || t.points.length });

const stateView = (d) => d && {
  draft: d.draft ? { ...d.draft } : null,
  attempts: d.attempts || 0,
  best: d.best ?? null,
  last: d.last || null,
  seenModel: Boolean(d.seen_model),
};

/** How much help to open first in a guided report (1 most … 4 points only). Reports written after seeing the model do not count. */
function helpFor(history) {
  let help = 1;
  let good = 0;
  for (const h of history) {
    if (!h.good || h.seen_model || h.help < help) continue;
    good = h.help > help ? 1 : good + 1;
    help = h.help;
    if (good >= GOOD_TO_MOVE && help < MAX_HELP) {
      help += 1;
      good = 0;
    }
  }
  return help;
}

async function suggestedHelp(userId) {
  if (!userId) return 1;
  const done = await EnglishSubmission.find({ user_id: userId, mode: 'task', stage: 5 }, { help: 1, good: 1, seen_model: 1 }).sort({ created_at: 1, _id: 1 }).lean();
  return helpFor(done);
}

async function listTasks(userId) {
  const [docs, help] = userId ? await Promise.all([EnglishWriting.find({ user_id: userId }).lean(), suggestedHelp(userId)]) : [[], 1];
  const states = new Map(docs.map((d) => [d.task_id, d]));
  const status = (id) => {
    const s = stateView(states.get(id));
    return s ? { draft: Boolean(s.draft), attempts: s.attempts, best: s.best, last: s.last } : null;
  };
  return {
    help,
    stages: STAGES.map((s) => ({ ...s, tasks: TASKS.filter((t) => t.stage === s.stage).map((t) => ({ ...card(t), state: status(t.id) })) })),
    passages: paragraphs.listParagraphs().paragraphs.map((p) => ({ ...p, state: status(p.id) })),
  };
}

/** A task without its answers: accepted answers, key words and the model are never sent here. */
function publicTask(t) {
  if (t.kind === 'passage') {
    const p = paragraphs.getParagraph(t.id);
    return { id: t.id, stage: null, kind: 'passage', title: t.title, topic: t.topic, level: t.level, help: p.words, sentences: p.sentences.map((s) => s.bn) };
  }
  const base = { ...card(t), situation_bn: t.situation_bn, stageTitle: STAGES[t.stage - 1].title };
  if (t.kind === 'sentences') {
    return { ...base, help: t.words, words: null, pattern_bn: t.pattern_bn, prompts: t.prompts.map((p) => ({ bn: p.bn, en: p.en || null, connector: p.connector || null, hint_bn: p.hint_bn })) };
  }
  const points = t.points.map((p, index) => ({ index, bn: p.bn, en: p.en, w: p.w || null }));
  if (t.kind === 'structure') return { ...base, help: t.help, facts: t.facts, sample: t.sample };
  return {
    ...base,
    help: t.help,
    points,
    questions_bn: t.questions_bn,
    ...(t.kind === 'paragraph' ? { topicSentence: t.topicSentence } : { reporter: t.reporter, starters: t.starters, outline_bn: t.outline_bn }),
  };
}

async function getTask(id, userId) {
  const t = find(id);
  const [doc, help] = await Promise.all([
    userId ? EnglishWriting.findOne({ user_id: userId, task_id: id }).lean() : null,
    t.stage === 5 ? suggestedHelp(userId) : 1,
  ]);
  const same = TASKS.filter((x) => x.stage === t.stage);
  const next = t.kind === 'passage' ? null : TASKS[TASKS.indexOf(t) + 1];
  return { ...publicTask(t), suggestedHelp: help, position: t.kind === 'passage' ? null : { at: same.indexOf(t) + 1, of: same.length }, next: next ? card(next) : null, state: stateView(doc) };
}

/** The model answer, shown after handing in or giving up. */
function modelOf(t) {
  if (t.kind === 'passage') return { text: paragraphs.modelParagraph(t.id).en, notes_bn: [] };
  if (t.kind === 'sentences') return { text: t.prompts.map((p) => p.accept[0]).join(' '), notes_bn: [] };
  if (t.kind === 'structure') return { headline: t.model.headline, dateline: t.model.dateline, lead: t.model.lead, notes_bn: [] };
  return { text: t.model, notes_bn: t.notes_bn || [] };
}

async function giveUp(id, userId) {
  const t = find(id);
  if (userId) await EnglishWriting.updateOne({ user_id: userId, task_id: id }, { $set: { seen_model: true } }, { upsert: true });
  return { id, model: modelOf(t) };
}

/** Autosave. An older copy (another device coming back online) never replaces a newer one. */
async function saveDraft(userId, id, { answers, help, ms, at }) {
  find(id);
  const now = new Date();
  const time = at && new Date(at) < now ? new Date(at) : now;
  const doc = await EnglishWriting.findOne({ user_id: userId, task_id: id }).lean();
  if (doc?.draft?.at && new Date(doc.draft.at) > time) return { saved: false, draft: doc.draft };
  if (doc?.last?.at && new Date(doc.last.at) > time) return { saved: false, draft: null }; // already handed in
  const draft = { answers, help, ms, at: time };
  await EnglishWriting.updateOne({ user_id: userId, task_id: id }, { $set: { draft } }, { upsert: true });
  return { saved: true, draft };
}

// ---- whole-passage translation: which of the student's sentences belongs to which Bengali sentence

const SENTENCE_END = /(?:[!?।]+["']?|\.(?!\d)(?<!\b(?:[ap]\.m|[ap]|Mr|Mrs|Dr|Rs|St|No)\.)["']?)(?=\s|$)/g;
function splitSentences(text) {
  const out = [];
  let at = 0;
  for (const m of String(text).matchAll(SENTENCE_END)) {
    out.push(text.slice(at, m.index + m[0].length).trim());
    at = m.index + m[0].length;
  }
  out.push(text.slice(at).trim());
  return out.filter((s) => /[A-Za-z]/.test(s));
}

function similarity(given, accept) {
  const g = normalize(given).split(' ');
  let best = 0;
  for (const a of accept) {
    const words = normalize(a).split(' ');
    const left = [...words];
    let shared = 0;
    for (const w of g) {
      const i = left.indexOf(w);
      if (i < 0) continue;
      left.splice(i, 1);
      shared += w.length > 3 ? 2 : 1; // content words say more about which sentence it is than "the"
    }
    const size = (list) => list.reduce((s, w) => s + (w.length > 3 ? 2 : 1), 0);
    best = Math.max(best, (2 * shared) / (size(g) + size(words)));
  }
  return best;
}

/** In order, each Bengali sentence gets the student's sentence that fits it best, or none. Returns indices. */
function alignSentences(given, sentences) {
  const n = given.length;
  const k = sentences.length;
  const sim = sentences.map((s) => given.map((g) => similarity(g, s.accept)));
  const score = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= k; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const pair = sim[i - 1][j - 1] >= 0.25 ? score[i - 1][j - 1] + sim[i - 1][j - 1] : 0;
      score[i][j] = Math.max(score[i - 1][j], score[i][j - 1], pair);
    }
  }
  const out = new Array(k).fill(null);
  for (let i = k, j = n; i > 0 && j > 0;) {
    if (score[i][j] === score[i - 1][j]) i -= 1;
    else if (score[i][j] === score[i][j - 1]) j -= 1;
    else { out[i - 1] = j - 1; i -= 1; j -= 1; }
  }
  return out;
}

const DONE = (r) => r.verdict === 'correct' || r.maybe;

async function checkSentences(t, given, { record, recordRightFor, preview, onlyClose = false }) {
  const list = t.kind === 'passage' ? t.sentences : t.prompts;
  const out = [];
  for (let i = 0; i < list.length; i += 1) {
    const text = given[i] || '';
    if (!text.trim()) {
      out.push({ index: i, bn: list[i].bn, en: list[i].en || null, given: '', verdict: 'missing', model: list[i].accept[0], alternatives: list[i].accept.slice(1, 4), mistakes: [], tips: [] });
      continue;
    }
    let mistakes = null;
    const r = await paragraphs.judgeSentence(list[i], `${t.id}-${i}`, i, text, { record: record && ((a) => { mistakes = a; }), recordRight: recordRightFor, preview });
    // In a whole passage a sentence far from every accepted answer may simply be said another way.
    if (mistakes && (!onlyClose || r.verdict === 'close')) await record(mistakes);
    out.push({ ...r, alternatives: r.alternatives.slice(0, 4), bn: list[i].bn, en: list[i].en || null, given: text });
  }
  return out;
}

const per100 = (errors, words) => (words ? Math.round((errors / words) * 1000) / 10 : 0);

/** A report worth moving on from: the parts are there, most points used, few certain mistakes. */
function isGood(check) {
  const used = check.points.filter((p) => p.ok).length;
  const parts = check.checks.filter((c) => c.id !== 'length').every((c) => c.ok);
  return parts && used / check.points.length >= 0.8 && per100(check.errors.length, check.words) <= 4;
}

/** The result by skill: a practice estimate, not marks. `level`: good | fair | weak. */
function skillTable(t, check, ms) {
  const rows = [];
  const row = (id, done, total, level) => rows.push({ id, done, total, level });
  const share = (a, b) => (a === b ? 'good' : a / b >= 0.6 ? 'fair' : 'weak');
  const structure = check.checks.filter((c) => c.id !== 'length');
  if (structure.length) row('structure', structure.filter((c) => c.ok).length, structure.length, share(structure.filter((c) => c.ok).length, structure.length));
  const used = check.points.filter((p) => p.ok).length;
  row('points', used, check.points.length, share(used, check.points.length));
  if (check.w5h1.length) row('w5h1', check.w5h1.filter((w) => w.ok).length, check.w5h1.length, share(check.w5h1.filter((w) => w.ok).length, check.w5h1.length));
  if (t.words) row('length', check.words, t.words.max, check.checks.some((c) => c.id === 'length' && !c.ok) ? 'weak' : 'good');
  const rate = per100(check.errors.length, check.words);
  row('language', check.errors.length, null, rate <= 2 ? 'good' : rate <= 6 ? 'fair' : 'weak');
  if (t.minutes && ms) {
    const minutes = Math.max(1, Math.round(ms / 60_000));
    row('time', minutes, t.minutes, minutes <= t.minutes ? 'good' : minutes <= t.minutes * 1.5 ? 'fair' : 'weak');
  }
  return rows;
}

async function submit({ id, answers, help, ms }, { userId = null, preview = false, now = new Date() } = {}) {
  const t = find(id);
  const record = userId ? (analysis) => recordLearning(userId, analysis, now, preview) : null;
  const recordRightFor = userId ? (concept, item) => recordRight(userId, concept, item, now) : null;
  const passage = t.kind === 'passage';
  const text = passage || !['sentences', 'structure'].includes(t.kind)
    ? String(answers.text || '').trim()
    : t.kind === 'sentences' ? (answers.items || []).map((x) => x.trim()).filter(Boolean).join('\n') : [answers.headline, `${answers.dateline || ''}: ${answers.lead || ''}`].join('\n').trim();
  if (!/[A-Za-z]{2}/.test(text)) throw AppError.badRequest('WRITING_EMPTY', 'Write something first');

  let result;
  let done;
  let total;
  let good;
  let errors;
  if (passage || t.kind === 'sentences') {
    let given = answers.items || [];
    let extra = [];
    if (passage) {
      const mine = splitSentences(text);
      const map = alignSentences(mine, t.sentences);
      given = map.map((j) => (j === null ? '' : mine[j]));
      extra = mine.filter((_, j) => !map.includes(j));
    }
    const sentences = await checkSentences(t, given, { record, recordRightFor, preview, onlyClose: passage });
    done = sentences.filter(DONE).length;
    total = sentences.length;
    good = done / total >= 0.8;
    errors = analyzeRules({ text }).errors;
    result = { sentences, extra, words: countWords(text) };
  } else {
    const check = t.kind === 'structure' ? checkStructure(t, answers) : checkReport(t, text);
    errors = check.errors;
    done = check.points.filter((p) => p.ok).length;
    total = check.points.length;
    good = isGood(check);
    if (record) await record({ original: text, errors });
    const concepts = [...new Set(errors.map((e) => e.concept).filter(Boolean))];
    result = {
      ...check,
      points: check.points.map((p) => ({ ...p, bn: t.points[p.index].bn, en: t.points[p.index].en })),
      skills: skillTable(t, check, ms),
      lessons: lessonsOf(concepts, preview),
    };
  }

  let submissionId = null;
  let seenModel = false;
  if (userId) {
    const [state, earlier] = await Promise.all([
      EnglishWriting.findOne({ user_id: userId, task_id: id }).lean(),
      EnglishSubmission.findOne({ user_id: userId, task_id: id }, { _id: 1 }).sort({ created_at: -1, _id: -1 }).lean(),
    ]);
    seenModel = Boolean(state?.seen_model);
    const analysis = analyzeRules({ text });
    const doc = await EnglishSubmission.create({
      user_id: userId,
      mode: 'task',
      task: t.title.en,
      text,
      analysis: { ...analysis, errors, corrected: result.corrected || analysis.corrected, verdict: errors.length ? 'errors' : 'unchecked' },
      source: 'rules',
      reason: 'basic_first',
      concepts: [...new Set(errors.map((e) => e.concept).filter(Boolean))],
      error_count: errors.filter((e) => e.severity === 'error').length,
      words: countWords(text),
      task_id: id,
      stage: t.stage || null,
      help: t.stage === 5 ? help : null,
      check: passage || t.kind === 'sentences'
        ? { done, total, verdicts: result.sentences.map((s) => (s.maybe ? 'maybe' : s.verdict)) }
        : { done, total, checks: result.checks.map((c) => ({ id: c.id, ok: c.ok })), points: result.points.map((p) => p.ok) },
      good,
      seen_model: seenModel,
      writing_ms: ms || null,
      previous: earlier ? String(earlier._id) : null,
      created_at: now,
    });
    submissionId = String(doc._id);
    const percent = Math.round((done / total) * 100);
    await EnglishWriting.updateOne({ user_id: userId, task_id: id }, {
      // Handing in shows the model, so a later try at the same task counts as "after seeing the model".
      $set: { draft: null, seen_model: true, last: { at: now, done, total, good, words: result.words, help: t.stage === 5 ? help : null } },
      $inc: { attempts: 1 },
      $max: { best: percent },
    }, { upsert: true });
  }
  return {
    id,
    kind: t.kind,
    recorded: Boolean(userId),
    submissionId,
    done,
    total,
    good,
    seenModel,
    result,
    model: modelOf(t),
    suggestedHelp: t.stage === 5 ? await suggestedHelp(userId) : null,
  };
}

/** Merge the browser's paragraph progress into the account: the later results win, the best score is kept. */
async function mergeParagraphProgress(userId, incoming) {
  const docs = await EnglishWriting.find({ user_id: userId, progress: { $ne: null } }, { task_id: 1, progress: 1 }).lean();
  const all = Object.fromEntries(docs.map((d) => [d.task_id, d.progress]));
  const ops = [];
  for (const [id, mine] of Object.entries(incoming)) {
    const old = all[id];
    const newer = !old || new Date(mine.at) >= new Date(old.at) ? mine : old;
    const best = [mine.best, old?.best].filter((x) => x !== null && x !== undefined);
    const merged = { ...newer, best: best.length ? Math.max(...best) : null };
    if (JSON.stringify(merged) === JSON.stringify(old)) continue;
    all[id] = merged;
    ops.push({ updateOne: { filter: { user_id: userId, task_id: id }, update: { $set: { progress: merged } }, upsert: true } });
  }
  if (ops.length) await EnglishWriting.bulkWrite(ops, { ordered: false });
  return { paragraphs: all };
}

module.exports = { listTasks, getTask, giveUp, saveDraft, submit, mergeParagraphProgress, helpFor, splitSentences, alignSentences, TASKS, STAGES };
