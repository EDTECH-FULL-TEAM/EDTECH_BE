'use strict';

/**
 * WBPSC Clerkship Part-I model papers (db/model_papers/wbpsc_clerkship.js): fifteen fixed
 * 100-question papers at three levels (easy, exam level, hard) in the official pattern. A start is an ordinary timed MockSession
 * in printed order, with official marking, so the existing test page, results, analysis,
 * mistake book and peer standing all work. Every question keeps its own subject
 * (English, GS, Arithmetic); config.subject is FULL_PAPER and config.model_paper names
 * the paper, so ranks compare only students who took the same paper.
 */

const catalog = require('../../db/seed/catalog');
const def = require('../../db/model_papers/wbpsc_clerkship');
const frozen = require('../../db/model_papers/wbpsc_clerkship.papers.json');
const { Question, MockSession } = require('../models');
const AppError = require('../utils/AppError');
const { PUBLIC_QUESTION_FIELDS, compactLocalized } = require('./presenters');
const { resolveMarking } = require('./markingScheme');
const mock = require('./mock.service');

const FULL_PAPER = 'full_paper';
const AVAILABILITY_TTL_MS = 10 * 60_000;

// Papers 1–5 were built before levels existed; they are all exam level.
const papers = frozen.papers.map((p, i) => ({ ...p, number: i + 1, level: p.level ?? 'standard' }));
const byCode = new Map(papers.map((p) => [p.code, p]));

/** Topic names of every subject in the paper, for the test page and the report. */
function topicNames() {
  const cat = catalog.find((c) => c.code === def.category);
  const out = {};
  for (const s of cat?.subjects ?? []) {
    if (!def.sections.some((x) => x.subject === s.code)) continue;
    for (const t of s.topics) out[t.code] ??= compactLocalized(t.name);
  }
  return out;
}

// A paper is offered only while all its questions are published (a retired question would
// leave a gap). Checked at most every ten minutes.
let availability = { at: 0, missing: new Map() };
async function missingByPaper() {
  if (Date.now() - availability.at < AVAILABILITY_TTL_MS) return availability.missing;
  const codes = papers.flatMap((p) => p.questions.map((q) => q.code));
  const live = new Set((await Question.find({ code: { $in: codes }, status: 'PUBLISHED' }).select('code').lean()).map((q) => q.code));
  const missing = new Map(papers.map((p) => [p.code, p.questions.filter((q) => !live.has(q.code)).length]));
  availability = { at: Date.now(), missing };
  return missing;
}

function presentPaper(p, { missing = 0, attempts = [] } = {}) {
  const best = attempts.reduce((b, a) => (b == null || a.score > b.score ? a : b), null);
  return {
    code: p.code,
    number: p.number,
    title: def.title(p.number),
    level: p.level,
    levelName: def.levels[p.level].name,
    exam: def.exam,
    questionCount: p.questions.length,
    minutes: def.minutes,
    marking: def.marking,
    sections: def.sections.map((s) => ({ subject: s.subject, name: s.name, count: p.questions.filter((q) => q.subject === s.subject).length })),
    available: missing === 0,
    attempts: attempts.length,
    best: best && { score: best.score, maxScore: best.maxScore, submittedAt: best.submittedAt, sessionId: best.sessionId },
  };
}

/** The papers, with the student's own attempts when signed in. */
async function listPapers(userId = null) {
  const missing = await missingByPaper();
  const mine = userId
    ? await MockSession.find({ user_id: userId, status: 'SUBMITTED', 'config.model_paper': { $in: papers.map((p) => p.code) } })
      .select('config.model_paper result.score result.max_score submitted_at')
      .lean()
    : [];
  const attemptsOf = (code) => mine
    .filter((s) => s.config.model_paper === code)
    .map((s) => ({ score: s.result?.score ?? 0, maxScore: s.result?.max_score ?? 0, submittedAt: s.submitted_at, sessionId: String(s._id) }));
  return {
    exam: def.exam,
    levels: Object.entries(def.levels).map(([code, l]) => ({ code, name: l.name })),
    pattern: { minutes: def.minutes, marking: def.marking, sections: def.sections.map((s) => ({ subject: s.subject, name: s.name, count: s.count })) },
    papers: papers.map((p) => presentPaper(p, { missing: missing.get(p.code) ?? 0, attempts: attemptsOf(p.code) })),
  };
}

/** Starts a timed attempt at one paper: printed order, 90 minutes, +1 / −0.25. */
async function startPaper(userId, code, { language = 'en' } = {}) {
  const paper = byCode.get(code);
  if (!paper) throw AppError.notFound('MODEL_PAPER_NOT_FOUND', `No model paper ${code}`);

  const docs = await Question.find({ code: { $in: paper.questions.map((q) => q.code) }, status: 'PUBLISHED' })
    .select(`${PUBLIC_QUESTION_FIELDS} +correct_option_id`)
    .lean();
  const byQ = new Map(docs.map((d) => [d.code, d]));
  const ordered = paper.questions.map((q) => byQ.get(q.code)).filter(Boolean);
  if (ordered.length !== paper.questions.length) {
    availability.at = 0;
    throw new AppError(503, 'MODEL_PAPER_INCOMPLETE', 'This paper is being updated. Please try another paper.');
  }

  // Every section of this exam has the same official marks (1, −0.25); English stands for them.
  const marking = resolveMarking({ category: def.category, subject: def.sections[0].subject, examCode: def.exam });
  const now = new Date();
  const expiresAt = new Date(now.getTime() + def.minutes * 60_000);
  const sessionId = new MockSession()._id;
  const session = await MockSession.create({
    _id: sessionId,
    user_id: userId,
    config: {
      category: def.category,
      subject: FULL_PAPER,
      topic_ids: [...new Set(ordered.map((q) => q.topic))],
      language,
      question_count: ordered.length,
      time_limit_min: def.minutes,
      per_question_timer: false,
      per_question_limit_sec: null,
      // Like the real exam: the clock does not stop. A reload resumes the same attempt.
      allow_pause: false,
      marking: { positive: marking.positive, negative: marking.negative, basis: marking.basis, exam_code: marking.examCode, source_url: marking.sourceUrl },
      question_aliases: true,
      model_paper: paper.code,
    },
    questions: ordered.map((q, i) => ({ qid: q._id, seq: i + 1, subject: q.subject, topic: q.topic, difficulty: q.difficulty })),
    answer_key: Object.fromEntries(ordered.map((q) => [String(q._id), q.correct_option_id])),
    started_at: now,
    expires_at: expiresAt,
  });

  return {
    sessionId: String(session._id),
    status: session.status,
    config: mock.presentConfig(session.toObject().config),
    paper: presentPaper(paper),
    topicNames: topicNames(),
    startedAt: now,
    expiresAt,
    questions: ordered.map((q, i) => mock.presentLiveQuestion(session, q, i + 1)),
  };
}

module.exports = { listPapers, startPaper, topicNames, FULL_PAPER, papers, _resetAvailability: () => { availability = { at: 0, missing: new Map() }; } };
