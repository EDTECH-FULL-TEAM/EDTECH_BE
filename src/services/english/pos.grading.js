'use strict';

/**
 * Marks the questions of Parts of Speech Detective (db/english/games/pos). Pure. Responses:
 *   pos_name   { label }
 *   pos_tap    { picks: [word index, …] }
 *   pos_label  { labels: [label or null, for every word] }
 *   pos_pair   { labels: [label or null, for every line] }
 * An answer that school books also give (`also`, `optional`) is right. `tags` keeps "right>chosen" for every word asked
 * ("-" = missed or left empty), so the student's mix-ups can be counted later (pos.service.js).
 */

const { LABELS, CONFUSED, pairKey } = require('../../../db/english/games/pos');

const TYPES = new Set(['pos_name', 'pos_tap', 'pos_label', 'pos_pair']);
const isPos = (item) => TYPES.has(item?.type);
const title = (label) => LABELS[label].title.en;
const known = (label) => typeof label === 'string' && Object.hasOwn(LABELS, label);
const accepts = (word, label) => label === word.label || word.also.includes(label);

/** What two labels have to do with each other, when it is a pair students often mix up. */
function difference(right, chosen) {
  const base = (l) => LABELS[l].base;
  const key = [pairKey(right, chosen), pairKey(base(right), base(chosen))].find((k) => CONFUSED[k]);
  return key ? { pair: key, bn: CONFUSED[key].bn, examples: CONFUSED[key].examples } : null;
}
const differences = (pairs) => [...new Map(pairs.map(([r, c]) => difference(r, c)).filter(Boolean).map((d) => [d.pair, d])).values()].slice(0, 2);

/** The words the student has to label (the others are shown with their label). */
const asked = (item) => item.tokens.map((_, k) => k).filter((k) => !item.given.includes(k));

function read(item, response) {
  const r = response && typeof response === 'object' ? response : {};
  if (item.type === 'pos_name') return item.choices.includes(r.label) ? r.label : null;
  if (item.type === 'pos_tap') {
    const picks = Array.isArray(r.picks) ? [...new Set(r.picks)].filter((k) => Number.isInteger(k) && k >= 0 && k < item.words.length) : [];
    return picks.length ? picks.sort((a, b) => a - b) : null;
  }
  const size = item.type === 'pos_pair' ? item.lines.length : item.tokens.length;
  const labels = Array.from({ length: size }, (_, i) => (known(r.labels?.[i]) ? r.labels[i] : null));
  return (item.type === 'pos_pair' ? labels : asked(item).map((k) => labels[k])).some(Boolean) ? labels : null;
}

function reveal(item) {
  const out = { explain: item.explain.bn };
  if (item.tokens) out.words = item.tokens.map((t) => ({ label: t.label, also: t.also, why: t.why }));
  if (item.type === 'pos_name') return { ...out, label: item.answer, also: item.also };
  if (item.type === 'pos_tap') return { ...out, picks: item.answers, optional: item.optional };
  if (item.type === 'pos_pair') return { ...out, lines: item.lines.map(({ label, also, why }) => ({ label, also, why })) };
  return out;
}

function grade(item, response) {
  const given = read(item, response);
  const done = (correct, tags, feedback) => ({
    itemId: item.id, concept: item.concept, type: item.type, correct, skipped: given === null, tags, ...(feedback && !correct && given !== null && { feedback }), reveal: reveal(item),
  });
  const marked = (words, labels) => {
    const ok = words.map((w, i) => Boolean(labels[i]) && accepts(w, labels[i]));
    const tags = words.map((w, i) => `${w.label}>${ok[i] ? w.label : labels[i] || '-'}`);
    const wrong = words.flatMap((w, i) => (!ok[i] && labels[i] ? [[w.label, labels[i]]] : []));
    return done(ok.every(Boolean), tags, { ok, right: ok.filter(Boolean).length, of: ok.length, differences: differences(wrong) });
  };

  switch (item.type) {
    case 'pos_name': {
      const word = { label: item.answer, also: item.also };
      return marked([word], [given]);
    }
    case 'pos_pair':
      return marked(item.lines, given || []);
    case 'pos_label': {
      const ks = asked(item);
      const r = marked(ks.map((k) => item.tokens[k]), ks.map((k) => given?.[k] || null));
      if (r.feedback) r.feedback.ok = item.tokens.map((_, k) => (ks.includes(k) ? r.feedback.ok[ks.indexOf(k)] : null));
      return r;
    }
    default: {
      const picks = (given || []).map((k) => (item.same?.includes(k) ? item.answers[0] : k));
      const missed = item.answers.filter((k) => !picks.includes(k));
      const extra = picks.filter((k) => !item.answers.includes(k) && !item.optional.includes(k));
      const want = item.ask || item.parts[0];
      const tags = item.ask
        ? [...item.answers.map((k) => `${want}>${missed.includes(k) ? '-' : want}`), ...extra.map((k) => `${item.tokens[k].label}>${want}`)]
        : [`${want}>${missed.length || extra.length ? '-' : want}`];
      return done(!missed.length && !extra.length, tags, {
        missed, extra, right: item.answers.length - missed.length, of: item.answers.length,
        differences: item.ask ? differences(extra.map((k) => [item.tokens[k].label, want])) : [],
      });
    }
  }
}

/** The question before answering: no label of any word that is asked. The Bengali meaning is a hint at levels 1 to 3. */
function toPublic(item) {
  const pub = { id: item.id, type: item.type, difficulty: item.difficulty, concept: item.concept, prompt: item.prompt, mode: item.mode, level: item.level };
  if (item.exam) pub.exam = item.exam;
  if (item.choices) pub.choices = item.choices;
  if (item.type === 'pos_pair') return { ...pub, lines: item.lines.map(({ words, at, bn }) => ({ words, at, ...(item.level < 4 && { bn }) })) };
  pub.words = item.words;
  if (item.level < 4) pub.bn = item.bn;
  if (item.type === 'pos_name') pub.at = item.at;
  if (Number.isInteger(item.mark)) pub.mark = item.mark;
  if (item.type === 'pos_label') pub.given = item.given.map((k) => ({ at: k, label: item.tokens[k].label }));
  return pub;
}

const clean = (w) => w.replace(/[.,!?]+$/, '');
const names = (word) => [word.label, ...word.also].map(title).join(' / ');

function answerText(item, response) {
  const given = read(item, response);
  if (!given) return null;
  if (item.type === 'pos_name') return title(given);
  if (item.type === 'pos_tap') return given.map((k) => clean(item.words[k])).join(', ');
  if (item.type === 'pos_pair') return item.lines.map((l, i) => `${clean(l.words[l.at])}: ${given[i] ? title(given[i]) : '–'}`).join(' · ');
  return asked(item).map((k) => `${clean(item.words[k])}: ${given[k] ? title(given[k]) : '–'}`).join(' · ');
}

function rightText(item) {
  if (item.type === 'pos_name') return names({ label: item.answer, also: item.also });
  if (item.type === 'pos_tap') return item.answers.map((k) => clean(item.words[k])).join(', ');
  if (item.type === 'pos_pair') return item.lines.map((l) => `${clean(l.words[l.at])}: ${names(l)}`).join(' · ');
  return asked(item).map((k) => `${clean(item.words[k])}: ${names(item.tokens[k])}`).join(' · ');
}

module.exports = { isPos, grade, toPublic, answerText, rightText, asked, difference };
