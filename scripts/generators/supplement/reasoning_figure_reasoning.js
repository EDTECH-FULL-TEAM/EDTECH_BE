'use strict';

/**
 * Reasoning: Figure Reasoning (picture questions). Every question holds a ```figure block
 * that the site draws (ReasonFigure.jsx).
 *
 * Six question types, one per pattern in db/patterns/reasoning/figure_reasoning.js:
 *   figure_series    3 or 4 pictures then "?": turning, growing turn, moving marks, fill cycle (d1-5)
 *   embedded_figure  which larger figure holds the small one (same size, not turned)         (d2-4)
 *   figure_analogy   A : B :: C : ?  (turn / mirror / fill change, inner-outer swap, count)  (d2-4)
 *   odd_figure       one of four numbered figures does not belong                            (d1-4)
 *   mirror_water     mirror image / water image of shapes, letters and numbers               (d1-3)
 *   figure_counting  count triangles / squares / rectangles in a drawing                     (d2-5)
 *
 * Nothing is planted: a series is kept only if every simple rule that fits the shown pictures
 * gives the same next picture, an analogy only if every rule that turns A into B gives the same
 * picture from C, an embedded figure only if the small figure lies in exactly one large figure,
 * an odd-one-out only if no other property singles out a different figure, and the counts are
 * made from the drawn line segments.
 */

const { ri, pick, shuffle, sample, T, build } = require('../common');

const TOPIC = 'figure_reasoning';
const LETTERS = ['A', 'B', 'C', 'D'];
const TIME = [0, 30, 40, 50, 70, 80];
const r1 = (v) => Math.round(v * 10) / 10;
const mod = (a, m) => ((a % m) + m) % m;
const block = (d) => `\n\`\`\`figure\n${JSON.stringify(d)}\n\`\`\``;
const stemOf = (text, d) => T(text.en + block(d), text.bn + block(d));
const panel = (shapes, label) => (label ? { shapes, label } : { shapes });
const P = (pts, f = 0) => ({ k: 'p', pts, f });
const L = (...pts) => ({ k: 'l', pts });
const C = (x, y, r, f = 0) => ({ k: 'c', x: r1(x), y: r1(y), r, f });

// ───────────────────────────── geometry ─────────────────────────────
/** The eight turns and flips of a square picture about its centre; rN = N degrees clockwise. */
const OPS = {
  id: (x, y) => [x, y],
  r90: (x, y) => [-y, x],
  r180: (x, y) => [-x, -y],
  r270: (x, y) => [y, -x],
  mx: (x, y) => [-x, y],
  my: (x, y) => [x, -y],
  d1: (x, y) => [y, x],
  d2: (x, y) => [-y, -x],
};
const rotator = (deg) => {
  const a = (deg * Math.PI) / 180;
  return (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
/** Apply f (about the centre 50, 50) to a list of shapes. */
function move(shapes, f) {
  const at = (x, y) => { const [u, v] = f(x - 50, y - 50); return [r1(u + 50), r1(v + 50)]; };
  return shapes.map((s) => {
    if (s.k === 'p' || s.k === 'l') return { ...s, pts: s.pts.map((p) => at(...p)) };
    const [x, y] = at(s.x, s.y);
    return { ...s, x, y };
  });
}
/** Shapes written around (0, 0) put in the middle of the square. */
const centred = (list) => list.map((s) => (s.pts ? { ...s, pts: s.pts.map(([x, y]) => [x + 50, y + 50]) } : { ...s, x: s.x + 50, y: s.y + 50 }));

/** Sample points of a picture, each tagged "line" or with its fill. */
function cloud(shapes) {
  const out = [];
  for (const s of shapes) {
    if (s.k === 'c') {
      const n = Math.max(12, Math.round(2 * Math.PI * s.r / 2.5));
      for (let i = 0; i < n; i++) out.push([s.x + s.r * Math.cos((2 * Math.PI * i) / n), s.y + s.r * Math.sin((2 * Math.PI * i) / n), 0]);
      if (s.f) for (let x = -s.r; x <= s.r; x += 2.5) for (let y = -s.r; y <= s.r; y += 2.5) if (x * x + y * y <= s.r * s.r) out.push([s.x + x, s.y + y, s.f]);
      continue;
    }
    const pts = s.k === 'p' ? [...s.pts, s.pts[0]] : s.pts;
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]];
      const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5));
      for (let j = 0; j <= n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, 0]);
    }
    if (s.f) {
      const xs = s.pts.map((p) => p[0]); const ys = s.pts.map((p) => p[1]);
      for (let x = Math.min(...xs); x <= Math.max(...xs); x += 3) for (let y = Math.min(...ys); y <= Math.max(...ys); y += 3) if (inside([x, y], s.pts)) out.push([x, y, s.f]);
    }
  }
  return out;
}
function inside([x, y], pts) {
  let odd = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [a, b] = [pts[i], pts[j]];
    if (a[1] > y !== b[1] > y && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])) odd = !odd;
  }
  return odd;
}
/** How far apart two pictures look: the worst distance from a point of one to the same kind of point of the other. */
function apart(a, b) {
  // One dot more or one line less is seen at once.
  if (a.length !== b.length) return Infinity;
  const [ca, cb] = [cloud(a), cloud(b)];
  let worst = 0;
  for (const [from, to] of [[ca, cb], [cb, ca]]) {
    for (const p of from) {
      let best = Infinity;
      for (const q of to) {
        if (q[2] !== p[2]) continue;
        const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
        if (d < best) best = d;
        if (best <= worst) break;
      }
      if (best > worst) worst = best;
      if (worst === Infinity) return worst;
    }
  }
  return Math.sqrt(worst);
}
const SAME = 2.5;
const CLEAR = 8;

/** Asymmetric figures (no turn or flip leaves them unchanged), written around (0, 0). */
const BASES = [
  [L([-10, 30], [-10, -30]), P([[-10, -30], [22, -18], [-10, -6]], 1)],
  [P([[-18, -30], [-3, -30], [-3, 16], [13, 16], [13, 30], [-18, 30]])],
  [L([20, -28], [-14, -28], [-14, 30]), L([-14, -4], [8, -4])],
  [L([0, 30], [0, -30]), P([[0, -30], [20, -8], [0, -8]], 1), C(-13, 20, 6, 0)],
  [P([[-14, -30], [4, -30], [4, 8], [28, 18], [28, 30], [-14, 30]])],
  [P([[-18, 30], [16, 30], [-18, -32]]), C(12, -14, 7, 1)],
  [L([-12, 32], [-12, -30]), P([[-12, -30], [20, -30], [20, -4], [-12, -4]], 2)],
  [L([-18, -12], [-18, -28], [14, -28], [14, 30]), C(-18, -3, 8, 0)],
  [P([[-24, 30], [-24, -30], [26, -30], [-8, -6], [-8, 30]])],
  [C(0, 16, 14, 0), L([0, 2], [0, -30], [24, -30])],
  [L([-26, -26], [0, 0], [0, 32]), L([0, 0], [26, -26]), C(26, -26, 7, 1)],
  [P([[-24, -24], [24, -24], [24, 24]], 2), L([-24, -24], [-24, 30]), C(-10, 14, 6, 0)],
].map(centred);

/** The one filled or main part of a figure takes fill f (dots keep theirs). */
const paint = (shapes, f) => { const i = shapes.findIndex((s) => s.k === 'p'); return shapes.map((s, j) => (j === i ? { ...s, f } : s)); };

// ───────────────────────────── answers ─────────────────────────────
/** Four answer pictures: the right one and three from `cands` = [shapes, trapEn, trapBn], all clearly different. */
function pictureOptions(right, cands) {
  const chosen = [];
  for (const [shapes, en, bn] of shuffle(cands)) {
    if (chosen.length === 3) break;
    if ([right, ...chosen.map((c) => c.shapes)].every((o) => apart(o, shapes) >= CLEAR)) chosen.push({ shapes, trap: T(en, bn) });
  }
  if (chosen.length < 3) return null;
  const list = shuffle([{ shapes: right }, ...chosen]);
  const at = list.findIndex((o) => !o.trap);
  const name = (i) => T(`Figure ${LETTERS[i]}`, `ছবি ${LETTERS[i]}`);
  return {
    pictures: list.map((o) => panel(o.shapes)),
    letter: LETTERS[at],
    correct: name(at),
    wrong: list.map((o, i) => (o.trap ? { ...name(i), trap: o.trap } : null)).filter(Boolean),
  };
}
const soLetter = (l) => T(`So the answer is Figure ${l}.`, `তাই উত্তর ছবি ${l}।`);
/** Question pictures already used in this run: the same pictures with other answers are not a new question. */
const USED = new Set();
function finish(pattern, framing, difficulty, stem, opts, steps, shortcut) {
  const { panels } = JSON.parse(/```figure\n(.*)\n```/.exec(stem.en)[1]);
  const key = pattern + panels.map((p) => JSON.stringify(p.shapes)).sort().join();
  if (USED.has(key)) return null;
  USED.add(key);
  return build({
    topic: TOPIC, subtopic: pattern, pattern, tags: ['figure', framing], difficulty, time: TIME[difficulty],
    stem, correct: opts.correct, wrong: opts.wrong, steps, shortcut,
  });
}

// ═════════════════════════════ 1. figure_series ═════════════════════════════
/**
 * A series is a few features that change step by step. Every simple rule that fits the shown
 * values of a feature (same step, growing step, repeat every 2 or 3) must give the same next value.
 */
function nextValues(v, m) {
  const out = new Set();
  const norm = (x) => (m ? mod(x, m) : x);
  const d = v.slice(1).map((x, i) => norm(x - v[i]));
  if (d.every((x) => x === d[0])) out.add(norm(v.at(-1) + d[0]));
  if (d.length >= 3) {
    const dd = d.slice(1).map((x, i) => norm(x - d[i]));
    if (dd.every((x) => x === dd[0])) out.add(norm(v.at(-1) + d.at(-1) + dd[0]));
  }
  for (const p of [2, 3]) {
    if (v.length > p && v.every((x, i) => i < p || x === v[i - p])) out.add(v[v.length - p]);
  }
  return [...out];
}

const WAY = (s) => (s > 0 ? T('clockwise', 'ঘড়ির কাঁটার দিকে') : T('anticlockwise', 'ঘড়ির কাঁটার উল্টো দিকে'));
const PLACE = [
  T('top left corner', 'ওপরের বাঁ কোণ'), T('middle of the top side', 'ওপরের বাহুর মাঝখান'), T('top right corner', 'ওপরের ডান কোণ'), T('middle of the right side', 'ডান বাহুর মাঝখান'),
  T('bottom right corner', 'নিচের ডান কোণ'), T('middle of the bottom side', 'নিচের বাহুর মাঝখান'), T('bottom left corner', 'নিচের বাঁ কোণ'), T('middle of the left side', 'বাঁ বাহুর মাঝখান'),
];
const SPOT = [[-28, -28], [0, -28], [28, -28], [28, 0], [28, 28], [0, 28], [-28, 28], [-28, 0]].map(([x, y]) => [x + 50, y + 50]);
const FRAME = P([[8, 8], [92, 8], [92, 92], [8, 92]]);
const MARKS = [
  { name: T('solid dot', 'ভরাট বিন্দু'), draw: ([x, y]) => C(x, y, 8, 1) },
  { name: T('small empty square', 'ছোটো ফাঁকা বর্গ'), draw: ([x, y]) => P([[x - 8, y - 8], [x + 8, y - 8], [x + 8, y + 8], [x - 8, y + 8]], 0) },
  { name: T('shaded triangle', 'ছায়া দেওয়া ত্রিভুজ'), draw: ([x, y]) => P([[x, y - 10], [x + 10, y + 8], [x - 10, y + 8]], 2) },
];
const FILL_NAME = [T('empty', 'ফাঁকা'), T('solid', 'ভরাট'), T('shaded', 'ছায়া দেওয়া')];
const polygon = (n, r = 34, f = 0, cx = 50, cy = 50) => (n === 0 ? C(cx, cy, r, f)
  : P(Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n + (n === 4 ? Math.PI / 4 : 0); return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; }), f));
const DOTS = [[50, 50], [38, 50], [62, 50], [50, 38], [50, 62], [39, 39], [61, 61], [61, 39], [39, 61]].map(([x, y]) => C(x, y, 4, 1));
/** n dots set out in a small block in the middle. */
const dotBlock = (n, r = 3.5) => {
  const rows = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4] }[n];
  return rows.flatMap((k, row) => Array.from({ length: k }, (_, i) => C(50 + (i - (k - 1) / 2) * 11, 54 + (row - (rows.length - 1) / 2) * 11, r, 1)));
};

/**
 * A feature: { m (cycle length or 0), v(i) value in picture i, wrong: [[value, trapEn, trapBn]], say(values) }.
 * draw(values) gives the shapes of one picture.
 */
function seriesFrom(kind, shown, features, draw, difficulty) {
  const seqs = features.map((f) => Array.from({ length: shown + 1 }, (_, i) => (f.m ? mod(f.v(i), f.m) : f.v(i))));
  for (let j = 0; j < features.length; j++) {
    const next = nextValues(seqs[j].slice(0, shown), features[j].m);
    if (next.length !== 1 || next[0] !== seqs[j][shown]) return null;
  }
  const at = (i) => draw(seqs.map((s) => s[i]));
  const answer = seqs.map((s) => s[shown]);
  if (Array.from({ length: shown + 1 }, (_, i) => at(i)).some((p) => !p)) return null;
  const right = at(shown);
  if (!right) return null;
  const cands = [];
  features.forEach((f, j) => {
    for (const [val, en, bn] of f.wrong(seqs[j])) {
      const values = answer.slice();
      values[j] = f.m ? mod(val, f.m) : val;
      const shapes = values[j] === answer[j] ? null : draw(values);
      if (shapes) cands.push([shapes, en, bn]);
    }
  });
  cands.push([at(shown - 1), 'This only repeats the last picture; the change has to happen once more.', 'এটা শুধু শেষ ছবিটাই আবার; বদলটা আরও একবার হবে।']);
  // The second-last picture is offered only when the others do not give three different figures.
  cands.push([at(shown - 2), 'This picture has already appeared; the changes were not carried forward.', 'এই ছবি আগেই এসে গেছে; বদলগুলো এগিয়ে নেওয়া হয়নি।']);
  const opts = pictureOptions(right, cands);
  if (!opts) return null;
  const d = { panels: [...Array.from({ length: shown }, (_, i) => panel(at(i))), { ask: true }], options: opts.pictures };
  const stem = pick([
    T('Which figure should come in place of "?" to continue the series?', 'সারিটি ঠিক রাখতে "?"-এর জায়গায় কোন ছবি বসবে?'),
    T('The pictures change by a fixed rule. Which answer figure comes next?', 'ছবিগুলি একটা নির্দিষ্ট নিয়মে বদলাচ্ছে। এর পরে কোন ছবি আসবে?'),
    T('Look at the series and choose the figure that comes next.', 'সারিটি দেখো আর পরের ছবিটি বেছে নাও।'),
  ]);
  const steps = [...features.map((f, j) => f.say(seqs[j])), soLetter(opts.letter)];
  return finish('figure_series', kind, difficulty, stemOf(stem, d), opts, steps,
    T('Follow one part at a time and remove the answers that fail.', 'এক বারে একটা অংশের বদল দেখো, আর যে উত্তরে মিলছে না সেটা বাদ দাও।'));
}

/** Turn feature in units of 45°. */
function turnFeature(start, step) {
  const deg = Math.abs(step) * 45;
  return {
    m: 8,
    v: (i) => start + step * i,
    wrong: (s) => [
      [s.at(-1) + 2 * step, 'The figure was turned one step too far.', 'ছবিটি এক ধাপ বেশি ঘোরানো হয়েছে।'],
      [s.at(-2) - step, `The figure was turned the wrong way (not ${WAY(step).en}).`, `ছবিটি উল্টো দিকে ঘোরানো হয়েছে (${WAY(step).bn} নয়)।`],
      [s.at(-1) + 4, 'The figure is turned to a different angle.', 'ছবিটি অন্য কোণে ঘোরানো হয়েছে।'],
      [s.at(-1) + 2, 'The figure is turned to a different angle.', 'ছবিটি অন্য কোণে ঘোরানো হয়েছে।'],
    ],
    say: () => T(`The figure turns ${deg}° ${WAY(step).en} at every step, so turn the last figure ${deg}° once more.`,
      `প্রতি ধাপে ছবিটি ${WAY(step).bn} ${deg}° ঘোরে, তাই শেষ ছবিটাকে আরও একবার ${deg}° ঘোরাও।`),
  };
}
function growTurnFeature(start, sign) {
  const at = (i) => start + sign * ((i * (i + 1)) / 2);
  return {
    m: 8,
    v: at,
    wrong: (s) => [
      [s.at(-2) + sign * 3, 'The last turn (135°) was used again; the turn has to grow by 45° every time.', 'শেষ বারের ঘোরা (135°) আবার ধরা হয়েছে; প্রতি বার ঘোরা 45° করে বাড়ে।'],
      [s.at(-2) + sign * 5, 'The figure was turned 45° too far.', 'ছবিটি 45° বেশি ঘোরানো হয়েছে।'],
      [s.at(-2) - sign * 4, 'The figure was turned to a different angle.', 'ছবিটি অন্য কোণে ঘোরানো হয়েছে।'],
      [s.at(-2) + sign * 2, 'The figure was turned too little.', 'ছবিটি কম ঘোরানো হয়েছে।'],
    ],
    say: () => T(`The turns are 45°, 90°, 135° ${WAY(sign).en}, so the next turn is 180°.`, `ঘোরাগুলি ${WAY(sign).bn} 45°, 90°, 135°, তাই পরের ঘোরা 180°।`),
  };
}
function fillFeature(start, step) {
  return {
    m: 3,
    v: (i) => start + step * i,
    wrong: (s) => [
      [s.at(-1) + 1, 'The shape is right but its filling is wrong.', 'আকৃতি ঠিক, কিন্তু ভিতরের ভরাট ভুল।'],
      [s.at(-1) + 2, 'The shape is right but its filling is wrong.', 'আকৃতি ঠিক, কিন্তু ভিতরের ভরাট ভুল।'],
    ],
    say: (s) => T(`The filling goes ${s.slice(0, -1).map((f) => FILL_NAME[f].en).join(', ')}, so next it is ${FILL_NAME[s.at(-1)].en}.`,
      `ভিতরের ভরাট বদলাচ্ছে ${s.slice(0, -1).map((f) => FILL_NAME[f].bn).join(', ')}, তাই এর পরে ${FILL_NAME[s.at(-1)].bn}।`),
  };
}
/** A mark that moves `step` places (of 8) round the square; grow = the step grows by one each time. */
function markFeature(mark, start, step, grow = false) {
  const places = (k) => T(`${k} place${k > 1 ? 's' : ''}`, `${k} ঘর`);
  const at = (i) => start + step * (grow ? (i * (i + 1)) / 2 : i);
  const corners = !grow && step % 2 === 0 && start % 2 === 0;
  const k = corners ? Math.abs(step) / 2 : Math.abs(step);
  const unit = corners ? T(k > 1 ? `${k} corners` : '1 corner', `${k} টি কোণ`) : places(k);
  return {
    m: 8,
    v: at,
    wrong: (s) => [
      [s.at(-2), `The ${mark.name.en} has not moved from its last place.`, `${mark.name.bn} আগের জায়গাতেই রয়ে গেছে।`],
      [s.at(-1) + (corners ? 2 : 1), `The ${mark.name.en} is one step ahead of its right place.`, `${mark.name.bn} ঠিক জায়গার চেয়ে এক ধাপ বেশি এগিয়ে গেছে।`],
      [s.at(-1) - (corners ? 2 : 1), `The ${mark.name.en} is one step behind its right place.`, `${mark.name.bn} ঠিক জায়গার চেয়ে এক ধাপ পিছিয়ে আছে।`],
      [s.at(-2) - (s.at(-1) - s.at(-2)), `The ${mark.name.en} has moved the wrong way.`, `${mark.name.bn} উল্টো দিকে সরানো হয়েছে।`],
    ],
    say: (s) => (grow
      ? T(`The ${mark.name.en} moves 1, then 2, then 3 places ${WAY(step).en}; next it moves 4 places and reaches the ${PLACE[s.at(-1)].en}.`,
        `${mark.name.bn} ${WAY(step).bn} প্রথমে 1, তারপর 2, তারপর 3 ঘর সরে; এবার 4 ঘর সরে পৌঁছায় ${PLACE[s.at(-1)].bn}ে।`)
      : Math.abs(step) === 4
        ? T(`The ${mark.name.en} jumps to the opposite side every time, so next it is at the ${PLACE[s.at(-1)].en}.`,
          `${mark.name.bn} প্রতি বার ঠিক উল্টো দিকে চলে যায়, তাই এবার থাকবে ${PLACE[s.at(-1)].bn}ে।`)
        : T(`The ${mark.name.en} moves ${unit.en} ${WAY(step).en} every time, so next it is at the ${PLACE[s.at(-1)].en}.`,
          `${mark.name.bn} প্রতি বার ${WAY(step).bn} ${unit.bn} সরে, তাই এবার থাকবে ${PLACE[s.at(-1)].bn}ে।`)),
  };
}
/** Marks inside the square; null when two of them fall on the same place. */
const drawMarks = (places, extra = []) => (new Set(places).size === places.length ? [FRAME, ...extra, ...places.map((p, j) => MARKS[j].draw(SPOT[p]))] : null);

const SERIES = {
  1: ['turn90', 'dots', 'corner'],
  2: ['turn45', 'turn90fill', 'cornerfill', 'mark3'],
  3: ['turn135', 'turnfill', 'growturn', 'twocorner', 'sidesdots'],
  4: ['twomarks', 'growturn', 'turnmark', 'growmark'],
  5: ['threemarks', 'growturnfill', 'twogrow', 'turnmarkfill'],
};
function figureSeries(difficulty, kind = pick(SERIES[difficulty])) {
  const base = pick(BASES);
  const figure = (angle, f) => move(f === undefined ? base : paint(base, f), rotator(angle * 45));
  const sign = pick([1, -1]);
  const fillable = base.some((s) => s.k === 'p');
  const s0 = ri(0, 7);
  switch (kind) {
    case 'turn90':
    case 'turn45':
    case 'turn135': {
      const step = { turn90: 2, turn45: 1, turn135: 3 }[kind] * sign;
      return seriesFrom(kind, 3, [turnFeature(pick([0, 2, 4, 6]), step)], ([a]) => figure(a), difficulty);
    }
    case 'turn90fill':
    case 'turnfill': {
      if (!fillable) return null;
      const step = (kind === 'turnfill' ? pick([1, 3]) : 2) * sign;
      return seriesFrom(kind, 3, [turnFeature(pick([0, 2, 4, 6]), step), fillFeature(ri(0, 2), pick([1, 2]))], ([a, f]) => figure(a, f), difficulty);
    }
    case 'growturn':
      return seriesFrom(kind, 4, [growTurnFeature(s0, sign)], ([a]) => figure(a), difficulty);
    case 'growturnfill':
      if (!fillable) return null;
      return seriesFrom(kind, 4, [growTurnFeature(s0, sign), fillFeature(ri(0, 2), pick([1, 2]))], ([a, f]) => figure(a, f), difficulty);
    case 'dots': {
      const outer = pick([0, 4, 6]);
      const k0 = ri(1, 3);
      const step = k0 === 1 ? pick([1, 2]) : 1;
      const count = {
        m: 0,
        v: (i) => k0 + step * i,
        wrong: (s) => [
          [s.at(-1) - 1, 'Too few dots.', 'বিন্দু কম পড়েছে।'],
          [s.at(-1) + 1, 'One dot too many.', 'একটা বিন্দু বেশি।'],
          [s.at(-1) - 2, 'Too few dots.', 'বিন্দু কম পড়েছে।'],
          [s.at(-1) + 2, 'Too many dots.', 'বিন্দু বেশি হয়ে গেছে।'],
        ],
        say: (s) => T(`The number of dots is ${s.slice(0, -1).join(', ')}: ${step} more each time, so next there are ${s.at(-1)} dots.`,
          `বিন্দুর সংখ্যা ${s.slice(0, -1).join(', ')}: প্রতি বার ${step} টা করে বাড়ছে, তাই পরেরটায় ${s.at(-1)} টি বিন্দু।`),
      };
      return seriesFrom(kind, 3, [count], ([k]) => (k >= 1 && k <= 9 ? [polygon(outer, 40), ...DOTS.slice(0, k)] : null), difficulty);
    }
    case 'corner': {
      const inner = pick([3, 4, 6, 0]);
      const start = pick([0, 2, 4, 6]);
      return seriesFrom(kind, 3, [markFeature(MARKS[0], start, 2 * sign)], ([a]) => drawMarks([a], [polygon(inner, 14)]), difficulty);
    }
    case 'cornerfill': {
      const inner = pick([3, 4, 6, 0]);
      const fill = fillFeature(ri(0, 2), pick([1, 2]));
      return seriesFrom(kind, 3, [markFeature(MARKS[0], pick([0, 2, 4, 6]), 2 * sign), fill], ([a, f]) => drawMarks([a], [polygon(inner, 16, f)]), difficulty);
    }
    case 'mark3': {
      const inner = pick([3, 4, 6, 0]);
      return seriesFrom(kind, 3, [markFeature(MARKS[0], s0, sign * pick([1, 3]))], ([a]) => drawMarks([a], [polygon(inner, 14)]), difficulty);
    }
    case 'twocorner': {
      const a = pick([0, 2, 4, 6]);
      return seriesFrom(kind, 3, [markFeature(MARKS[0], a, 2 * sign), markFeature(MARKS[1], mod(a + pick([2, 4, 6]), 8), pick([-2 * sign, 4]))], (v) => drawMarks(v), difficulty);
    }
    case 'twomarks':
      return seriesFrom(kind, 3, [markFeature(MARKS[0], s0, sign), markFeature(MARKS[1], ri(0, 7), -sign * pick([2, 3]))], (v) => drawMarks(v), difficulty);
    case 'growmark':
      return seriesFrom(kind, 4, [markFeature(MARKS[0], s0, sign, true), markFeature(MARKS[1], ri(0, 7), -sign * 2)], (v) => drawMarks(v), difficulty);
    case 'twogrow':
      return seriesFrom(kind, 4, [markFeature(MARKS[0], s0, sign, true), markFeature(MARKS[2], ri(0, 7), -sign, true)], ([a, b]) => (a === b ? null : [FRAME, MARKS[0].draw(SPOT[a]), MARKS[2].draw(SPOT[b])]), difficulty);
    case 'threemarks':
      return seriesFrom(kind, 3, [markFeature(MARKS[0], s0, sign), markFeature(MARKS[1], ri(0, 7), -sign * 2), markFeature(MARKS[2], ri(0, 7), sign * 3)], (v) => drawMarks(v), difficulty);
    case 'sidesdots': {
      const n0 = pick([3, 4]);
      const k0 = ri(1, 4);
      const dk = k0 > 2 ? pick([1, -1]) : 1;
      const count = (label, start, step) => ({
        m: 0,
        v: (i) => start + step * i,
        wrong: (s) => [
          [s.at(-1) - step, `The number of ${label.en} did not change from the last figure.`, `${label.bn}ের সংখ্যা শেষ ছবির মতোই রয়ে গেছে।`],
          [s.at(-1) + step, `The number of ${label.en} changed by one step too many.`, `${label.bn}ের সংখ্যা এক ধাপ বেশি বদলানো হয়েছে।`],
        ],
        say: (s) => T(`The number of ${label.en} is ${s.slice(0, -1).join(', ')}, so next it is ${s.at(-1)}.`, `${label.bn}ের সংখ্যা ${s.slice(0, -1).join(', ')}, তাই পরেরটায় ${s.at(-1)}।`),
      });
      return seriesFrom(kind, 3, [count(T('sides', 'বাহু'), n0, 1), count(T('dots', 'বিন্দু'), k0, dk)],
        ([n, k]) => (n >= 3 && n <= 8 && k >= 1 && k <= 6 ? [polygon(n, 42), ...dotBlock(k)] : null), difficulty);
    }
    case 'turnmark': {
      const small = base.map((s) => (s.pts ? { ...s, pts: s.pts.map(([x, y]) => [r1(50 + (x - 50) * 0.55), r1(50 + (y - 50) * 0.55)]) } : { ...s, x: r1(50 + (s.x - 50) * 0.55), y: r1(50 + (s.y - 50) * 0.55), r: r1(s.r * 0.7) }));
      return seriesFrom(kind, 3, [turnFeature(pick([0, 2, 4, 6]), 2 * sign), markFeature(MARKS[0], s0, -sign * pick([1, 3]))],
        ([a, p]) => [FRAME, ...move(small, rotator(a * 45)), MARKS[0].draw(SPOT[p])], difficulty);
    }
    case 'turnmarkfill': {
      const inner = P([[50, 34], [64, 62], [50, 54], [36, 62]]);
      return seriesFrom(kind, 3, [turnFeature(ri(0, 7), sign * pick([1, 3])), markFeature(MARKS[0], s0, -sign * pick([1, 2, 3])), fillFeature(ri(0, 2), pick([1, 2]))],
        ([a, p, f]) => [FRAME, ...move([{ ...inner, f }], rotator(a * 45)), MARKS[0].draw(SPOT[p])], difficulty);
    }
    default:
      return null;
  }
}

// ═════════════════════════════ 2. embedded_figure ═════════════════════════════
/* Figures made of unit lines on a 5 × 5 grid of points; a unit line is "x,y,x2,y2". */
const GRID = 5;
const unit = (a, b) => (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? [...a, ...b] : [...b, ...a]).join(',');
const ALL_UNITS = [];
for (let x = 0; x < GRID; x++) {
  for (let y = 0; y < GRID; y++) {
    for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const [u, v] = [x + dx, y + dy];
      if (u < GRID && v >= 0 && v < GRID) ALL_UNITS.push(unit([x, y], [u, v]));
    }
  }
}
const ends = (e) => { const [a, b, c, d] = e.split(',').map(Number); return [[a, b], [c, d]]; };
const touches = (e, f) => ends(e).some(([x, y]) => ends(f).some(([u, v]) => x === u && y === v));
const shift = (e, dx, dy) => { const [a, b] = ends(e); return unit([a[0] + dx, a[1] + dy], [b[0] + dx, b[1] + dy]); };
/** Does the large set of unit lines hold every line of the small one at some shift? */
function holds(large, small) {
  const set = new Set(large);
  for (let dx = -GRID; dx <= GRID; dx++) for (let dy = -GRID; dy <= GRID; dy++) if (small.every((e) => set.has(shift(e, dx, dy)))) return true;
  return false;
}
/** Unit lines joined into long straight lines, scaled to the picture. */
function lines(units) {
  let segs = units.map((e) => ends(e));
  for (let merged = true; merged;) {
    merged = false;
    outer: for (let i = 0; i < segs.length; i++) {
      for (let j = 0; j < segs.length; j++) {
        if (i === j) continue;
        const [a, b] = segs[i]; const [c, d] = segs[j];
        if (b[0] === c[0] && b[1] === c[1] && Math.sign(b[0] - a[0]) === Math.sign(d[0] - c[0]) && Math.sign(b[1] - a[1]) === Math.sign(d[1] - c[1])) {
          segs[i] = [a, d]; segs.splice(j, 1); merged = true; break outer;
        }
      }
    }
  }
  return segs.map((s) => L(...s.map(([x, y]) => [10 + 20 * x, 10 + 20 * y]))).sort((p, q) => (JSON.stringify(p) < JSON.stringify(q) ? -1 : 1));
}
function connected(size, pool, start) {
  const set = start.slice();
  if (!set.length) set.push(pick(pool));
  for (let guard = 0; set.length < size && guard < 500; guard++) {
    const e = pick(pool);
    if (!set.includes(e) && set.some((f) => touches(e, f))) set.push(e);
  }
  return set;
}
function embeddedFigure(difficulty) {
  const size = { 2: 4, 3: 5, 4: 6 }[difficulty];
  const window = (e) => ends(e).every(([x, y]) => x >= 1 && x <= 3 && y >= 1 && y <= 3);
  const small = connected(size, ALL_UNITS.filter(window), []);
  const pts = small.flatMap(ends);
  const w = [0, 1].map((k) => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k])));
  const slant = small.filter((e) => { const [a, b] = ends(e); return a[0] !== b[0] && a[1] !== b[1]; }).length;
  if (w[0] < 2 && w[1] < 2) return null;
  if (w[0] < 1 || w[1] < 1 || slant < 1 || slant === small.length || lines(small).length < 3) return null;
  const total = { 2: 11, 3: 14, 4: 17 }[difficulty];
  const movedCopy = () => {
    for (let t = 0; t < 40; t++) {
      const [dx, dy] = [ri(-1, 1), ri(-1, 1)];
      const c = small.map((e) => shift(e, dx, dy));
      if (c.every((e) => ALL_UNITS.includes(e))) return c;
    }
    return small;
  };
  const grow = (core) => connected(total, ALL_UNITS, core);
  const right = grow(movedCopy());
  const decoys = [];
  for (let t = 0; t < 200 && decoys.length < 3; t++) {
    const copy = movedCopy().slice();
    const i = ri(0, copy.length - 1);
    // A near copy: one line of the small figure is replaced by a neighbouring one.
    const near = ALL_UNITS.filter((e) => !copy.includes(e) && touches(e, copy[i]));
    copy[i] = pick(near);
    const fig = grow(copy);
    if (holds(fig, small)) continue;
    if (decoys.some((o) => o.filter((e) => !fig.includes(e)).length < 4)) continue;
    if (right.filter((e) => !fig.includes(e)).length < 3) continue;
    decoys.push(fig);
  }
  if (decoys.length < 3) return null;
  const opts = pictureOptions(lines(right), decoys.map((d) => [lines(d), 'One line of the given figure is missing or is in a different place here.', 'দেওয়া ছবির একটা রেখা এখানে নেই, বা অন্য জায়গায় আছে।']));
  if (!opts) return null;
  const d = { panels: [panel(lines(small))], options: opts.pictures };
  const text = pick([
    T('The small figure is hidden in one of the four answer figures, in the same size and without turning. In which figure?', 'ছোটো ছবিটি চারটি উত্তর-ছবির একটিতে লুকিয়ে আছে, একই মাপে, না ঘুরিয়ে। কোনটিতে?'),
    T('In which answer figure can you find the given figure? It keeps the same size and is not turned.', 'কোন উত্তর-ছবিতে দেওয়া ছবিটি খুঁজে পাবে? মাপ একই থাকবে, ঘোরানো যাবে না।'),
    T('Find the answer figure that contains the given figure exactly (same size, not turned).', 'যে উত্তর-ছবির ভিতরে দেওয়া ছবিটি হুবহু আছে (একই মাপ, না ঘুরিয়ে), সেটি বের করো।'),
  ]);
  const straight = small.length - slant;
  const steps = [
    T(`The given figure has ${slant} short slanting piece${slant > 1 ? 's' : ''} and ${straight} short straight piece${straight > 1 ? 's' : ''} (each piece joins two neighbouring points). Start with a slanting one.`,
      `দেওয়া ছবিতে ${slant} টি ছোটো তেরছা আর ${straight} টি ছোটো সোজা টুকরো আছে (প্রতিটি টুকরো পাশাপাশি দুটি বিন্দু জোড়ে)। একটা তেরছা টুকরো দিয়ে খোঁজা শুরু করো।`),
    T('Look for it in each answer figure and then check the other pieces one by one. Three answer figures fail at one piece.', 'প্রতিটি উত্তর-ছবিতে সেটা খোঁজো, তারপর বাকি টুকরোগুলি একটা একটা করে মেলাও। তিনটি ছবিতে কোনো না কোনো টুকরোয় আটকে যায়।'),
    T(`Only Figure ${opts.letter} has all the pieces together.`, `কেবল ছবি ${opts.letter}-তে সব টুকরো একসঙ্গে আছে।`),
  ];
  return finish('embedded_figure', `embed${size}`, difficulty, stemOf(text, d), opts, steps,
    T('Search for the most unusual part first, usually a slanting line.', 'আগে সবচেয়ে আলাদা অংশটা খোঁজো, সাধারণত একটা তেরছা রেখা।'));
}

// ═════════════════════════════ 3. figure_analogy ═════════════════════════════
const OP_NAME = {
  r90: T('turned 90° clockwise', 'ঘড়ির কাঁটার দিকে 90° ঘুরেছে'),
  r270: T('turned 90° anticlockwise', 'ঘড়ির কাঁটার উল্টো দিকে 90° ঘুরেছে'),
  r180: T('turned 180° (upside down)', '180° ঘুরেছে (উল্টে গেছে)'),
  mx: T('replaced by its mirror image (left and right change places)', 'আয়নার প্রতিবিম্ব হয়ে গেছে (বাঁ আর ডান বদলে গেছে)'),
  my: T('replaced by its water image (top and bottom change places)', 'জলের প্রতিবিম্ব হয়ে গেছে (ওপর আর নিচ বদলে গেছে)'),
  id: T('not turned', 'ঘোরেনি'),
};
const swapFill = (shapes) => shapes.map((s) => (s.k === 'l' ? s : { ...s, f: s.f === 1 ? 0 : s.f === 0 || s.f === undefined ? 1 : s.f }));
const transform = (shapes, op, fill) => { const m = move(shapes, OPS[op]); return fill ? swapFill(m) : m; };
/** Figures with both a solid and an empty part, so that the change of filling shows. */
const TWO_TONE = [
  [...BASES[0], C(64, 72, 7, 0)],
  [paint(BASES[1], 1)[0], C(66, 34, 8, 0)],
  [BASES[5][0], BASES[5][1], C(74, 66, 8, 0)],
  [BASES[3][0], BASES[3][1], BASES[3][2]],
  [...BASES[2], C(68, 70, 9, 1), C(22, 66, 6, 0)],
  [...BASES[9].slice(1), C(50, 66, 14, 1), C(34, 30, 7, 0)],
  [...BASES[10], C(24, 24, 7, 0)],
];
function analogyFrame(kind, difficulty, A, B, Cf, D, cands, rule) {
  const opts = pictureOptions(D, cands);
  if (!opts) return null;
  const d = { panels: [panel(A, 'P'), panel(B, 'Q'), panel(Cf, 'R'), { ask: true, label: 'S' }], options: opts.pictures };
  const text = pick([
    T('Figure Q is related to figure P. Which figure is related to figure R in the same way?', 'ছবি P-এর সঙ্গে ছবি Q-এর যে সম্পর্ক, ছবি R-এর সঙ্গে কোন ছবির সেই সম্পর্ক?'),
    T('P changes into Q. By the same rule, what does R change into?', 'P বদলে Q হয়েছে। একই নিয়মে R বদলে কী হবে?'),
    T('P : Q :: R : ? Choose the figure for the empty square.', 'P : Q :: R : ? ফাঁকা ঘরের জন্য সঠিক ছবিটি বেছে নাও।'),
  ]);
  const steps = [...rule, T(`Do the same to R. Only Figure ${opts.letter} shows the result.`, `R-এর সঙ্গেও ঠিক তাই করো। কেবল ছবি ${opts.letter}-তে সেই ফল আছে।`)];
  return finish('figure_analogy', kind, difficulty, stemOf(text, d), opts, steps,
    T('Name the change from P to Q in words first, then apply it to R.', 'আগে P থেকে Q-এর বদলটা মুখে বলো, তারপর R-এ সেটাই করো।'));
}
const SIDES = [0, 3, 4, 5, 6];
const SHAPE_NAME = { 0: T('circle', 'বৃত্ত'), 3: T('triangle', 'ত্রিভুজ'), 4: T('square', 'বর্গ'), 5: T('pentagon', 'পঞ্চভুজ'), 6: T('hexagon', 'ষড়ভুজ') };
const nest = (o, i, f) => [polygon(o, 44, 0), polygon(i, 18, f)];
function figureAnalogy(difficulty, kind = pick({ 2: ['turn', 'turn', 'swap'], 3: ['turnfill', 'turn', 'count'], 4: ['turnfill', 'swapfill'] }[difficulty])) {
  if (kind === 'turn' || kind === 'turnfill') {
    const withFill = kind === 'turnfill';
    const [a, c] = sample(withFill ? TWO_TONE : BASES, 2);
    const op = pick(difficulty === 2 ? ['r90', 'r270', 'r180', 'mx', 'my'] : withFill ? ['r90', 'r270', 'r180', 'mx', 'my'] : ['r90', 'r270', 'mx', 'my']);
    const B = transform(a, op, withFill);
    const D = transform(c, op, withFill);
    // Every rule that turns P into Q must give the same answer from R.
    for (const o of Object.keys(OPS)) {
      for (const f of [false, true]) {
        if (apart(transform(a, o, f), B) < SAME && apart(transform(c, o, f), D) >= SAME) return null;
      }
    }
    const cands = [];
    for (const o of ['r90', 'r270', 'r180', 'mx', 'my', 'id']) {
      if (o !== op && !(o === 'id' && !withFill)) cands.push([transform(c, o, withFill), `In this figure R is ${OP_NAME[o].en}, which is not what happened to P.`, `এই ছবিতে R ${OP_NAME[o].bn}, কিন্তু P-এর সঙ্গে তা হয়নি।`]);
    }
    if (withFill) cands.push([transform(c, op, false), 'The turn is right, but solid and empty parts have not changed places.', 'ঘোরা ঠিক আছে, কিন্তু ভরাট আর ফাঁকা অংশ বদলানো হয়নি।']);
    else cands.push([c, 'R itself is unchanged here.', 'এখানে R-এ কোনো বদলই হয়নি।']);
    const rule = [T(`From P to Q the figure is ${OP_NAME[op].en}.`, `P থেকে Q-তে ছবিটি ${OP_NAME[op].bn}।`)];
    if (withFill) rule.push(T('Also, solid parts become empty and empty parts become solid.', 'সেই সঙ্গে ভরাট অংশ ফাঁকা আর ফাঁকা অংশ ভরাট হয়েছে।'));
    return analogyFrame(kind, difficulty, a, B, c, D, cands, rule);
  }
  if (kind === 'swap' || kind === 'swapfill') {
    const [x, y, p, q] = sample(SIDES, 4);
    const f = 1;
    const g = kind === 'swapfill' ? 0 : 1;
    const A = nest(x, y, f);
    const B = nest(y, x, g);
    const Cf = nest(p, q, f);
    const D = nest(q, p, g);
    const cands = [
      [Cf, 'R itself is unchanged: the inner and outer shapes have not changed places.', 'R-ই রয়ে গেছে: ভিতরের আর বাইরের আকৃতি জায়গা বদলায়নি।'],
      [nest(q, q, g), 'The outer shape is right but the inner shape is wrong.', 'বাইরের আকৃতি ঠিক, ভিতরেরটা ভুল।'],
      [nest(p, p, g), 'The inner shape is right but the outer shape is wrong.', 'ভিতরের আকৃতি ঠিক, বাইরেরটা ভুল।'],
      [nest(q, p, 1 - g), 'The shapes are right, but the filling of the inner shape is wrong.', 'আকৃতি ঠিক, কিন্তু ভিতরের আকৃতির ভরাট ভুল।'],
    ];
    const rule = [
      T(`P is a ${SHAPE_NAME[y].en} inside a ${SHAPE_NAME[x].en}; in Q the two shapes have changed places.`, `P-তে ${SHAPE_NAME[x].bn}ের ভিতরে ${SHAPE_NAME[y].bn}; Q-তে আকৃতি দুটি জায়গা বদল করেছে।`),
    ];
    if (kind === 'swapfill') rule.push(T('The inner shape also changes from solid to empty.', 'সেই সঙ্গে ভিতরের আকৃতি ভরাট থেকে ফাঁকা হয়েছে।'));
    rule.push(T(`So the ${SHAPE_NAME[q].en} must go outside and the ${SHAPE_NAME[p].en} inside.`, `তাই ${SHAPE_NAME[q].bn} যাবে বাইরে আর ${SHAPE_NAME[p].bn} ভিতরে।`));
    return analogyFrame(kind, difficulty, A, B, Cf, D, cands, rule);
  }
  // count: one side more, and one dot more or less; dots − sides is the same in P and R.
  const dk = pick([1, -1]);
  const gap = pick([-2, -1, 0]);
  const [n, m] = sample([3, 4, 5, 6], 2);
  const pic = (s, k) => (k >= 1 && k <= 8 ? [polygon(s, 42), ...dotBlock(k)] : null);
  const [kA, kC] = [n + gap, m + gap];
  const [A, B, Cf, D] = [pic(n, kA), pic(n + 1, kA + dk), pic(m, kC), pic(m + 1, kC + dk)];
  if (!A || !B || !Cf || !D) return null;
  const cands = [
    [pic(m, kC + dk), 'The dots are right, but one more side is needed.', 'বিন্দু ঠিক আছে, কিন্তু আরও একটা বাহু দরকার।'],
    [pic(m + 1, kC), 'The sides are right, but the number of dots has not changed.', 'বাহু ঠিক আছে, কিন্তু বিন্দুর সংখ্যা বদলায়নি।'],
    [pic(m + 1, kC - dk), 'The dots have changed the wrong way.', 'বিন্দুর সংখ্যা উল্টো দিকে বদলেছে।'],
    [pic(m + 2, kC + dk), 'There is one side too many.', 'একটা বাহু বেশি হয়ে গেছে।'],
  ].filter((c) => c[0]);
  const rule = [
    T(`P has ${n} sides and ${kA} dot${kA === 1 ? '' : 's'}; Q has ${n + 1} sides and ${kA + dk} dot${kA + dk === 1 ? '' : 's'}.`, `P-তে ${n} টি বাহু ও ${kA} টি বিন্দু; Q-তে ${n + 1} টি বাহু ও ${kA + dk} টি বিন্দু।`),
    T(`So the rule is: one more side and one dot ${dk > 0 ? 'more' : 'less'}. R has ${m} sides and ${kC} dot${kC === 1 ? '' : 's'}, so we need ${m + 1} sides and ${kC + dk} dot${kC + dk === 1 ? '' : 's'}.`,
      `নিয়ম: একটা বাহু বাড়ে আর একটা বিন্দু ${dk > 0 ? 'বাড়ে' : 'কমে'}। R-এ ${m} টি বাহু ও ${kC} টি বিন্দু, তাই চাই ${m + 1} টি বাহু ও ${kC + dk} টি বিন্দু।`),
  ];
  return analogyFrame('count', difficulty, A, B, Cf, D, cands, rule);
}

// ═════════════════════════════ 4. odd_figure ═════════════════════════════
const NUMS = [1, 2, 3, 4];
const figureN = (n) => T(`Figure ${n}`, `ছবি ${n}`);
/** `list` = 4 × { shapes, odd, trap }; the odd figure's number is the answer. */
function oddFrame(kind, difficulty, list, rule) {
  const order = shuffle(list);
  const at = order.findIndex((o) => o.odd) + 1;
  const d = { panels: order.map((o, i) => panel(o.shapes, String(i + 1))) };
  const text = pick([
    T('Three of these four figures are alike in some way. Which figure is different?', 'চারটি ছবির তিনটি কোনো একটা দিক থেকে এক রকম। কোন ছবিটি আলাদা?'),
    T('Find the odd figure out.', 'বেমানান ছবিটি খুঁজে বের করো।'),
    T('Which of the four numbered figures does not belong with the other three?', 'নম্বর দেওয়া চারটি ছবির মধ্যে কোনটি বাকি তিনটির দলে পড়ে না?'),
  ]);
  const opts = {
    correct: figureN(at),
    wrong: NUMS.filter((n) => n !== at).map((n) => ({ ...figureN(n), trap: T(`Figure ${n} follows the same rule as two other figures.`, `ছবি ${n} অন্য দুটি ছবির মতো একই নিয়ম মানে।`) })),
  };
  return finish('odd_figure', kind, difficulty, stemOf(text, d), opts, rule(at, NUMS.filter((n) => n !== at)),
    T('Ask what three figures share, not how each one looks.', 'প্রতিটি ছবি আলাদা করে না দেখে, তিনটি ছবির মিল কোথায় সেটা খোঁজো।'));
}
const threeOneAt = (values) => {
  const out = [];
  values.forEach((v, i) => { const rest = values.filter((_, j) => j !== i); if (rest.every((r) => r === rest[0]) && v !== rest[0]) out.push(i); });
  return out;
};
/** Every noticeable property that splits the four figures 3 + 1 must single out the same figure. */
const onlyOdd = (items, odd, props) => props.every((p) => { const s = threeOneAt(items.map(p)); return s.length === 0 || (s.length === 1 && s[0] === odd); });
function oddFigure(difficulty, kind = pick({ 1: ['nest'], 3: ['turned', 'dotsides'], 4: ['turned45', 'dotless'] }[difficulty])) {
  if (kind === 'turned' || kind === 'turned45') {
    const base = pick(BASES);
    const angles = kind === 'turned' ? sample([0, 90, 180, 270], 4) : sample([0, 45, 90, 135, 180, 225, 270, 315], 4);
    if (kind === 'turned45' && !angles.some((a) => a % 90)) return null;
    const list = angles.map((a, i) => ({ shapes: move(i ? base : move(base, OPS.mx), rotator(a)), odd: i === 0 }));
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (apart(list[i].shapes, list[j].shapes) < CLEAR) return null;
    return oddFrame(kind, difficulty, list, (at, rest) => [
      T(`Figures ${rest[0]}, ${rest[1]} and ${rest[2]} are one and the same figure, only turned.`, `ছবি ${rest[0]}, ${rest[1]} আর ${rest[2]} আসলে একই ছবি, শুধু ঘোরানো।`),
      T(`Figure ${at} is its mirror image. No amount of turning makes it match the others.`, `ছবি ${at} হল তার আয়না-প্রতিবিম্ব। যতই ঘোরাও, বাকিদের সঙ্গে মিলবে না।`),
    ]);
  }
  if (kind === 'nest') {
    const kinds = shuffle(SIDES);
    const f = ri(0, 2);
    const [a, b, c, d] = kinds;
    const e = pick(kinds.filter((k) => k !== d));
    const items = [[a, a], [b, b], [c, c], [d, e]].map(([o, i]) => ({ o, i }));
    if (!onlyOdd(items, 3, [(x) => x.o, (x) => x.i, (x) => x.o === x.i, (x) => x.i === 0, (x) => x.o === 0])) return null;
    const list = items.map((x, i) => ({ shapes: nest(x.o, x.i, f), odd: i === 3 }));
    return oddFrame(kind, difficulty, list, (at, rest) => [
      T(`In figures ${rest[0]}, ${rest[1]} and ${rest[2]} the small inner shape is the same as the outer shape.`, `ছবি ${rest[0]}, ${rest[1]} আর ${rest[2]}-এ ভিতরের ছোটো আকৃতি আর বাইরের আকৃতি একই।`),
      T(`In figure ${at} a ${SHAPE_NAME[e].en} is inside a ${SHAPE_NAME[d].en}, so it is the odd one.`, `ছবি ${at}-এ ${SHAPE_NAME[d].bn}ের ভিতরে আছে ${SHAPE_NAME[e].bn}, তাই সেটিই আলাদা।`),
    ]);
  }
  const gap = kind === 'dotsides' ? 0 : -1;
  const sides = shuffle([3, 4, 5, 6]);
  // A difference of 2 keeps odd / even from pointing at another figure.
  const delta = pick([2, -2]);
  const items = sides.map((s, i) => ({ s, k: s + gap + (i === 3 ? delta : 0) }));
  if (items.some((x) => x.k < 1 || x.k > 8)) return null;
  if (!onlyOdd(items, 3, [(x) => x.s, (x) => x.k, (x) => x.s % 2, (x) => x.k % 2, (x) => x.k - x.s, (x) => x.k > x.s])) return null;
  const list = items.map((x, i) => ({ shapes: [polygon(x.s, 42), ...dotBlock(x.k)], odd: i === 3 }));
  return oddFrame(kind, difficulty, list, (at, rest) => [
    T('Count the sides and the dots in every figure.', 'প্রতিটি ছবিতে বাহু আর বিন্দু গোনো।'),
    T(`In figures ${rest[0]}, ${rest[1]} and ${rest[2]} the number of dots is ${gap ? '1 less than' : 'equal to'} the number of sides.`,
      `ছবি ${rest[0]}, ${rest[1]} আর ${rest[2]}-এ বিন্দুর সংখ্যা বাহুর সংখ্যা${gap ? 'র চেয়ে 1 কম' : 'র সমান'}।`),
    T(`Figure ${at} has ${items[3].s} sides but ${items[3].k} dots.`, `ছবি ${at}-এ বাহু ${items[3].s} টি, কিন্তু বিন্দু ${items[3].k} টি।`),
  ]);
}

// ═════════════════════════════ 5. mirror_water ═════════════════════════════
const MIRROR_LINE = [L([95, 6], [95, 94]), ...Array.from({ length: 8 }, (_, i) => L([95, 14 + 11 * i], [100, 9 + 11 * i]))];
const WATER_LINE = [L(...Array.from({ length: 17 }, (_, i) => [2 + 6 * i, i % 2 ? 98 : 93]))];
/** Letters that look the same in the mirror / in water / after half a turn. */
const SAME_X = 'AHIMOTUVWXY08';
const SAME_Y = 'BCDEHIKOX03';
const HALF_TURN = 'HINOSXZ08';
const STRONG = { x: 'FJKLPR47', y: 'FJLPR4679ATVY' };
const POOL = { x: 'BCDEFGJKLNPQRSZ2345679', y: 'AFGJLMNPQRTVWY245679' };
/** What the eye sees for one character: "" unflipped, "x" or "y". */
const look = (ch, flip) => {
  if (!flip) return ch;
  if (flip === 'x') return SAME_X.includes(ch) ? ch : `${ch}x`;
  if (SAME_Y.includes(ch)) return ch;
  return HALF_TURN.includes(ch) ? `${ch}x` : `${ch}y`;
};
const word = (glyphs, size) => {
  const gap = size * 0.72;
  return glyphs.map(([ch, flip], i) => ({ k: 't', x: r1(50 + (i - (glyphs.length - 1) / 2) * gap), y: 50, s: ch, z: size, ...(flip && { flip }) }));
};
const AXIS_TEXT = {
  x: {
    stem: [
      T('A mirror stands to the right of this group. Which answer figure shows its mirror image?', 'দলটির ডান পাশে একটি আয়না দাঁড় করানো আছে। কোন উত্তর-ছবিটি এর আয়না-প্রতিবিম্ব?'),
      T('Choose the correct mirror image. The mirror is on the right side.', 'সঠিক আয়না-প্রতিবিম্বটি বেছে নাও। আয়নাটি ডান দিকে আছে।'),
    ],
    rule: T('In a mirror at the side, left and right change places; top stays at the top.', 'পাশে রাখা আয়নায় বাঁ আর ডান জায়গা বদলায়; ওপরটা ওপরেই থাকে।'),
    name: T('mirror image', 'আয়না-প্রতিবিম্ব'),
  },
  y: {
    stem: [
      T('Water lies below this group. Which answer figure shows its water image?', 'দলটির নিচে জল আছে। কোন উত্তর-ছবিটি এর জল-প্রতিবিম্ব?'),
      T('Choose the correct water image. The water is below.', 'সঠিক জল-প্রতিবিম্বটি বেছে নাও। জল আছে নিচে।'),
    ],
    rule: T('In water below, top and bottom change places; the order from left to right stays the same.', 'নিচের জলে ওপর আর নিচ জায়গা বদলায়; বাঁ থেকে ডানের ক্রম একই থাকে।'),
    name: T('water image', 'জল-প্রতিবিম্ব'),
  },
};
function mirrorText(difficulty, axis = pick(['x', 'y'])) {
  const len = difficulty === 2 ? pick([3, 4]) : 5;
  const strong = sample([...STRONG[axis]], 2);
  const chars = shuffle([...strong, ...sample([...POOL[axis]].filter((c) => !strong.includes(c)), len - 2)]);
  const size = len === 5 ? 25 : 30;
  const flipped = chars.map((c) => [c, axis]);
  const right = axis === 'x' ? flipped.slice().reverse() : flipped;
  const i = right.findIndex(([c]) => strong.includes(c));
  const oneWrong = right.map((g, j) => (j === i ? [g[0], null] : g));
  const cands = axis === 'x' ? [
    [chars.map((c) => [c, null]).reverse(), 'The order is reversed, but the characters themselves are not flipped.', 'ক্রম উল্টেছে, কিন্তু অক্ষরগুলি নিজেরা উল্টায়নি।'],
    [flipped, 'Each character is flipped, but the order is not reversed.', 'প্রতিটি অক্ষর উল্টেছে, কিন্তু ক্রম উল্টায়নি।'],
    [chars.map((c) => [c, 'y']), 'This is the water image, not the mirror image.', 'এটা জল-প্রতিবিম্ব, আয়না-প্রতিবিম্ব নয়।'],
    [oneWrong, `The character ${right[i][0]} has not been flipped.`, `${right[i][0]} অক্ষরটি উল্টানো হয়নি।`],
  ] : [
    [chars.map((c) => [c, 'x']).reverse(), 'This is the mirror image, not the water image.', 'এটা আয়না-প্রতিবিম্ব, জল-প্রতিবিম্ব নয়।'],
    [flipped.slice().reverse(), 'In water the order from left to right does not change.', 'জলে বাঁ থেকে ডানের ক্রম বদলায় না।'],
    [chars.map((c) => [c, 'x']), 'The characters are flipped left to right instead of top to bottom.', 'অক্ষরগুলি ওপর-নিচ না হয়ে বাঁ-ডানে উল্টেছে।'],
    [oneWrong, `The character ${right[i][0]} has not been flipped.`, `${right[i][0]} অক্ষরটি উল্টানো হয়নি।`],
  ];
  const seen = (g) => g.map(([c, f]) => look(c, f)).join(' ');
  const taken = [seen(right)];
  const wrong = [];
  for (const [g, en, bn] of shuffle(cands)) {
    if (wrong.length === 3 || taken.includes(seen(g))) continue;
    taken.push(seen(g));
    wrong.push({ shapes: word(g, size), trap: T(en, bn) });
  }
  if (wrong.length < 3) return null;
  const list = shuffle([{ shapes: word(right, size) }, ...wrong]);
  const at = list.findIndex((o) => !o.trap);
  const opts = {
    letter: LETTERS[at],
    correct: T(`Figure ${LETTERS[at]}`, `ছবি ${LETTERS[at]}`),
    wrong: list.map((o, j) => (o.trap ? { ...T(`Figure ${LETTERS[j]}`, `ছবি ${LETTERS[j]}`), trap: o.trap } : null)).filter(Boolean),
  };
  const text = chars.join('');
  const d = { panels: [panel([...word(chars.map((c) => [c, null]), axis === 'x' ? size - 3 : size), ...(axis === 'x' ? MIRROR_LINE : WATER_LINE)])], options: list.map((o) => panel(o.shapes)) };
  const A = AXIS_TEXT[axis];
  const steps = [
    A.rule,
    axis === 'x'
      ? T(`So in ${text} the last character ${chars.at(-1)} comes first, and every character faces the other way.`, `তাই ${text}-এর শেষ অক্ষর ${chars.at(-1)} আসবে সবার আগে, আর প্রতিটি অক্ষর উল্টো দিকে মুখ করবে।`)
      : T(`So in ${text} the order stays ${chars.join(', ')}, and every character is upside down.`, `তাই ${text}-এর ক্রম ${chars.join(', ')}-ই থাকবে, শুধু প্রতিটি অক্ষর ওপর-নিচ উল্টে যাবে।`),
    T(`Only Figure ${opts.letter} does both correctly.`, `কেবল ছবি ${opts.letter}-তে দুটোই ঠিক আছে।`),
  ];
  return finish('mirror_water', `text_${axis}`, difficulty, stemOf(pick(A.stem), d), opts, steps,
    axis === 'x'
      ? T('Check the first character of the answer: it must be the flipped last character.', 'উত্তরের প্রথম অক্ষরটা দেখো: সেটা শেষ অক্ষরের উল্টো রূপ হতে হবে।')
      : T('Water never changes the order, so reject every answer with a changed order.', 'জলে ক্রম বদলায় না, তাই ক্রম বদলানো উত্তর আগেই বাদ দাও।'));
}
function mirrorShape(difficulty, axis = pick(['x', 'y'])) {
  const turn = rotator(pick([0, 90, 180, 270]));
  const base = move(pick(BASES), turn);
  const op = axis === 'x' ? 'mx' : 'my';
  const other = axis === 'x' ? 'my' : 'mx';
  const A = AXIS_TEXT[axis];
  const B = AXIS_TEXT[axis === 'x' ? 'y' : 'x'];
  const right = move(base, OPS[op]);
  const opts = pictureOptions(right, [
    [move(base, OPS[other]), `This is the ${B.name.en}, not the ${A.name.en}.`, `এটা ${B.name.bn}, ${A.name.bn} নয়।`],
    [move(base, OPS.r180), 'This is the figure turned upside down, with both directions changed.', 'এটা ছবিটা 180° ঘোরানো; দুটো দিকই বদলে গেছে।'],
    [base, 'This is the figure itself; nothing has been flipped.', 'এটা মূল ছবিটাই; কিছুই উল্টায়নি।'],
    [move(base, OPS.r90), 'This is the figure turned, not reflected.', 'এটা ছবিটা ঘোরানো, প্রতিবিম্ব নয়।'],
  ]);
  if (!opts) return null;
  const d = { panels: [panel([...base, ...(axis === 'x' ? MIRROR_LINE : WATER_LINE)])], options: opts.pictures };
  const text = axis === 'x'
    ? T('A mirror stands to the right of this figure. Which answer figure shows its mirror image?', 'ছবিটির ডান পাশে একটি আয়না দাঁড় করানো আছে। কোন উত্তর-ছবিটি এর আয়না-প্রতিবিম্ব?')
    : T('Water lies below this figure. Which answer figure shows its water image?', 'ছবিটির নিচে জল আছে। কোন উত্তর-ছবিটি এর জল-প্রতিবিম্ব?');
  const steps = [
    A.rule,
    axis === 'x'
      ? T('Take one part of the figure: what is near the mirror on the right must be on the left in the image, at the same height.', 'ছবির একটা অংশ ধরো: যেটা ডানে আয়নার কাছে আছে, প্রতিবিম্বে সেটা বাঁ দিকে থাকবে, একই উচ্চতায়।')
      : T('Take one part of the figure: what is at the bottom, near the water, must be at the top in the image.', 'ছবির একটা অংশ ধরো: যেটা নিচে জলের কাছে আছে, প্রতিবিম্বে সেটা ওপরে থাকবে।'),
    soLetter(opts.letter),
  ];
  return finish('mirror_water', `shape_${axis}`, difficulty, stemOf(text, d), opts, steps);
}
const mirrorWater = (difficulty) => (difficulty === 1 ? mirrorShape(difficulty) : mirrorText(difficulty));

// ═════════════════════════════ 6. figure_counting ═════════════════════════════
const EPS = 0.35;
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const onSeg = (p, [a, b]) => Math.abs(cross(a, b, p)) / Math.hypot(b[0] - a[0], b[1] - a[1]) < EPS
  && (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < EPS;
/** Corners and crossing points of the drawing, and which pairs of them a straight drawn line joins. */
function network(segments) {
  const points = [];
  const add = (p) => { if (!points.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5)) points.push(p); };
  for (const [a, b] of segments) { add(a); add(b); }
  for (let i = 0; i < segments.length; i++) {
    for (let j = i + 1; j < segments.length; j++) {
      const [a, b] = segments[i]; const [c, d] = segments[j];
      const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
      if (Math.abs(den) < 1e-6) continue;
      const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
      const p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
      if (onSeg(p, segments[i]) && onSeg(p, segments[j])) add(p);
    }
  }
  const joined = (p, q) => segments.some((s) => onSeg(p, s) && onSeg(q, s));
  return { points, joined };
}
function triangles(segments) {
  const { points, joined } = network(segments);
  const link = points.map((p) => points.map((q) => p !== q && joined(p, q)));
  const out = [];
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
    if (!link[i][j]) continue;
    for (let k = j + 1; k < points.length; k++) {
      if (link[i][k] && link[j][k] && Math.abs(cross(points[i], points[j], points[k])) > 8) out.push([points[i], points[j], points[k]]);
    }
  }
  return out;
}
/** Upright rectangles; with `square` only those with equal sides. */
function rectangles(segments, square = false) {
  const { points, joined } = network(segments);
  const near = (a, b) => Math.abs(a - b) < 0.6;
  const out = [];
  for (const a of points) {
    for (const c of points) {
      if (c[0] <= a[0] + 1 || c[1] <= a[1] + 1) continue;
      const b = points.find((p) => near(p[0], c[0]) && near(p[1], a[1]));
      const d = points.find((p) => near(p[0], a[0]) && near(p[1], c[1]));
      if (!b || !d || !joined(a, b) || !joined(b, c) || !joined(c, d) || !joined(d, a)) continue;
      if (!square || near(c[0] - a[0], c[1] - a[1])) out.push([a, b, c, d]);
    }
  }
  return out;
}
/** Triangles that no drawn line cuts into smaller parts (what a hurried student counts). */
function simpleTriangles(segments, list) {
  return list.filter((t) => !segments.some(([a, b]) => {
    for (let s = 0.02; s < 1; s += 0.04) {
      const p = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
      const side = [cross(t[0], t[1], p), cross(t[1], t[2], p), cross(t[2], t[0], p)];
      if (side.every((v) => v > 20) || side.every((v) => v < -20)) return true;
    }
    return false;
  })).length;
}

/* Square with a choice of lines: two diagonals, the two middle lines, the four lines joining side midpoints. */
const SQ_EXTRA = [
  [[10, 10], [90, 90]], [[90, 10], [10, 90]], [[50, 10], [50, 90]], [[10, 50], [90, 50]],
  [[50, 10], [90, 50]], [[90, 50], [50, 90]], [[50, 90], [10, 50]], [[10, 50], [50, 10]],
];
const SQ_SIDES = [[[10, 10], [90, 10]], [[90, 10], [90, 90]], [[90, 90], [10, 90]], [[10, 90], [10, 10]]];
/* Triangle with its three medians and the three lines joining the midpoints of the sides. */
const TA = [50, 8]; const TB = [8, 86]; const TC = [92, 86];
const TRI_SIDES = [[TA, TB], [TB, TC], [TC, TA]];
const TRI_EXTRA = [[TA, [50, 86]], [TB, [71, 47]], [TC, [29, 47]], [[29, 47], [71, 47]], [[29, 47], [50, 86]], [[71, 47], [50, 86]]];

const subsets = (extra) => Array.from({ length: (1 << extra.length) - 1 }, (_, i) => extra.filter((_, j) => ((i + 1) >> j) & 1));
/** Two figures that are turns or flips of each other count as one. */
function canonical(segments, ops) {
  return ops.map((o) => segments.map((s) => s.map((p) => { const [x, y] = OPS[o](p[0] - 50, p[1] - 50); return `${Math.round(x)},${Math.round(y)}`; }).sort().join('-')).sort().join(';')).sort()[0];
}
/** Lines through a triangle from the top corner, and lines parallel to the base. */
function fan(k, j) {
  const base = Array.from({ length: k + 2 }, (_, i) => [r1(8 + (84 * i) / (k + 1)), 88]);
  const side = (to, y) => [r1(50 + ((to[0] - 50) * (y - 8)) / 80), y];
  return [
    ...base.map((p) => [[50, 8], p]),
    [base[0], base.at(-1)],
    ...Array.from({ length: j }, (_, i) => { const y = r1(8 + (80 * (i + 1)) / (j + 1)); return [side(base[0], y), side(base.at(-1), y)]; }),
  ];
}
/** A w × h grid of cells, with the listed inner unit lines rubbed out. */
function grid(w, h, gone) {
  const size = Math.min(84 / w, 84 / h);
  const at = (x, y) => [r1(50 - (w * size) / 2 + x * size), r1(50 - (h * size) / 2 + y * size)];
  const segs = [];
  const run = (n, m, pt, key) => {
    for (let i = 0; i <= n; i++) {
      let from = 0;
      for (let j = 0; j <= m; j++) {
        if (j === m || gone.includes(key(i, j))) {
          if (j > from) segs.push([pt(i, from), pt(i, j)]);
          from = j + 1;
        }
      }
    }
  };
  run(h, w, (y, x) => at(x, y), (y, x) => `h${x},${y}`);
  run(w, h, (x, y) => at(x, y), (x, y) => `v${x},${y}`);
  return segs;
}
let COUNT_POOL = null;
function countPool() {
  if (COUNT_POOL) return COUNT_POOL;
  const pool = [];
  const seen = new Set();
  const add = (family, what, segments, key) => {
    if (seen.has(`${what}|${key}`)) return;
    seen.add(`${what}|${key}`);
    const list = what === 'triangles' ? triangles(segments) : rectangles(segments, what === 'squares');
    const answer = list.length;
    if (answer < 3 || answer > 60) return;
    const d = answer <= 10 ? 2 : answer <= 20 ? 3 : 5;
    pool.push({ family, what, segments, answer, difficulty: d, small: what === 'triangles' ? simpleTriangles(segments, list) : null });
  };
  const all = Object.keys(OPS);
  for (const extra of subsets(SQ_EXTRA)) add('square', 'triangles', [...SQ_SIDES, ...extra], canonical([...SQ_SIDES, ...extra], all));
  for (const extra of subsets(TRI_EXTRA)) {
    const segs = [...TRI_SIDES, ...extra];
    // Turning the triangle's corners does not change the count, so one figure per count and number of lines is kept.
    add('median', 'triangles', segs, `${triangles(segs).length}/${extra.length}/${extra.filter((s) => s[0][1] === 47 || s[1][1] === 86 && s[0][1] === 47).length}`);
  }
  for (let k = 1; k <= 4; k++) for (let j = 0; j <= 3; j++) add('fan', 'triangles', fan(k, j), `${k}/${j}`);
  for (const [w, h] of [[2, 2], [3, 2], [2, 3], [3, 3], [4, 2], [4, 3], [3, 4]]) {
    const inner = [];
    for (let x = 0; x < w; x++) for (let y = 1; y < h; y++) inner.push(`h${x},${y}`);
    for (let x = 1; x < w; x++) for (let y = 0; y < h; y++) inner.push(`v${x},${y}`);
    const gones = [[], ...inner.map((e) => [e]), ...inner.flatMap((e, i) => inner.slice(i + 1).filter((_, j) => (i + j) % 3 === 0).map((f) => [e, f]))];
    for (const gone of gones) {
      const segs = grid(w, h, gone);
      const key = canonical(segs, ['id', 'mx', 'my', 'r180']);
      add('grid', 'squares', segs, key);
      add('grid', 'rectangles', segs, key);
    }
  }
  COUNT_POOL = pool;
  return pool;
}
const WHAT = { triangles: T('triangles', 'ত্রিভুজ'), squares: T('squares', 'বর্গক্ষেত্র'), rectangles: T('rectangles', 'আয়তক্ষেত্র') };
function figureCounting(difficulty, what = pick(difficulty === 2 ? ['triangles', 'triangles', 'squares', 'rectangles'] : ['triangles', 'squares', 'rectangles'])) {
  let list = countPool().filter((c) => c.difficulty === difficulty && c.what === what);
  if (!list.length) list = countPool().filter((c) => c.difficulty === difficulty);
  const item = pick(list);
  const n = item.answer;
  const d = { panels: [{ shapes: item.segments.map((s) => L(...s.map((p) => [r1(p[0]), r1(p[1])]))) }] };
  const w = WHAT[item.what];
  const note = item.what === 'rectangles' ? T(' (A square is also a rectangle.)', ' (বর্গক্ষেত্রও এক রকম আয়তক্ষেত্র।)') : T('', '');
  const q = [
    T(`How many ${w.en} are there in this figure?${note.en}`, `এই ছবিতে মোট কটি ${w.bn} আছে?${note.bn}`),
    T(`Count all the ${w.en} in the figure.${note.en}`, `ছবির সব ${w.bn} গুনে মোট সংখ্যা বলো।${note.bn}`),
    T(`Find the total number of ${w.en}, big and small, in the drawing.${note.en}`, `ছোটো-বড়ো মিলিয়ে ছবিতে মোট ক'টি ${w.bn} আছে?${note.bn}`),
  ][(n + item.segments.length) % 3];
  const hints = [];
  if (item.what === 'triangles') hints.push([item.small, 'Only the small undivided triangles were counted.', 'শুধু সেই ছোটো ত্রিভুজগুলি গোনা হয়েছে যেগুলির ভিতরে কোনো রেখা নেই।']);
  hints.push([n - 1, 'One was missed, often the largest one.', 'একটা বাদ পড়েছে, প্রায়ই সবচেয়ে বড়োটা।'], [n - 2, 'Two were missed.', 'দুটো বাদ পড়েছে।'], [n + 2, 'Two were counted twice.', 'দুটো দুবার গোনা হয়েছে।'], [n + 1, 'One was counted twice.', 'একটা দুবার গোনা হয়েছে।'], [n + 4, 'Some were counted twice.', 'কয়েকটা দুবার গোনা হয়েছে।']);
  const wrong = [];
  const first = hints[0][0] !== n && hints[0][0] > 0 ? [hints[0]] : [];
  for (const [v, en, bn] of [...first, ...shuffle(hints.slice(1))]) {
    if (wrong.length === 3) break;
    if (v > 0 && v !== n && !wrong.some((o) => o.en === String(v))) wrong.push({ en: String(v), bn: String(v), trap: T(en, bn) });
  }
  if (wrong.length < 3) return null;
  return finish('figure_counting', `${item.family}_${item.what}`, difficulty, stemOf(q, d), { correct: T(String(n), String(n)), wrong }, countSteps(item),
    T('Count by size: smallest first, then those made of 2 pieces, 3 pieces and so on.', 'মাপ অনুযায়ী গোনো: আগে সবচেয়ে ছোটো, তারপর 2 টুকরো, 3 টুকরো দিয়ে তৈরি, এভাবে।'));
}
function countSteps(item) {
  const w = WHAT[item.what];
  if (item.what === 'triangles') {
    const sizes = new Map();
    const area = (t) => Math.abs(cross(...t)) / 2;
    for (const t of triangles(item.segments)) { const a = Math.round(area(t) / 20); sizes.set(a, (sizes.get(a) || 0) + 1); }
    const parts = [...sizes.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
    return [
      T(`${item.small} triangles have no line inside them.`, `${item.small} টি ত্রিভুজের ভিতরে কোনো রেখা নেই।`),
      T(`${item.answer - item.small} more triangle${item.answer - item.small === 1 ? ' is' : 's are'} made by joining two or more pieces.`, `দুই বা তার বেশি টুকরো জুড়ে আরও ${item.answer - item.small} টি ত্রিভুজ হয়।`),
      T(`Counting from the smallest size to the largest: ${parts.join(' + ')} = ${item.answer}.`, `সবচেয়ে ছোটো মাপ থেকে সবচেয়ে বড়ো মাপ পর্যন্ত গুনলে: ${parts.join(' + ')} = ${item.answer}।`),
    ];
  }
  const sizes = new Map();
  for (const [a, , c] of rectangles(item.segments, item.what === 'squares')) {
    const key = Math.round((c[0] - a[0]) * (c[1] - a[1]) / 20);
    sizes.set(key, (sizes.get(key) || 0) + 1);
  }
  const parts = [...sizes.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
  return [
    T(`Count the ${w.en} size by size, starting with the smallest. A shape counts only if all four of its sides are drawn.`, `সবচেয়ে ছোটো থেকে শুরু করে মাপ ধরে ধরে ${w.bn} গোনো। চারটি বাহুই আঁকা থাকলে তবেই ধরবে।`),
    T(`From the smallest size to the largest there are ${parts.join(', ')}.`, `ছোটো মাপ থেকে বড়ো মাপে পরপর পাওয়া যায় ${parts.join(', ')} টি।`),
    parts.length > 1
      ? T(`Total = ${parts.join(' + ')} = ${item.answer}.`, `মোট = ${parts.join(' + ')} = ${item.answer}।`)
      : T(`Total = ${item.answer}.`, `মোট = ${item.answer}।`),
  ];
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = { figure_series: figureSeries, embedded_figure: embeddedFigure, figure_analogy: figureAnalogy, odd_figure: oddFigure, mirror_water: mirrorWater, figure_counting: figureCounting };
const retry = (name, d) => () => { for (let i = 0; i < 200; i++) { const q = GENERATORS[name](d); if (q) return q; } return null; };
/* One round of 20: difficulty 1-5 as 3 / 5 / 6 / 4 / 2. */
const ROUND = [
  ['figure_series', 1], ['embedded_figure', 2], ['figure_analogy', 3], ['odd_figure', 1], ['mirror_water', 2],
  ['figure_counting', 3], ['figure_series', 4], ['figure_analogy', 2], ['embedded_figure', 3], ['mirror_water', 1],
  ['figure_series', 2], ['odd_figure', 3], ['embedded_figure', 4], ['figure_counting', 5], ['figure_series', 3],
  ['figure_analogy', 4], ['figure_counting', 2], ['mirror_water', 3], ['figure_series', 5], ['odd_figure', 4],
];

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: ROUND.map(([n, d]) => retry(n, d)) }],
  GENERATORS,
  SERIES,
  _internal: { nextValues, apart, triangles, rectangles, holds },
};
