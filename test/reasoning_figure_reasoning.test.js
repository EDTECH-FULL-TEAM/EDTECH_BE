'use strict';

/**
 * Reasoning: Figure Reasoning. Every question of the exported set and about 400 fresh ones is solved
 * again from the English words and the figure JSON alone, by another method than the generator's:
 * pictures are rasterised on a 50 × 50 grid and compared cell by cell; series are tested option by
 * option; triangles are counted from triples of lines and rectangles from pairs of lines.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_figure_reasoning');
const set = require('../db/question_sets/reasoning/figure_reasoning.json');
const patternsDoc = require('../db/patterns/reasoning/figure_reasoning');
const lesson = require('../db/lessons/reasoning/figure_reasoning');
const { checkSet } = require('../scripts/seedQuestionSets');

const BN = /[ঀ-৿]/;
const FIG = /```figure\n([\s\S]*?)\n```/;
const LETTERS = ['A', 'B', 'C', 'D'];

// ───────────────────────────── pictures as cells ─────────────────────────────
const CELL = 2;
const centre = (s) => (s.pts ? [0, 1].map((k) => s.pts.reduce((a, p) => a + p[k], 0) / s.pts.length) : [s.x, s.y]);
function insidePolygon(x, y, pts) {
  let turns = 0;
  for (let i = 0; i < pts.length; i++) {
    const [a, b] = [pts[i], pts[(i + 1) % pts.length]];
    const side = (b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1]);
    if (a[1] <= y && b[1] > y && side > 0) turns++;
    else if (a[1] > y && b[1] <= y && side < 0) turns--;
  }
  return turns !== 0;
}
/** Set of "layer,x,y": layer 0 = drawn lines, 1 / 2 = solid / shaded areas. */
function raster(shapes) {
  const out = new Set();
  const put = (l, x, y) => out.add(`${l},${Math.floor(x / CELL + 1e-6)},${Math.floor(y / CELL + 1e-6)}`);
  const stroke = (a, b) => {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5) || 1;
    for (let i = 0; i <= n; i++) put(0, a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n);
  };
  for (const s of shapes) {
    if (s.k === 'c') {
      for (let i = 0; i < 180; i++) put(0, s.x + s.r * Math.cos(i / 28.65), s.y + s.r * Math.sin(i / 28.65));
      if (s.f) for (let x = 1; x < 100; x += CELL) for (let y = 1; y < 100; y += CELL) if (Math.hypot(x - s.x, y - s.y) < s.r) put(s.f, x, y);
    } else {
      assert.ok(s.k === 'p' || s.k === 'l', `unexpected shape ${s.k}`);
      for (let i = 1; i < s.pts.length; i++) stroke(s.pts[i - 1], s.pts[i]);
      if (s.k === 'p') {
        stroke(s.pts.at(-1), s.pts[0]);
        if (s.f) for (let x = 1; x < 100; x += CELL) for (let y = 1; y < 100; y += CELL) if (insidePolygon(x, y, s.pts)) put(s.f, x, y);
      }
    }
  }
  return out;
}
const cells = (set_) => [...set_].map((c) => c.split(',').map(Number));
function covered(list, target, dx = 0, dy = 0) {
  return list.every(([l, x, y]) => {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (target.has(`${l},${x + dx + i},${y + dy + j}`)) return true;
    return false;
  });
}
const sameCells = (a, b) => covered(cells(a), b) && covered(cells(b), a);
const same = (a, b) => sameCells(raster(a), raster(b));

function apply(shapes, f) {
  const at = (p) => { const [x, y] = f(p[0] - 50, p[1] - 50); return [x + 50, y + 50]; };
  return shapes.map((s) => {
    if (s.pts) return { ...s, pts: s.pts.map(at) };
    const [x, y] = at([s.x, s.y]);
    return { ...s, x, y };
  });
}
const turn = (k) => { const a = (k * Math.PI) / 4; return (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
const flipX = (x, y) => [-x, y];
const flipY = (x, y) => [x, -y];
const outline = (shapes) => shapes.map((s) => (s.k === 'l' ? s : { ...s, f: 0 }));
/** The eighths of a turn that lay a's lines on b's lines. */
const turnsBetween = (a, b) => { const target = raster(outline(b)); return [0, 1, 2, 3, 4, 5, 6, 7].filter((k) => sameCells(raster(apply(outline(a), turn(k))), target)); };

const only = (hits, what) => { assert.equal(hits.length, 1, `${what}: ${hits.length} answers fit (${hits})`); return hits[0]; };

// ───────────────────────────── shapes in words ─────────────────────────────
const sidesOf = (s) => (s.k === 'c' ? 0 : s.pts.length);
const isDot = (s) => s.k === 'c' && s.f === 1 && s.r <= 4;
const isCounted = (shapes) => shapes.length > 1 && ['c', 'p'].includes(shapes[0].k) && shapes.slice(1).every(isDot);
const isNest = (shapes) => shapes.length === 2 && shapes.every((s, i) => (s.k === 'c' || s.k === 'p') && Math.hypot(...centre(s).map((v) => v - 50)) < 8 && radius(s) > (i ? 15 : 40));
const radius = (s) => (s.k === 'c' ? s.r : Math.max(...s.pts.map((p) => Math.hypot(p[0] - 50, p[1] - 50))));
const box = (s) => [0, 1].map((k) => Math.round(Math.max(...s.pts.map((p) => p[k])) - Math.min(...s.pts.map((p) => p[k]))));
const isFrame = (s) => s.k === 'p' && box(s).join() === '84,84';
function moverType(s) {
  if (s.k === 'c') return s.r === 8 && s.f === 1 ? 'dot' : null;
  if (s.k !== 'p') return null;
  if (s.pts.length === 4 && box(s).join() === '16,16' && !s.f) return 'square';
  if (s.pts.length === 3 && box(s).join() === '20,18' && s.f === 2) return 'triangle';
  return null;
}
/** Which of the 8 places round the square (0 = top left, clockwise). */
function placeOf(s) {
  const [x, y] = centre(s);
  if (Math.hypot(x - 50, y - 50) < 20) return null;
  return (Math.round(Math.atan2(y - 50, x - 50) / (Math.PI / 4)) + 8 + 3) % 8;
}

// ───────────────────────────── series ─────────────────────────────
/** Same step each time; with five values the step may also grow evenly. */
function regular(v, m) {
  const norm = (x) => (m ? ((x % m) + m) % m : x);
  const d = v.slice(1).map((x, i) => norm(x - v[i]));
  if (d.every((x) => x === d[0])) return true;
  if (v.length < 5) return false;
  const dd = d.slice(1).map((x, i) => norm(x - d[i]));
  return dd.every((x) => x === dd[0]);
}
const FILL = (s) => s.f ?? 0;
function turningOk(seq) {
  if (seq.every((p) => same(p, seq[0]))) return true;
  const turns = seq.map((p) => turnsBetween(seq[0], p));
  if (turns.some((t) => t.length === 0)) return false;
  const solids = seq.map((p) => p.find((s) => s.k === 'p') ?? p.find((s) => s.k === 'c'));
  if (solids[0] && !regular(solids.map(FILL), 3)) return false;
  if (turns.every((t) => t.length === 8)) return true;
  return regular(turns.map((t) => t[0]), 8);
}
function seriesOk(seq) {
  if (seq[0].some(isFrame)) {
    const types = seq[0].map(moverType).filter(Boolean);
    const rest = [];
    for (const p of seq) {
      const movers = p.filter((s) => moverType(s) && placeOf(s) !== null);
      if (movers.map(moverType).sort().join() !== [...types].sort().join()) return false;
      rest.push(p.filter((s) => !isFrame(s) && !movers.includes(s)));
    }
    for (const type of types) {
      const places = seq.map((p) => placeOf(p.find((s) => moverType(s) === type && placeOf(s) !== null)));
      if (!regular(places, 8)) return false;
    }
    return rest[0].length ? turningOk(rest) : rest.every((r) => r.length === 0);
  }
  if (seq.every(isCounted)) {
    return regular(seq.map((p) => sidesOf(p[0])), 0) && regular(seq.map((p) => p.length - 1), 0);
  }
  return turningOk(seq);
}
function solveSeries(d) {
  const shown = d.panels.filter((p) => !p.ask).map((p) => p.shapes);
  assert.ok(shown.length >= 3 && d.panels.at(-1).ask);
  return only(d.options.map((o, i) => (seriesOk([...shown, o.shapes]) ? i : -1)).filter((i) => i >= 0), 'series');
}

// ───────────────────────────── other patterns ─────────────────────────────
function solveEmbedded(d) {
  const small = cells(raster(d.panels[0].shapes));
  const holds = d.options.map((o) => {
    const large = raster(o.shapes);
    // Cell for cell (no nearness allowed); 3 % slack for the corners of slanting lines.
    const slack = Math.floor(small.length * 0.03);
    for (let dx = -40; dx <= 40; dx++) {
      for (let dy = -40; dy <= 40; dy++) {
        let miss = 0;
        for (const [l, x, y] of small) if (!large.has(`${l},${x + dx},${y + dy}`) && ++miss > slack) break;
        if (miss <= slack) return true;
      }
    }
    return false;
  });
  return only([0, 1, 2, 3].filter((i) => holds[i]), 'embedded');
}

const invert = (shapes) => shapes.map((s) => (s.k === 'l' ? s : { ...s, f: [1, 0, 2][s.f ?? 0] }));
function solveAnalogy(d) {
  const [P, Q, R] = d.panels.map((p) => p.shapes);
  const rules = [];
  for (const mirror of [false, true]) {
    for (const k of [0, 2, 4, 6]) {
      for (const inv of [false, true]) {
        rules.push((s) => { const m = apply(mirror ? apply(s, flipX) : s, turn(k)); return inv ? invert(m) : m; });
      }
    }
  }
  const fitting = rules.filter((r) => same(r(P), Q));
  const match = (want) => d.options.map((o, i) => (want.some((w) => same(w, o.shapes)) ? i : -1)).filter((i) => i >= 0);
  if (fitting.length) return only(match(fitting.map((r) => r(R))), 'analogy by turning');
  if (isNest(P)) {
    assert.ok(sidesOf(Q[0]) === sidesOf(P[1]) && sidesOf(Q[1]) === sidesOf(P[0]), 'P to Q swaps inner and outer');
    const hits = d.options.map((o, i) => (sidesOf(o.shapes[0]) === sidesOf(R[1]) && sidesOf(o.shapes[1]) === sidesOf(R[0]) && FILL(o.shapes[1]) === FILL(Q[1]) && FILL(o.shapes[0]) === 0 ? i : -1)).filter((i) => i >= 0);
    return only(hits, 'analogy by swapping');
  }
  assert.ok([P, Q, R].every(isCounted), 'no rule found from P to Q');
  const sides = sidesOf(R[0]) + sidesOf(Q[0]) - sidesOf(P[0]);
  const dots = R.length + Q.length - P.length;
  assert.equal(R.length - sidesOf(R[0]), P.length - sidesOf(P[0]), 'R has the same dots-to-sides gap as P, so "add" and "gap" rules agree');
  return only(d.options.map((o, i) => (sidesOf(o.shapes[0]) === sides && o.shapes.length === dots ? i : -1)).filter((i) => i >= 0), 'analogy by counting');
}

function threeOne(values) {
  return values.map((v, i) => { const rest = values.filter((_, j) => j !== i); return rest.every((r) => r === rest[0]) && v !== rest[0] ? i : -1; }).filter((i) => i >= 0);
}
function solveOdd(d) {
  const pics = d.panels.map((p) => p.shapes);
  let props;
  if (pics.every(isNest)) {
    props = [(p) => sidesOf(p[0]) === sidesOf(p[1]), (p) => sidesOf(p[0]), (p) => sidesOf(p[1]), (p) => FILL(p[1])];
  } else if (pics.every(isCounted)) {
    const n = (p) => sidesOf(p[0]);
    const k = (p) => p.length - 1;
    props = [(p) => k(p) - n(p), n, k, (p) => n(p) % 2, (p) => k(p) % 2, (p) => k(p) > n(p)];
  } else {
    // "Can it be turned into the others?" Exactly one figure must be unreachable by the three that match.
    const match = pics.map((a) => pics.map((b) => turnsBetween(a, b).length > 0));
    const odd = [0, 1, 2, 3].filter((i) => [0, 1, 2, 3].every((j) => (i === j ? true : !match[i][j])));
    const rest = [0, 1, 2, 3].filter((i) => i !== odd[0]);
    assert.ok(rest.every((i) => rest.every((j) => match[i][j])), 'the other three are turns of one figure');
    assert.ok(turnsBetween(apply(pics[odd[0]], flipX), pics[rest[0]]).length, 'the odd one is the mirror image');
    return only(odd, 'odd by turning');
  }
  const singled = new Set(props.flatMap((p) => threeOne(pics.map(p))));
  return only([...singled], 'odd by property');
}

// Letters that do not change in a side mirror / in water; N, S, Z look the same under both flips.
const KEEPS = { x: 'AHIMOTUVWXY08', y: 'BCDEHIKOX03' };
function seenAs(ch, x, y) {
  if (x && y) return 'HINOSXZ08'.includes(ch) ? ch : `${ch}xy`;
  if (x) return KEEPS.x.includes(ch) ? ch : `${ch}x`;
  if (y) return KEEPS.y.includes(ch) ? ch : 'NSZ'.includes(ch) ? `${ch}x` : `${ch}y`;
  return ch;
}
function solveMirror(d, words) {
  const water = /water/i.test(words);
  assert.ok(water !== /mirror/i.test(words), `mirror or water: ${words}`);
  const inAxis = (s) => (s.pts ? s.pts.some((p) => (water ? p[1] >= 92 : p[0] >= 93)) : false);
  assert.ok(d.panels[0].shapes.some(inAxis), 'the mirror / water is drawn');
  const object = d.panels[0].shapes.filter((s) => !inAxis(s));
  if (object[0].k === 't') {
    const want = object.map((g) => ({ x: water ? g.x : 100 - g.x, seen: seenAs(g.s, !water, water) })).sort((a, b) => a.x - b.x).map((g) => g.seen).join(' ');
    const read = (shapes) => shapes.slice().sort((a, b) => a.x - b.x).map((g) => seenAs(g.s, g.flip === 'x', g.flip === 'y')).join(' ');
    const got = d.options.map((o) => read(o.shapes));
    assert.equal(new Set(got).size, 4, `answer pictures must look different: ${got}`);
    return only(got.map((g, i) => (g === want ? i : -1)).filter((i) => i >= 0), 'mirror text');
  }
  const want = apply(object, water ? flipY : flipX);
  return only(d.options.map((o, i) => (same(o.shapes, want) ? i : -1)).filter((i) => i >= 0), 'mirror shape');
}

// ── counting from the lines ──
function joinedLines(shapes) {
  let segs = shapes.map((s) => { assert.ok(s.k === 'l' && s.pts.length === 2); return s.pts; });
  const off = ([a, b], p) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  const along = ([a, b], p) => ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  for (let merged = true; merged;) {
    merged = false;
    for (let i = 0; i < segs.length && !merged; i++) {
      for (let j = i + 1; j < segs.length && !merged; j++) {
        const [s, t] = [segs[i], segs[j]];
        const len = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]);
        const [u, v] = t.map((p) => along(s, p)).sort((a, b) => a - b);
        if (off(s, t[0]) < 0.4 && off(s, t[1]) < 0.4 && u <= len + 0.4 && v >= -0.4) {
          const all = [...s, ...t].sort((p, q) => along(s, p) - along(s, q));
          segs[i] = [all[0], all[3]];
          segs.splice(j, 1);
          merged = true;
        }
      }
    }
  }
  return segs;
}
function meet([a, b], [c, d]) {
  const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
  if (Math.abs(den) < 1e-6) return null;
  const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
  const u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
  return t > -0.01 && t < 1.01 && u > -0.01 && u < 1.01 ? [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])] : null;
}
function countTriangles(shapes) {
  const lines = joinedLines(shapes);
  let n = 0;
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) for (let k = j + 1; k < lines.length; k++) {
    const p = meet(lines[i], lines[j]);
    const q = p && meet(lines[j], lines[k]);
    const r = q && meet(lines[i], lines[k]);
    if (r && Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) > 6) n++;
  }
  return n;
}
function countRectangles(shapes, square) {
  const lines = joinedLines(shapes);
  const flat = lines.filter(([a, b]) => Math.abs(a[1] - b[1]) < 0.2);
  const tall = lines.filter(([a, b]) => Math.abs(a[0] - b[0]) < 0.2);
  assert.equal(flat.length + tall.length, lines.length, 'rectangle questions use upright lines only');
  const ys = [...new Set(flat.map((s) => s[0][1]))].sort((a, b) => a - b);
  const xs = [...new Set(tall.map((s) => s[0][0]))].sort((a, b) => a - b);
  const spans = (list, k, at, from, to) => list.some((s) => Math.abs(s[0][1 - k] - at) < 0.2 && Math.min(s[0][k], s[1][k]) <= from + 0.2 && Math.max(s[0][k], s[1][k]) >= to - 0.2);
  let n = 0;
  for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) for (let k = 0; k < ys.length; k++) for (let l = k + 1; l < ys.length; l++) {
    const [x1, x2, y1, y2] = [xs[i], xs[j], ys[k], ys[l]];
    if (square && Math.abs(x2 - x1 - (y2 - y1)) > 0.6) continue;
    if (spans(flat, 0, y1, x1, x2) && spans(flat, 0, y2, x1, x2) && spans(tall, 1, x1, y1, y2) && spans(tall, 1, x2, y1, y2)) n++;
  }
  return n;
}

/** The right answer (English text of the option) worked out from the words and the figure alone. */
function solve(stemEn, pattern) {
  const found = FIG.exec(stemEn);
  assert.ok(found, `no figure: ${stemEn}`);
  const d = JSON.parse(found[1]);
  const words = stemEn.replace(FIG, '').trim();
  if (/How many|Count all|total number/.test(words)) {
    const what = /(triangles|squares|rectangles)/.exec(words)[1];
    const shapes = d.panels[0].shapes;
    return String(what === 'triangles' ? countTriangles(shapes) : countRectangles(shapes, what === 'squares'));
  }
  const letter = (i) => `Figure ${LETTERS[i]}`;
  if (/mirror|water/i.test(words)) return letter(solveMirror(d, words));
  if (/"\?"|comes next|to continue|comes next|come in place/.test(words)) return letter(solveSeries(d));
  if (/hidden in one|find the given figure|contains the given figure/.test(words)) return letter(solveEmbedded(d));
  if (/related to figure|changes into|P : Q :: R/.test(words)) return letter(solveAnalogy(d));
  if (/odd figure|is different|does not belong/.test(words)) return `Figure ${solveOdd(d) + 1}`;
  throw new Error(`unparsed question (${pattern}): ${words}`);
}

// ───────────────────────────── tests ─────────────────────────────
const fromSet = set.questions.map((q) => ({
  id: q.k, pattern: q.pattern, difficulty: q.d, stem: q.q, answer: q.o[0],
  options: q.o.map((en, i) => ({ en, bn: q.obn?.[i] ?? en })), steps: q.steps,
}));
function fresh() {
  seed(77);
  const out = [];
  const { gens } = gen.topics[0];
  for (let i = 0; out.length < 400 && i < 2000; i++) {
    const q = gens[i % gens.length]();
    if (q) out.push({ id: `new-${i}`, pattern: q.pattern, difficulty: q.difficulty, stem: q.stem, answer: q.options.find((o) => o.oid === q.correct_option_id).text.en, options: q.options.map((o) => o.text), steps: q.solution.steps, traps: q.solution.traps });
  }
  return out;
}
const digits = (s) => (s.replace(FIG, '').match(/\d+/g) || []).sort().join();

function check(list) {
  for (const q of list) {
    let want;
    try { want = solve(q.stem.en, q.pattern); } catch (e) { throw new Error(`${q.id}: ${e.message}\n${q.stem.en}`); }
    assert.equal(q.answer, want, `${q.id}\n${q.stem.en}`);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.en)).size, 4, q.id);
    assert.equal(new Set(q.options.map((o) => o.bn)).size, 4, q.id);
    assert.equal(FIG.exec(q.stem.en)[1], FIG.exec(q.stem.bn)[1], `${q.id}: same picture in both languages`);
    assert.ok(!BN.test(q.stem.en) && BN.test(q.stem.bn.replace(FIG, '')), q.id);
    assert.equal(digits(q.stem.en), digits(q.stem.bn), `${q.id}: numbers differ`);
    assert.ok(q.steps.length >= 2 && q.steps.length <= 5, `${q.id}: ${q.steps.length} steps`);
    for (const s of q.steps) {
      assert.ok(!BN.test(s.en) && BN.test(s.bn), `${q.id}: ${s.bn}`);
      assert.equal(digits(s.en), digits(s.bn), `${q.id}: numbers differ\n${s.en}\n${s.bn}`);
      assert.ok(!/undefined|NaN|null/.test(s.en + s.bn), `${q.id}: ${s.en}`);
    }
    for (const t of q.traps || []) assert.ok(!BN.test(t.note.en) && BN.test(t.note.bn));
    const named = /Figure ([A-D])\b/.exec(q.steps.map((s) => s.en).join(' '));
    if (named && /^Figure [A-D]$/.test(q.answer)) assert.equal(`Figure ${named[1]}`, q.answer, `${q.id}: the solution names another picture`);
  }
}

test('every question of the exported set is solved again from its words and picture', () => {
  assert.equal(set.questions.length, 240);
  assert.deepEqual(checkSet(set, 'figure_reasoning'), []);
  check(fromSet);
  assert.equal(new Set(fromSet.map((q) => q.stem.en)).size, 240);
});

test('400 freshly generated questions are solved the same way', () => {
  const list = fresh();
  assert.equal(list.length, 400);
  check(list);
});

test('patterns, difficulty mix and answer positions', () => {
  const keys = patternsDoc.patterns.map((p) => p.key).sort();
  assert.deepEqual([...new Set(fromSet.map((q) => q.pattern))].sort(), keys);
  assert.deepEqual([1, 2, 3, 4, 5].map((d) => fromSet.filter((q) => q.difficulty === d).length), [36, 60, 72, 48, 24]);
  for (const key of keys) {
    const at = new Set(fromSet.filter((q) => q.pattern === key && /^Figure/.test(q.answer)).map((q) => q.answer));
    if (at.size) assert.ok(at.size === 4, `${key}: the answer sits at only ${[...at]}`);
  }
});

test('the worked examples and try-it questions with pictures are right', () => {
  let seen = 0;
  const verify = (question, answer) => {
    if (!FIG.test(question.en)) return;
    assert.equal(FIG.exec(question.en)[1], FIG.exec(question.bn)[1]);
    assert.equal(solve(question.en, 'guide'), answer, question.en);
    seen++;
  };
  for (const p of patternsDoc.patterns) {
    for (const e of [p.example, ...(p.examples || [])].filter(Boolean)) verify(e.question, e.answer.en);
    if (p.tryIt) verify(p.tryIt.question, p.tryIt.options[p.tryIt.correct].en);
  }
  for (const level of lesson.levels) for (const e of level.examples) verify(e.question, e.answer.en);
  if (lesson.practice) verify(lesson.practice.question, lesson.practice.answer.en);
  assert.ok(seen >= 20, `only ${seen} pictured examples`);
});
