'use strict';

/**
 * Builds an exam's fixed model papers (db/model_papers/<exam>.js) from the published bank and
 * freezes the chosen question codes in db/model_papers/<exam>.papers.json. Nothing in the bank
 * is changed. `--exam wbsetcl_oe` names the exam; without it, WBPSC Clerkship.
 *
 *   node --env-file=.env scripts/buildModelPapers.js            build (keeps an existing file)
 *   node --env-file=.env scripts/buildModelPapers.js --rebuild  build afresh (new papers!)
 *   node --env-file=.env scripts/buildModelPapers.js --add      append later batches (keeps papers already built)
 *   node --env-file=.env scripts/buildModelPapers.js --check    every frozen code still published?
 *
 * Selection is deterministic for a seed: each question gets a rank from sha1(seed:code), so
 * the same bank gives the same papers. Rebuilding changes papers students may already have
 * taken, so --rebuild is explicit.
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const clerkship = require('../db/model_papers/wbpsc_clerkship');
const { Question } = require('../src/models');

const papersFile = (def) => path.join(__dirname, `../db/model_papers/${def.file}.papers.json`);
const SEED = 'wbpsc-clerkship-model-2026-11';

const rankWith = (seed) => (code) => crypto.createHash('sha1').update(`${seed}:${code}`).digest('hex');
const rank = rankWith(SEED);

// Questions made automatically from a study table or a fact's statement lines (codes like
// GKQ-SGK-300-T4, GKQ-DAY-005-S15) read like a lookup ("which X goes with Y?"), not like an
// exam question, so papers leave them out.
const TABLE_MADE = /-[TS]\d+$/; // -T: from a pack table; -S: from a fact's statement lines
// Geometry is not in the Clerkship Arithmetic syllabus; a few such items sit under other chapters.
// An exam whose syllabus has it says `geometry: true`.
const GEOMETRY = /triangle|circle|circumcent|incent|∠|chord|tangent|polygon|quadrilateral/i;
// Current affairs: no "how many / total number" counting trivia, and nothing above exam level.
const CA_TRIVIA = /how many|total number|how much/i;
const MAX_SAME = 2; // per paper: questions sharing a sub-topic, or the same opening words

// GS: two questions in one paper must not share a rare word (a name like "Talikota" or
// "Monazite") or a GK fact, or one would give away the other's answer.
const RARE_DF = 12; // a word in at most this many GS questions counts as rare
const words = (text) => new Set((text || '').toLowerCase().match(/[a-z]{5,}/g) || []);

const opening = (stem) => (stem || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 6).join(' ');

/** The stem without its numbers: two sums that differ only in the numbers have the same shape. */
const shape = (stem) => (stem || '').replace(/[\d.,]+/g, '#');

/** A question a paper may use beyond the database filter (wording checks). */
function usable(subject, topic, q, def = clerkship) {
  if (def.leaveOut?.codes.includes(q.code) || def.leaveOut?.stem.test(q.stem) || def.leaveOut?.stemBn?.test(q.stemBn ?? '')) return false;
  if (TABLE_MADE.test(q.code)) return false;
  if (subject === 'quant' && !def.geometry && GEOMETRY.test(q.stem)) return false;
  if (topic === 'current_affairs' && CA_TRIVIA.test(q.stem)) return false;
  return true;
}

/** Every topic a section can ask, over all papers and batches. */
const topicsOf = (section, def) => [...new Set([section.topics, ...(section.rotate ?? []), ...(def.batches ?? []).map((b) => b.topics?.[section.subject] ?? {})].flatMap(Object.keys))];

/** A section's topic counts in paper number `n` (1-based): `rotate` replaces its own topics in turn. */
function topicsIn(section, n, batch = null) {
  const topics = { ...section.topics, ...(batch?.topics?.[section.subject] ?? {}) };
  if (!section.rotate) return topics;
  for (const t of new Set(section.rotate.flatMap(Object.keys))) delete topics[t];
  return { ...topics, ...section.rotate[(n - 1) % section.rotate.length] };
}

/** Question filter a model paper may use; shared with the --check run and the tests. */
function eligibility(section, def = clerkship) {
  const f = {
    status: 'PUBLISHED',
    subject: section.subject,
    topic: { $in: topicsOf(section, def) },
    'stem.en': { $nin: [null, ''] },
    'stem.bn': { $nin: [null, ''] },
    media: { $in: [null, []] },
    ...(def.noPyq
      ? { 'exam_targets.category': def.category, 'pyq.is_pyq': { $ne: true } }
      : { 'pyq.refs.exam_name': { $not: /Clerkship/ } }),
  };
  if (section.subject === 'gs') {
    f.$or = [
      { 'source_check.status': 'SOURCE_VERIFIED', topic: { $ne: 'current_affairs' } },
      { topic: 'current_affairs', subtopic: def.currentAffairsSubtopic },
      // Our own checked questions in db/question_sets/.
      { concept_tags: 'question_set' },
    ];
  }
  return f;
}

/**
 * The words of an English item without its instruction line ("Choose the option that ..."),
 * and how much two items share: "Moumita is agree with the suggestion" repeats
 * "Subhash is agree with the decision".
 */
const sentenceWords = (stem) => new Set((/"([^"]+)"\s*$/.exec(stem || '')?.[1] ?? (stem || '').replace(/^[^:\n]*[:\n]/, '')).toLowerCase().match(/[a-z']+/g) || []);
function alike(a, b) {
  if (a.size < 4 || b.size < 4) return false;
  const both = [...a].filter((w) => b.has(w)).length;
  return both / (a.size + b.size - both) >= 0.4;
}

/** Target difficulty for each slot of a section: the section's mix. `spread` mixes the levels, else they come in blocks. */
function difficultySlots(n, mix = clerkship.difficultyMix, spread = false) {
  const out = [];
  const entries = Object.entries(mix).map(([d, s]) => [Number(d), s * n]);
  const counts = entries.map(([d, x]) => [d, Math.floor(x), x - Math.floor(x)]);
  let left = n - counts.reduce((a, [, c]) => a + c, 0);
  for (const c of [...counts].sort((a, b) => b[2] - a[2])) if (left-- > 0) c[1] += 1;
  for (const [d, c] of counts) for (let i = 0; i < c; i++) out.push(d);
  if (spread) return counts.flatMap(([d, c]) => Array.from({ length: c }, (_, i) => [d, (i + 0.5) / c])).sort((a, b) => a[1] - b[1] || a[0] - b[0]).map(([d]) => d);
  return out.sort((a, b) => ((a * 7919) % 5) - ((b * 7919) % 5));
}

// Each list ends with every level, so a topic with no question at the wanted level still fills
// the slot from the nearest level it has (extending a list only changes picks that used to fail).
const NEAREST = { 1: [1, 2, 3, 4, 5], 2: [2, 3, 1, 4, 5], 3: [3, 2, 4, 1, 5], 4: [4, 3, 5, 2, 1], 5: [5, 4, 3, 2, 1] };
// Current affairs never goes above exam level (3), even in a hard paper.
const CA_NEAREST = { 1: [1, 2, 3], 2: [2, 3, 1], 3: [3, 2, 1], 4: [3, 2, 1], 5: [3, 2, 1] };
// Hard papers pick first (hard questions are scarcest), then easy, then exam level.
const LEVEL_ORDER = { hard: 0, easy: 1, standard: 2 };

/**
 * Picks every paper. `pools` maps subject -> topic -> questions sorted by rank.
 * A question is used once across all papers; inside a paper a pattern appears once when
 * the pool allows, so two questions never test the same trick.
 */
function pickPapers(pools, batch = null, used = new Set(), def = clerkship) {
  // No batch: the first build exactly as it was made (five exam-level papers).
  const levels = batch ? batch.levels : Array(def.count).fill(null);
  const first = batch ? batch.first : 1;
  const order = levels.map((l, i) => i).sort((a, b) => (LEVEL_ORDER[levels[a]] ?? 2) - (LEVEL_ORDER[levels[b]] ?? 2) || a - b);
  const papers = [];
  const sentences = []; // English items already chosen, over all papers of this run
  for (const p of order) {
    const level = levels[p];
    const mix = level ? def.levels[level].mix : def.difficultyMix;
    const sections = [];
    for (const section of def.sections) {
      const topics = topicsIn(section, first + p, batch);
      const slots = difficultySlots(section.count, mix, def.spread);
      const guarded = section.subject === 'gs' || section.guard;
      const maxOpening = def.spread && guarded ? 1 : MAX_SAME;
      const patterns = new Set();
      const seen = new Map(); // "sub:<subtopic>" / "open:<first words>" -> count in this paper
      const bump = (k) => seen.set(k, (seen.get(k) || 0) + 1);
      const terms = new Set(); // rare words and fact ids already in this paper (GS, and a section with `guard`)
      const clashes = (q) => (q.rare || []).some((w) => terms.has(w));
      const roomFor = (q) => !clashes(q) && (!q.subtopic || (seen.get(`sub:${q.subtopic}`) || 0) < MAX_SAME) && (!q.opening || (seen.get(`open:${q.opening}`) || 0) < maxOpening) && !(q.sentence && sentences.some((x) => alike(x, q.sentence)));
      const chosen = [];
      let s = 0;
      let owedHard = 0; // level-4 slots a topic could not fill; the next topic that can, does
      for (const [topic, n] of Object.entries(topics)) {
        const pool = pools[section.subject]?.[topic] ?? [];
        if (section.grouped === topic) {
          chosen.push(...pickPassage(pool, n, used, mix).map((q) => ({ code: q.code, subject: section.subject, topic, difficulty: q.difficulty })));
          s += n;
          continue;
        }
        for (let k = 0; k < n; k++) {
          const slot = slots[(s + p * 7) % slots.length];
          const want = slot === 3 && owedHard > 0 && topic !== 'current_affairs' && pool.some((q) => q.difficulty === 4 && !used.has(q.code)) ? 4 : slot;
          s += 1;
          const free = pool.filter((q) => !used.has(q.code));
          const varied = free.filter(roomFor);
          const fresh = varied.filter((q) => !q.pattern || !patterns.has(q.pattern));
          const order = topic === 'current_affairs' ? CA_NEAREST[want] : NEAREST[want];
          let pick = null;
          for (const list of [fresh, varied, free.filter((q) => !clashes(q)), free]) {
            for (const d of order) {
              pick = list.find((q) => q.difficulty === d);
              if (pick) break;
            }
            if (pick) break;
          }
          if (!pick) throw new Error(`Model paper ${first + p}: no question left for ${section.subject}/${topic}`);
          used.add(pick.code);
          if (pick.sentence) sentences.push(pick.sentence);
          if (slot === 4 && pick.difficulty < 4) owedHard += 1;
          if (want === 4 && slot !== 4 && pick.difficulty === 4) owedHard -= 1;
          if (pick.pattern) patterns.add(pick.pattern);
          if (pick.subtopic) bump(`sub:${pick.subtopic}`);
          bump(`open:${pick.opening}`);
          for (const w of pick.rare || []) terms.add(w);
          chosen.push({ code: pick.code, subject: section.subject, topic, difficulty: pick.difficulty });
        }
      }
      sections.push(chosen);
    }
    papers[p] = { code: `${def.prefix}-${first + p}`, ...(level ? { level } : {}), questions: def.layout === 'sections' ? sections.flat() : def.layout === 'rounds' ? rounds(sections.flat()) : layout(sections) };
  }
  return papers;
}

/** The questions of one reading passage, in order: the unused passage nearest to the level's average difficulty. */
function pickPassage(pool, n, used, mix) {
  const want = Object.entries(mix).reduce((a, [d, x]) => a + Number(d) * x, 0);
  const by = new Map();
  for (const q of pool) if (q.passage && !used.has(q.code)) by.set(q.passage, [...(by.get(q.passage) ?? []), q]);
  const avg = (qs) => qs.reduce((a, q) => a + q.difficulty, 0) / qs.length;
  const best = [...by.values()].filter((qs) => qs.length === n).sort((a, b) => Math.abs(avg(a) - want) - Math.abs(avg(b) - want))[0];
  if (!best) throw new Error(`No unused passage with ${n} questions`);
  const picked = best.sort((a, b) => (a.code < b.code ? -1 : 1));
  picked.forEach((q) => used.add(q.code));
  return picked;
}

/** One question of every topic in turn: the first of each, then the second of each, ... */
function rounds(questions) {
  const nth = new Map();
  const turn = questions.map((q) => {
    nth.set(q.topic, (nth.get(q.topic) ?? 0) + 1);
    return nth.get(q.topic);
  });
  return questions.map((q, i) => [q, turn[i], i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([q]) => q);
}

/** Q1–30 English, then GS and Arithmetic spread evenly through the rest (as in the 2023 paper). */
function layout([english, gs, quant]) {
  const rest = [];
  const total = gs.length + quant.length;
  let qi = 0;
  let gi = 0;
  for (let i = 0; i < total; i++) {
    const quantDue = Math.floor(((i + 1) * quant.length) / total) > Math.floor((i * quant.length) / total);
    if (quantDue && qi < quant.length) rest.push(quant[qi++]);
    else if (gi < gs.length) rest.push(gs[gi++]);
    else rest.push(quant[qi++]);
  }
  return [...english, ...rest];
}

async function loadPools(rankOf = rank, def = clerkship) {
  const pools = {};
  // A set question later taken out of its file can still sit in this database, but never reaches production.
  const sets = require('./seedQuestionSets');
  const inFiles = new Set(sets.setFiles().flatMap((f) => sets.readSet(f).questions.map((q) => sets.codeOf(q.k))));
  for (const section of def.sections) {
    const docs = await Question.find(eligibility(section, def)).select('code topic concept_tags subtopic difficulty pattern stem.en stem.bn options.text.en fact_ids').lean();
    const rows = [];
    for (const q of docs) {
      if (/^WBS-/.test(q.code) && !inFiles.has(q.code)) continue;
      const row = { code: q.code, topic: q.topic, difficulty: q.difficulty, pattern: q.pattern ?? null, subtopic: q.subtopic ?? null, stem: q.stem?.en ?? '', stemBn: q.stem?.bn ?? '', r: rankOf(q.code) };
      if (!usable(section.subject, q.topic, row, def)) continue;
      // Older sums have no pattern name; the shape of the sentence does the same job.
      if (def.oneShape && section.subject === 'quant') row.pattern ??= shape(row.stem);
      row.passage = (q.concept_tags || []).find((x) => x.startsWith('passage:')) ?? null;
      row.opening = opening(row.stem);
      if (def.oneShape && section.subject === 'english') {
        // Every item of a kind has the same instruction line, so its own sentence is compared instead.
        row.sentence = sentenceWords(row.stem);
        row.opening = [...row.sentence].slice(0, 6).join(' ');
      }
      row.words = words(`${row.stem} ${(q.options || []).map((o) => o.text?.en ?? '').join(' ')}`);
      row.facts = (q.fact_ids || []).map((f) => `fact:${f}`);
      rows.push(row);
    }
    if (section.subject === 'gs' || section.guard) {
      const df = new Map();
      for (const r of rows) for (const w of r.words) df.set(w, (df.get(w) || 0) + 1);
      for (const r of rows) r.rare = [...[...r.words].filter((w) => df.get(w) <= RARE_DF), ...r.facts];
    }
    const byTopic = {};
    for (const row of rows) {
      delete row.words;
      delete row.stemBn;
      (byTopic[row.topic] ??= []).push(row);
    }
    for (const list of Object.values(byTopic)) list.sort((a, b) => (a.r < b.r ? -1 : 1));
    pools[section.subject] = byTopic;
  }
  return pools;
}

/** Questions in the papers of the exams named in `apartFrom`: many students take both exams. */
const usedElsewhere = (def) => new Set((def.apartFrom ?? []).flatMap((file) => JSON.parse(fs.readFileSync(papersFile({ file }), 'utf8')).papers.flatMap((p) => p.questions.map((q) => q.code))));

/** Codes in the frozen file that are no longer published (they make a paper unavailable). */
async function missingCodes(file) {
  const codes = file.papers.flatMap((p) => p.questions.map((q) => q.code));
  const live = new Set((await Question.find({ code: { $in: codes }, status: 'PUBLISHED' }).select('code').lean()).map((q) => q.code));
  return codes.filter((c) => !live.has(c));
}

/** The papers' generated questions in full, for databases that number them differently (seedModelPaperQuestions.js). */
async function writeBundle(def, papers, { keep = false } = {}) {
  if (!def.bundle) return;
  const { bundleFile, toBundle } = require('./seedModelPaperQuestions');
  const codes = new Set(papers.flatMap((p) => p.questions.map((q) => q.code)));
  // Questions already in the bundle stay as they are: here the same code can be another question.
  const file = bundleFile(def);
  const kept = keep && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).questions.filter((q) => codes.has(q.code)) : [];
  for (const q of kept) codes.delete(q.code);
  const docs = await Question.find({ code: { $in: [...codes] } }).select('+correct_option_id +solution').lean();
  const questions = [...kept, ...toBundle(docs)].sort((a, b) => (a.code < b.code ? -1 : 1));
  fs.writeFileSync(file, `${JSON.stringify({ questions }, null, 1)}\n`);
}

function report(papers) {
  for (const p of papers) {
    const by = (k) => Object.entries(p.questions.reduce((a, q) => ({ ...a, [q[k]]: (a[q[k]] || 0) + 1 }), {})).map(([x, n]) => `${x}:${n}`).join(' ');
    const avg = (p.questions.reduce((a, q) => a + q.difficulty, 0) / p.questions.length).toFixed(2);
    console.log(`${p.code} ${p.level ?? 'standard'}: ${p.questions.length} questions · ${by('subject')} · difficulty ${by('difficulty')} · avg ${avg}`);
  }
}

async function main(argv = process.argv.slice(2)) {
  const exam = argv.includes('--exam') ? argv[argv.indexOf('--exam') + 1] : clerkship.file;
  const def = require('../db/model_papers').map((e) => e.def).find((d) => d.file === exam);
  if (!def) throw new Error(`No model paper definition ${exam}`);
  const OUT = papersFile(def);
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    if (argv.includes('--check')) {
      const file = JSON.parse(fs.readFileSync(OUT, 'utf8'));
      const missing = await missingCodes(file);
      console.log(missing.length ? `MISSING ${missing.length}: ${missing.join(', ')}` : `All ${file.papers.length} model papers are complete.`);
      process.exitCode = missing.length ? 1 : 0;
      return;
    }
    if (argv.includes('--add')) {
      const file = JSON.parse(fs.readFileSync(OUT, 'utf8'));
      const have = new Set(file.papers.map((p) => p.code));
      const used = new Set([...usedElsewhere(def), ...file.papers.flatMap((p) => p.questions.map((q) => q.code))]);
      // Paper questions that have another code in this database (scripts/seedModelPaperQuestions.js).
      const { codes = {} } = (await mongoose.connection.db.collection('seed_state').findOne({ _id: 'model_papers' })) ?? {};
      for (const code of Object.values(codes)) used.add(code);
      // The same sentence with other wrong options is still the same question.
      const { bundleFile } = require('./seedModelPaperQuestions');
      if (def.bundle && fs.existsSync(bundleFile(def))) {
        const stems = JSON.parse(fs.readFileSync(bundleFile(def), 'utf8')).questions.map((q) => q.stem.en);
        for (const q of await Question.find({ 'stem.en': { $in: stems } }).select('code').lean()) used.add(q.code);
      }
      for (const batch of def.batches.slice(def === clerkship ? 1 : 0)) {
        if (have.has(`${def.prefix}-${batch.first}`)) continue;
        const added = pickPapers(await loadPools(rankWith(batch.seed), def), batch, used, def);
        file.papers.push(...added);
        (file.batches ??= [{ seed: file.seed, built_at: file.built_at, first: 1 }]).push({ seed: batch.seed, built_at: new Date().toISOString().slice(0, 10), first: batch.first });
        report(added);
      }
      fs.writeFileSync(OUT, `${JSON.stringify(file, null, 1)}
`);
      await writeBundle(def, file.papers, { keep: true });
      return;
    }
    if (fs.existsSync(OUT) && JSON.parse(fs.readFileSync(OUT, 'utf8')).papers.length && !argv.includes('--rebuild')) {
      console.log(`${path.basename(OUT)} exists; pass --rebuild to choose new questions.`);
      return;
    }
    const start = def === clerkship ? null : def.batches[0];
    const papers = pickPapers(await loadPools(start ? rankWith(start.seed) : rank, def), start, usedElsewhere(def), def);
    const out = { exam: def.exam, seed: start?.seed ?? SEED, built_at: new Date().toISOString().slice(0, 10), papers };
    fs.writeFileSync(OUT, `${JSON.stringify(out, null, 1)}\n`);
    await writeBundle(def, papers);
    report(papers);
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });

module.exports = { main, topicsIn, loadPools, eligibility, usable, difficultySlots, pickPapers, layout, rounds, missingCodes, SEED };
