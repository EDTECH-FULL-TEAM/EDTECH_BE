'use strict';

/**
 * Measures the no-AI report checker on 135 sample reports whose faults were planted without seeing the rules.
 * dev, held, test, blind and final were looked at while the rules were written, so their figures flatter the checker.
 * "unseen" is the honest one. First run, 27 Dec 2026: structure 24/26, language 76/161 (47%), false alarms 2 of 78;
 * after that only those two false alarms were fixed. Do not tune rules on it: write a new file instead.
 *   npm run english:report-eval            summary
 *   npm run english:report-eval -- --list  also what was missed and the false alarms, dev half
 *   npm run english:report-eval -- --all   the same for all files
 */

const { checkReport } = require('../src/services/english/report.logic');

const STRUCTURE = { no_headline: 'headline', no_dateline: 'dateline', weak_lead: 'lead', opinion: 'opinion', too_short: 'length', too_long: 'length', no_subject: 'subject', no_salutation: 'salutation', no_closing: 'closing', one_block: 'paragraphs' };

function evaluate(reports) {
  const r = { structure: [0, 0], grammar: [0, 0], flags: 0, falseFlags: 0, falseStructure: 0, missed: [], wrong: [] };
  for (const x of reports) {
    const res = checkReport({ kind: x.kind, points: x.points, words: x.words }, x.text);
    const bad = new Set(res.checks.filter((c) => !c.ok).map((c) => c.id));
    const lost = new Set(res.points.filter((p) => !p.ok).map((p) => p.index));
    for (const f of x.structure) {
      const point = f.match(/^point_missing:(\d+)$/);
      const hit = point ? lost.delete(Number(point[1])) : bad.delete(f === 'no_dateline' && x.kind === 'official' ? 'date' : STRUCTURE[f]);
      r.structure[1] += 1;
      if (hit) r.structure[0] += 1;
      else r.missed.push(`${x.id} structure ${f}`);
    }
    for (const f of [...bad, ...[...lost].map((i) => `point ${i}`)]) { r.falseStructure += 1; r.wrong.push(`${x.id} structure ${f}`); }
    const spans = x.grammar.map((g) => ({ ...g, start: x.text.indexOf(g.wrong), end: x.text.indexOf(g.wrong) + g.wrong.length }));
    const overlap = (a, b) => a.start < b.end && b.start < a.end;
    for (const g of spans) {
      r.grammar[1] += 1;
      if (res.errors.some((e) => overlap(e, g))) r.grammar[0] += 1;
      else r.missed.push(`${x.id} ${g.wrong} → ${g.right}`);
    }
    for (const e of res.errors) {
      r.flags += 1;
      if (!spans.some((g) => overlap(e, g))) { r.falseFlags += 1; r.wrong.push(`${x.id} "${x.text.slice(Math.max(0, e.start - 25), e.end + 15).replace(/\n/g, ' ')}" ${e.wrong} → ${e.right}`); }
    }
  }
  return r;
}

module.exports = { evaluate };

if (require.main === module) {
  const arg = process.argv[2];
  const pct = ([a, b]) => `${a}/${b} (${Math.round((a / b) * 100)}%)`;
  for (const half of ['dev', 'held', 'test', 'blind', 'final', 'unseen']) {
    const r = evaluate(require(`../db/english/report-eval-${half}`).REPORTS);
    console.log(`${half}: structure ${pct(r.structure)} · grammar ${pct(r.grammar)} · false alarms ${r.falseFlags}/${r.flags} language, ${r.falseStructure} structure`);
    if (arg === '--all' || (arg === '--list' && half === 'dev')) {
      r.missed.forEach((m) => console.log(`   missed ${m}`));
      r.wrong.forEach((m) => console.log(`   false  ${m}`));
    }
  }
}
