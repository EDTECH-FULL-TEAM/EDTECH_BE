'use strict';

/**
 * The wording of the generated family puzzles (topic blood_relations), and their repair.
 *
 * Early puzzles took their names at random: "Subhash is the mother of Sandip", or one name for two
 * people. Each puzzle form lists its people in order with the gender its relations need. The
 * generator writes through `write`; `repair` reads an old stem back, keeps every name that fits,
 * replaces the others and writes the same puzzle again. Options and answer never change.
 */

const { T, NAMES_M, NAMES_F } = require('./common');

const byName = new Map([...NAMES_M, ...NAMES_F].map((n) => [n.en, n]));
const genderOf = (n) => (NAMES_M.some((m) => m.en === n.en) ? 'M' : 'F');

/** "মিতা" -> "মিতার", "রাহুল" -> "রাহুলের", "বিশ্বজিৎ" -> "বিশ্বজিতের". */
function of(n) {
  if (/[\u09BE-\u09CC]$/.test(n.bn)) return `${n.bn}র`;
  return `${n.bn.replace(/ৎ$/, 'ত')}ের`;
}

const PARENT = { father: ['বাবা', 'Paternal uncle (father’s brother)', 'কাকা/জ্যাঠা'], mother: ['মা', 'Maternal uncle', 'মামা'] };
const CHILD = { son: 'ছেলে', daughter: 'মেয়ে' };
const N = '(\\w+)';
const re = (s) => new RegExp(`^${s.replace(/#/g, N).replace(/[?.]/g, '\\$&')}$`);

/** genders: what each person must be (null = either). read: the English stem, people as groups. */
const FORMS = {
  uncle: {
    genders: (v) => ['M', 'F', v === 'father' ? 'M' : 'F', null],
    read: (s) => {
      const m = /^(\w+) is the brother of (\w+)\. (\w+) is the sister of (\w+)\. (\w+) is the (father|mother) of (\w+)\. How is (\w+) related to (\w+)\?$/.exec(s);
      return m && { v: m[6], people: [m[1], m[2], m[4], m[7]] };
    },
    write: ([a, b, c, d], v) => ({
      stem: T(`${a.en} is the brother of ${b.en}. ${b.en} is the sister of ${c.en}. ${c.en} is the ${v} of ${d.en}. How is ${a.en} related to ${d.en}?`, `${a.bn} ${of(b)} ভাই। ${b.bn} ${of(c)} বোন। ${c.bn} ${of(d)} ${PARENT[v][0]}। ${a.bn} ${of(d)} কী হন?`),
      steps: [
        T(`${a.en} and ${c.en} are siblings (${a.en} is male), and ${c.en} is the ${v} of ${d.en}.`, `${a.bn} ও ${c.bn} ${v === 'father' ? 'দুই ভাই' : 'ভাই-বোন'} (${a.bn} পুরুষ), আর ${c.bn} ${of(d)} ${PARENT[v][0]}।`),
        T(`So ${a.en} is ${d.en}'s ${PARENT[v][1]}.`, `সুতরাং ${a.bn} ${of(d)} ${PARENT[v][2]}।`),
      ],
    }),
  },
  grandfather: {
    genders: (v) => ['M', null, 'F', v === 'son' ? 'M' : 'F'],
    read: (s) => {
      const m = /^(\w+) is the father of (\w+)\. (\w+) is the sister of (\w+)\. (\w+) is the (son|daughter) of (\w+)\. How is (\w+) related to (\w+)\?$/.exec(s);
      return m && { v: m[6], people: [m[1], m[2], m[3], m[5]] };
    },
    write: ([a, b, c, d], v) => ({
      stem: T(`${a.en} is the father of ${b.en}. ${c.en} is the sister of ${b.en}. ${d.en} is the ${v} of ${c.en}. How is ${a.en} related to ${d.en}?`, `${a.bn} ${of(b)} বাবা। ${c.bn} ${of(b)} বোন। ${d.bn} ${of(c)} ${CHILD[v]}। ${a.bn} ${of(d)} কী হন?`),
      steps: [
        T(`${c.en} is also ${a.en}'s daughter (sister of ${b.en}).`, `${c.bn}ও ${of(a)} মেয়ে (${of(b)} বোন)।`),
        T(`${d.en} is ${c.en}'s child, so ${a.en} is the maternal grandfather.`, `${d.bn} ${of(c)} সন্তান, তাই ${a.bn} মাতামহ (দাদু)।`),
      ],
    }),
  },
  grandson: {
    genders: () => ['M', null, 'F', 'M'],
    read: (s) => {
      const m = /^(\w+) is the brother of (\w+)\. (\w+) is the mother of (\w+)\. (\w+) is the father of (\w+)\. How is (\w+) related to (\w+)\?$/.exec(s);
      return m && { people: [m[1], m[2], m[3], m[5]] };
    },
    write: ([x, y, z, d]) => ({
      stem: T(`${x.en} is the brother of ${y.en}. ${z.en} is the mother of ${y.en}. ${d.en} is the father of ${z.en}. How is ${x.en} related to ${d.en}?`, `${x.bn} ${of(y)} ভাই। ${z.bn} ${of(y)} মা। ${d.bn} ${of(z)} বাবা। ${x.bn} ${of(d)} কী হন?`),
      steps: [
        T(`${x.en} is the son of ${z.en}, and ${d.en} is ${z.en}'s father.`, `${x.bn} ${of(z)} ছেলে, আর ${d.bn} ${of(z)} বাবা।`),
        T(`Hence ${x.en} is ${d.en}'s grandson.`, `অতএব ${x.bn} ${of(d)} নাতি।`),
      ],
    }),
  },
  photograph: {
    genders: (v) => [v === 'man' ? 'M' : 'F'],
    read: (s) => {
      const m = /^Pointing to a (man|woman) in a photograph, (\w+) said, "I have no brother or sister, /.exec(s);
      return m && { v: m[1], people: [m[2]] };
    },
    write: ([sp], v) => (v === 'man'
      ? {
        stem: T(`Pointing to a man in a photograph, ${sp.en} said, "I have no brother or sister, but that man's father is my father's son." How is the man related to ${sp.en}?`, `একটি ছবিতে একজন পুরুষকে দেখিয়ে ${sp.bn} বলল, "আমার কোনো ভাই বা বোন নেই, কিন্তু ওই পুরুষটির বাবা আমার বাবার ছেলে।" ওই পুরুষটি ${of(sp)} কী হন?`),
        steps: [
          T(`With no siblings, "my father's son" is ${sp.en} himself.`, 'কোনো ভাই-বোন না থাকায় "আমার বাবার ছেলে" মানে বক্তা নিজেই।'),
          T(`So the person in the photograph is ${sp.en}'s son.`, `সুতরাং ছবির ব্যক্তি ${of(sp)} ছেলে।`),
        ],
      }
      : {
        stem: T(`Pointing to a woman in a photograph, ${sp.en} said, "I have no brother or sister, but that woman's mother is my mother's daughter." How is the woman related to ${sp.en}?`, `একটি ছবিতে একজন মহিলাকে দেখিয়ে ${sp.bn} বলল, "আমার কোনো ভাই বা বোন নেই, কিন্তু ওই মহিলাটির মা আমার মায়ের মেয়ে।" ওই মহিলাটি ${of(sp)} কী হন?`),
        steps: [
          T(`With no siblings, "my mother's daughter" is ${sp.en} herself.`, 'কোনো ভাই-বোন না থাকায় "আমার মায়ের মেয়ে" মানে বক্তা নিজেই।'),
          T(`So the person in the photograph is ${sp.en}'s daughter.`, `সুতরাং ছবির ব্যক্তি ${of(sp)} মেয়ে।`),
        ],
      }),
  },
  brother: {
    genders: () => ['F', 'F', 'M', 'M'],
    read: (s) => {
      const m = re('# and # are sisters. # is the son of #. # is the maternal uncle of #. How is # related to #?').exec(s);
      return m && { people: [m[1], m[2], m[3], m[5]] };
    },
    write: ([s1, s2, m1, m2]) => ({
      stem: T(`${s1.en} and ${s2.en} are sisters. ${m1.en} is the son of ${s2.en}. ${m2.en} is the maternal uncle of ${m1.en}. How is ${m2.en} related to ${s1.en}?`, `${s1.bn} ও ${s2.bn} দুই বোন। ${m1.bn} ${of(s2)} ছেলে। ${m2.bn} ${of(m1)} মামা। ${m2.bn} ${of(s1)} কী হন?`),
      steps: [
        T(`A maternal uncle is the mother's brother, so ${m2.en} is ${s2.en}'s brother.`, `মামা হলেন মায়ের ভাই, তাই ${m2.bn} ${of(s2)} ভাই।`),
        T(`${s1.en} is ${s2.en}'s sister, hence ${m2.en} is ${s1.en}'s brother.`, `${s1.bn} ${of(s2)} বোন, অতএব ${m2.bn} ${of(s1)}ও ভাই।`),
      ],
    }),
  },
  husband: {
    genders: () => ['F', null, 'M'],
    read: (s) => {
      const m = re('# is the mother of #. # is the father of #. # is married to #. How is # related to #?').exec(s);
      return m && { people: [m[1], m[2], m[3]] };
    },
    write: ([w, k, h]) => ({
      stem: T(`${w.en} is the mother of ${k.en}. ${h.en} is the father of ${k.en}. ${h.en} is married to ${w.en}. How is ${h.en} related to ${w.en}?`, `${w.bn} ${of(k)} মা। ${h.bn} ${of(k)} বাবা। ${of(h)} বিয়ে ${of(w)} সঙ্গে হয়েছে। ${h.bn} ${of(w)} কী হন?`),
      steps: [T(`${h.en} is ${w.en}'s spouse and is male, so he is her husband.`, `${h.bn} ${of(w)} বিবাহিত সঙ্গী এবং পুরুষ, তাই স্বামী।`)],
    }),
  },
};

/**
 * The same people with names that fit: a fitting name used once stays, any other is replaced by
 * the name at the same place of the other list (or the next free one). `shift` picks another.
 */
function fit(people, genders, shift = 0) {
  const out = [];
  const used = new Set();
  people.forEach((n, i) => {
    if ((!genders[i] || genderOf(n) === genders[i]) && !used.has(n.en)) {
      out[i] = n;
      used.add(n.en);
    }
  });
  people.forEach((n, i) => {
    if (out[i]) return;
    const list = (genders[i] ?? genderOf(n)) === 'M' ? NAMES_M : NAMES_F;
    const from = Math.max(NAMES_M.indexOf(n), NAMES_F.indexOf(n)) + shift;
    for (let k = 0; k < list.length && !out[i]; k += 1) {
      const c = list[(from + k) % list.length];
      if (used.has(c.en)) continue;
      out[i] = c;
      used.add(c.en);
    }
  });
  return out;
}

/** Stem and steps of a new puzzle; the people may still be misfits. */
function write(form, people, v) {
  return FORMS[form].write(fit(people, FORMS[form].genders(v)), v);
}

/** An old puzzle written again with fitting names, or null when the stem is not one of these forms. */
function repair(q, shift = 0) {
  const phrase = /^Pointing to a (?:man|woman), (\w+) said, "(?:He|She) is my /.exec(q.stem.en);
  if (phrase) {
    // These always had fitting names; only "স্নেহা-এর" becomes "স্নেহার".
    const n = byName.get(phrase[1]);
    return n && { renamed: false, stem: T(q.stem.en, q.stem.bn.replace(`${n.bn}-এর`, of(n))), steps: q.solution.steps };
  }
  for (const f of Object.values(FORMS)) {
    const m = f.read(q.stem.en);
    if (!m) continue;
    const people = m.people.map((x) => byName.get(x));
    if (people.some((p) => !p)) return null;
    const next = fit(people, f.genders(m.v), shift);
    return { renamed: next.some((n, i) => n !== people[i]), ...f.write(next, m.v) };
  }
  return null;
}

module.exports = { write, repair, fit, of, genderOf, FORMS };
