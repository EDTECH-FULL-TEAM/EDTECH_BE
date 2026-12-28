'use strict';

/**
 * Fairer checking of a typed sentence when it is not in an item's accepted list (improvement plan B1-04, B1-05).
 * No AI, no guessing about grammar:
 *
 * - sameSentence(): the difference carries no meaning, so the answer is right: 40 = forty, colour = color,
 *   hard-working = hardworking, "he said (that) he was ill", and he ↔ she where Bengali সে does not say which.
 * - sameInOtherWords(): one word stands in for another of the same meaning (wrong = incorrect, big = large; the
 *   hand-made list is in synonyms.js), or a time phrase or "please" stands at the other end of the sentence. Right too.
 * - maybeRight(): the sentence has the shape of an accepted answer but uses another content word (weep for cry), or
 *   puts the time phrase elsewhere. A list cannot decide this, so the caller reports "unsure", never "wrong". A
 *   different small word (a, the, in, is, has …), another form of the same word (go / goes / went), a likely spelling
 *   mistake or a known grammar mistake is not unsure: those are what the lessons teach.
 */

const { variants, normalize } = require('./normalize');
const { sameMeaning } = require('./synonyms');
const { findMistakes, IRREGULAR_PAST, PAST_TO_PARTICIPLE } = require('./ai/rules');

const SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const NUMBERS = new Map([...SMALL.map((w, i) => [w, i]), ...Object.entries(TENS)].filter(([w]) => w !== 'one' && w !== 'zero')); // "one" is often not a number
const US = {
  color: 'colour', favorite: 'favourite', neighbor: 'neighbour', neighbors: 'neighbours', honor: 'honour', labor: 'labour',
  center: 'centre', theater: 'theatre', organize: 'organise', organized: 'organised', realize: 'realise', realized: 'realised',
  recognize: 'recognise', recognized: 'recognised', traveled: 'travelled', traveling: 'travelling', canceled: 'cancelled',
  rumor: 'rumour', rumors: 'rumours', behavior: 'behaviour', program: 'programme', gray: 'grey', math: 'maths', airplane: 'aeroplane',
  airplanes: 'aeroplanes', enquiry: 'inquiry',
};
const REPORTING = 'say|says|said|think|thinks|thought|know|knows|knew|believe|believes|believed|feel|feels|felt|hope|hopes|hoped|told (?:me|him|her|us|them|you)';
const THAT = new RegExp(`\\b(${REPORTING}) that (?=(?:i|you|he|she|it|we|they|the|my|your|his|her|our|their|there|this)\\b)`, 'g');

/** A normalised sentence with the meaningless differences removed. */
function plain(s) {
  return s
    .replace(THAT, '$1 ')
    .replace(/([a-z])-(?=[a-z])/g, '$1 ')
    .replace(/\b(hard|good|well|ill|red|old|new) (?=(?:working|looking|known|handed|fashioned)\b)/g, '$1')
    .replace(/\b(at|by|before|after|till|until|from|to) (\w+) o'clock\b/g, '$1 $2')
    .split(' ')
    .map((w) => US[w] || (NUMBERS.has(w) ? String(NUMBERS.get(w)) : w))
    .join(' ')
    .replace(/\b([2-9]0) ([2-9])\b/g, (m, a, b) => String(Number(a) + Number(b)));
}

const FEMININE = { he: 'she', him: 'her', his: 'her', himself: 'herself' };
const STARTERS = new Set(['he', 'she', 'i', 'we', 'they', 'you', 'it', 'when', 'if', 'perhaps', 'maybe', 'yesterday', 'today', 'tomorrow', 'although', 'though', 'because', 'after', 'before', 'last', 'next', 'every', 'no', 'let', 'please', 'now']);
const GENDERED_BN = /ছেলে|মেয়ে|মেয়ে|বালক|বালিকা|মহিলা|লোকটি|লোকটা|স্ত্রী|স্বামী|বাবা|মায়ে|মায়ে|(^|[\s"'(])মা([\s"'),।?!]|$)|ভাই|বোন|দাদা|দিদি|দাদু|দিদা|ঠাকু|কাকা|কাকি|মামা|মাসি|পিসি|রাজা|রানি|নায়িকা|অভিনেত্রী/;
const PRONOUN_BN = /(^|[\s"'(])(সে|তিনি|ও|তার|তাঁর|ওর|তাকে|তাঁকে|ওকে)([\s"'),।?!-]|$)/;

/** The same accepted answer about a woman (or a man), when the Bengali prompt leaves the person's gender open. */
function otherGender(answer, prompt) {
  const bn = prompt?.bn || '';
  if (!PRONOUN_BN.test(bn) || GENDERED_BN.test(bn)) return null;
  const w = answer.trim().split(/\s+/);
  if (!STARTERS.has(normalize(w[0])) || w.slice(1).some((x) => /^[A-Z]/.test(x) && !/^I\b/.test(x))) return null; // a name may fix the gender
  const he = /\b(he|him|his|himself)\b/i.test(answer);
  const she = /\b(she|her|hers|herself)\b/i.test(answer);
  if (he && !she) return answer.replace(/\b(he|him|his|himself)\b/gi, (x) => FEMININE[x.toLowerCase()]);
  if (she && !he && !/\bher/i.test(answer)) return answer.replace(/\bshe\b/gi, 'he'); // "her" could be him or his
  return null;
}

function sameSentence(given, item) {
  const g = new Set([...variants(given)].map(plain));
  const accepted = item.accept.flatMap((a) => [a, otherGender(a, item.prompt)]).filter(Boolean);
  return accepted.some((a) => [...variants(a)].some((v) => g.has(plain(v))));
}

/** Lessons whose point is one exact word or phrase: another word is a miss, not a variant. */
const WORD_LESSONS = /^(syn|ant|ows|idiom|phrasal|confuse|spell|usage|register|interj)/;

/** Words whose choice is grammar, not vocabulary. */
const FUNCTION = new Set(
  ('a an the i you he she it we they me him her us them my your his its our their mine yours hers ours theirs myself yourself himself herself itself ourselves themselves ' +
  'this that these those who whom whose which what when where why how there here one ones ' +
  'am is are was were be been being do does did done doing have has had having can could will would shall should may might must cannot need ought used let not no never ' +
  'at in on of for from to by with into onto over under about after before since until till during between among through across against within without up down off out as than like near ' +
  'and or but so if because though although unless while yet nor either neither both not only also too very much many few little less fewer more most some any every each all none other another ' +
  'yesterday today tomorrow now then ago already just still ever').split(' '),
);

const PARTICIPLE = new Map(Object.entries(PAST_TO_PARTICIPLE).map(([past, pp]) => [pp, past]));

/** Word forms that could be the same word: go / goes / going / went / gone share one. */
function stems(w) {
  const out = new Set([w]);
  const past = PARTICIPLE.get(w) || w;
  if (IRREGULAR_PAST[past]) out.add(IRREGULAR_PAST[past]);
  for (const [re, ends] of [[/ies$/, ['y']], [/ied$/, ['y']], [/es$/, ['', 'e']], [/s$/, ['']], [/ed$/, ['', 'e']], [/ing$/, ['', 'e']], [/ly$/, ['']], [/er$/, ['', 'e']], [/est$/, ['', 'e']]]) {
    if (!re.test(w) || w.length < 4) continue;
    for (const e of ends) {
      const s = w.replace(re, e);
      out.add(s);
      if (/([bdgklmnprt])\1$/.test(s)) out.add(s.slice(0, -1));
    }
  }
  return out;
}

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** Pairs a Bengali speaker mixes up: a wrong choice here is a mistake, not another right word. */
const CONFUSED = new Set(
  ['good well', 'bad badly', 'say tell', 'said told', 'see watch', 'give pay', 'give take', 'eat drink', 'eat take', 'learn teach', 'learnt taught', 'learned taught', 'borrow lend', 'rob steal', 'robbed stole', 'foots feet', 'numbers marks', 'capable able', 'bring take',
    'open closed', 'open close', 'big small', 'happy sad', 'before after', 'long length', 'deep depth', 'high height', 'strong strength', 'hard hardly', 'made did', 'make take'],
);

/** Another form of the same word, the same word misspelt, or a confused pair. */
function related(a, b) {
  const sb = stems(b);
  if ([...stems(a)].some((s) => sb.has(s))) return true;
  const shorter = Math.min(a.length, b.length);
  if (shorter >= 4 && a.slice(0, 4) === b.slice(0, 4)) return true; // beautiful / beauty, brave / bravery
  if (shorter >= 3 && (a.startsWith(b) || b.startsWith(a))) return true; // use / useful
  if (CONFUSED.has(`${a} ${b}`) || CONFUSED.has(`${b} ${a}`)) return true;
  return distance(a, b) <= (shorter >= 4 ? 2 : 1);
}

const TIME = /\b(?:(?:every|last|next|this) (?:day|night|week|month|year|morning|afternoon|evening|sunday|monday|tuesday|wednesday|thursday|friday|saturday)|on (?:sunday|monday|tuesday|wednesday|thursday|friday|saturday)|at (?:night|noon|\d+)|in the (?:morning|afternoon|evening)|yesterday|today|tomorrow|now|daily)\b/g;
const pullTime = (s) => ({ first: (s.match(TIME) || [''])[0], times: (s.match(TIME) || []).sort().join('|'), rest: s.replace(TIME, ' ').replace(/\s+/g, ' ').trim() });

/** Words of `a` not in `b`, counted (two "the" against one leaves one). */
function minus(a, b) {
  const left = [...b];
  return a.filter((w) => {
    const i = left.indexOf(w);
    if (i < 0) return true;
    left.splice(i, 1);
    return false;
  });
}

function looksLike(given, answer) {
  const a = given.split(' ');
  const b = answer.split(' ');
  if (b.length < 3) return false;
  const extra = minus(a, b);
  const missing = minus(b, a);
  if (!extra.length && !missing.length) {
    const g = pullTime(given);
    const t = pullTime(answer);
    const edge = given.startsWith(g.first) || given.endsWith(g.first); // "I yesterday went" is a mistake
    return Boolean(g.times) && edge && g.times === t.times && g.rest === t.rest;
  }
  if (!extra.length || !missing.length || extra.length > 2 || missing.length > 2) return false;
  if ([...extra, ...missing].some((w) => FUNCTION.has(w) || /\d/.test(w))) return false;
  if (extra.some((x) => missing.some((m) => related(x, m)))) return false;
  // The shared words must stand in the same order as in the answer.
  const shared = (list, drop) => minus(list, drop).join(' ');
  if (shared(a, extra) !== shared(b, missing)) return false;
  return (a.length - extra.length) / Math.max(a.length, b.length) >= 0.5;
}

/** Moving the time phrase changes nothing in one plain statement; with a second verb it could belong to either. */
const TWO_PARTS = /\b(that|when|while|if|because|since|as|and|but|or|so|who|which|whose|before|after|until|till|though|although|said|says|told|thinks?|thought|asked) /;
const NOT_FIRST = /^(daily|now)\b/; // "Daily I go", "Now I go" read oddly at the start
const pleaseFirst = (s) => (/ please$/.test(s) ? `please ${s.slice(0, -7)}` : s);

function timeMoved(given, answer) {
  const g = pullTime(given);
  const t = pullTime(answer);
  if (!g.first || g.times.includes('|') || g.times !== t.times || g.rest !== t.rest || NOT_FIRST.test(given)) return false;
  const edge = (s, time) => s.startsWith(`${time} `) || s.endsWith(` ${time}`);
  const question = /^(who|what|when|where|why|how|am|is|are|was|were|do|does|did|will|can|shall|have|has|please|let|never|not)\b/.test(g.rest);
  return !question && !TWO_PARTS.test(`${g.rest} `) && edge(given, g.first) && edge(answer, t.first);
}

/** True when the sentence is an accepted answer in other words, with no known mistake in it. */
function sameInOtherWords(given, item) {
  if (WORD_LESSONS.test(item.concept || '') || findMistakes(given).length) return false;
  const accepted = item.accept.flatMap((a) => [a, otherGender(a, item.prompt)]).filter(Boolean);
  const targets = accepted.flatMap((a) => [...variants(a)].map((v) => pleaseFirst(plain(v))));
  return [...variants(given)].map((v) => pleaseFirst(plain(v))).some((g) => targets.some((t) => g === t || sameMeaning(g, t) || timeMoved(g, t)));
}

function maybeRight(given, item) {
  if (WORD_LESSONS.test(item.concept || '')) return false;
  if (findMistakes(given).length) return false;
  const accepted = item.accept.flatMap((a) => [a, otherGender(a, item.prompt)]).filter(Boolean);
  const targets = accepted.flatMap((a) => [...variants(a)].map(plain));
  return [...variants(given)].map(plain).some((g) => targets.some((t) => looksLike(g, t)));
}

module.exports = { sameSentence, sameInOtherWords, maybeRight, plain, otherGender };
