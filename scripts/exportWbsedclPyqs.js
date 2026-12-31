'use strict';

/**
 * Puts the questions of the six WBSEDCL Office Executive papers of 2021 (db/mock_papers/wbsedcl_oe) into the
 * bank by chapter: writes db/pyq/wbsedcl-oe-2021-*.json. The chapter of each question is in
 * db/mock_papers/wbsedcl_oe/chapters/<paper>.json ("<question number>": "subject.topic").
 *
 *   node scripts/exportWbsedclPyqs.js
 *
 * Left out: questions with a picture, answers in doubt, a question another session already asked, and chapters
 * outside the WBSETCL list (data tables), since these students would never see them.
 */

const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../db/seed/catalog');

const DIR = path.join(__dirname, '../db/mock_papers/wbsedcl_oe');
const OUT = path.join(__dirname, '../db/pyq');
const LETTERS = ['A', 'B', 'C', 'D'];
const chapters = new Set(catalog.find((c) => c.code === 'WBSETCL').subjects.flatMap((s) => s.topics.map((t) => `${s.code}.${t.code}`)));

function convert(paper, topicOf, seen) {
  const out = [];
  const left = {};
  const skip = (why) => { left[why] = (left[why] ?? 0) + 1; };
  const [, month, day] = paper.held_on.split('-').map(Number);
  for (const q of paper.questions) {
    const topic = topicOf[q.n];
    if (q.figure) { skip('picture'); continue; }
    if (q.needs_review || !LETTERS.includes(q.answer)) { skip('doubt'); continue; }
    if (!chapters.has(topic)) { skip('other chapter'); continue; }
    const same = `${q.stem_en}|${[...q.options].sort().join('|')}`.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(same)) { skip('repeat'); continue; }
    seen.add(same);
    const text = (stem, options, explanation) => ({ question_text: stem, options: options.map((t, i) => ({ id: LETTERS[i], text: t })), explanation });
    const [subject_code, topic_code] = topic.split('.');
    out.push({
      category: 'WBSETCL_OE',
      subject_code,
      topic_code,
      difficulty: 'Medium',
      plain: true,
      // Many questions share one instruction line; the paper and number keep them apart.
      identity: `${paper.import_key}#${q.n}`,
      pyq: {
        exam_name: 'WBSEDCL Office Executive',
        year: 2021,
        shift: `${day} ${month === 9 ? 'Sep' : month}, ${paper.sitting}`,
        question_no: q.n,
        paper_url: paper.source.url,
        answer_key_url: paper.source.url,
      },
      content: { en: text(q.stem_en, q.options, q.explanation_en), bn: text(q.stem_bn, q.options_bn ?? q.options, q.explanation_bn) },
      correct_option_id: q.answer,
    });
  }
  return { out, left };
}

if (require.main === module) {
  const seen = new Set();
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json')).sort()) {
    const paper = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    const { out, left } = convert(paper, JSON.parse(fs.readFileSync(path.join(DIR, 'chapters', f), 'utf8')), seen);
    fs.writeFileSync(path.join(OUT, f.replace('office-executive', 'oe')), `${JSON.stringify(out, null, 1)}\n`);
    console.log(f, out.length, JSON.stringify(left));
  }
}

module.exports = { convert };
