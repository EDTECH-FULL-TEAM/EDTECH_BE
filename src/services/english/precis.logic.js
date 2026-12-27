'use strict';

/**
 * Checking a précis without AI (improvement plan §5): title, one paragraph, about one-third of the length, the main
 * ideas, own words, the writer's view only, and the certain language mistakes. Pure. It never says a précis is right.
 */

const { usesPoint, countWords, OPINION } = require('./report.logic');
const { analyzeRules, applyEdits, findMistakes } = require('./ai/rules');

const COPIED = 8; // this many words in a row, the same as in the passage, are "copied"
const NEAR = 0.15; // allowed distance from one-third

function targetOf(source) {
  const third = countWords(source) / 3;
  return { min: Math.floor(third * (1 - NEAR)), max: Math.ceil(third * (1 + NEAR)) };
}

const tokens = (text) => [...String(text).matchAll(/[A-Za-z0-9]+(?:['’][A-Za-z]+)*/g)].map((m) => ({ w: m[0].toLowerCase().replace(/’/g, "'"), start: m.index, end: m.index + m[0].length }));

/** Runs of COPIED or more words taken over unchanged: [{ start, end, words }] in the student's text. */
function copiedRuns(text, source) {
  const mine = tokens(text);
  const theirs = tokens(source).map((x) => x.w);
  const places = new Map();
  theirs.forEach((w, i) => places.set(w, [...(places.get(w) || []), i]));
  const out = [];
  for (let i = 0; i < mine.length;) {
    let best = 0;
    for (const j of places.get(mine[i].w) || []) {
      let n = 0;
      while (i + n < mine.length && theirs[j + n] === mine[i + n].w) n += 1;
      best = Math.max(best, n);
    }
    if (best >= COPIED) out.push({ start: mine[i].start, end: mine[i + best - 1].end, words: best });
    i += best >= COPIED ? best : 1;
  }
  return out;
}

const line = (id, ok, label_bn, note_bn, hint_bn, extra = {}) => ({ id, ok, label_bn, note_bn: ok ? null : note_bn, hint_bn: ok ? null : hint_bn, lesson: ok ? null : extra.lesson || 'L6-04-p02', ...(extra.where ? { where: extra.where } : {}) });

/** `answers`: { headline: the title, text }. Returns the same shape as checkReport, plus `target` and `copied`. */
function checkPrecis(task, { headline = '', text: raw = '' }) {
  const title = headline.trim();
  const text = String(raw).replace(/\r\n?/g, '\n').trim();
  const words = countWords(text);
  const target = targetOf(task.source);
  const copied = copiedRuns(text, task.source);
  const found = task.source.match(OPINION) ? null : text.match(OPINION);
  const op = found && /should$/i.test(found[0]) && /\b(?:should|must|ought)\b/i.test(task.source) ? null : found; // the writer's own advice, not the student's
  const titleWords = countWords(title);
  const checks = [
    line('title', titleWords >= 1 && titleWords <= 10 && !/[.]$/.test(title), 'শিরোনাম', !title ? 'শিরোনাম নেই।' : titleWords > 10 ? 'শিরোনামটা লম্বা।' : 'শিরোনামের শেষে full stop বসে না।', '২–৮ শব্দে মূল ভাবটার নাম দাও।', { lesson: 'L6-04-p03' }),
    line('one_paragraph', !/\n\s*\S/.test(text), 'এক অনুচ্ছেদ', 'précis একটাই অনুচ্ছেদে লেখা হয়।', 'মাঝের ফাঁকা লাইন তুলে বাক্যগুলো পরপর লেখো।'),
    line('length', words >= target.min && words <= target.max, 'শব্দসংখ্যা', words < target.min ? `${words} শব্দ হয়েছে, অন্তত ${target.min} লাগবে।` : `${words} শব্দ হয়েছে, ${target.max}-এর বেশি নয়।`, words < target.min ? 'কোন মূল ভাব বাদ গেছে, নিচে দেখো।' : 'উদাহরণ আর একই কথার পুনরাবৃত্তি বাদ দাও।', { lesson: 'L6-04-p03' }),
    line('own_words', !copied.length, 'নিজের ভাষা', `মূল লেখা থেকে টানা ${Math.max(0, ...copied.map((c) => c.words))} শব্দ হুবহু তোলা হয়েছে।`, 'বাক্যটা না দেখে অর্থটা মনে করে নিজের মতো লেখো।', { where: copied[0] }),
    line('opinion', !op, 'নিজের মত নেই', 'précis-এ শুধু লেখকের কথা থাকে, নিজের মত নয়।', 'এই অংশটা বাদ দাও।', { where: op ? { start: op.index, end: op.index + op[0].length } : null }),
  ];
  const points = task.points.map((p, index) => ({ index, w: null, ok: usesPoint(text, p.keys) }));
  const errors = words ? analyzeRules({ text }).errors.sort((a, b) => a.start - b.start) : [];
  const titleErrors = findMistakes(title).filter((e) => e.category === 'spelling');
  return { words, target, copied, checks, points, w5h1: [], errors, titleErrors, corrected: applyEdits(text, errors) };
}

module.exports = { checkPrecis, copiedRuns, targetOf };
