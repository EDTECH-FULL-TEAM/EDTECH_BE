'use strict';

/**
 * Sentence Builder evaluation (roadmap §10.2, P4-02): runs db/english/ai-eval.js through the configured checker
 * (AI_PROVIDER, GEMINI_MODEL) without the cache and prints what it found:
 *   found   — expected mistakes that were flagged; fixed — the corrected text contains the expected fix;
 *   false   — correct sentences that got an "error"; bengali — explanations written in Bengali.
 * Usage: npm run english:ai-eval [-- --only sva-1,tr-2] [-- --json]
 * On the free tier keep EVAL_DELAY_MS (default 6000 for gemini) above 60000 / the model's requests per minute.
 */

const config = require('../src/config');
const { analyze } = require('../src/services/english/ai');
const { EVAL } = require('../db/english/ai-eval');

const BN = /[ঀ-৿]/;
const low = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const sameSpot = (a, b) => {
  const x = low(a);
  const y = low(b);
  return Boolean(x && y) && (x.includes(y) || y.includes(x));
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasWords = (text, frag) => new RegExp(`(^|[^a-z'])${esc(low(frag))}($|[^a-z'])`).test(low(text));
/** The expected fix is in the corrected text as whole words, and the wrong fragment is gone (unless part of the fix). */
const isFixed = (corrected, wrong, right) => hasWords(corrected, right) && (!hasWords(corrected, wrong) || low(right).includes(low(wrong)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function score(entry, res) {
  const a = res.analysis;
  const errors = a.errors.filter((e) => e.severity === 'error');
  const found = entry.fixes.filter(([wrong]) => a.errors.some((e) => sameSpot(e.wrong, wrong))).length;
  const fixed = entry.fixes.filter(([wrong, right]) => isFixed(a.corrected, wrong, right)).length;
  const falseAlarm = entry.fixes.length === 0 && errors.length > 0;
  const explained = a.errors.filter((e) => BN.test(`${e.rule_bn}${e.explain_bn}`)).length;
  return { found, fixed, expected: entry.fixes.length, falseAlarm, explained, flagged: a.errors.length };
}

async function main() {
  const args = process.argv.slice(2);
  const only = args.includes('--only') ? new Set(args[args.indexOf('--only') + 1].split(',')) : null;
  const asJson = args.includes('--json');
  const provider = config.ai.provider;
  const delay = Number(process.env.EVAL_DELAY_MS || (provider === 'gemini' ? 6000 : 0));
  const rows = [];
  for (const entry of EVAL.filter((e) => !only || only.has(e.id))) {
    const t0 = Date.now();
    const res = await analyze({ mode: entry.mode, text: entry.text, task: entry.task || null }, { cache: false });
    const s = score(entry, res);
    rows.push({ id: entry.id, source: res.source, reason: res.reason, ms: Date.now() - t0, ...s, corrected: res.analysis.corrected });
    if (!asJson) {
      const mark = s.expected ? `${s.found}/${s.expected} found, ${s.fixed}/${s.expected} fixed` : s.falseAlarm ? 'FALSE ALARM' : 'ok';
      console.log(`${entry.id.padEnd(8)} ${res.source.padEnd(5)} ${mark.padEnd(26)} → ${res.analysis.corrected}`);
    }
    if (delay) await sleep(delay);
  }
  const sum = (k) => rows.reduce((n, r) => n + (typeof r[k] === 'boolean' ? Number(r[k]) : r[k]), 0);
  const expected = sum('expected');
  const summary = {
    provider,
    model: provider === 'gemini' ? config.ai.geminiModel : null,
    sentences: rows.length,
    found: `${sum('found')}/${expected}`,
    fixed: `${sum('fixed')}/${expected}`,
    falseAlarms: `${sum('falseAlarm')}/${rows.filter((r) => r.expected === 0).length}`,
    bengaliExplanations: `${sum('explained')}/${sum('flagged')}`,
    fellBack: rows.filter((r) => r.source === 'rules' && provider !== 'rules').map((r) => `${r.id}:${r.reason}`),
    avgMs: rows.length ? Math.round(sum('ms') / rows.length) : 0,
  };
  console.log(asJson ? JSON.stringify({ summary, rows }, null, 2) : `\n${JSON.stringify(summary, null, 2)}`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
