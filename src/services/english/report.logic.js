'use strict';

/**
 * Reading a student's report without AI (improvement plan B3-03): its parts, the given points it uses, 5W1H, length,
 * opinions, and the certain language mistakes. Pure: the task and the text in, the findings out.
 *
 * It never says a report is correct: it lists what it could check. Clarity, order and tone are left to the student,
 * who compares with the model answer.
 */

const { analyzeRules, applyEdits, findMistakes } = require('./ai/rules');
const { near, isKnown } = require('./ai/reportRules');

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const DATE = `(?:\\d{1,2}(?:st|nd|rd|th)?(?: of)? (?:${MONTHS})|(?:${MONTHS}) \\d{1,2}(?:st|nd|rd|th)?)(?:,? \\d{4})?`;
const DATELINE = new RegExp(`^[ \\t]*([A-Za-z][A-Za-z .'-]{1,40}?)[,\\s]\\s*(${DATE})\\s*[:;.\\u2013\\u2014-]+[ \\t]*`, 'im');
const BYLINE = /^\s*(?:by|from)\b.{0,50}\b(?:correspondent|reporter|staff|desk)\b.*$/im;
const SALUTATION = /^\s*(?:respected |dear )?(?:sir|madam)(?: ?\/ ?(?:sir|madam))?\s*[,.:]?\s*$/im;
const CLOSING = /^\s*(?:yours (?:faithfully|sincerely|obediently|truly)|thanking you)\b.*$/im;
const SUBJECT = /^\s*sub(?:ject)?\s*[:.\u2013-]+\s*(.+)$/im;
const DATE_LINE = new RegExp(`^\\s*(?:date\\s*[:.\\u2013-]*\\s*)?(?:${DATE}|\\d{1,2}[./-]\\d{1,2}[./-]\\d{2,4})\\s*$`, 'im');
const OPINION = /\b(?:in my (?:opinion|view)|according to me|i (?:think|feel|believe|guess|suppose)|as per my opinion|to my mind|it seems to me|we (?:should|must) all|(?:it was|it is) (?:really|truly) an? \w+|should be ashamed|everyone should|everybody should)\b/i;

const countWords = (text) => (String(text).match(/[A-Za-z0-9]+(?:['’.:,-][A-Za-z0-9]+)*/g) || []).length;

// ---- points

/** The text as one line of lowercase words; numbers both as 20000 and 20 000. */
function haystack(text) {
  const s = String(text).toLowerCase().replace(/[’‘]/g, "'");
  const flat = (x) => x.replace(/[^a-z0-9']+/g, ' ').replace(/\s+/g, ' ').trim();
  return ` ${flat(s)} | ${flat(s.replace(/(\d),(?=\d)/g, '$1'))} `;
}

function hasKey(hay, words, key) {
  const k = key.toLowerCase().replace(/,(?=\d)/g, '').replace(/[^a-z0-9'* ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const stem = k.endsWith('*') ? k.slice(0, -1) : null;
  if (hay.includes(stem !== null ? ` ${stem}` : ` ${k} `)) return true;
  // A misspelt key word still shows that the point was used (the spelling is reported separately).
  const w = stem ?? k;
  return w.length >= 6 && /^[a-z]+$/.test(w) && words.some((x) => !isKnown(x) && (near(w, stem !== null ? x.slice(0, w.length) : x) || (stem !== null && near(w, x.slice(0, w.length + 1)))));
}

function usesPoint(text, keys) {
  const hay = haystack(text);
  const words = hay.split(' ').filter((x) => x.length >= 5);
  return keys.every((group) => group.some((k) => hasKey(hay, words, k)));
}

// ---- parts of the text

/** Lines with their positions. */
function linesOf(text) {
  let at = 0;
  return text.split('\n').map((t) => {
    const line = { at, text: t };
    at += t.length + 1;
    return line;
  });
}

const firstSentence = (s) => (s.match(/^[\s\S]*?(?:[!?]|\.(?!\d)(?<!\b(?:[ap]\.m|[ap]|Mr|Mrs|Dr|Rs|St|No)\.))(?=\s|$)/)?.[0] || s).trim();

function parseNewspaper(text) {
  const lines = linesOf(text).filter((l) => l.text.trim());
  const dl = text.match(DATELINE);
  const byline = lines.slice(0, 4).find((l) => BYLINE.test(l.text)) || null;
  let headline = null;
  const first = lines[0];
  if (first && first !== byline && !(dl && dl.index >= first.at && dl.index <= first.at + first.text.length && dl.index - first.at < 3)) {
    const t = first.text.trim();
    const words = countWords(t);
    if (words <= 16 && (lines.length > 1) && (!/[.]$/.test(t) || words <= 10)) headline = { at: first.at + first.text.indexOf(t), text: t };
  }
  let bodyAt = 0;
  if (dl) bodyAt = dl.index + dl[0].length;
  else {
    const start = lines.find((l) => l !== byline && !(headline && l === first));
    bodyAt = start ? start.at : text.length;
  }
  const body = text.slice(bodyAt);
  return { headline, byline: byline?.text.trim() || null, dateline: dl ? { at: dl.index, text: dl[0].trim(), place: dl[1].trim() } : null, bodyAt, body, lead: firstSentence(body) };
}

function parseOfficial(text) {
  const at = (re) => {
    const m = text.match(re);
    return m ? { at: m.index, end: m.index + m[0].length, text: m[0].trim(), inner: m[1]?.trim() } : null;
  };
  const subject = at(SUBJECT);
  const salutation = at(SALUTATION);
  const closing = at(CLOSING);
  const lines = linesOf(text).filter((l) => l.text.trim());
  const to = lines.length && /^\s*to\b/i.test(lines[0].text) && lines[0].text.trim().length < 80 ? lines[0].text.trim() : null;
  let bodyAt = salutation?.end ?? subject?.end;
  if (bodyAt === undefined) bodyAt = (lines.find((l) => countWords(l.text) > 9) || lines[0] || { at: 0 }).at;
  const bodyEnd = closing && closing.at > bodyAt ? closing.at : text.length;
  const body = text.slice(bodyAt, bodyEnd);
  return { to, date: at(DATE_LINE), subject, salutation, closing, bodyAt, body, lead: firstSentence(body) };
}

// ---- checks

/** What each check says. `lesson` is the Book part that teaches it. */
const CHECKS = {
  headline: { bn: 'শিরোনাম', fix: 'শিরোনাম নেই। প্রথম লাইনে ৪–৮ শব্দে খবরটা বলো।', hint: 'কে / কী + verb: Five Injured as Bus Hits Tree', lesson: 'L6-08-p02' },
  headline_stop: { bn: 'শিরোনামের শেষ', fix: 'শিরোনামের শেষে full stop বসে না।', hint: 'শিরোনাম পুরো বাক্য নয়, নাম মাত্র।', lesson: 'L6-08-p02' },
  dateline: { bn: 'স্থান ও তারিখ', fix: 'খবরের আগে স্থান আর তারিখ নেই।', hint: 'এভাবে শুরু হয়: Place, 12 July: …', lesson: 'L6-08-p02' },
  lead: { bn: 'প্রথম বাক্য', fix: 'প্রথম বাক্যেই বলতে হবে কী ঘটেছে। এখানে সেটা পাওয়া গেল না।', hint: 'কী ঘটল + কোথায় + কবে — তিনটেই প্রথম বাক্যে আনো।', lesson: 'L6-08-p01' },
  to: { bn: 'কাকে লেখা', fix: 'ওপরে To আর যাঁকে লিখছ তাঁর পদ নেই।', hint: 'To, পরের লাইনে পদ আর অফিস।', lesson: 'L6-08-p03' },
  date: { bn: 'তারিখ', fix: 'তারিখ লেখা নেই।', hint: 'Date: 12 July 2026', lesson: 'L6-08-p03' },
  subject: { bn: 'বিষয় (Subject)', fix: 'Subject লাইন নেই।', hint: 'Subject: Report on …', lesson: 'L6-08-p03' },
  salutation: { bn: 'সম্বোধন', fix: 'মূল লেখার আগে সম্বোধন নেই।', hint: 'Sir, বা Madam,', lesson: 'L6-08-p03' },
  closing: { bn: 'সমাপ্তি', fix: 'শেষে Yours faithfully, আর তোমার পদ নেই।', hint: 'Yours faithfully, পরের লাইনে নাম, তার নিচে পদ।', lesson: 'L6-08-p03' },
  paragraphs: { bn: 'অনুচ্ছেদ', fix: 'পুরো লেখা এক অনুচ্ছেদে। ২–৪টি ছোট অনুচ্ছেদে ভাগ করো।', hint: 'ঘটনা → কারণ ও ক্ষতি → কী করা হলো।', lesson: 'L6-08-p01' },
  length: { bn: 'শব্দসংখ্যা', lesson: 'L6-14-p02' },
  opinion: { bn: 'নিজের মত নেই', fix: 'প্রতিবেদনে নিজের মত বসে না, শুধু তথ্য।', hint: 'এই অংশটা বাদ দাও, অথবা কে বলেছেন লেখো: The villagers said …', lesson: 'L6-08-p01' },
  one_paragraph: { bn: 'এক অনুচ্ছেদ', fix: 'এটা একটাই অনুচ্ছেদ হওয়ার কথা, কিন্তু মাঝে ফাঁকা লাইন আছে।', hint: 'সব বাক্য পরপর এক অনুচ্ছেদে লেখো।', lesson: null },
};
const ORDER_W = ['what', 'where', 'when', 'who', 'why', 'how'];

function check(id, ok, extra = {}) {
  const c = CHECKS[id];
  return { id, ok, label_bn: c.bn, note_bn: ok ? null : extra.fix || c.fix, hint_bn: ok ? null : extra.hint ?? c.hint ?? null, lesson: ok ? null : c.lesson, ...(extra.where ? { where: extra.where } : {}) };
}

function lengthCheck(words, range) {
  if (!range) return null;
  const ok = words >= range.min && words <= range.max;
  return check('length', ok, words < range.min
    ? { fix: `${words} শব্দ হয়েছে, অন্তত ${range.min} লাগবে।`, hint: 'যে বিন্দুগুলো বাদ গেছে, সেগুলো আগে যোগ করো।' }
    : { fix: `${words} শব্দ হয়েছে, ${range.max}-এর বেশি নয়।`, hint: 'একই কথা দুবার আছে কিনা দেখো।' });
}

/** The lead says what happened: it uses a "what" point, or most of the key facts of any other two points. */
function leadSays(lead, points) {
  if (OPINION.test(lead)) return false;
  const what = points.filter((p) => p.w === 'what');
  const hits = (p) => p.keys.filter((g) => usesPoint(lead, [g])).length / p.keys.length;
  if (what.some((p) => hits(p) === 1)) return true;
  if (what.some((p) => hits(p) >= 0.3) && points.some((p) => p.w && p.w !== 'what' && hits(p) === 1)) return true;
  return points.filter((p) => hits(p) === 1).length >= 2;
}

/** Certain language mistakes in the body, with positions in the whole text; headline and subject only for spelling. */
function language(text, parsed, { past }) {
  const from = parsed.bodyAt ?? 0;
  const body = parsed.body ?? text;
  const lead = body.length - body.trimStart().length;
  const shift = (list, by) => list.map((e) => ({ ...e, start: e.start + by, end: e.end + by }));
  const found = shift(analyzeRules({ text: body.trim(), past }).errors, from + lead);
  for (const part of [parsed.headline, parsed.subject]) {
    if (!part) continue;
    const at = part.at + text.slice(part.at).indexOf(part.text);
    found.push(...shift(findMistakes(part.text).filter((e) => e.category === 'spelling' || e.concept === 'number.uncountable'), at));
  }
  if (parsed.dateline && /^[a-z]/.test(parsed.dateline.place)) {
    const at = parsed.dateline.at + text.slice(parsed.dateline.at).search(/[a-z]/);
    found.push({ start: at, end: at + 1, wrong: text[at], right: text[at].toUpperCase(), category: 'punctuation', severity: 'error', concept: 'punct.capitals', rule_bn: 'জায়গার নামের প্রথম অক্ষর বড় হাতের।', explain_bn: 'এখানে বড় হাতের অক্ষর লাগবে।', avoid_bn: 'মানুষ আর জায়গার নাম সবসময় capital দিয়ে শুরু।' });
  }
  return found.sort((a, b) => a.start - b.start);
}

/**
 * Check a text against its task { kind, points, words, tense }. Kinds: newspaper, official, paragraph.
 * Returns { words, checks, points, w5h1, errors, corrected, opinion }.
 */
function checkReport(task, raw) {
  const text = String(raw || '').replace(/\r\n?/g, '\n');
  const words = countWords(text);
  const parsed = task.kind === 'newspaper' ? parseNewspaper(text) : task.kind === 'official' ? parseOfficial(text) : { bodyAt: 0, body: text, lead: firstSentence(text) };
  const paragraphs = parsed.body.split(/\n\s*\n|\n/).filter((p) => countWords(p) >= 5).length;
  const checks = [];

  if (task.kind === 'newspaper') {
    checks.push(check('headline', Boolean(parsed.headline)));
    if (parsed.headline && /\.$/.test(parsed.headline.text)) checks.push(check('headline_stop', false));
    checks.push(check('dateline', Boolean(parsed.dateline)));
  } else if (task.kind === 'official') {
    for (const id of ['to', 'date', 'subject', 'salutation', 'closing']) checks.push(check(id, Boolean(parsed[id])));
  }
  if (task.kind !== 'paragraph') {
    checks.push(check('lead', words > 0 && leadSays(parsed.lead, task.points)));
    if (countWords(parsed.body) > 80) checks.push(check('paragraphs', paragraphs > 1));
  } else if (words) checks.push(check('one_paragraph', paragraphs <= 1));
  const len = lengthCheck(words, task.words);
  if (len) checks.push(len);
  const op = task.kind === 'paragraph' ? null : parsed.body.match(OPINION);
  if (task.kind !== 'paragraph') {
    const at = op ? parsed.bodyAt + op.index : 0;
    checks.push(check('opinion', !op, op ? { where: { start: at, end: at + op[0].length } } : {}));
  }

  const points = task.points.map((p, index) => ({ index, w: p.w || null, ok: usesPoint(text, p.keys) }));
  const w5h1 = ORDER_W.filter((w) => task.points.some((p) => p.w === w)).map((w) => ({ w, ok: points.some((p) => p.w === w && p.ok) }));
  const errors = words ? language(text, parsed, { past: task.tense !== 'present' && task.kind !== 'official-present' }) : [];
  return { words, checks, points, w5h1, errors, corrected: applyEdits(text, errors) };
}

/** Stage 4: headline, dateline and lead typed in three boxes. */
function checkStructure(task, { headline = '', dateline = '', lead = '' }) {
  const checks = [];
  const h = headline.trim();
  const n = countWords(h);
  checks.push(check('headline', n >= 2 && n <= 14, n > 14 ? { fix: 'শিরোনামটা লম্বা। ৪–১০ শব্দে আনো।' } : n === 1 ? { fix: 'এক শব্দে খবরটা বোঝা যায় না।' } : {}));
  if (/\.$/.test(h)) checks.push(check('headline_stop', false));
  const keysOk = (task.datelineKeys || []).every((g) => usesPoint(dateline, [g]));
  checks.push(check('dateline', keysOk, dateline.trim() ? { fix: 'স্থান বা তারিখ তথ্যের সঙ্গে মেলেনি।' } : {}));
  const sentences = (lead.trim().match(/(?:[!?]|\.(?!\d)(?<!\b(?:[ap]\.m|[ap]|Mr|Mrs|Dr|Rs|St|No)\.))(?=\s|$)/g) || []).length;
  checks.push(check('lead', leadSays(lead, task.points)));
  if (sentences > 1) checks.push({ id: 'lead_one', ok: false, label_bn: 'এক বাক্যে', note_bn: 'প্রথম বাক্যটা একটাই হওয়ার কথা।', hint_bn: 'when, after বা as দিয়ে দুটো বাক্য জুড়ে দাও।', lesson: 'L6-08-p01' });
  const points = task.points.map((p, index) => ({ index, w: p.w || null, ok: usesPoint(lead, p.keys) }));
  const w5h1 = ORDER_W.filter((w) => task.points.some((p) => p.w === w)).map((w) => ({ w, ok: points.some((p) => p.w === w && p.ok) }));
  const text = lead.trim();
  const errors = text ? analyzeRules({ text, past: true }).errors : [];
  return { words: countWords(`${headline} ${dateline} ${lead}`), checks, points, w5h1, errors, corrected: applyEdits(text, errors) };
}

module.exports = { checkReport, checkStructure, usesPoint, countWords, OPINION };
