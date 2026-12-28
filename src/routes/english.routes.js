'use strict';

const { Router } = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const { isAdminRequest } = require('../middleware/admin');
const config = require('../config');
const content = require('../services/english/content');
const progress = require('../services/english/progress.service');
const quiz = require('../services/english/quiz.service');
const attempts = require('../services/english/attempt.service');
const games = require('../services/english/games.service');
const { GAME_IDS } = require('../services/english/games.logic');
const pos = require('../services/english/pos.service');
const mistakes = require('../services/english/mistake.service');
const writing = require('../services/english/write.service');
const spoken = require('../services/english/spoken.service');
const paragraphs = require('../services/english/paragraph.service');
const writingPath = require('../services/english/writing.service');
const todayService = require('../services/english/today.service');
const reading = require('../services/english/reading.service');
const { readiness } = require('../services/english/readiness.service');
const { MODES: WRITE_MODES, MAX_CHARS } = require('../services/english/ai/schema');
const { englishQuizLimiter, englishCheckLimiter, englishWriteLimiter } = require('../middleware/rateLimiters');
const AppError = require('../utils/AppError');

/**
 * English module (docs/ENGLISH_LEARNING_ROADMAP.md §7.2). Reading is open to everyone and nothing is locked;
 * progress is kept for signed-in students (guests keep it in the browser). Drafts are shown when
 * config.english.showDrafts is on, or to an admin with ?preview=1.
 */
const router = Router();

const chapterId = z.string().regex(/^L[0-6]-\d{2}$/);
const partId = z.string().regex(/^L[0-6]-\d{2}-p\d{2}$/);
const previewQuery = z.object({ preview: z.enum(['0', '1']).optional() });
const POS_LABELS = Object.keys(pos.LABELS);
const itemId = z.string().regex(/^(?:L[0-6]-\d{2}-p\d{2}-[qxtr]\d{2}|R-\d{2}-q\d|G-(?:V-[a-z]{2,20}|[TS]\d{2}-\d{1,2}|P-\d{3}-(?:[nmr]\d{1,2}|a-[a-z]{1,4}|b)|[WXY]-\d{2}))$/); // a lesson's questions (written q; made from its sentences x, t, r) and the games' own
const quizToken = z.string().min(10).max(4096);
const conceptId = z.string().regex(/^[a-z0-9_]+(\.[a-z0-9_]+)*$/).max(80);
/** One answer; which field is used depends on the item type (services/english/grading.js). */
const itemResponse = z.object({
  choice: z.number().int().min(0).max(20).optional(),
  text: z.string().max(500).optional(),
  segment: z.number().int().min(0).max(50).optional(),
  words: z.array(z.string().max(80)).max(40).optional(),
  texts: z.array(z.string().max(80)).max(4).optional(),
  label: z.enum(POS_LABELS).optional(), // Parts of Speech Detective: one word, tapped words, a label for every word or line
  picks: z.array(z.number().int().min(0).max(30)).max(20).optional(),
  labels: z.array(z.enum(POS_LABELS).nullable()).max(20).optional(),
}).optional();

async function previewOf(req) {
  if (config.english.showDrafts) return true;
  return req.valid.query?.preview === '1' && (await isAdminRequest(req));
}

function cacheFor(res, preview) {
  res.set('Cache-Control', preview ? 'private, no-store' : 'public, max-age=300, stale-while-revalidate=900');
}

// English home "today": sentence of the day for everyone; revision due, weak topics, mistakes, week for students.
router.get('/today', optionalAuth, validate({ query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await todayService.today(req.user?.id || null, { preview }) });
});

/** Why topics stay weak and an estimate for the exam's English paper, each with its evidence (improvement plan §8). */
router.get('/readiness', requireAuth, validate({ query: previewQuery.extend({ exam: z.enum(['police', 'clerkship', 'misc']).optional() }) }), async (req, res) => {
  const preview = await previewOf(req);
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await readiness(req.user.id, { exam: req.valid.query.exam || null, preview }) });
});

router.get('/course', validate({ query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  cacheFor(res, preview);
  res.json({ success: true, data: content.getCourse({ preview }) });
});

router.get('/chapters/:id', validate({ params: z.object({ id: chapterId }), query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  const data = content.getChapter(req.valid.params.id, { preview });
  if (!data) throw AppError.notFound('CHAPTER_NOT_FOUND', 'Chapter not found');
  cacheFor(res, preview);
  res.json({ success: true, data });
});

router.get('/parts/:id', validate({ params: z.object({ id: partId }), query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  const data = content.getPart(req.valid.params.id, { preview });
  if (!data) throw AppError.notFound('PART_NOT_FOUND', 'This lesson is not available yet');
  cacheFor(res, preview);
  res.json({ success: true, data });
});

router.get('/progress', requireAuth, validate({ query: previewQuery }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.getProgress(req.user.id, { preview: await previewOf(req) }) });
});

router.put('/progress', requireAuth, validate({
  query: previewQuery,
  body: z.object({
    parts: z.array(z.object({
      id: partId,
      completed: z.boolean().optional(),
      completedAt: z.iso.datetime().optional(),
      bookmarked: z.boolean().optional(),
      seen: z.boolean().optional(),
    })).max(700).default([]),
    last: partId.optional(),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.saveProgress(req.user.id, req.valid.body, { preview: await previewOf(req) }) });
});

// ---- Part quiz (Mock A). Open to guests; for a signed-in student the attempt, concept states and mistakes are stored.

router.post('/quiz/part', englishQuizLimiter, validate({
  query: previewQuery,
  body: z.object({
    partId,
    mode: z.enum(quiz.MODES).default('practice'),
    size: z.number().int().min(quiz.SIZE.min).max(quiz.SIZE.max).optional(),
    exclude: z.array(itemId).max(200).default([]),
    studied: z.array(partId).max(700).default([]), // a guest's finished lessons; for a student the server knows them
    recall: z.boolean().default(false), // the 3 questions right after a lesson
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await quiz.createPartQuiz(req.valid.body, { preview: await previewOf(req), userId: req.user?.id || null }) });
});

router.post('/quiz/chapter', englishQuizLimiter, validate({
  query: previewQuery,
  body: z.object({
    chapterId,
    mode: z.enum(quiz.MODES).default('test'),
    studied: z.array(partId).max(700).default([]),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await quiz.createChapterQuiz(req.valid.body, { preview: await previewOf(req), userId: req.user?.id || null }) });
});

router.post('/mock/revision', requireAuth, englishQuizLimiter, validate({
  query: previewQuery,
  body: z.object({
    mode: z.enum(quiz.MODES).default('test'),
    size: z.number().int().min(quiz.REVISION_SIZE.min).max(quiz.REVISION_SIZE.max).optional(),
    chapterId: chapterId.optional(),
    partId: partId.optional(),
    concepts: z.array(conceptId).max(20).optional(),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await quiz.createRevisionQuiz(req.valid.body, { userId: req.user.id, preview: await previewOf(req) }) });
});

// ---- Learning games: a round is a practice quiz (checked and submitted below), open to guests.

router.get('/games', optionalAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await games.listGames(req.user?.id || null) });
});

router.post('/games/:id/start', optionalAuth, englishQuizLimiter, validate({
  query: previewQuery,
  params: z.object({ id: z.enum(GAME_IDS) }),
  body: z.object({
    exclude: z.array(itemId).max(300).default([]),
    // Parts of Speech Detective only; everything left out is chosen from the student's own results.
    parts: z.array(z.enum(pos.PARTS)).max(pos.PARTS.length).optional(),
    level: z.number().int().min(1).max(4).optional(),
    mode: z.enum(pos.MODES).optional(),
    focus: z.enum(pos.FOCUS).optional(),
    timed: z.boolean().optional(),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await games.startGame(req.valid.params.id, req.valid.body, { userId: req.user?.id || null, preview: await previewOf(req) }) });
});

/** Parts of Speech Detective: what this student knows, mixes up and is due to revise (an empty start for a guest). */
router.get('/games/pos/profile', optionalAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await pos.overview(req.user?.id || null) });
});

// ---- Timed reading passages, open to guests: a test, submitted below.

router.get('/reading', optionalAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await reading.listReading(req.user?.id || null) });
});

router.post('/reading/:id/start', englishQuizLimiter, validate({ params: z.object({ id: z.string().regex(/^R-\d{2}$/) }) }), (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: reading.startReading(req.valid.params.id) });
});

router.post('/quiz/check-item', englishCheckLimiter, validate({
  body: z.object({ quizToken, itemId, response: itemResponse }),
}), (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: quiz.checkItem(req.valid.body) });
});

router.post('/quiz/ai-check', requireAuth, englishWriteLimiter, validate({
  query: previewQuery,
  body: z.object({ quizToken, itemId, text: z.string().trim().min(2).max(500) }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await quiz.aiCheckItem(req.valid.body, { userId: req.user.id, preview: await previewOf(req) }) });
});

router.post('/quiz/submit', englishQuizLimiter, validate({
  query: previewQuery,
  body: z.object({
    quizToken,
    responses: z.array(z.object({ itemId, response: itemResponse })).max(quiz.MAX_ITEMS).default([]),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await quiz.submitQuiz(req.valid.body, { userId: req.user?.id || null, preview: await previewOf(req) }) });
});

router.get('/results', requireAuth, validate({ query: z.object({ limit: z.coerce.number().int().min(1).max(100).default(20) }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await attempts.listAttempts(req.user.id, { limit: req.valid.query.limit }) });
});

router.get('/results/:attemptId', requireAuth, validate({ params: z.object({ attemptId: z.string().max(64) }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await attempts.getAttempt(req.user.id, req.valid.params.attemptId) });
});

// ---- Mistake notebook (owner only).

router.get('/mistakes', requireAuth, validate({
  query: previewQuery.extend({
    status: z.enum(mistakes.STATUSES).default('open'),
    concept: conceptId.optional(),
    limit: z.coerce.number().int().min(1).max(200).default(100),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  const { status, concept, limit } = req.valid.query;
  res.json({ success: true, data: await mistakes.listMistakes(req.user.id, { status, concept, limit, preview: await previewOf(req) }) });
});

router.patch('/mistakes/:id', requireAuth, validate({
  params: z.object({ id: z.string().max(64) }),
  query: previewQuery,
  body: z.object({ resolved: z.boolean().optional(), note: z.string().max(mistakes.NOTE_MAX).optional() })
    .refine((b) => b.resolved !== undefined || b.note !== undefined, { message: 'Nothing to change' }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await mistakes.updateMistake(req.user.id, req.valid.params.id, req.valid.body, { preview: await previewOf(req) }) });
});

// ---- Sentence Builder (signed in: AI calls are counted per student and day; the rules check is the fallback).

router.post('/write/analyze', requireAuth, englishWriteLimiter, validate({
  query: previewQuery,
  body: z.object({
    mode: z.enum(WRITE_MODES).default('sentence'),
    text: z.string().trim().min(2).max(MAX_CHARS.paragraph),
    task: z.string().trim().max(1000).optional(),
    deep: z.boolean().optional(),
  }).refine((b) => b.text.length <= MAX_CHARS[b.mode], { message: 'Text is too long for this mode', path: ['text'] }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writing.analyzeWriting(req.user.id, req.valid.body, { preview: await previewOf(req) }) });
});

router.get('/write/history', requireAuth, validate({ query: z.object({ limit: z.coerce.number().int().min(1).max(100).default(20) }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writing.listSubmissions(req.user.id, { limit: req.valid.query.limit }) });
});

router.get('/write/stats', requireAuth, validate({ query: previewQuery }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writing.writingStats(req.user.id, { preview: await previewOf(req) }) });
});

router.get('/write/:id', requireAuth, validate({ params: z.object({ id: z.string().max(64) }), query: previewQuery }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writing.getSubmission(req.user.id, req.valid.params.id, { preview: await previewOf(req) }) });
});

// ---- Paragraph practice (Sentence Builder): read a Bengali paragraph, translate it sentence by sentence. Checked
// without AI, so it is open to guests; a signed-in student's mistakes go to the notebook and revision.

const paragraphId = z.string().regex(/^P-[EMHXT]\d{2}$/);

router.get('/paragraphs', (req, res) => {
  res.json({ success: true, data: paragraphs.listParagraphs() });
});

router.get('/paragraphs/:id', validate({ params: z.object({ id: paragraphId }) }), (req, res) => {
  res.json({ success: true, data: paragraphs.getParagraph(req.valid.params.id) });
});

router.get('/paragraphs/:id/model', validate({ params: z.object({ id: paragraphId }) }), (req, res) => {
  res.json({ success: true, data: paragraphs.modelParagraph(req.valid.params.id) });
});

router.post('/paragraphs/:id/check', englishCheckLimiter, validate({
  query: previewQuery,
  params: z.object({ id: paragraphId }),
  body: z.object({ index: z.number().int().min(0).max(40), text: z.string().max(500) }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  const preview = await previewOf(req);
  const userId = req.user?.id || null;
  const record = userId ? (analysis) => writing.recordLearning(userId, analysis, new Date(), preview) : null;
  const recordRight = userId ? (concept, item) => writing.recordRight(userId, concept, item, new Date()) : null;
  res.json({ success: true, data: await paragraphs.checkSentence(req.valid.params.id, req.valid.body.index, req.valid.body.text, { record, recordRight, preview }) });
});

// ---- Writing path: sentences → paragraph → report, and whole-passage translation. Checked without AI and open to
// guests; drafts, results and mistakes are kept for a signed-in student. The model answer is sent only after the
// student hands the work in or gives up.

const writingTaskId = z.string().regex(/^(?:W[1-7]-\d{2}|P-[EMHXT]\d{2}|X-[CMP]\d-\d[ab]?)$/);
const writingAnswers = z.object({
  text: z.string().max(5000).optional(),
  items: z.array(z.string().max(500)).max(20).optional(),
  headline: z.string().max(300).optional(),
  dateline: z.string().max(200).optional(),
  lead: z.string().max(1000).optional(),
});
const writingBody = { answers: writingAnswers, help: z.number().int().min(1).max(4).default(1), ms: z.number().int().min(0).max(86_400_000).default(0) };

router.get('/writing/tasks', optionalAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.listTasks(req.user?.id || null) });
});

router.get('/writing/tasks/:id', optionalAuth, validate({ params: z.object({ id: writingTaskId }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.getTask(req.valid.params.id, req.user?.id || null) });
});

router.get('/writing/papers/:id', optionalAuth, validate({ params: z.object({ id: z.string().regex(/^X-[CMP]\d$/) }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.getPaper(req.valid.params.id, req.user?.id || null) });
});

router.post('/writing/tasks/:id/give-up', optionalAuth, englishCheckLimiter, validate({ params: z.object({ id: writingTaskId }) }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.giveUp(req.valid.params.id, req.user?.id || null) });
});

router.put('/writing/drafts/:id', requireAuth, validate({
  params: z.object({ id: writingTaskId }),
  body: z.object({ ...writingBody, at: z.iso.datetime().optional() }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.saveDraft(req.user.id, req.valid.params.id, req.valid.body) });
});

router.post('/writing/submit', optionalAuth, englishCheckLimiter, validate({
  query: previewQuery,
  body: z.object({ id: writingTaskId, ...writingBody, before: writingAnswers.pick({ text: true, headline: true }).optional() }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.submit(req.valid.body, { userId: req.user?.id || null, preview: await previewOf(req) }) });
});

/** Sentence-by-sentence paragraph progress: the browser's copy is merged into the account and the result returned. */
router.put('/writing/paragraph-progress', requireAuth, validate({
  body: z.object({
    paragraphs: z.record(paragraphId, z.object({
      results: z.record(z.string().regex(/^\d{1,2}$/), z.object({ first: z.enum(['correct', 'close', 'wrong', 'shown']), right: z.boolean() })),
      best: z.number().int().min(0).max(40).nullable().default(null),
      total: z.number().int().min(0).max(40),
      at: z.iso.datetime(),
    })).default({}),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await writingPath.mergeParagraphProgress(req.user.id, req.valid.body.paragraphs) });
});

// ---- Spoken English (reading and practice open to everyone; progress for signed-in students).

const spokenId = z.string().regex(/^S[1-4]-\d{2}$/);

router.get('/spoken', validate({ query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  cacheFor(res, preview);
  res.json({ success: true, data: spoken.getSpokenCourse({ preview }) });
});

router.get('/spoken/progress', requireAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await spoken.getSpokenProgress(req.user.id) });
});

router.put('/spoken/progress', requireAuth, validate({
  body: z.object({
    lessons: z.array(z.object({ id: spokenId, done: z.boolean().optional(), match: z.number().min(0).max(100).optional() })).max(50).default([]),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await spoken.saveSpokenProgress(req.user.id, req.valid.body) });
});

router.post('/spoken/check', englishCheckLimiter, validate({
  query: previewQuery,
  body: z.object({ id: z.string().regex(/^S[1-4]-\d{2}-t\d{2}$/), text: z.string().max(500) }),
}), async (req, res) => {
  const data = spoken.checkSpokenPractice(req.valid.body, { preview: await previewOf(req) });
  if (!data) throw AppError.notFound('PRACTICE_NOT_FOUND', 'This practice is not available');
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data });
});

router.get('/spoken/:id', validate({ params: z.object({ id: spokenId }), query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  const data = spoken.getSpokenModule(req.valid.params.id, { preview });
  if (!data) throw AppError.notFound('SPOKEN_NOT_FOUND', 'This lesson is not available yet');
  cacheFor(res, preview);
  res.json({ success: true, data });
});

module.exports = router;
