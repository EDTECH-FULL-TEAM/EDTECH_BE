'use strict';

/**
 * The rules of the exam roadmap (db/roadmaps/), without any database:
 *   - which chapter comes next, on the main road and on the daily track
 *   - which model paper to take next, and when
 *   - what the last papers say about readiness, section by section
 *
 * All limits below are our own advice. None of them is a pass mark or a cut-off: the only
 * official minimum marks are the ones a paper's own section carries (`minimum`).
 */

const DAY = 86_400_000;

const RULES = Object.freeze({
  EVERY_DAYS: 7, // one full paper a week
  EASY_ENOUGH: 50, // % on an easy paper before exam-level papers
  STEADY_PAPERS: 3, // exam-level papers looked at before the hard ones
  STEADY_FROM: 60, // each of them at least this %
  STEADY_SPREAD: 10, // and no further apart than this
  COUNTED_FROM: 0.25, // a paper with fewer questions answered than this says nothing
  LAST_PAPERS: 3, // papers averaged for readiness
  UNIT_QUESTIONS: 4, // questions of a chapter needed before it is called weak
  UNIT_WEAK_BELOW: 60,
});

/** A chapter is far enough to move on; revision and weak-topic practice keep it alive. */
const READY = new Set(['developing', 'strong', 'mastered']);
const isReady = (stage) => READY.has(stage);

const chaptersOf = (roadmap) => [...roadmap.phases, ...(roadmap.daily ? [roadmap.daily] : [])].flatMap((p) => p.chapters);

/**
 * The next chapter of the phases and of the daily track.
 * @param {(key: string) => string} stageOf 'quant.percentage' -> mastery stage
 * @param {{ later?: Set<string>, skip?: Set<string> }} opts later: only when nothing else is left; skip: never
 */
function nextChapters(roadmap, stageOf, { later = new Set(), skip = new Set() } = {}) {
  const pick = (chapters) => {
    const open = chapters.filter((k) => !skip.has(k) && !isReady(stageOf(k)));
    return open.find((k) => !later.has(k)) ?? open[0] ?? null;
  };
  return { main: pick(roadmap.phases.flatMap((p) => p.chapters)), daily: roadmap.daily ? pick(roadmap.daily.chapters) : null };
}

/** How far the student is with the chapters to finish before the first paper of a set. */
function beforeFirstPaper(roadmap, paperSet, stageOf) {
  const all = [...roadmap.phases, ...(roadmap.daily ? [roadmap.daily] : [])];
  const chapters = all.filter((p) => paperSet.after.includes(p.id)).flatMap((p) => p.chapters);
  return { ready: chapters.filter((k) => isReady(stageOf(k))).length, needed: Math.ceil(chapters.length * paperSet.share), phases: paperSet.after };
}

const pctOf = (a) => (a.maxScore ? Math.round((a.score / a.maxScore) * 100) : 0);

/**
 * Which paper next, and when.
 * @param {{ code: string, level: string, available: boolean }[]} papers in printed order
 * @param {{ code: string, level: string, score: number, maxScore: number, answered: number, total: number, at: Date }[]} attempts newest first
 */
function paperAdvice({ papers, attempts, before, now = new Date() }) {
  const taken = new Set(attempts.map((a) => a.code));
  const counted = attempts.filter((a) => a.answered >= a.total * RULES.COUNTED_FROM);
  const last = counted[0] ?? null;
  const exam = counted.filter((a) => a.level === 'standard').slice(0, RULES.STEADY_PAPERS).map(pctOf);
  const steady = exam.length === RULES.STEADY_PAPERS && Math.min(...exam) >= RULES.STEADY_FROM && Math.max(...exam) - Math.min(...exam) <= RULES.STEADY_SPREAD;

  let level = 'easy';
  let reason = 'first';
  if (steady) { level = 'hard'; reason = 'steady'; }
  else if (exam.length || last?.level === 'hard') { level = 'standard'; reason = 'weekly'; }
  else if (last && pctOf(last) >= RULES.EASY_ENOUGH) { level = 'standard'; reason = 'easy_done'; }
  else if (last) reason = 'easy_again';

  const open = papers.filter((p) => p.available && p.level === level);
  // Every paper of the level taken: the one taken longest ago comes round again.
  const oldest = () => [...open].sort((a, b) => attempts.findIndex((x) => x.code === b.code) - attempts.findIndex((x) => x.code === a.code))[0];
  const paper = open.find((p) => !taken.has(p.code)) ?? oldest() ?? null;

  let when = 'now';
  let inDays = 0;
  if (!last && before.ready < before.needed) when = 'after_chapters';
  else if (last) {
    inDays = Math.max(0, Math.ceil(RULES.EVERY_DAYS - (now - new Date(last.at)) / DAY));
    if (inDays > 0) when = 'in_days';
  }
  return { level, reason, when, inDays, paper: paper?.code ?? null, again: Boolean(paper && taken.has(paper.code)) };
}

/**
 * What the last few counted papers say.
 * @param {{ subject: string, name: object, count: number, minimum?: number }[]} sections of the paper
 * @param attempts newest first, each with rows: [{ subject, topic, outcome }] and marking
 */
function readinessOf({ sections, attempts }) {
  const used = attempts.filter((a) => a.answered >= a.total * RULES.COUNTED_FROM).slice(0, RULES.LAST_PAPERS);
  if (!used.length) return null;
  const round = (n) => Math.round(n * 100) / 100;
  const marksIn = (a, subject) => a.rows
    .filter((r) => r.subject === subject)
    .reduce((sum, r) => sum + (r.outcome === 'CORRECT' ? a.marking.positive : r.outcome === 'INCORRECT' ? -a.marking.negative : 0), 0);

  const units = new Map();
  for (const a of used) {
    for (const r of a.rows) {
      const key = `${r.subject}.${r.topic}`;
      const u = units.get(key) ?? { key, total: 0, correct: 0 };
      u.total += 1;
      if (r.outcome === 'CORRECT') u.correct += 1;
      units.set(key, u);
    }
  }

  return {
    papers: used.length,
    average: { score: round(used.reduce((s, a) => s + a.score, 0) / used.length), maxScore: used[0].maxScore },
    sections: sections.map((s) => {
      const marks = used.map((a) => marksIn(a, s.subject));
      return {
        subject: s.subject,
        name: s.name,
        average: round(marks.reduce((x, y) => x + y, 0) / marks.length),
        maxMarks: s.count * used[0].marking.positive,
        ...(s.minimum && { minimum: s.minimum, reached: marks.filter((m) => round(m) >= s.minimum).length }),
      };
    }),
    weak: [...units.values()]
      .filter((u) => u.total >= RULES.UNIT_QUESTIONS)
      .map((u) => ({ ...u, accuracy: Math.round((u.correct / u.total) * 100) }))
      .filter((u) => u.accuracy < RULES.UNIT_WEAK_BELOW)
      .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
      .slice(0, 5),
  };
}

module.exports = { RULES, isReady, chaptersOf, nextChapters, beforeFirstPaper, paperAdvice, readinessOf };
