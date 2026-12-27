'use strict';

/**
 * Result summary of an English Book quiz (roadmap §8 "After every mock", P3-05). Pure: everything it needs is passed in.
 *
 *   concepts         per concept: right / wrong / skipped, accuracy, level and memory state after the test, the lesson that teaches it
 *   chapters         per chapter: right / total
 *   weak             concepts with accuracy < 60 % in this test, or still at level 1 after it
 *   forgotten        concepts the student knew before (mastery ≥ 0.6 with ≥ 2 right) but got wrong now
 *   recommendations  lessons to re-read, forgotten rules first, then weakest; at most 5
 */

const { memoryState } = require('./revision.logic');

const WEAK_ACCURACY = 0.6;
const KNEW_MASTERY = 0.6;
const MAX_RECOMMENDATIONS = 5;

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/**
 * results:  [{ itemId, concept, correct, skipped, unsure? }] (grading.gradeItem output)
 * partOf:   Map itemId → partId;  chapterOf: Map partId → chapterId
 * concept:  (id) → { id, title, chapter } (content.conceptCard)
 * lessonOf: (conceptId, partIds) → partId | null — the part to re-read (prefer one the student met in this test)
 * before / after: Map concept → concept state, for signed-in students (empty for guests)
 */
function buildSummary({ results, partOf = new Map(), chapterOf = new Map(), concept, lessonOf = () => null, before = new Map(), after = new Map(), now = null }) {
  const rows = new Map();
  const chapters = new Map();
  for (const r of results) {
    if (r.unsure) continue; // may be right: says nothing about the concept
    const part = partOf.get(r.itemId) || null;
    const row = rows.get(r.concept) || { ...concept(r.concept), total: 0, correct: 0, wrong: 0, skipped: 0, parts: new Set() };
    row.total += 1;
    if (r.correct) row.correct += 1;
    else if (r.skipped) row.skipped += 1;
    else row.wrong += 1;
    if (part) row.parts.add(part);
    rows.set(r.concept, row);

    const ch = part ? chapterOf.get(part) || null : null;
    if (ch) {
      const c = chapters.get(ch) || { chapterId: ch, total: 0, correct: 0 };
      c.total += 1;
      if (r.correct) c.correct += 1;
      chapters.set(ch, c);
    }
  }

  const concepts = [...rows.values()].map((row) => {
    const parts = [...row.parts];
    const later = after.get(row.id);
    return {
      id: row.id,
      title: row.title,
      chapter: row.chapter,
      total: row.total,
      correct: row.correct,
      wrong: row.wrong,
      skipped: row.skipped,
      accuracy: pct(row.correct, row.total),
      level: later ? later.level : null,
      memory: later ? memoryState(later, now) : null,
      lesson: lessonOf(row.id, parts),
    };
  });
  concepts.sort((a, b) => a.accuracy - b.accuracy || b.total - a.total || a.id.localeCompare(b.id));

  const forgotten = concepts
    .filter((c) => {
      const prev = before.get(c.id);
      return c.wrong + c.skipped > 0 && prev && prev.mastery >= KNEW_MASTERY && prev.correct >= 2;
    })
    .map((c) => c.id);
  const forgottenSet = new Set(forgotten);
  const weak = concepts.filter((c) => !forgottenSet.has(c.id) && (c.accuracy < WEAK_ACCURACY * 100 || c.level === 1)).map((c) => c.id);

  const recommendations = [];
  const seenLessons = new Set();
  const byId = new Map(concepts.map((c) => [c.id, c]));
  for (const [reason, list] of [['forgotten', forgotten], ['weak', weak]]) {
    for (const id of list) {
      const lesson = byId.get(id).lesson;
      if (!lesson) continue;
      if (seenLessons.has(lesson)) {
        recommendations.find((r) => r.partId === lesson).concepts.push(id);
        continue;
      }
      seenLessons.add(lesson);
      recommendations.push({ partId: lesson, chapterId: chapterOf.get(lesson) || null, reason, concepts: [id] });
    }
  }

  return {
    concepts,
    chapters: [...chapters.values()].map((c) => ({ ...c, accuracy: pct(c.correct, c.total) })).sort((a, b) => a.chapterId.localeCompare(b.chapterId)),
    weak,
    forgotten,
    recommendations: recommendations.slice(0, MAX_RECOMMENDATIONS),
  };
}

module.exports = { buildSummary, WEAK_ACCURACY, KNEW_MASTERY, MAX_RECOMMENDATIONS };
