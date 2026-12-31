'use strict';

/**
 * GET /roadmap/:examCode: the study order of an exam (db/roadmaps/) with this student's own
 * progress on it. Signed out, the same page comes back without progress.
 *
 * Nothing is measured here a second time: chapter stages come from mastery.service, revision
 * from review.service, papers from modelPapers.service. Today's Study takes its next chapter
 * from the same rules (roadmap.logic nextChapters).
 */

const ROADMAPS = require('../../db/roadmaps');
const catalog = require('../../db/seed/catalog');
const MODEL_PAPERS = require('../../db/model_papers');
const { loadLessons } = require('../../db/lessons');
const { MockSession } = require('../models');
const AppError = require('../utils/AppError');
const { compactLocalized } = require('./presenters');
const { chapterMastery, bankCounts } = require('./mastery.service');
const { listPapers } = require('./modelPapers.service');
const review = require('./review.service');
const logic = require('./roadmap.logic');

const ATTEMPTS_READ = 12;
const WEAK_SHOWN = 5;

let lessonKeys = null;
const lessons = () => (lessonKeys ??= new Set(loadLessons().map(({ lesson }) => `${lesson.subject}.${lesson.topic}`)));

const roadmapOf = (examCode) => ROADMAPS[examCode] ?? null;

/** This student's submitted papers of one set, newest first. */
async function attemptsOf(userId, papers) {
  const level = new Map(papers.map((p) => [p.code, p.level]));
  const sessions = await MockSession.find({ user_id: userId, status: 'SUBMITTED', 'config.model_paper': { $in: [...level.keys()] } })
    .sort({ submitted_at: -1 })
    .limit(ATTEMPTS_READ)
    .select('config.model_paper config.marking submitted_at result.score result.max_score result.per_question questions.seq questions.subject questions.topic')
    .lean();
  return sessions.map((s) => {
    const asked = new Map(s.questions.map((q) => [q.seq, q]));
    const rows = (s.result?.per_question ?? []).filter((p) => asked.has(p.seq)).map((p) => ({ subject: asked.get(p.seq).subject, topic: asked.get(p.seq).topic, outcome: p.outcome }));
    return {
      code: s.config.model_paper,
      level: level.get(s.config.model_paper),
      score: s.result?.score ?? 0,
      maxScore: s.result?.max_score ?? 0,
      answered: rows.filter((r) => r.outcome === 'CORRECT' || r.outcome === 'INCORRECT').length,
      total: rows.length,
      at: s.submitted_at,
      sessionId: String(s._id),
      marking: s.config.marking,
      rows,
    };
  });
}

async function getRoadmap(userId, examCode, { tz = 330 } = {}) {
  const roadmap = roadmapOf(examCode);
  if (!roadmap) throw AppError.notFound('ROADMAP_NOT_FOUND', `No roadmap for ${examCode}`);
  const category = catalog.find((c) => c.exams.some((e) => e.code === examCode));
  const exam = category.exams.find((e) => e.code === examCode);
  const names = new Map(category.subjects.flatMap((s) => s.topics.map((t) => [`${s.code}.${t.code}`, { name: compactLocalized(t.name), subjectName: compactLocalized(s.name) }])));

  const [mastery, bank, due, sets] = await Promise.all([
    userId ? chapterMastery(userId) : new Map(),
    bankCounts(),
    userId ? review.summary(userId, { tz }) : null,
    Promise.all(roadmap.papers.map(async (p) => {
      const list = await listPapers(userId, { exam: p.set });
      return { p, list, attempts: userId ? await attemptsOf(userId, list.papers) : [] };
    })),
  ]);
  const stageOf = (key) => mastery.get(key)?.stage ?? 'not_started';

  const chapter = (key) => {
    const [subject, topic] = key.split('.');
    const m = mastery.get(key);
    const stage = stageOf(key);
    return {
      key,
      subject,
      topic,
      ...names.get(key),
      // GK chapters are read on their own page.
      hasLesson: lessons().has(key) || subject === 'gs',
      questionCount: bank.get(key)?.n ?? 0,
      stage,
      ready: logic.isReady(stage),
      answers: m?.evidence.answers ?? 0,
      accuracy: m?.accuracy ?? null,
    };
  };
  const phase = (p) => {
    const chapters = p.chapters.map(chapter);
    return { id: p.id, name: p.name, note: p.note, ready: chapters.filter((c) => c.ready).length, chapters };
  };
  const next = logic.nextChapters(roadmap, stageOf);
  // Only what the student has really answered can be weak.
  const weak = logic.chaptersOf(roadmap)
    .map(chapter)
    .filter((c) => mastery.get(c.key)?.needsWork)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, WEAK_SHOWN);

  const stages = new Map(exam.stages.map((s) => [s.sections?.[0]?.subject, s]));
  return {
    exam: { code: examCode, name: compactLocalized(exam.name), category: category.code, categoryName: compactLocalized(category.name) },
    signedIn: Boolean(userId),
    phases: roadmap.phases.map(phase),
    daily: roadmap.daily ? phase(roadmap.daily) : null,
    next: { main: next.main && chapter(next.main), daily: next.daily && chapter(next.daily) },
    weak,
    revisionDue: due?.dueToday ?? 0,
    papers: sets.map(({ p, list, attempts }) => {
      const def = MODEL_PAPERS.find((e) => (e.def.set ?? e.def.exam) === p.set).def;
      const before = logic.beforeFirstPaper(roadmap, p, stageOf);
      const advice = logic.paperAdvice({ papers: list.papers, attempts, before });
      const paper = list.papers.find((x) => x.code === advice.paper) ?? null;
      const readiness = logic.readinessOf({ sections: def.sections, attempts });
      // The board's own words on minimum marks (db/seed/exams.js).
      const official = def.sections.map((s) => stages.get(s.subject)).find(Boolean);
      return {
        set: p.set,
        name: def.name,
        minutes: def.minutes,
        questionCount: def.sections.reduce((a, s) => a + s.count, 0),
        count: list.papers.length,
        levels: list.levels.map((l) => ({ ...l, count: list.papers.filter((x) => x.level === l.code).length, taken: list.papers.filter((x) => x.level === l.code && x.attempts > 0).length })),
        before,
        advice: { ...advice, paper: paper && { code: paper.code, title: paper.title, levelName: paper.levelName } },
        readiness: readiness && { ...readiness, weak: readiness.weak.map((u) => ({ ...u, ...names.get(u.key), subject: u.key.split('.')[0], topic: u.key.split('.')[1] })) },
        recent: attempts.slice(0, 5).map(({ rows: _rows, marking: _marking, ...a }) => a),
        officialNote: official?.note ? compactLocalized(official.note) : null,
        sourceUrl: exam.source_url ?? null,
      };
    }),
    rules: logic.RULES,
  };
}

module.exports = { getRoadmap, roadmapOf };
