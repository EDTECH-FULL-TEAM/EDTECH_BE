'use strict';

/**
 * Reasoning: Venn Diagrams.
 *
 * Six question types, one per pattern in db/patterns/reasoning/venn_diagram.js:
 *   best_picture   which of four pictures shows the relation of three classes     (d1-4)
 *   which_group    one picture is given, which three classes fit it                (d1-4)
 *   read_regions   letters / numbers in the regions of circle, square, triangle
 *                  (and a rectangle)                                              (d1-5)
 *   two_sets       word problems with two groups                                  (d1-3)
 *   three_sets     word problems with three groups                                (d3-5)
 *   shaded_region  what the shaded part stands for                                (d1-5)
 *
 * Pictures of class relations are derived from the pairwise relations written in the
 * class bank below. Every place where a number or letter is written is computed from
 * the geometry, and the shading is the traced outline of the region itself.
 */

const { ri, pick, shuffle, sample, T, build } = require('../common');

const TOPIC = 'venn_diagram';

// ───────────────────────────── geometry ─────────────────────────────
const r1 = (v) => Math.round(v * 10) / 10;
const circle = (x, y, r) => ({ k: 'c', x, y, r, f: 0 });
const rect = (x, y, w, h) => ({ k: 'r', x, y, w, h, f: 0 });
const tri = (...pts) => ({ k: 'p', pts, f: 0 });

const corners = (s) => (s.k === 'r' ? [[s.x, s.y], [s.x + s.w, s.y], [s.x + s.w, s.y + s.h], [s.x, s.y + s.h]] : s.pts);
function inside(s, x, y) {
  if (s.k === 'c') return Math.hypot(x - s.x, y - s.y) < s.r;
  if (s.k === 'r') return x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h;
  let c = false;
  for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) {
    const [xi, yi] = s.pts[i];
    const [xj, yj] = s.pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function segDist(x, y, [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}
function edgeDist(s, x, y) {
  if (s.k === 'c') return Math.abs(Math.hypot(x - s.x, y - s.y) - s.r);
  const p = corners(s);
  return Math.min(...p.map((a, i) => segDist(x, y, a, p[(i + 1) % p.length])));
}
const maskAt = (shapes, x, y) => shapes.reduce((m, s, i) => (inside(s, x, y) ? m | (1 << i) : m), 0);

/** For every region (bit mask) the point farthest from all outlines, with that clearance. */
function regionSpots(shapes) {
  const best = {};
  for (let x = 2; x <= 98; x += 1) {
    for (let y = 2; y <= 98; y += 1) {
      const m = maskAt(shapes, x, y);
      if (!m) continue;
      const room = Math.min(x, y, 100 - x, 100 - y, ...shapes.map((s) => edgeDist(s, x, y)));
      if (!best[m] || room > best[m].room) best[m] = { x, y, room };
    }
  }
  return best;
}

/** Turn / mirror a layout: 8 ways. */
function turnPoint([x, y], k) {
  let [a, b] = [x, y];
  if (k & 4) [a, b] = [b, a];
  if (k & 1) a = 100 - a;
  if (k & 2) b = 100 - b;
  return [r1(a), r1(b)];
}
function turnShape(s, k) {
  if (s.k === 'c') { const [x, y] = turnPoint([s.x, s.y], k); return circle(x, y, s.r); }
  if (s.k === 'r') {
    const p = turnPoint([s.x, s.y], k);
    const q = turnPoint([s.x + s.w, s.y + s.h], k);
    return rect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), r1(Math.abs(p[0] - q[0])), r1(Math.abs(p[1] - q[1])));
  }
  return tri(...s.pts.map((p) => turnPoint(p, k)));
}

// Layouts: shape 0 = circle, 1 = square, 2 = triangle, 3 = rectangle.
const THREE = [
  [circle(37, 39, 28), rect(41, 20, 50, 50), tri([48, 24], [14, 94], [88, 94])],
  [circle(39, 37, 29), rect(42, 26, 50, 50), tri([46, 20], [10, 92], [80, 92])],
  [circle(36, 58, 29), rect(40, 42, 50, 50), tri([52, 6], [8, 78], [92, 78])],
  [circle(62, 40, 28), rect(10, 24, 50, 50), tri([52, 26], [20, 95], [92, 95])],
];
const FOUR = [
  [circle(31, 42, 28), rect(42, 14, 52, 52), tri([41, 26], [6, 91], [85, 91]), rect(30, 50, 66, 30)],
  [circle(49, 38, 34), rect(48, 13, 44, 44), tri([49, 19], [4, 89], [86, 89]), rect(6, 44, 89, 29)],
];
const TWO = [
  [circle(38, 50, 30), rect(46, 26, 48, 48)],
  [circle(64, 50, 30), rect(8, 26, 50, 50)],
  [circle(50, 36, 29), rect(26, 46, 48, 48)],
];

const Z = 7; // text size of region marks
const spotCache = new Map();
function turnedLayout(list, i, k) {
  const key = `${list === THREE ? 3 : list === FOUR ? 4 : 2}-${i}-${k}`;
  if (!spotCache.has(key)) {
    const shapes = list[i].map((s) => turnShape(s, k));
    const spots = regionSpots(shapes);
    spotCache.set(key, { shapes, spots });
  }
  return spotCache.get(key);
}
/** A random turned layout whose required regions all have room for a mark. */
function layout(list, need, z = Z) {
  for (let t = 0; t < 20; t++) {
    const L = turnedLayout(list, ri(0, list.length - 1), ri(0, 7));
    if (need.every((m) => L.spots[m]?.room >= 0.68 * z)) return L;
  }
  return null;
}
const ALL3 = [1, 2, 3, 4, 5, 6, 7];
const ALL2 = [1, 2, 3];

/** The outline of one region as polygons (the pieces of the outlines that bound it, joined up). */
function regionOutline(shapes, mask) {
  const runs = [];
  shapes.forEach((s, i) => {
    const pts = [];
    if (s.k === 'c') {
      for (let a = 0; a <= 720; a++) pts.push([s.x + s.r * Math.cos((a * Math.PI) / 360), s.y + s.r * Math.sin((a * Math.PI) / 360)]);
    } else {
      const c = corners(s);
      c.forEach((a, j) => {
        const b = c[(j + 1) % c.length];
        const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
        for (let q = 0; q < n; q++) pts.push([a[0] + ((b[0] - a[0]) * q) / n, a[1] + ((b[1] - a[1]) * q) / n]);
      });
      pts.push(pts[0]);
    }
    let run = null;
    const own = [];
    for (let q = 0; q + 1 < pts.length; q++) {
      const mx = (pts[q][0] + pts[q + 1][0]) / 2;
      const my = (pts[q][1] + pts[q + 1][1]) / 2;
      const keep = shapes.every((o, j) => j === i || inside(o, mx, my) === Boolean(mask & (1 << j)));
      if (keep) {
        if (!run) { run = [pts[q]]; own.push(run); }
        run.push(pts[q + 1]);
      } else run = null;
    }
    // a run that crosses the starting point of the outline is one run
    if (own.length > 1 && run && own[0][0] === pts[0]) { own[0] = run.concat(own[0].slice(1)); own.pop(); }
    runs.push(...own);
  });
  const loops = [];
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  while (runs.length) {
    let loop = runs.shift();
    for (;;) {
      const end = loop[loop.length - 1];
      let best = { gap: d(end, loop[0]), at: -1, rev: false };
      runs.forEach((r, at) => {
        if (d(end, r[0]) < best.gap) best = { gap: d(end, r[0]), at, rev: false };
        if (d(end, r[r.length - 1]) < best.gap) best = { gap: d(end, r[r.length - 1]), at, rev: true };
      });
      if (best.at < 0 || best.gap > 1.5) break;
      const [next] = runs.splice(best.at, 1);
      loop = loop.concat(best.rev ? next.reverse() : next);
    }
    if (loop.length > 6) loops.push(simplify(loop, 0.15).map(([x, y]) => [r1(x), r1(y)]));
  }
  return loops;
}
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  let far = 0;
  let at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const dist = segDist(pts[i][0], pts[i][1], pts[0], pts[pts.length - 1]);
    if (dist > far) { far = dist; at = i; }
  }
  if (far <= tol) return [pts[0], pts[pts.length - 1]];
  return simplify(pts.slice(0, at + 1), tol).slice(0, -1).concat(simplify(pts.slice(at), tol));
}

const figure = (d) => `\n\`\`\`figure\n${JSON.stringify(d)}\n\`\`\``;
const withFig = (stem, d) => T(stem.en + figure(d), stem.bn + figure(d));
const mark = (spot, s, z = Z) => ({ k: 't', x: spot.x, y: spot.y, s: String(s), z });

// ───────────────────────────── class bank ─────────────────────────────
const C = {};
const def = (key, en, bn) => { C[key] = { key, en, bn }; };
[
  ['women', 'Women', 'মহিলা'], ['men', 'Men', 'পুরুষ'], ['mothers', 'Mothers', 'মা'], ['fathers', 'Fathers', 'বাবা'],
  ['parents', 'Parents', 'মা-বাবা'], ['sisters', 'Sisters', 'বোন'], ['brothers', 'Brothers', 'ভাই'], ['wives', 'Wives', 'স্ত্রী'],
  ['widows', 'Widows', 'বিধবা'], ['boys', 'Boys', 'বালক'], ['girls', 'Girls', 'বালিকা'],
  ['humans', 'Human beings', 'মানুষ'], ['doctors', 'Doctors', 'ডাক্তার'], ['teachers', 'Teachers', 'শিক্ষক'], ['singers', 'Singers', 'গায়ক'],
  ['players', 'Players', 'খেলোয়াড়'], ['farmers', 'Farmers', 'কৃষক'], ['lawyers', 'Lawyers', 'উকিল'], ['authors', 'Authors', 'লেখক'],
  ['students', 'Students', 'ছাত্রছাত্রী'], ['graduates', 'Graduates', 'স্নাতক'],
  ['animals', 'Animals', 'প্রাণী'], ['mammals', 'Mammals', 'স্তন্যপায়ী প্রাণী'], ['birds', 'Birds', 'পাখি'], ['insects', 'Insects', 'পতঙ্গ'],
  ['cows', 'Cows', 'গরু'], ['goats', 'Goats', 'ছাগল'], ['cats', 'Cats', 'বিড়াল'], ['dogs', 'Dogs', 'কুকুর'], ['tigers', 'Tigers', 'বাঘ'],
  ['elephants', 'Elephants', 'হাতি'], ['mice', 'Mice', 'ইঁদুর'], ['sparrows', 'Sparrows', 'চড়ুই'], ['crows', 'Crows', 'কাক'], ['parrots', 'Parrots', 'টিয়া'],
  ['ants', 'Ants', 'পিঁপড়ে'], ['bees', 'Bees', 'মৌমাছি'],
  ['flowers', 'Flowers', 'ফুল'], ['roses', 'Roses', 'গোলাপ'], ['lotuses', 'Lotuses', 'পদ্ম'],
  ['fruits', 'Fruits', 'ফল'], ['mangoes', 'Mangoes', 'আম'], ['bananas', 'Bananas', 'কলা'],
  ['furniture', 'Furniture', 'আসবাব'], ['tables', 'Tables', 'টেবিল'], ['chairs', 'Chairs', 'চেয়ার'],
  ['vehicles', 'Vehicles', 'যানবাহন'], ['buses', 'Buses', 'বাস'], ['trucks', 'Trucks', 'ট্রাক'], ['cars', 'Cars', 'মোটরগাড়ি'],
  ['games', 'Games', 'খেলা'], ['cricket', 'Cricket', 'ক্রিকেট'], ['football', 'Football', 'ফুটবল'],
  ['metals', 'Metals', 'ধাতু'], ['gold', 'Gold', 'সোনা'], ['silver', 'Silver', 'রুপো'],
  ['shoes', 'Shoes', 'জুতো'], ['books', 'Books', 'বই'], ['pens', 'Pens', 'কলম'], ['rivers', 'Rivers', 'নদী'], ['clouds', 'Clouds', 'মেঘ'],
  ['shapes', 'Geometrical figures', 'জ্যামিতিক চিত্র'], ['triangles', 'Triangles', 'ত্রিভুজ'], ['squares', 'Squares', 'বর্গক্ষেত্র'],
  ['rectangles', 'Rectangles', 'আয়তক্ষেত্র'], ['quads', 'Quadrilaterals', 'চতুর্ভুজ'], ['rhombuses', 'Rhombuses', 'রম্বস'],
  ['naturals', 'Natural numbers', 'স্বাভাবিক সংখ্যা'], ['evens', 'Even numbers', 'জোড় সংখ্যা'], ['odds', 'Odd numbers', 'বিজোড় সংখ্যা'],
  ['m2', 'Multiples of 2', '2-এর গুণিতক'], ['m3', 'Multiples of 3', '3-এর গুণিতক'], ['m4', 'Multiples of 4', '4-এর গুণিতক'],
  ['m5', 'Multiples of 5', '5-এর গুণিতক'], ['m12', 'Multiples of 12', '12-এর গুণিতক'], ['m18', 'Multiples of 18', '18-এর গুণিতক'],
  ['m20', 'Multiples of 20', '20-এর গুণিতক'], ['m30', 'Multiples of 30', '30-এর গুণিতক'], ['m6', 'Multiples of 6', '6-এর গুণিতক'], ['m10', 'Multiples of 10', '10-এর গুণিতক'],
].forEach((c) => def(...c));

/**
 * [first, second, third, relation of 1-2, of 1-3, of 2-3]
 *   '<' the first of the pair lies inside the second   '>' the other way round
 *   'x' they overlap (some are both, some are not)     '|' nothing is both
 */
const BANK = `
sparrows birds animals < < <
mothers women humans < < <
squares rectangles quads < < <
tigers mammals animals < < <
cows mammals animals < < <
ants insects animals < < <
wives women humans < < <
roses lotuses flowers | < <
tables chairs furniture | < <
cows goats animals | < <
crows parrots birds | < <
mangoes bananas fruits | < <
triangles squares shapes | < <
ants bees insects | < <
cricket football games | < <
buses trucks vehicles | < <
gold silver metals | < <
teachers singers humans x < <
doctors players humans x < <
teachers fathers humans x < <
singers farmers humans x < <
mothers doctors humans x < <
evens m3 naturals x < <
cats dogs cows | | |
tables cows rivers | | |
pens shoes elephants | | |
mangoes cars books | | |
tigers chairs clouds | | |
women teachers singers x x x
doctors women singers x x x
farmers fathers singers x x x
students players singers x x x
lawyers authors women x x x
men teachers players x x x
graduates farmers women x x x
m2 m3 m5 x x x
sparrows birds mice < | |
roses flowers chairs < | |
mothers women tables < | |
tigers animals buses < | |
mangoes fruits shoes < | |
tables furniture rivers < | |
doctors women tables x | |
teachers singers chairs x | |
farmers fathers rivers x | |
students players cows x | |
mothers women doctors < x x
fathers men teachers < x x
mothers women authors < x x
fathers men farmers < x x
widows women farmers < x x
wives women authors < x x
men women doctors | x x
boys girls students | x x
fathers mothers teachers | x x
brothers sisters farmers | x x
evens odds m3 | x x
men women players | x x
m12 m2 m3 < < x
m18 m2 m3 < < x
m20 m2 m5 < < x
m30 m3 m5 < < x
m30 m2 m3 < < x
m10 m5 odds < | x
m6 m3 odds < | x
m20 m5 odds < | x
`.trim().split('\n').map((l) => {
  const [a, b, c, ab, ac, bc] = l.trim().split(' ');
  return { keys: [a, b, c], rel: [ab, ac, bc] };
});

const FLIP = { '<': '>', '>': '<', x: 'x', '|': '|' };
const PAIRS = [[0, 1], [0, 2], [1, 2]];
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const relOf = (rel, i, j) => (i < j ? rel[PAIRS.findIndex(([a, b]) => a === i && b === j)] : FLIP[relOf(rel, j, i)]);
/** The same string for every way of naming the three circles. */
const shapeOf = (rel) => PERMS.map((p) => PAIRS.map(([i, j]) => relOf(rel, p[i], p[j])).join('')).sort()[0];

// The twelve pictures used: circle 0, 1, 2 as [x, y, r], with what the picture shows.
const PICTURES = {
  nested: { d: 2, c: [[50, 62, 15], [50, 56, 30], [50, 50, 44]], rel: '<<<', say: T('one circle inside another, and that one inside a third', 'একটি বৃত্ত আর একটির ভিতরে, আবার সেটি তৃতীয়টির ভিতরে') },
  twoInOne: { d: 1, c: [[30, 50, 17], [70, 50, 17], [50, 50, 45]], rel: '|<<', say: T('two separate circles inside one big circle', 'একটি বড় বৃত্তের ভিতরে দুটি আলাদা বৃত্ত') },
  overlapInOne: { d: 3, c: [[39, 50, 23], [61, 50, 23], [50, 50, 45]], rel: 'x<<', say: T('two overlapping circles inside one big circle', 'একটি বড় বৃত্তের ভিতরে দুটি পরস্পর ছেদ করা বৃত্ত') },
  apart: { d: 1, c: [[27, 30, 20], [73, 30, 20], [50, 75, 20]], rel: '|||', say: T('three separate circles', 'তিনটি আলাদা বৃত্ত') },
  allCross: { d: 2, c: [[37, 39, 27], [63, 39, 27], [50, 62, 27]], rel: 'xxx', say: T('three circles all overlapping one another', 'তিনটি বৃত্ত একে অন্যকে ছেদ করেছে') },
  inAndApart: { d: 2, c: [[36, 52, 15], [36, 46, 32], [82, 70, 15]], rel: '<||', say: T('one circle inside another and the third apart', 'একটি বৃত্ত আর একটির ভিতরে, তৃতীয়টি আলাদা') },
  crossAndApart: { d: 2, c: [[28, 36, 23], [56, 36, 23], [70, 80, 17]], rel: 'x||', say: T('two overlapping circles and the third apart', 'দুটি বৃত্ত পরস্পর ছেদ করেছে, তৃতীয়টি আলাদা') },
  inWithCrosser: { d: 3, c: [[34, 50, 17], [38, 50, 34], [68, 50, 26]], rel: '<xx', say: T('one circle inside another, and a third cutting both of them', 'একটি বৃত্ত আর একটির ভিতরে, আর তৃতীয়টি দুটিকেই ছেদ করেছে') },
  chain: { d: 3, c: [[20, 50, 19], [80, 50, 19], [50, 50, 22]], rel: '|xx', say: T('two separate circles, and a third cutting both', 'দুটি আলাদা বৃত্ত, আর তৃতীয়টি দুটিকেই ছেদ করেছে') },
  inBoth: { d: 4, c: [[50, 50, 14], [36, 50, 32], [64, 50, 32]], rel: '<<x', say: T('one circle lying in the common part of two overlapping circles', 'দুটি ছেদ করা বৃত্তের সাধারণ অংশের ভিতরে একটি বৃত্ত') },
  inWithSide: { d: 4, c: [[26, 50, 15], [40, 50, 35], [76, 50, 22]], rel: '<|x', say: T('one circle inside another, and a third cutting only the outer one', 'একটি বৃত্ত আর একটির ভিতরে, তৃতীয়টি শুধু বাইরের বৃত্তকে ছেদ করেছে') },
};
for (const [key, p] of Object.entries(PICTURES)) { p.key = key; p.shape = shapeOf(p.rel.split('')); }
const pictureFor = (rel) => Object.values(PICTURES).find((p) => p.shape === shapeOf(rel));

function drawPicture(p, turn = ri(0, 7), scale = 1) {
  return {
    shapes: p.c.map(([x, y, r]) => {
      const [a, b] = turnPoint([50 + (x - 50) * scale, 50 + (y - 50) * scale], turn);
      return circle(a, b, r1(r * scale));
    }),
  };
}

const listText = (items) => T(`${items.slice(0, -1).map((c) => c.en).join(', ')} and ${items.at(-1).en}`,
  `${items.slice(0, -1).map((c) => c.bn).join(', ')} ও ${items.at(-1).bn}`);
const commaText = (items) => T(items.map((c) => c.en).join(', '), items.map((c) => c.bn).join(', '));

/** One sentence about two classes. */
function fact(a, b, rel) {
  if (rel === '>') return fact(b, a, '<');
  const x = C[a];
  const y = C[b];
  if (rel === '<') return T(`All ${x.en.toLowerCase()} are ${y.en.toLowerCase()}: one circle lies inside the other.`, `প্রত্যেক ${x.bn} হল ${y.bn}: একটি বৃত্ত অন্যটির ভিতরে থাকবে।`);
  if (rel === 'x') return T(`Some ${x.en.toLowerCase()} are ${y.en.toLowerCase()}, but not all: the two circles cut each other.`, `কিছু ${x.bn} আবার ${y.bn}ও বটে, সবাই নয়: বৃত্ত দুটি পরস্পরকে ছেদ করবে।`);
  return T(`Nothing is both in "${x.en}" and in "${y.en}": the two circles stay apart.`, `কোনো ${x.bn} ${y.bn} নয়: বৃত্ত দুটি আলাদা থাকবে।`);
}
const facts = (t) => PAIRS.map(([i, j], n) => fact(t.keys[i], t.keys[j], t.rel[n]));

// A deck per difficulty so that no three classes are asked twice before all have been used.
const decks = {};
function deal(name, list) {
  if (!decks[name]?.length) decks[name] = shuffle(list);
  return decks[name].pop();
}
const tripleLevel = (t) => pictureFor(t.rel).d;

const LETTERS = ['A', 'B', 'C', 'D'];
const BN_FIG = (L) => T(`Figure ${L}`, `ছবি ${L}`);

// ───────────────────────────── 1. best_picture ─────────────────────────────
const BEST_FRAMES = [
  (l) => T(`Which figure best shows the relation among ${l.en}?`, `${l.bn}: এই তিনটির সম্পর্ক কোন ছবিতে সবচেয়ে ভালো দেখানো হয়েছে?`),
  (l) => T(`Choose the Venn diagram that fits these three: ${l.en}.`, `এই তিনটির জন্য সঠিক ভেন চিত্র কোনটি বেছে নাও: ${l.bn}।`),
  (l) => T(`Three groups are given: ${l.en}. Which figure shows how they are related?`, `তিনটি শ্রেণি দেওয়া আছে: ${l.bn}। এদের সম্পর্ক কোন ছবিতে আছে?`),
  (l) => T(`Which of the figures below correctly stands for ${l.en}?`, `নিচের কোন ছবিটি ${l.bn} এই তিনটিকে ঠিকভাবে বোঝায়?`),
];
function bestPicture(d = pick([1, 2, 3, 4])) {
  const t = deal(`best${d}`, BANK.filter((x) => tripleLevel(x) === d));
  const names = shuffle(t.keys).map((k) => C[k]);
  const right = pictureFor(t.rel);
  const others = sample(Object.values(PICTURES).filter((p) => p !== right), 3);
  const order = shuffle([right, ...others]);
  const turn = ri(0, 7);
  const data = { panels: [{ ask: true }], options: order.map((p) => drawPicture(p, turn)) };
  const at = order.indexOf(right);
  const wrong = order.map((p, i) => ({ p, i })).filter((x) => x.p !== right).map(({ p, i }) => ({
    ...BN_FIG(LETTERS[i]),
    trap: T(`Figure ${LETTERS[i]} shows ${p.say.en}; that is not how these three are related.`, `ছবি ${LETTERS[i]}-তে আছে ${p.say.bn}; এই তিনটির সম্পর্ক সেরকম নয়।`),
  }));
  return build({
    topic: TOPIC, subtopic: 'best_picture', pattern: 'best_picture', tags: ['venn', 'relation', right.key],
    difficulty: d, time: 30 + 8 * d, stem: withFig(pick(BEST_FRAMES)(listText(names)), data),
    correct: BN_FIG(LETTERS[at]), wrong,
    steps: [...facts(t), T(`So the picture must have ${right.say.en}: Figure ${LETTERS[at]}.`, `তাই ছবিতে থাকতে হবে ${right.say.bn}: ছবি ${LETTERS[at]}।`)],
    shortcut: T('Take the groups two at a time: inside, cutting or apart. Then look for the picture with all three relations.', 'দুটি করে শ্রেণি নাও: ভিতরে, ছেদ, নাকি আলাদা। তারপর যে ছবিতে তিনটি সম্পর্কই আছে সেটি খোঁজো।'),
  });
}

// ───────────────────────────── 2. which_group ─────────────────────────────
const GROUP_FRAMES = [
  T('Which of these groups of three does the figure show?', 'ছবিটি নিচের কোন তিনটির দলকে বোঝায়?'),
  T('The figure below shows the relation of three groups. Which three can they be?', 'নিচের ছবিতে তিনটি শ্রেণির সম্পর্ক দেখানো আছে। শ্রেণি তিনটি কোনগুলি হতে পারে?'),
  T('Look at the Venn diagram. For which set of three is it correct?', 'ভেন চিত্রটি দেখো। কোন তিনটির ক্ষেত্রে এটি ঠিক?'),
  T('Which three words fit the circles in this figure?', 'এই ছবির বৃত্তগুলির সঙ্গে কোন তিনটি শব্দ মেলে?'),
];
function whichGroup(d = pick([1, 2, 3, 4])) {
  const t = deal(`group${d}`, BANK.filter((x) => tripleLevel(x) === d));
  const right = pictureFor(t.rel);
  const otherShapes = sample(Object.values(PICTURES).filter((p) => p !== right), 3);
  const wrongTriples = otherShapes.map((p) => pick(BANK.filter((x) => pictureFor(x.rel) === p)));
  const text = (x) => commaText(shuffle(x.keys).map((k) => C[k]));
  const data = { panels: [drawPicture(right, ri(0, 7), ri(88, 100) / 100)] };
  const correct = text(t);
  return build({
    topic: TOPIC, subtopic: 'which_group', pattern: 'which_group', tags: ['venn', 'relation', right.key],
    difficulty: d, time: 35 + 8 * d, stem: withFig(pick(GROUP_FRAMES), data), correct,
    wrong: wrongTriples.map((x) => {
      const o = text(x);
      const p = pictureFor(x.rel);
      return { ...o, trap: T(`${o.en} need ${p.say.en}.`, `${o.bn}: এদের জন্য লাগবে ${p.say.bn}।`) };
    }),
    steps: [T(`The picture has ${right.say.en}.`, `ছবিতে আছে ${right.say.bn}।`), ...facts(t),
      T(`So the answer is: ${correct.en}.`, `তাই উত্তর: ${correct.bn}।`)],
    shortcut: T('First say the picture in words, then test each option against those words.', 'আগে ছবিটি কথায় বলো, তারপর প্রতিটি উত্তর সেই কথার সঙ্গে মিলিয়ে দেখো।'),
  });
}

// ───────────────────────────── themes for regions ─────────────────────────────
// One thing a shape stands for: the verb ("play" / খেলে, or "are" for roles) and its object.
const who = (verbEn, verbBn, en, bn) => ({ verb: T(verbEn, verbBn), noun: T(en, bn), en: `${verbEn} ${en}`, bn: `${bn} ${verbBn}` });
const role = (en, bn) => ({ verb: null, noun: T(en, bn), en: `are ${en}`, bn });
const THEMES = [
  { id: 'games', unit: T('students', 'ছাত্রছাত্রী'), sets: [who('play', 'খেলে', 'cricket', 'ক্রিকেট'), who('play', 'খেলে', 'chess', 'দাবা'), who('play', 'খেলে', 'football', 'ফুটবল'), who('play', 'খেলে', 'carrom', 'ক্যারম')] },
  { id: 'drinks', unit: T('people', 'মানুষ'), sets: [who('like', 'পছন্দ করে', 'tea', 'চা'), who('like', 'পছন্দ করে', 'coffee', 'কফি'), who('like', 'পছন্দ করে', 'milk', 'দুধ'), who('like', 'পছন্দ করে', 'lassi', 'লস্যি')] },
  { id: 'jobs', unit: T('persons', 'ব্যক্তি'), sets: [role('teachers', 'শিক্ষক'), role('singers', 'গায়ক'), role('players', 'খেলোয়াড়'), role('authors', 'লেখক')] },
  { id: 'fruit', unit: T('children', 'শিশু'), sets: [who('like', 'পছন্দ করে', 'mangoes', 'আম'), who('like', 'পছন্দ করে', 'bananas', 'কলা'), who('like', 'পছন্দ করে', 'guavas', 'পেয়ারা'), who('like', 'পছন্দ করে', 'grapes', 'আঙুর')] },
  { id: 'arts', unit: T('girls', 'মেয়ে'), sets: [who('learn', 'শেখে', 'dance', 'নাচ'), who('learn', 'শেখে', 'music', 'গান'), who('learn', 'শেখে', 'drawing', 'আঁকা'), who('learn', 'শেখে', 'karate', 'ক্যারাটে')] },
];
const SHAPE_WORD = [T('circle', 'বৃত্ত'), T('square', 'বর্গক্ষেত্র'), T('triangle', 'ত্রিভুজ'), T('rectangle', 'আয়তক্ষেত্র')];
/** "বৃত্ত ও ত্রিভুজের": the shape words with the possessive ending on the last one. */
const SHAPE_GEN = ['বৃত্তের', 'বর্গক্ষেত্রের', 'ত্রিভুজের', 'আয়তক্ষেত্রের'];
const shapesBn = (list) => join(list.map((x, i) => (i === list.length - 1 ? SHAPE_GEN[x] : SHAPE_WORD[x].bn)), 'ও');
const legend = (th, n) => {
  const en = th.sets.slice(0, n).map((x, i) => `the ${SHAPE_WORD[i].en} shows the ${th.unit.en} who ${x.en}`);
  const bn = th.sets.slice(0, n).map((x, i) => `${SHAPE_WORD[i].bn} মানে যারা ${x.bn}`);
  return T(`In the figure, ${en.slice(0, -1).join(', ')} and ${en.at(-1)}.`, `ছবিতে ${bn.join(', ')}।`);
};

const join = (arr, word) => (arr.length === 1 ? arr[0] : `${arr.slice(0, -1).join(', ')} ${word} ${arr.at(-1)}`);
/** Words for "in the sets yes, not in the sets no". All sets of a theme share one verb. */
function cond(th, yes, no) {
  const { verb } = th.sets[0];
  const names = (list, lang, word) => join(list.map((i) => th.sets[i].noun[lang]), word);
  const notEn = verb ? `do not ${verb.en}` : 'are not';
  let en = `${verb ? verb.en : 'are'} ${names(yes, 'en', 'and')}`;
  let bn = `${names(yes, 'bn', 'ও')}${verb ? ` ${verb.bn}` : ''}`;
  if (no.length) {
    en += ` but ${notEn} ${names(no, 'en', 'or')}`;
    bn += `, কিন্তু ${names(no, 'bn', 'বা')} ${verb ? `${verb.bn} না` : 'নয়'}`;
  }
  return T(en, bn);
}
const bits = (m, n) => Array.from({ length: n }, (_, i) => i).filter((i) => m & (1 << i));
const regionCond = (th, mask, n) => cond(th, bits(mask, n), bits(~mask, n));

const count = (v) => T(String(v), String(v));
/** Options from numbers: mistake values first, then near numbers. */
function numWrong(ans, hints, min = 0) {
  const seen = new Set([ans]);
  const wrong = [];
  const add = (v, trap) => {
    if (wrong.length === 3 || !Number.isInteger(v) || v < min || seen.has(v)) return;
    seen.add(v);
    wrong.push(trap ? { ...count(v), trap } : count(v));
  };
  for (const [v, en, bn] of hints) add(v, en && { en, bn });
  for (const v of shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans - 3, ans + 5, ans - 5, ans + 10])) add(v);
  return wrong.length === 3 ? wrong : null;
}

// ───────────────────────────── 3. read_regions ─────────────────────────────
const MARKS = [['P', 'Q', 'R', 'S', 'T', 'U', 'V'], ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ['K', 'L', 'M', 'N', 'O', 'P', 'Q']];
const popcount = (m) => bits(m, 4).length;

/** Count asks on three sets: which regions are added, the words, and the level. */
function countAsk(th, kind) {
  const [i, j, k] = shuffle([0, 1, 2]);
  const s = th.sets;
  const u = th.unit;
  const b = (x) => 1 << x;
  const sel = (test) => ALL3.filter(test);
  const q = (en, bn, regions) => ({ q: T(en, bn), regions });
  switch (kind) {
    case 'one': return q(`How many ${u.en} ${cond(th, [i], [j, k]).en}?`, `কতজন ${u.bn} ${cond(th, [i], [j, k]).bn}?`, [b(i)]);
    case 'pairOnly': return q(`How many ${u.en} ${cond(th, [i, j], [k]).en}?`, `কতজন ${u.bn} ${cond(th, [i, j], [k]).bn}?`, [b(i) | b(j)]);
    case 'all3': return q(`How many ${u.en} belong to all three groups?`, `কতজন ${u.bn} তিনটি দলেই আছে?`, [7]);
    case 'setTotal': return q(`How many ${u.en} ${s[i].en} in all?`, `মোট কতজন ${u.bn} ${s[i].bn}?`, sel((m) => m & b(i)));
    case 'both': return q(`How many ${u.en} ${cond(th, [i, j], []).en}?`, `কতজন ${u.bn} ${cond(th, [i, j], []).bn}?`, sel((m) => (m & b(i)) && (m & b(j))));
    case 'butNot': return q(`How many ${u.en} ${cond(th, [i], [j]).en}?`, `কতজন ${u.bn} ${cond(th, [i], [j]).bn}?`, sel((m) => (m & b(i)) && !(m & b(j))));
    case 'either': return q(`How many ${u.en} ${s[i].en} or ${s[j].en} (or both)?`, `কতজন ${u.bn} এই দুটির অন্তত একটিতে পড়ে: ${s[i].bn}, অথবা ${s[j].bn}?`, sel((m) => (m & b(i)) || (m & b(j))));
    case 'onlyOne': return q(`How many ${u.en} belong to only one of the three groups?`, `কতজন ${u.bn} তিনটি দলের শুধু একটিতে আছে?`, sel((m) => popcount(m) === 1));
    case 'exactlyTwo': return q(`How many ${u.en} belong to exactly two of the three groups?`, `কতজন ${u.bn} তিনটি দলের ঠিক দুটিতে আছে?`, sel((m) => popcount(m) === 2));
    case 'atLeastTwo': return q(`How many ${u.en} belong to at least two of the three groups?`, `কতজন ${u.bn} তিনটি দলের অন্তত দুটিতে আছে?`, sel((m) => popcount(m) >= 2));
    default: return q(`How many ${u.en} are shown in the figure altogether?`, `ছবিতে সব মিলিয়ে কতজন ${u.bn} আছে?`, ALL3);
  }
}
const COUNT_KINDS = { 1: ['one', 'pairOnly', 'all3'], 2: ['setTotal', 'both', 'onlyOne', 'total'], 3: ['butNot', 'exactlyTwo', 'both', 'onlyOne'], 4: ['either', 'atLeastTwo', 'exactlyTwo', 'butNot'] };

function readCounts(d) {
  const th = pick(THEMES);
  const L = layout(THREE, ALL3);
  if (!L) return null;
  const vals = sample(Array.from({ length: 38 }, (_, i) => i + 3), 7);
  const val = Object.fromEntries(ALL3.map((m, i) => [m, vals[i]]));
  const kind = pick(COUNT_KINDS[d]);
  const ask = countAsk(th, kind);
  const sum = (regions) => regions.reduce((a, m) => a + val[m], 0);
  const ans = sum(ask.regions);
  const data = { panels: [{ shapes: [...L.shapes, ...ALL3.map((m) => mark(L.spots[m], val[m]))] }] };
  const leg = legend(th, 3);
  const extra = ask.regions.includes(7) ? sum(ask.regions.filter((m) => m !== 7)) : sum([...ask.regions, 7]);
  const wrong = numWrong(ans, [
    [extra, 'The number in the common part of all three was wrongly left out or taken in.', 'তিনটির সাধারণ অংশের সংখ্যাটি ভুল করে বাদ দেওয়া বা ধরা হয়েছে।'],
    [sum(ask.regions.slice(0, -1)), 'One region was missed while adding.', 'যোগ করার সময় একটি অংশ বাদ গেছে।'],
    [sum(ALL3) - ans, 'These are the numbers outside the asked part.', 'এগুলি চাওয়া অংশের বাইরের সংখ্যা।'],
  ], 1);
  if (!wrong) return null;
  const listed = ask.regions.map((m) => val[m]);
  return build({
    topic: TOPIC, subtopic: 'count_in_figure', pattern: 'read_regions', tags: ['venn', 'count', kind],
    difficulty: d, time: 35 + 8 * d,
    stem: withFig(T(`${leg.en} ${ask.q.en}`, `${leg.bn} ${ask.q.bn}`), data),
    correct: count(ans), wrong,
    steps: [
      T('For each number, note which shapes it is inside and which shapes it is outside.', 'প্রতিটি সংখ্যা কোন কোন আকৃতির ভিতরে আর কোনটির বাইরে, তা দেখো।'),
      T(`The numbers that fit the question are: ${listed.join(', ')}.`, `প্রশ্নের সঙ্গে যে সংখ্যাগুলি মেলে: ${listed.join(', ')}।`),
      listed.length > 1 ? T(`Add them: ${listed.join(' + ')} = ${ans}.`, `যোগ করো: ${listed.join(' + ')} = ${ans}।`) : T(`So the answer is ${ans}.`, `তাই উত্তর ${ans}।`),
    ],
    shortcut: T('"Only" = one region. "Both" or "in all" = add every region inside the named shapes.', '"শুধু" মানে একটি অংশ। "দুটিই" বা "মোট" হলে নাম করা আকৃতির ভিতরের সব অংশ যোগ করো।'),
  });
}

function readLetters(d) {
  const th = pick(THEMES);
  const L = layout(THREE, ALL3);
  if (!L) return null;
  const letters = shuffle(pick(MARKS));
  const at = Object.fromEntries(ALL3.map((m, i) => [m, letters[i]]));
  const data = { panels: [{ shapes: [...L.shapes, ...ALL3.map((m) => mark(L.spots[m], at[m]))] }] };
  const leg = legend(th, 3);
  const [i, j, k] = shuffle([0, 1, 2]);
  const u = th.unit;
  let q; let correct; let wrong; let steps; let kind;
  if (d <= 2) {
    const mask = d === 1 ? pick([1 << i, (1 << i) | (1 << j) | (1 << k)]) : (1 << i) | (1 << j);
    const words = mask === 7 ? T('belong to all three groups', 'তিনটি দলেই আছে') : regionCond(th, mask, 3);
    q = T(`Which letter shows the ${u.en} who ${words.en}?`, `যে ${u.bn}রা ${words.bn}, তাদের কোন অক্ষরটি বোঝায়?`);
    correct = T(at[mask], at[mask]);
    wrong = sample(ALL3.filter((m) => m !== mask), 3).map((m) => {
      const c = regionCond(th, m, 3);
      return { en: at[m], bn: at[m], trap: T(`${at[m]} stands for those who ${c.en}.`, `${at[m]} বোঝায় যারা ${c.bn}।`) };
    });
    const ins = bits(mask, 3);
    const out = bits(~mask, 3);
    steps = [
      T(`We need a letter inside the ${join(ins.map((x) => SHAPE_WORD[x].en), 'and the ')}${out.length ? ` but outside the ${join(out.map((x) => SHAPE_WORD[x].en), 'and the ')}` : ''}.`,
        `এমন অক্ষর চাই যা ${shapesBn(ins)} ভিতরে${out.length ? `, কিন্তু ${shapesBn(out)} বাইরে` : ''}।`),
      T(`Only ${at[mask]} is in that place.`, `ওই জায়গায় শুধু ${at[mask]} আছে।`),
    ];
    kind = 'letter';
  } else {
    const type = pick(d === 3 ? ['butNot', 'both'] : ['exactlyTwo', 'onlyOne', 'atLeastTwo']);
    const tests = {
      butNot: (m) => (m & (1 << i)) && !(m & (1 << j)), both: (m) => (m & (1 << i)) && (m & (1 << j)),
      exactlyTwo: (m) => popcount(m) === 2, onlyOne: (m) => popcount(m) === 1, atLeastTwo: (m) => popcount(m) >= 2,
    };
    const words = {
      butNot: cond(th, [i], [j]), both: cond(th, [i, j], []),
      exactlyTwo: T('belong to exactly two of the three groups', 'তিনটি দলের ঠিক দুটিতে আছে'),
      onlyOne: T('belong to only one of the three groups', 'তিনটি দলের শুধু একটিতে আছে'),
      atLeastTwo: T('belong to at least two of the three groups', 'তিনটি দলের অন্তত দুটিতে আছে'),
    }[type];
    const set = (masks) => masks.map((m) => at[m]).sort();
    const right = set(ALL3.filter(tests[type]));
    const pool = Object.keys(tests).map((t) => set(ALL3.filter(tests[t]))).concat([set(ALL3.filter((m) => (m & (1 << j)) && !(m & (1 << i)))), set(ALL3.filter((m) => m & (1 << i))), set([1 << i, 7]), set([(1 << i) | (1 << j)])]);
    const text = (a) => T(join(a, 'and'), join(a, 'ও'));
    q = T(`Which letters together show all the ${u.en} who ${words.en}?`, `যে ${u.bn}রা ${words.bn}, তাদের সবাইকে কোন কোন অক্ষর মিলে বোঝায়?`);
    correct = text(right);
    const seen = new Set([correct.en]);
    wrong = shuffle(pool).map(text).filter((o) => !seen.has(o.en) && seen.add(o.en)).slice(0, 3);
    steps = [
      T('Check each letter: which shapes is it inside, and which is it outside?', 'প্রতিটি অক্ষর দেখো: কোন কোন আকৃতির ভিতরে, কোনটির বাইরে?'),
      T(`The letters that fit are ${correct.en}.`, `যে অক্ষরগুলি মেলে: ${correct.bn}।`),
    ];
    kind = type;
  }
  return build({
    topic: TOPIC, subtopic: 'letters_in_figure', pattern: 'read_regions', tags: ['venn', 'letters', kind],
    difficulty: d, time: 35 + 6 * d, stem: withFig(T(`${leg.en} ${q.en}`, `${leg.bn} ${q.bn}`), data),
    correct, wrong, steps,
  });
}

/** Four shapes: several regions, one question about them. */
function readFour() {
  const th = pick(THEMES);
  const z = 6;
  const L = turnedLayout(FOUR, ri(0, FOUR.length - 1), ri(0, 7));
  const masks = Object.keys(L.spots).map(Number).filter((m) => L.spots[m].room >= 0.68 * z);
  if (masks.length < 9 || masks.length !== Object.keys(L.spots).length) return null;
  const vals = sample(Array.from({ length: 48 }, (_, i) => i + 2), masks.length);
  const val = Object.fromEntries(masks.map((m, i) => [m, vals[i]]));
  const [i, j, k] = shuffle([0, 1, 2, 3]);
  const kind = pick(['setTotal', 'both', 'bothNot', 'butNot']);
  const u = th.unit;
  const has = (m, x) => Boolean(m & (1 << x));
  const [words, test] = {
    setTotal: [T(`${th.sets[i].en} in all`, th.sets[i].bn), (m) => has(m, i)],
    both: [cond(th, [i, j], []), (m) => has(m, i) && has(m, j)],
    bothNot: [cond(th, [i, j], [k]), (m) => has(m, i) && has(m, j) && !has(m, k)],
    butNot: [cond(th, [i], [j]), (m) => has(m, i) && !has(m, j)],
  }[kind];
  const chosen = masks.filter(test);
  if (chosen.length < 2) return null;
  const ans = chosen.reduce((a, m) => a + val[m], 0);
  const listed = chosen.map((m) => val[m]);
  const data = { panels: [{ shapes: [...L.shapes, ...masks.map((m) => mark(L.spots[m], val[m], z))] }] };
  const leg = legend(th, 4);
  const q = kind === 'setTotal'
    ? T(`How many ${u.en} ${words.en}?`, `মোট কতজন ${u.bn} ${words.bn}?`)
    : T(`How many ${u.en} ${words.en}?`, `কতজন ${u.bn} ${words.bn}?`);
  const wrong = numWrong(ans, [
    [ans - listed.at(-1), 'One region was missed while adding.', 'যোগ করার সময় একটি অংশ বাদ গেছে।'],
    [ans - listed[0], 'One region was missed while adding.', 'যোগ করার সময় একটি অংশ বাদ গেছে।'],
    [ans + val[pick(masks.filter((m) => !test(m)))], 'A region outside the asked part was added.', 'চাওয়া অংশের বাইরের একটি সংখ্যা যোগ করা হয়েছে।'],
  ], 1);
  if (!wrong) return null;
  return build({
    topic: TOPIC, subtopic: 'count_in_figure', pattern: 'read_regions', tags: ['venn', 'count', 'four_shapes'],
    difficulty: 5, time: 90, stem: withFig(T(`${leg.en} ${q.en}`, `${leg.bn} ${q.bn}`), data),
    correct: count(ans), wrong,
    steps: [
      T('Trace the named shape or shapes with a finger and pick every number that satisfies the question.', 'প্রশ্নে বলা আকৃতি আঙুল দিয়ে ঘুরে দেখো, আর শর্ত মেটে এমন প্রতিটি সংখ্যা বেছে নাও।'),
      T(`Those numbers are ${listed.join(', ')}.`, `সেই সংখ্যাগুলি: ${listed.join(', ')}।`),
      T(`Add them: ${listed.join(' + ')} = ${ans}.`, `যোগ করো: ${listed.join(' + ')} = ${ans}।`),
    ],
  });
}

function readRegions(d = pick([1, 2, 3, 4, 5]), framing) {
  if (d === 5) return readFour();
  const f = framing ?? pick(['count', 'count', 'letter']);
  return f === 'letter' ? readLetters(d) : readCounts(d);
}

// ───────────────────────────── word problem contexts ─────────────────────────────
const W = (en, bn) => ({ en, bn });
const WORDS = [
  { id: 'drinks', plain: 'মানুষ', intro: T('people', 'জন মানুষের'), verb: T('like', 'পছন্দ করে'), items: [W('tea', 'চা'), W('coffee', 'কফি'), W('milk', 'দুধ')] },
  { id: 'games', plain: 'ছাত্রছাত্রী', intro: T('students', 'জন ছাত্রছাত্রীর'), verb: T('play', 'খেলে'), items: [W('cricket', 'ক্রিকেট'), W('football', 'ফুটবল'), W('chess', 'দাবা')] },
  { id: 'langs', plain: 'কর্মচারী', intro: T('employees', 'জন কর্মচারীর'), verb: T('speak', 'বলতে পারে'), items: [W('Bengali', 'বাংলা'), W('Hindi', 'হিন্দি'), W('English', 'ইংরেজি')] },
  { id: 'papers', plain: 'বাসিন্দা', intro: T('residents', 'জন বাসিন্দার'), verb: T('read', 'পড়ে'), items: [W('newspaper X', 'X পত্রিকা'), W('newspaper Y', 'Y পত্রিকা'), W('newspaper Z', 'Z পত্রিকা')] },
  { id: 'fruit', plain: 'শিশু', intro: T('children', 'জন শিশুর'), verb: T('like', 'পছন্দ করে'), items: [W('mangoes', 'আম'), W('bananas', 'কলা'), W('guavas', 'পেয়ারা')] },
];
function intro(w, n) {
  return pick([
    T(`In a survey of ${n} ${w.intro.en},`, `${n} ${w.intro.bn} উপর সমীক্ষা করে দেখা গেল,`),
    T(`In a group of ${n} ${w.intro.en},`, `${n} ${w.intro.bn} একটি দলে,`),
    T(`Out of ${n} ${w.intro.en},`, `মোট ${n} ${w.intro.bn} মধ্যে,`),
    T(`In a locality of ${n} ${w.intro.en},`, `${n} ${w.intro.bn} একটি পাড়ায়,`),
  ]);
}
const V = (w, ...items) => ({
  like: (i) => T(`${w.verb.en} ${items[i].en}`, `${items[i].bn} ${w.verb.bn}`),
  only: (i) => T(`${w.verb.en} only ${items[i].en}`, `শুধু ${items[i].bn} ${w.verb.bn}`),
  both: (i, j) => T(`${w.verb.en} both ${items[i].en} and ${items[j].en}`, `${items[i].bn} ও ${items[j].bn} দুটিই ${w.verb.bn}`),
});
const say = (n, p, pct) => (pct ? T(`${n}% ${p.en}`, `${n}% ${p.bn}`) : T(`${n} ${p.en}`, `${n} জন ${p.bn}`));
const sentence = (parts) => T(`${parts.map((p) => p.en).join(', ')}.`, `${parts.map((p) => p.bn).join(', ')}।`);
const ask = (p, pct) => (pct ? T(`What per cent ${p.en}?`, `শতকরা কত ভাগ ${p.bn}?`) : T(`How many ${p.en}?`, `কতজন ${p.bn}?`));

// ───────────────────────────── 4. two_sets ─────────────────────────────
const TWO_KINDS = { 1: ['union', 'only', 'neitherFromUnion'], 2: ['union', 'both', 'neither', 'only', 'totalFromParts'], 3: ['bothWithNeither', 'onlyFromUnion', 'otherSet', 'pctBoth', 'pctNeither'] };
function twoSets(d = pick([1, 2, 3]), kind = pick(TWO_KINDS[d])) {
  const w = pick(WORDS);
  const items = shuffle(w.items).slice(0, 2);
  const v = V(w, ...items);
  const pct = kind.startsWith('pct');
  const a = pct ? ri(3, 12) * 5 : ri(12, 80);
  const b = pct ? ri(3, 12) * 5 : ri(12, 80);
  const both = pct ? ri(1, 8) * 5 : ri(4, 40);
  if (both >= a || both >= b) return null;
  const union = a + b - both;
  const neither = pct ? 100 - union : ri(3, 30);
  if (neither <= 0) return null;
  const total = union + neither;
  if (pct && total !== 100) return null;
  const head = pct ? T(`In a town,`, 'একটি শহরে,') : intro(w, total);
  const A = say(a, v.like(0), pct);
  const Bt = say(b, v.like(1), pct);
  const AB = say(both, v.both(0, 1), pct);
  const none = T(`${w.verb.en} neither ${items[0].en} nor ${items[1].en}`, `${items[0].bn} বা ${items[1].bn} কোনোটিই ${w.verb.bn} না`);
  const N = say(neither, none, pct);
  const either = T(`${w.verb.en} at least one of ${items[0].en} and ${items[1].en}`, `${items[0].bn} ও ${items[1].bn}, এই দুটির অন্তত একটি ${w.verb.bn}`);
  const someGroup = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
  let parts; let q; let ans; let hints; let steps;
  const sum = `${a} + ${b} − ${both} = ${union}`;
  if (kind === 'union') {
    parts = [head, A, Bt, AB]; q = ask(either, false); ans = union;
    parts[0] = someGroup;
    hints = [[a + b, 'Those who are in both were counted twice.', 'দুটিতেই যারা আছে তাদের দুবার গোনা হয়েছে।'], [a + b - 2 * both, 'These are only the ones in exactly one group.', 'এটি শুধু একটি দলে থাকাদের সংখ্যা।']];
    steps = [T(`Adding ${a} and ${b} counts the ${both} common ones twice.`, `${a} আর ${b} যোগ করলে সাধারণ ${both} জন দুবার গোনা হয়।`), T(`At least one = ${sum}.`, `অন্তত একটি = ${sum}।`)];
  } else if (kind === 'only') {
    parts = [head, A, Bt, AB]; q = ask(v.only(0), false); ans = a - both;
    hints = [[a, 'This includes those who are in both groups.', 'এর মধ্যে দুটি দলে থাকারাও আছে।'], [b - both, 'This is "only" for the other item.', 'এটি অন্য বিষয়টির "শুধু" সংখ্যা।']];
    steps = [T(`Of the ${a}, ${both} are in the other group as well.`, `${a} জনের মধ্যে ${both} জন অন্য দলেও আছে।`), T(`Only ${items[0].en} = ${a} − ${both} = ${ans}.`, `শুধু ${items[0].bn} = ${a} − ${both} = ${ans}।`)];
  } else if (kind === 'neitherFromUnion') {
    parts = [head, say(union, either, false)]; q = ask(none, false); ans = neither;
    hints = [[union, 'This is the number in at least one group.', 'এটি অন্তত একটি দলে থাকাদের সংখ্যা।'], [total + union, 'Added instead of subtracting.', 'বিয়োগের বদলে যোগ করা হয়েছে।']];
    steps = [T('Those in neither group are what is left of the total.', 'যারা কোনো দলেই নেই, তারা হল মোট থেকে বাকি অংশ।'), T(`${total} − ${union} = ${neither}.`, `বিয়োগ করো: ${total} − ${union} = ${neither}।`)];
  } else if (kind === 'both') {
    parts = [head, A, Bt, T(`and everyone ${w.verb.en}s at least one of the two`, `আর প্রত্যেকে এই দুটির অন্তত একটি ${w.verb.bn}`)];
    parts[0] = intro(w, union); q = ask(v.both(0, 1), false); ans = both;
    hints = [[a + b, 'The total was not taken away.', 'মোট সংখ্যাটি বিয়োগ করা হয়নি।'], [union - a, `These are only ${items[1].en}.`, `এটি শুধু ${items[1].bn}-এর সংখ্যা।`], [union - b, `These are only ${items[0].en}.`, `এটি শুধু ${items[0].bn}-এর সংখ্যা।`]];
    steps = [T(`${a} + ${b} = ${a + b}, which is more than the ${union} persons.`, `${a} + ${b} = ${a + b}, যা ${union} জনের চেয়ে বেশি।`), T(`The extra was counted twice: ${a + b} − ${union} = ${both}.`, `বাড়তি অংশ দুবার গোনা: ${a + b} − ${union} = ${both}।`)];
  } else if (kind === 'neither' || kind === 'pctNeither') {
    parts = [head, A, Bt, AB]; q = ask(none, pct); ans = neither;
    const tot = pct ? 100 : total;
    hints = [[tot - a - b, 'The common part was subtracted twice.', 'সাধারণ অংশটি দুবার বাদ পড়েছে।'], [union, 'This is the number in at least one group.', 'এটি অন্তত একটি দলে থাকাদের সংখ্যা।']];
    steps = [T(`At least one = ${sum}.`, `অন্তত একটি = ${sum}।`), T(`Neither = ${tot} − ${union} = ${neither}.`, `কোনোটি নয় = ${tot} − ${union} = ${neither}।`)];
  } else if (kind === 'totalFromParts') {
    parts = [someGroup, say(a - both, v.only(0), false), say(b - both, v.only(1), false), AB, say(neither, none, false)];
    q = T('How many persons are there altogether?', 'সেখানে মোট কতজন আছে?'); ans = total;
    hints = [[total + both, 'The common ones were added a second time.', 'সাধারণ অংশ আবার যোগ করা হয়েছে।'], [union, 'Those in neither group were forgotten.', 'যারা কোনো দলেই নেই তাদের ভুলে গেছ।']];
    steps = [T('"Only" groups, "both" and "neither" do not share anyone, so simply add them.', '"শুধু", "দুটিই" আর "কোনোটি নয়" দলে কেউ দুবার নেই, তাই সোজা যোগ করো।'), T(`${a - both} + ${b - both} + ${both} + ${neither} = ${total}.`, `যোগ করো: ${a - both} + ${b - both} + ${both} + ${neither} = ${total}।`)];
  } else if (kind === 'bothWithNeither' || kind === 'pctBoth') {
    parts = [head, A, Bt, N]; q = ask(v.both(0, 1), pct); ans = both;
    const tot = pct ? 100 : total;
    hints = [[a + b - tot, 'Those in neither group were not removed from the total first.', 'আগে মোট থেকে "কোনোটি নয়" বাদ দেওয়া হয়নি।'], [union, 'This is the number in at least one group.', 'এটি অন্তত একটি দলে থাকাদের সংখ্যা।']];
    steps = [T(`In at least one group = ${tot} − ${neither} = ${union}.`, `অন্তত একটি দলে = ${tot} − ${neither} = ${union}।`), T(`Both = ${a} + ${b} − ${union} = ${both}.`, `দুটিই = ${a} + ${b} − ${union} = ${both}।`)];
  } else if (kind === 'onlyFromUnion') {
    parts = [intro(w, union), A, Bt, T(`and everyone ${w.verb.en}s at least one of the two`, `আর প্রত্যেকে এই দুটির অন্তত একটি ${w.verb.bn}`)];
    q = ask(v.only(0), false); ans = union - b;
    hints = [[a, 'This includes those in both groups.', 'এর মধ্যে দুটি দলে থাকারাও আছে।'], [both, 'This is the number in both groups.', 'এটি দুটি দলেই থাকাদের সংখ্যা।']];
    steps = [T(`Those who are not in the second group must be only ${items[0].en}.`, `যারা দ্বিতীয় দলে নেই তারা অবশ্যই শুধু ${items[0].bn} দলে।`), T(`${union} − ${b} = ${ans}.`, `বিয়োগ করো: ${union} − ${b} = ${ans}।`)];
  } else { // otherSet
    parts = [head, A, AB, N]; q = ask(v.like(1), false); ans = b;
    hints = [[b - both, `These are only ${items[1].en}; the ones in both also count.`, `এটি শুধু ${items[1].bn}; দুটি দলে থাকারাও গোনা হবে।`], [total - a, 'Those in neither group are still inside this number.', 'এর ভিতরে "কোনোটি নয়" দলও রয়ে গেছে।']];
    steps = [T(`At least one = ${total} − ${neither} = ${union}.`, `অন্তত একটি = ${total} − ${neither} = ${union}।`), T(`${items[1].en}: ${union} − ${a} + ${both} = ${b}.`, `${items[1].bn}: ${union} − ${a} + ${both} = ${b}।`)];
  }
  const wrong = numWrong(ans, hints, 1);
  if (!wrong) return null;
  const s = sentence(parts.slice(1));
  return build({
    topic: TOPIC, subtopic: 'two_sets', pattern: 'two_sets', tags: ['venn', 'two_sets', kind],
    difficulty: d, time: 35 + 10 * d,
    stem: T(`${parts[0].en} ${s.en} ${q.en}`, `${parts[0].bn} ${s.bn} ${q.bn}`),
    correct: pct ? T(`${ans}%`, `${ans}%`) : count(ans),
    wrong: pct ? wrong.map((x) => ({ ...x, en: `${x.en}%`, bn: `${x.bn}%` })) : wrong,
    steps,
    shortcut: T('At least one = A + B − both. Neither = total − at least one.', 'অন্তত একটি = A + B − দুটিই। কোনোটি নয় = মোট − অন্তত একটি।'),
  });
}

// ───────────────────────────── 5. three_sets ─────────────────────────────
const THREE_KINDS = { 3: ['union', 'onlyOneItem', 'pairOnly'], 4: ['all3', 'neither', 'exactlyTwo'], 5: ['exactlyOne', 'atLeastTwo', 'pctNeither', 'onlyOneItemN'] };
function threeSets(d = pick([3, 4, 5]), kind = pick(THREE_KINDS[d])) {
  const w = pick(WORDS);
  const items = shuffle(w.items);
  const v = V(w, ...items);
  const pct = kind === 'pctNeither';
  const step = pct ? 2 : 1;
  const atom = {};
  for (const m of [1, 2, 4]) atom[m] = step * ri(pct ? 4 : 8, pct ? 11 : 25);
  for (const m of [3, 5, 6]) atom[m] = step * ri(2, pct ? 4 : 9);
  atom[7] = step * ri(2, pct ? 3 : 8);
  const union = ALL3.reduce((s, m) => s + atom[m], 0);
  const neither = pct ? 100 - union : ri(4, 25);
  if (neither <= 0) return null;
  const total = union + neither;
  const size = (m) => ALL3.filter((x) => (x & m) === m).reduce((s, x) => s + atom[x], 0);
  const [A, B, Cc, AB, BC, CA, ABC] = [1, 2, 4, 3, 6, 5, 7].map(size);
  const head = pct ? T('In a town,', 'একটি শহরে,') : intro(w, total);
  const singles = [say(A, v.like(0), pct), say(B, v.like(1), pct), say(Cc, v.like(2), pct)];
  const pairs = [say(AB, v.both(0, 1), pct), say(BC, v.both(1, 2), pct), say(CA, v.both(2, 0), pct)];
  const three = T(`${w.verb.en} all three`, `তিনটিই ${w.verb.bn}`);
  const all = say(ABC, three, pct);
  const none = T(`do not ${w.verb.en} any of the three`, `তিনটির কোনোটিই ${w.verb.bn} না`);
  const atLeast = T(`${w.verb.en} at least one of the three`, `তিনটির অন্তত একটি ${w.verb.bn}`);
  const incl = T('Each "both" number also counts those who are in all three.', '"দুটিই"-এর সংখ্যার মধ্যে তিনটিতে থাকারাও ধরা আছে।');
  const uline = `${A} + ${B} + ${Cc} − ${AB} − ${BC} − ${CA} + ${ABC} = ${union}`;
  const base = [...singles, ...pairs];
  const pairSum = AB + BC + CA;
  let parts; let q; let ans; let hints; let steps; let head2 = head;
  if (kind === 'union') {
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    parts = [...base, all]; q = ask(atLeast, false); ans = union;
    hints = [[union - ABC, 'The number for all three was not added back.', 'তিনটির সংখ্যাটি আবার যোগ করা হয়নি।'], [A + B + Cc - pairSum - ABC, 'The number for all three was subtracted instead of added.', 'তিনটির সংখ্যাটি যোগের বদলে বিয়োগ করা হয়েছে।']];
    steps = [T('Add the three groups, take away the three "both" numbers, then add back "all three".', 'তিনটি দল যোগ করো, তিনটি "দুটিই" বাদ দাও, তারপর "তিনটিই" যোগ করো।'), T(`${uline}.`, `হিসাব: ${uline}।`)];
  } else if (kind === 'onlyOneItem' || kind === 'onlyOneItemN') {
    const n = kind === 'onlyOneItemN';
    parts = n ? [singles[0], pairs[0], pairs[2], all] : [singles[0], pairs[0], pairs[2], all];
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    if (n) parts = [...base, all];
    q = ask(v.only(0), false); ans = atom[1];
    hints = [[A - AB - CA, 'Those in all three were subtracted twice; add them back once.', 'তিনটিতে থাকাদের দুবার বাদ দেওয়া হয়েছে; একবার ফেরত যোগ করো।'], [A - AB - CA - ABC, 'The number for all three was subtracted again.', 'তিনটির সংখ্যাটি আবার বাদ দেওয়া হয়েছে।']];
    steps = [T(`Start with the ${A} of ${items[0].en} and remove the two overlaps: ${AB} and ${CA}.`, `${items[0].bn} দলের ${A} থেকে দুটি সাধারণ অংশ ${AB} ও ${CA} বাদ দাও।`), T(`The ${ABC} in all three were removed twice, so add them once: ${A} − ${AB} − ${CA} + ${ABC} = ${ans}.`, `তিনটিতে থাকা ${ABC} দুবার বাদ গেছে, তাই একবার যোগ করো: ${A} − ${AB} − ${CA} + ${ABC} = ${ans}।`)];
  } else if (kind === 'pairOnly') {
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    parts = [pairs[0], all];
    q = ask(T(`${w.verb.en} ${items[0].en} and ${items[1].en} but not ${items[2].en}`, `${items[0].bn} ও ${items[1].bn} ${w.verb.bn}, কিন্তু ${items[2].bn} ${w.verb.bn} না`), false);
    ans = atom[3];
    hints = [[AB, 'This still includes those who are in all three.', 'এর মধ্যে তিনটিতে থাকারাও রয়ে গেছে।'], [AB + ABC, 'Added instead of subtracting.', 'বিয়োগের বদলে যোগ করা হয়েছে।']];
    steps = [incl, T(`Only these two = ${AB} − ${ABC} = ${ans}.`, `শুধু এই দুটি = ${AB} − ${ABC} = ${ans}।`)];
  } else if (kind === 'all3') {
    parts = [...base, say(union, atLeast, false)]; head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    q = ask(three, false); ans = ABC;
    hints = [[union - (A + B + Cc - pairSum) + ABC, null, null], [A + B + Cc - union, 'The "both" numbers were left out.', '"দুটিই"-এর সংখ্যাগুলি ধরা হয়নি।'], [pairSum - ABC, null, null]];
    steps = [T('At least one = singles − "both" numbers + all three.', 'অন্তত একটি = আলাদা দল − "দুটিই" + তিনটিই।'), T(`All three = ${union} − (${A} + ${B} + ${Cc}) + (${AB} + ${BC} + ${CA}) = ${ABC}.`, `তিনটিই = ${union} − (${A} + ${B} + ${Cc}) + (${AB} + ${BC} + ${CA}) = ${ABC}।`)];
  } else if (kind === 'neither' || pct) {
    parts = [...base, all]; q = ask(none, pct); ans = neither;
    const tot = pct ? 100 : total;
    hints = [[neither + ABC, 'The number for all three was not added back in "at least one".', '"অন্তত একটি" বের করতে তিনটির সংখ্যা ফেরত যোগ করা হয়নি।'], [union, 'This is the number in at least one group.', 'এটি অন্তত একটি দলে থাকাদের সংখ্যা।']];
    steps = [T(`At least one = ${uline}.`, `অন্তত একটি = ${uline}।`), T(`None = ${tot} − ${union} = ${neither}.`, `কোনোটি নয় = ${tot} − ${union} = ${neither}।`)];
  } else if (kind === 'exactlyTwo') {
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    parts = [...pairs, all];
    q = ask(T(`${w.verb.en} exactly two of the three`, `তিনটির ঠিক দুটি ${w.verb.bn}`), false); ans = pairSum - 3 * ABC;
    hints = [[pairSum, 'Those in all three are still inside each "both" number.', 'প্রতিটি "দুটিই"-এর মধ্যে তিনটিতে থাকারা রয়ে গেছে।'], [pairSum - ABC, 'All three must be removed from each of the three "both" numbers.', 'তিনটি "দুটিই" থেকেই তিনটিতে থাকাদের বাদ দিতে হবে।']];
    steps = [incl, T(`Remove ${ABC} from each pair: ${pairSum} − 3 × ${ABC} = ${ans}.`, `প্রতিটি জোড়া থেকে ${ABC} বাদ দাও: ${pairSum} − 3 × ${ABC} = ${ans}।`)];
  } else if (kind === 'atLeastTwo') {
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    parts = [...pairs, all];
    q = ask(T(`${w.verb.en} at least two of the three`, `তিনটির অন্তত দুটি ${w.verb.bn}`), false); ans = pairSum - 2 * ABC;
    hints = [[pairSum, 'Those in all three were counted three times.', 'তিনটিতে থাকাদের তিনবার গোনা হয়েছে।'], [pairSum - 3 * ABC, 'This is exactly two; "at least two" also takes all three.', 'এটি ঠিক দুটি; "অন্তত দুটি"-তে তিনটিতে থাকারাও পড়ে।']];
    steps = [incl, T(`Those in all three are in all three pair numbers; keep them once: ${pairSum} − 2 × ${ABC} = ${ans}.`, `তিনটিতে থাকারা তিনটি জোড়াতেই আছে; একবার রাখো: ${pairSum} − 2 × ${ABC} = ${ans}।`)];
  } else { // exactlyOne
    parts = [...base, all]; q = ask(T(`${w.verb.en} exactly one of the three`, `তিনটির ঠিক একটি ${w.verb.bn}`), false); ans = atom[1] + atom[2] + atom[4];
    head2 = T(`In a group of ${w.intro.en},`, `একদল ${w.plain} নিয়ে হিসাব:`);
    hints = [[union - pairSum, 'The overlaps were not split properly.', 'সাধারণ অংশগুলি ঠিকভাবে আলাদা করা হয়নি।'], [A + B + Cc - 2 * pairSum, 'Add 3 times "all three" back.', 'তিনটিতে থাকাদের 3 গুণ ফেরত যোগ করতে হবে।']];
    steps = [incl, T(`Exactly one = (${A} + ${B} + ${Cc}) − 2 × ${pairSum} + 3 × ${ABC} = ${ans}.`, `ঠিক একটি = (${A} + ${B} + ${Cc}) − 2 × ${pairSum} + 3 × ${ABC} = ${ans}।`)];
  }
  const wrong = numWrong(ans, hints, 1);
  if (!wrong) return null;
  const s = sentence(parts);
  return build({
    topic: TOPIC, subtopic: 'three_sets', pattern: 'three_sets', tags: ['venn', 'three_sets', kind],
    difficulty: d, time: 45 + 9 * d,
    stem: T(`${head2.en} ${s.en} ${q.en}`, `${head2.bn} ${s.bn} ${q.bn}`),
    correct: pct ? T(`${ans}%`, `${ans}%`) : count(ans),
    wrong: pct ? wrong.map((x) => ({ ...x, en: `${x.en}%`, bn: `${x.bn}%` })) : wrong,
    steps,
    shortcut: T('Draw three circles and fill the middle (all three) first, then work outwards.', 'তিনটি বৃত্ত আঁকো, আগে মাঝের অংশ (তিনটিই) ভরো, তারপর বাইরের দিকে যাও।'),
  });
}

// ───────────────────────────── 6. shaded_region ─────────────────────────────
const SHADE_FRAMES = [
  T('What does the shaded part stand for?', 'রং করা অংশটি কী বোঝায়?'),
  T('Which of these describes the shaded part correctly?', 'নিচের কোনটি রং করা অংশের সঠিক বর্ণনা?'),
  T('Who are shown by the shaded part?', 'রং করা অংশ দিয়ে কাদের দেখানো হয়েছে?'),
];
function shadedRegion(d = pick([1, 2, 3, 4, 5])) {
  const th = pick(THEMES);
  const n = d <= 2 ? 2 : 3;
  const L = layout(n === 2 ? TWO : THREE, n === 2 ? ALL2 : ALL3);
  if (!L) return null;
  const all = n === 2 ? ALL2 : ALL3;
  const [i, j, k] = shuffle([0, 1, 2].slice(0, n));
  const has = (m, x) => Boolean(m & (1 << x));
  // every description that can be an option: words + the regions it covers
  const cands = [];
  const add = (type, words, test) => cands.push({ type, words, regions: all.filter(test) });
  const W3 = (yes, no) => cond(th, yes, no);
  if (n === 2) {
    for (const [a, b] of [[i, j], [j, i]]) {
      add('one', W3([a], [b]), (m) => m === 1 << a);
      add('set', T(th.sets[a].en, th.sets[a].bn), (m) => has(m, a));
    }
    add('both', W3([i, j], []), (m) => m === 3);
    add('onlyOne', T('belong to only one of the two groups', 'দুটি দলের শুধু একটিতে আছে'), (m) => popcount(m) === 1);
    add('either', T('belong to at least one of the two groups', 'দুটি দলের অন্তত একটিতে আছে'), (m) => m > 0);
  } else {
    for (const [a, b, c] of [[i, j, k], [j, k, i], [k, i, j]]) {
      add('one', W3([a], [b, c]), (m) => m === 1 << a);
      add('pairOnly', W3([a, b], [c]), (m) => m === ((1 << a) | (1 << b)));
      add('both', W3([a, b], []), (m) => has(m, a) && has(m, b));
      add('butNot', W3([a], [b]), (m) => has(m, a) && !has(m, b));
    }
    add('all3', T('belong to all three groups', 'তিনটি দলেই আছে'), (m) => m === 7);
    add('exactlyTwo', T('belong to exactly two of the three groups', 'তিনটি দলের ঠিক দুটিতে আছে'), (m) => popcount(m) === 2);
    add('atLeastTwo', T('belong to at least two of the three groups', 'তিনটি দলের অন্তত দুটিতে আছে'), (m) => popcount(m) >= 2);
    add('onlyOne', T('belong to only one of the three groups', 'তিনটি দলের শুধু একটিতে আছে'), (m) => popcount(m) === 1);
  }
  const types = { 1: ['both'], 2: ['one', 'onlyOne', 'set'], 3: ['one', 'pairOnly', 'all3'], 4: ['both', 'butNot'], 5: ['exactlyTwo', 'atLeastTwo', 'onlyOne'] }[d];
  const right = pick(cands.filter((c) => types.includes(c.type)));
  const key = (c) => c.regions.join();
  const seen = new Set([key(right)]);
  const near = shuffle(cands).sort((a, b) => Math.abs(a.regions.length - right.regions.length) - Math.abs(b.regions.length - right.regions.length));
  const others = shuffle(near.filter((c) => !seen.has(key(c)) && seen.add(key(c))).slice(0, 5)).slice(0, 3);
  if (others.length < 3) return null;
  const grey = right.regions.flatMap((m) => regionOutline(L.shapes, m).map((pts) => ({ k: 'p', pts, f: 2 })));
  const data = { panels: [{ shapes: [...grey, ...L.shapes] }] };
  const leg = legend(th, n);
  const q = pick(SHADE_FRAMES);
  const opt = (c) => T(`${th.unit.en[0].toUpperCase()}${th.unit.en.slice(1)} who ${c.words.en}`, `যে ${th.unit.bn}রা ${c.words.bn}`);
  const where = right.regions.map((m) => {
    const ins = bits(m, n);
    const out = bits(~m, n);
    return T(`inside the ${join(ins.map((x) => SHAPE_WORD[x].en), 'and the ')}${out.length ? `, outside the ${join(out.map((x) => SHAPE_WORD[x].en), 'and the ')}` : ''}`,
      `${shapesBn(ins)} ভিতরে${out.length ? `, ${shapesBn(out)} বাইরে` : ''}`);
  });
  return build({
    topic: TOPIC, subtopic: 'shaded_region', pattern: 'shaded_region', tags: ['venn', 'shaded', right.type],
    difficulty: d, time: 30 + 9 * d, stem: withFig(T(`${leg.en} ${q.en}`, `${leg.bn} ${q.bn}`), data),
    correct: opt(right),
    wrong: others.map((c) => ({ ...opt(c), trap: T('Those words cover a different part of the figure from the shaded one.', 'ওই বর্ণনা ছবির অন্য অংশকে বোঝায়, রং করা অংশকে নয়।') })),
    steps: [
      T(`The shaded part is ${where.map((w) => w.en).join('; also ')}.`, `রং করা অংশটি আছে: ${where.map((w) => w.bn).join('; আবার ')}।`),
      T(`So it shows the ${th.unit.en} who ${right.words.en}.`, `তাই এটি বোঝায় সেই ${th.unit.bn}দের যারা ${right.words.bn}।`),
    ],
    shortcut: T('For the shaded part, ask of each shape: inside or outside?', 'রং করা অংশের জন্য প্রতিটি আকৃতি নিয়ে প্রশ্ন করো: ভিতরে, না বাইরে?'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = { bestPicture, whichGroup, readRegions, twoSets, threeSets, shadedRegion };
const retry = (fn) => () => { for (let i = 0; i < 40; i++) { const q = fn(); if (q) return q; } return null; };

/** How many of the 180 come from each type at difficulty 1..5. */
const PLAN = {
  bestPicture: [10, 14, 14, 8, 0],
  whichGroup: [4, 10, 10, 6, 0],
  readRegions: [5, 8, 12, 9, 6],
  twoSets: [6, 10, 6, 0, 0],
  threeSets: [0, 0, 6, 9, 8],
  shadedRegion: [2, 3, 6, 4, 4],
};
/** Kinds are handed out in turn so that every framing is used. */
function slot(name, d, n) {
  const fn = GENERATORS[name];
  if (name === 'twoSets') return () => fn(d, TWO_KINDS[d][n % TWO_KINDS[d].length]);
  if (name === 'threeSets') return () => fn(d, THREE_KINDS[d][n % THREE_KINDS[d].length]);
  if (name === 'readRegions') return () => fn(d, n % 3 === 2 ? 'letter' : 'count');
  return () => fn(d);
}
const gens = Object.entries(PLAN).flatMap(([name, per]) => per.flatMap((count_, i) => Array.from({ length: count_ }, (_, n) => retry(slot(name, i + 1, n)))));

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens }],
  GENERATORS,
  PLAN,
  _internal: { BANK, C, PICTURES, pictureFor, regionOutline, regionSpots, THREE, TWO, FOUR },
};
