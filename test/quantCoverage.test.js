'use strict';

/**
 * Coverage generators (scripts/generators/supplement/coverage_<chapter>.js): every
 * question's answer is re-solved by an independent solver from the numbers the
 * student sees (the hidden `given`), by a different route than the generator's formula
 * (simulation, search, big cone − small cone, Heron, synthetic division …). Every
 * question must also be well formed, bilingual, and tagged by the pattern rules.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed, gcd } = require('../scripts/generators/common');
const { bisect, scan } = require('../scripts/generators/hard/solvers/util');
const { answerOf, frac, ratioText } = require('../scripts/generators/supplement/coverage_util');
const { classify, checkRules, loadRules } = require('../src/services/patternTagger');

const MODULES = {
  mensuration: require('../scripts/generators/supplement/coverage_mensuration'),
  time_speed_distance: require('../scripts/generators/supplement/coverage_tsd'),
  mixture_alligation: require('../scripts/generators/supplement/coverage_mixture'),
  algebra: require('../scripts/generators/supplement/coverage_algebra'),
  pipes_cistern: require('../scripts/generators/supplement/coverage_pipes'),
  ages: require('../scripts/generators/supplement/coverage_ages'),
};

const PI = 22 / 7;
const r2 = (x) => Math.round(x * 100) / 100;
/** First number in an option text: "₹1,950" -> 1950, "−3" -> -3, "25√3 cm²" -> 25. */
const numOf = (s) => Number(s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/)[0]);
/** "2 hours 30 minutes" -> 150. */
const minutesOf = (s) => {
  const h = /(\d+) hours?/.exec(s);
  const m = /(\d+) minutes?/.exec(s);
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
};
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const near = (a, b) => Math.abs(a - b) < 1e-6;
/** Smallest whole p : q equal to x : y (floats), for ratios found by simulation. */
function ratioOfFloats(x, y) {
  for (let q = 1; q <= 500; q++) {
    const p = (x / y) * q;
    if (Math.abs(p - Math.round(p)) < 1e-7) return ratioText(Math.round(p), q);
  }
  throw new Error(`no small ratio for ${x} : ${y}`);
}
const horner = (coeffs, x) => coeffs.reduce((acc, c) => acc * x + c, 0);

/** Solvers: (given, question) -> expected number, or { text } for an exact text answer. */
const SOLVE = {
  // ---------------- Mensuration
  hemisphere(g) {
    const sphereVolume = (4 / 3) * PI * g.r ** 3;
    const sphereSurface = 4 * PI * g.r ** 2;
    switch (g.variant) {
      case 'volume': return sphereVolume / 2;
      case 'curved': return sphereSurface / 2;
      case 'total': return sphereSurface / 2 + PI * g.r ** 2;
      case 'dome_cost': return (sphereSurface / 2) * g.rate;
      default: return bisect((r) => 3 * PI * r * r, g.tsa, 0, 1000);
    }
  },
  rhombus_parallelogram_equilateral(g) {
    switch (g.variant) {
      case 'rhombus_area': return 4 * (0.5 * (g.d1 / 2) * (g.d2 / 2));
      case 'rhombus_perimeter': return 4 * Math.hypot(g.d1 / 2, g.d2 / 2);
      case 'parallelogram_area': return 2 * (0.5 * g.b * g.h);
      case 'parallelogram_height': return bisect((h) => g.b * h, g.A, 0, 1e5);
      default: {
        const s = (3 * g.a) / 2;
        return Math.sqrt(s * (s - g.a) ** 3) / Math.sqrt(3); // Heron, as a multiple of √3
      }
    }
  },
  four_walls_flooring_cost(g) {
    const walls = sum([g.l * g.h, g.l * g.h, g.b * g.h, g.b * g.h]);
    switch (g.variant) {
      case 'walls_cost': return walls * g.rate;
      case 'walls_ceiling_cost': return (walls + g.l * g.b) * g.rate;
      case 'paint_area_less_openings': return walls - g.dw * g.dh - g.n * g.ww * g.wh;
      default: return ((g.l * 100) / g.s) * ((g.b * 100) / g.s);
    }
  },
  sector_arc_area(g) {
    const arcOf = (th) => (th / 360) * 2 * PI * g.r;
    switch (g.variant) {
      case 'arc': return arcOf(g.th);
      case 'area': return 0.5 * arcOf(g.th) * g.r;
      case 'perimeter': return arcOf(g.th) + 2 * g.r;
      default: return scan(1, 359, (th) => near(arcOf(th), g.arc));
    }
  },
  frustum(g) {
    const H = (g.h * g.R) / (g.R - g.r); // height of the whole cone
    if (g.variant === 'volume' || g.variant === 'bucket_litres') {
      const v = (PI / 3) * (g.R ** 2 * H - g.r ** 2 * (H - g.h));
      return g.variant === 'volume' ? v : v / 1000;
    }
    const curved = PI * g.R * Math.hypot(g.R, H) - PI * g.r * Math.hypot(g.r, H - g.h);
    return g.variant === 'curved' ? curved : curved + PI * g.r ** 2;
  },
  water_rise_immersion(g) {
    const ball = (a) => (4 / 3) * PI * a ** 3;
    switch (g.variant) {
      case 'balls': return (g.n * ball(g.a)) / (PI * g.R ** 2);
      case 'how_many_balls': return scan(1, 2000, (n) => near((n * ball(g.a)) / (PI * g.R ** 2), g.rise));
      case 'cubes': return (g.n * g.e ** 3) / (g.L * g.B);
      default: return ((1 / 3) * PI * g.a ** 2 * g.hc) / (PI * g.R ** 2);
    }
  },
  wire_bent_shapes(g) {
    const circleFromPerimeter = (P) => PI * (P / (2 * PI)) ** 2;
    switch (g.variant) {
      case 'circle_to_square': return ((2 * PI * g.r) / 4) ** 2;
      case 'square_to_circle': return circleFromPerimeter(4 * g.a);
      case 'rectangle_to_square': return ((2 * (g.l + g.b)) / 4) ** 2;
      case 'circle_to_rectangle': return (2 * PI * g.r) / 2 - g.L;
      default: return circleFromPerimeter(3 * g.a);
    }
  },
  inscribed_circumscribed(g) {
    switch (g.variant) {
      case 'circle_in_square': return PI * (g.a / 2) ** 2;
      case 'square_minus_circle': return g.a ** 2 - PI * (g.a / 2) ** 2;
      case 'square_in_circle': return ((2 * g.r) / Math.SQRT2) ** 2;
      default: return PI * ((g.a * Math.SQRT2) / 2) ** 2;
    }
  },
  // ---------------- Time, speed & distance
  stoppage_time(g) {
    if (g.variant === 'minutes_per_hour') return 60 * (1 - g.s / g.S); // moving time = s/S of each hour
    if (g.variant === 'speed_with') return (g.S * (60 - g.m)) / 60;
    return bisect((S) => (S * (60 - g.m)) / 60, g.s, 0, 1e4);
  },
  races_beats(g) {
    const T0 = 100; // A's race time; any value works
    switch (g.variant) {
      case 'speed_ratio': return { text: ratioOfFloats(g.L / T0, (g.L - g.d) / T0) };
      case 'b_speed': return (g.L - g.d) / (g.L / g.vA);
      case 'b_time': return g.L / ((g.L - g.d) / g.tA);
      case 'three_runners': {
        const vB = (g.L - g.d1) / T0;
        const vC = vB * ((g.L - g.d2) / g.L);
        return g.L - vC * T0;
      }
      case 'beats_by_time': return g.L / (g.d / g.t) - g.t;
      default: {
        const [vB, vC] = [(g.L - g.d) / T0, (g.L - g.e) / T0];
        return g.L - vC * (g.L / vB);
      }
    }
  },
  // ---------------- Mixture & alligation
  find_quantity_one_ingredient(g) {
    if (g.variant === 'ratio_given') return scan(1, g.total - 1, (x) => x * g.b === (g.total - x) * g.a);
    if (g.variant === 'alligation') return scan(1, g.total - 1, (x) => near(x * g.c1 + (g.total - x) * g.c2, g.m * g.total));
    return scan(1, 5000, (y) => near(g.cheap * g.c1 + y * g.c2, g.m * (g.cheap + y)));
  },
  three_ingredient_mix(g) {
    if (g.variant === 'mean_price') return (g.p * g.a + g.r * g.b + g.s * g.c) / (g.p + g.r + g.s);
    return scan(1, 5000, (z) => near(g.x * g.a + g.y * g.b + z * g.c, g.m * (g.x + g.y + z)));
  },
  vessels_exchange(g) {
    // Simulate the two pours with the actual litres.
    const pure = g.variant !== 'mixture_ratio';
    const A = pure ? { m: g.V, w: 0 } : { m: (g.V * g.a) / (g.a + g.b), w: (g.V * g.b) / (g.a + g.b) };
    const B = pure ? { m: 0, w: g.V } : { m: (g.V * g.c) / (g.c + g.d), w: (g.V * g.d) / (g.c + g.d) };
    const pour = (from, to, litres) => {
      const total = from.m + from.w;
      const dm = (litres * from.m) / total;
      const dw = (litres * from.w) / total;
      from.m -= dm; from.w -= dw; to.m += dm; to.w += dw;
    };
    pour(A, B, g.x);
    pour(B, A, g.x);
    if (g.variant === 'water_in_a') return A.w;
    return { text: ratioOfFloats(A.m, A.w) };
  },
  mixing_for_profit_percent(g) {
    if (g.variant === 'profit_percent') {
      const cost = (g.x * g.c1 + g.y * g.c2) / (g.x + g.y);
      return ((g.s - cost) / cost) * 100;
    }
    for (let total = 2; total <= 80; total++) {
      for (let i = 1; i < total; i++) {
        const j = total - i;
        if (gcd(i, j) === 1 && near((((i * g.c1 + j * g.c2) / total) * (100 + g.pc)) / 100, g.s)) return { text: ratioText(i, j) };
      }
    }
    throw new Error('no mixing ratio found');
  },
  two_vessels_final_ratio(g) {
    const litres = (V, a, b) => ({ m: (V / (a + b)) * a, w: (V / (a + b)) * b });
    const [x, y] = [litres(g.V1, g.a, g.b), litres(g.V2, g.c, g.d)];
    if (g.variant === 'litres_of_first') return x.m + y.m;
    return { text: ratioOfFloats(x.m + y.m, x.w + y.w) };
  },
  // ---------------- Algebra
  factorise_and_evaluate(g, q) {
    if (g.variant === 'evaluate') return horner([1, g.B, g.C], g.v);
    // which_factor: the chosen bracket's root makes the quadratic 0, no wrong option's does
    const rootOf = (t) => { const m = /\(x ([−+]) (\d+)\)/.exec(t); return (m[1] === '−' ? 1 : -1) * Number(m[2]); };
    for (const o of q.options) {
      const zero = horner([1, g.B, g.C], rootOf(o.text.en)) === 0;
      assert.equal(zero, o.oid === q.correct_option_id, `factor option ${o.text.en} of x² + ${g.B}x + ${g.C}`);
    }
    return { text: answerOf(q) };
  },
  sum_of_squares_from_pair(g) {
    const a = (g.S + g.D) / 2;
    const b = (g.S - g.D) / 2;
    return { squares: a * a + b * b, product: a * b, difference_of_squares: a * a - b * b }[g.variant];
  },
  ratio_value_of_expression(g) {
    const [x, y] = [7 * g.p, 7 * g.r]; // any multiple of the ratio
    if (g.variant === 'linear') return { text: frac(g.al * x + g.be * y, g.ga * x + g.de * y) };
    const F = {
      '(x² + y²)/(x² − y²)': [x * x + y * y, x * x - y * y],
      '(x² + xy)/(y²)': [x * x + x * y, y * y],
      '(x² − y²)/(xy)': [x * x - y * y, x * y],
      '(2x² + y²)/(x² + 2y²)': [2 * x * x + y * y, x * x + 2 * y * y],
    }[g.form];
    return { text: frac(F[0], F[1]) };
  },
  x_minus_one_over_x(g) {
    const x = (g.k + Math.sqrt(g.k * g.k + 4)) / 2; // the positive root of x² − kx − 1 = 0
    return Math.round({ square: x ** 2 + x ** -2, fourth: x ** 4 + x ** -4, cube: x ** 3 - x ** -3 }[g.variant]);
  },
  divide_equation_trick(g) {
    const x = (g.k + Math.sqrt(g.k * g.k - 4)) / 2; // a root of x² − kx + 1 = 0
    return Math.round({ square: x ** 2 + x ** -2, fourth: x ** 4 + x ** -4, cube: x ** 3 + x ** -3 }[g.variant]);
  },
  remainder_factor_theorem(g) {
    const synthetic = (coeffs, r) => { let carry = 0; for (const c of coeffs) carry = carry * r + c; return carry; }; // last carry = remainder
    if (g.variant === 'factor_k') return scan(-5000, 5000, (k) => synthetic([1, g.a, g.b, k], g.root) === 0);
    return synthetic(g.coeffs, g.root);
  },
  // ---------------- Pipes & cistern
  fraction_rate(g) {
    if (g.variant === 'part_in_time') return { text: frac(g.t, g.Th) };
    const perMinute = g.m / g.n / g.t;
    return g.variant === 'whole_time' ? 1 / perMinute : (1 - g.m / g.n) / perMinute;
  },
  efficiency_ratio_pipes(g) {
    const slow = scan(1, 5000, (B) => near(g.k / B + 1 / B, 1 / g.Tt));
    return g.variant === 'slower_alone' ? slow : slow / g.k;
  },
  delayed_opening(g) {
    const done = bisect((t) => t / g.a + Math.max(0, t - g.x) / g.b, 1, g.x, 1e4);
    return { minutes: 60 * (g.variant === 'after_second' ? done - g.x : done) };
  },
  inlet_with_two_outlets(g) {
    const rate = 1 / g.a - 1 / g.b - 1 / g.c;
    const hours = g.variant === 'fill' ? bisect((t) => t * rate, 1, 0, 1e4) : bisect((t) => -t * rate, 1, 0, 1e4);
    return { minutes: 60 * hours };
  },
  schedule_all_three(g) {
    // Hour by hour from an empty tank, in units of the LCM.
    let L = 1;
    for (const v of [g.a, g.b, g.c]) L = (L * v) / gcd(L, v);
    let level = 0;
    for (let hour = 1; hour <= 1000; hour++) {
      const cOpen = g.variant === 'odd' ? hour % 2 === 1 : hour % 2 === 0;
      const rate = L / g.a + L / g.b - (cOpen ? L / g.c : 0);
      if (level + rate >= L) return { minutes: 60 * (hour - 1 + (L - level) / rate) };
      level += rate;
    }
    throw new Error('tank never fills');
  },
  // ---------------- Ages
  age_at_birth_gap(g) {
    if (g.variant === 'parent_now') return scan(0, 200, (p) => p - g.s === g.F);
    if (g.variant === 'times_now') {
      const child = scan(1, 100, (c) => c + g.F === g.k * c);
      return g.askChild ? child : g.k * child;
    }
    return scan(1, 100, (c) => c + (c + g.F) === g.S);
  },
  married_years_event(g) {
    if (g.variant === 'years_since_marriage') {
      return scan(1, 100, (years) => years > g.m && g.a + years === g.k * (years - g.m));
    }
    // Walk the calendar: year 0 = marriage, today = year n.
    let husband = g.a;
    let child = null;
    let wife = g.a - (g.w || 0);
    let atBirth = null;
    for (let year = 1; year <= (g.n ?? 0); year++) {
      husband += 1;
      wife += 1;
      if (year === g.m) { child = 0; atBirth = husband; } else if (child !== null) child += 1;
    }
    if (g.variant === 'child_now') return child;
    if (g.variant === 'age_at_birth') return atBirth;
    return wife;
  },
  chain_multiple_ages(g) {
    if (g.variant === 'direct') return g.k1 * g.k2 * g.c;
    const c = scan(1, 100, (x) => x + g.k2 * x + g.k1 * g.k2 * x === g.S);
    return g.askA ? g.k1 * g.k2 * c : g.k2 * c;
  },
  ratio_terms_add_years(g) {
    const sign = g.variant === 'after' ? 1 : -1;
    return scan(1, 100, (n) => (g.a + sign * n) * g.r === (g.b + sign * n) * g.p && g.a + sign * n > 0);
  },
  average_age_family_future(g) {
    if (g.variant === 'husband_now') {
      const wifeChild = 2 * (g.A2 + g.t2);
      return scan(1, 150, (h) => h - g.t1 + wifeChild - 2 * g.t1 === 3 * g.A1);
    }
    const then = Array.from({ length: g.n }, (_, i) => g.A + (i - (g.n - 1) / 2)); // any list with mean A
    const later = then.map((x) => x + g.t);
    return g.variant === 'average_now' ? sum(later) / g.n : sum(later);
  },
  two_conditions_past_future(g) {
    let found = null;
    for (let s = 1; s <= 100; s++) {
      for (let f = s + 1; f <= 150; f++) {
        if (f - g.n === g.k1 * (s - g.n) && f + g.m === g.k2 * (s + g.m)) {
          assert.equal(found, null, 'two solutions');
          found = g.askFather ? f : s;
        }
      }
    }
    return found;
  },
  constant_difference_ratio(g) {
    let found = null;
    for (let x = 1; x <= 150; x++) {
      for (let y = 1; y <= 150; y++) {
        if ((x - g.n) * g.q1 === (y - g.n) * g.p1 && (x + g.n) * g.q2 === (y + g.n) * g.p2) {
          assert.equal(found, null, 'two solutions');
          found = { older: y, younger: x, sum: x + y }[g.ask];
        }
      }
    }
    return found;
  },
  father_son_reverse(g) {
    let found = null;
    for (let s = 1; s <= 100; s++) {
      for (let f = s + 1; f <= 150; f++) {
        if ((f + g.n) * g.r === (s + g.n) * g.p && f - g.n === g.k * (s - g.n)) {
          assert.equal(found, null, 'two solutions');
          found = g.askFather ? f : s;
        }
      }
    }
    return found;
  },
};

const BENGALI = /[ঀ-৿]/u;

function checkShape(q, topic, key) {
  const ctx = q.stem.en;
  assert.equal(q.topic, topic, ctx);
  assert.equal(q.pattern, key, ctx);
  assert.equal(q.subtopic, key, ctx);
  assert.ok([1, 2, 3, 4, 5].includes(q.difficulty), ctx);
  assert.ok(BENGALI.test(q.stem.bn), `Bengali stem: ${ctx}`);
  assert.equal(q.options.length, 4, ctx);
  assert.equal(new Set(q.options.map((o) => o.text.en)).size, 4, `distinct options: ${ctx}`);
  assert.equal(new Set(q.options.map((o) => o.text.bn)).size, 4, `distinct Bengali options: ${ctx}`);
  assert.equal(q.options.filter((o) => o.oid === q.correct_option_id).length, 1, ctx);
  assert.ok(q.solution.steps.length >= 3, `three steps: ${ctx}`);
  for (const s of q.solution.steps) assert.ok(s.en && s.bn, `step in both languages: ${ctx}`);
  assert.ok(q.solution.steps.some((s) => BENGALI.test(s.bn)), `Bengali working: ${ctx}`); // pure-maths lines read the same in both
  assert.ok(q.solution.shortcut?.en && q.solution.shortcut.bn, `shortcut: ${ctx}`);
  const text = JSON.stringify([q.stem, q.options, q.solution]);
  assert.ok(!/NaN|undefined|Infinity|\[object/.test(text), `no broken values: ${ctx}`);
  assert.ok(!/\d\.\d{5,}/.test(text), `no long float noise: ${ctx}`);
  assert.ok(!/(^|[^\d.])1 (years|minutes|hours|litres|seconds)\b/.test(q.options.map((o) => o.text.en).join(' | ')), `singular units: ${ctx}`);
  assert.ok(!('given' in { ...q }), 'check data must not be copied into the stored document');
}

function checkAnswer(q, expected) {
  const text = answerOf(q);
  if (expected && typeof expected === 'object' && 'text' in expected) assert.equal(text, expected.text, q.stem.en);
  else if (expected && typeof expected === 'object' && 'minutes' in expected) assert.equal(minutesOf(text), Math.round(expected.minutes), q.stem.en);
  else assert.equal(numOf(text), r2(expected), `${q.stem.en} -> ${text}`);
}

for (const [topic, mod] of Object.entries(MODULES)) {
  test(`${topic}: every coverage question has the independently solved answer and a sound shape`, () => {
    seed(20261222);
    for (const [key, maker] of Object.entries(mod.MAKERS)) {
      assert.ok(SOLVE[key], `solver for ${key}`);
      const variants = new Set();
      let made = 0;
      for (let i = 0; i < 1500 && made < 250; i++) {
        const q = maker();
        if (!q) continue;
        made += 1;
        variants.add(q.given.variant ?? '-');
        checkShape(q, topic, key);
        checkAnswer(q, SOLVE[key](q.given, q));
      }
      assert.ok(made >= 40, `${key}: only ${made} questions`);
    }
  });
}

test('the seeder entry of each module yields every pattern, without misses', () => {
  seed(7);
  for (const mod of Object.values(MODULES)) {
    const [{ gens }] = mod.topics;
    const keys = new Set();
    for (let i = 0; i < gens.length * 30; i++) {
      const q = gens[i % gens.length]();
      assert.ok(q, 'a retried maker always returns a question');
      keys.add(q.pattern);
    }
    assert.deepEqual([...keys].sort(), Object.keys(mod.MAKERS).sort());
  }
});

test('difficulty levels that were missing are now produced', () => {
  seed(11);
  const levels = (mod) => {
    const seen = new Set();
    for (const maker of Object.values(mod.MAKERS)) for (let i = 0; i < 400; i++) { const q = maker(); if (q) seen.add(q.difficulty); }
    return seen;
  };
  for (const t of ['mixture_alligation', 'pipes_cistern', 'ages']) assert.ok(levels(MODULES[t]).has(1), `${t} has level-1 questions`);
  assert.ok(levels(MODULES.time_speed_distance).has(5), 'TSD has level-5 questions');
});

test('pattern rules tag every coverage subtopic, and the old untagged subtopics', () => {
  assert.deepEqual(checkRules(), [], 'rule keys are real pattern keys');
  const rules = loadRules().quant;
  for (const [topic, mod] of Object.entries(MODULES)) {
    for (const key of Object.keys(mod.MAKERS)) assert.equal(classify(rules[topic], { subtopic: key, stem: { en: '' } }), key, `${topic}.${key}`);
  }
  const cases = [
    ['mensuration', 'path_area', 'path_area'],
    ['mensuration', 'recasting', 'melting_and_recasing'],
    ['mensuration', 'water_level', 'water_rise_immersion'],
    ['mixture_alligation', 'remove_replace', 'single_replacement'],
    ['pipes_cistern', 'opened_late', 'outlet_opens_midway'],
    ['ages', 'three_people', 'chain_multiple_ages'],
    ['time_speed_distance', 'usual_time', 'speed_ratio_time'],
    ['algebra', 'abc_identity', 'sum_zero_cubes'],
  ];
  for (const [topic, subtopic, key] of cases) assert.equal(classify(rules[topic], { subtopic, stem: { en: '' } }), key, `${topic}/${subtopic}`);
  const stems = [
    ['If a − b = 4 and ab = 21, find a³ − b³.', 'cube_from_sum_product'],
    ['If a + b = 12 and ab = 20, find a⁴ + b⁴.', 'square_from_sum_product'],
    ['If p² − 3p + 1 = 0, find p³ + 1/p³.', 'divide_equation_trick'],
    ['If x − 1/x = 3, find x² + 1/x².', 'x_minus_one_over_x'],
    ['If a² + 1/a² = 62 and a > 0, find a³ + 1/a³.', 'x_plus_one_over_x_cube'],
    ['If x = 5 + 2√6, find the value of x² + 1/x².', 'x_plus_one_over_x_square'],
    ['If x = 6 is a root of x² − 10x + k = 0, find k.', 'remainder_factor_theorem'],
    ['Solve for x: 3x + 22 = 2x + 37', null],
  ];
  for (const [en, key] of stems) assert.equal(classify(rules.algebra, { subtopic: 'identities', stem: { en } }), key, en);
});
