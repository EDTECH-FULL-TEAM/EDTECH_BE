'use strict';

/**
 * Words that say the same thing in a sentence, so either one is a right answer: "The answer is wrong." = "The answer
 * is incorrect." A hand-made list, no AI. A pair belongs here only if one can replace the other wherever its
 * conditions hold; when in doubt leave it out, and the answer is reported as "may also be right" (loose.js).
 *
 * Each row: the words of one meaning and one form, then optional conditions on the words around them:
 *   after / notAfter     the word before must (not) match
 *   before / notBefore   the word after must (not) match ('' at the end of the sentence)
 *   unless               the sentence must not match
 * Forms are kept apart (begin – start, began – started), so a wrong tense is never accepted.
 */

const BE = /^(am|is|are|was|were|be|been|being|not|very|so|too|really|feel|feels|felt|feeling|look|looks|looked|seem|seems|seemed|became|become|fell)$/;
const PERFECT = /^(have|has|had|not|never|already|just|been|be|is|was|are|were)$/;
const OBJECT = /^(the|a|an|my|your|his|her|its|our|their|this|that|these|those|all|it|them|\d+)$/;
/** A train starts; it does not begin. A meal is finished, not completed. */
const VEHICLE = /\b(floods|i started at|we started at|they started at|he started at|she started at|started for|train|bus|car|engine|van|plane|flight|motorbike|bike|scooter|machine|ship|boat|journey|walk)\b/;
const MEAL = /\b(milk|food|rice|tea|water|meal|lunch|dinner|breakfast|bread|fish|sweets|eating|money)\b/;
const NOUN_AFTER = /^(man|men|woman|women|boy|boys|girl|girls|child|children|person|people|student|students|patient|old|young|leave)$/;

const GROUPS = [
  // describing words
  [['wrong', 'incorrect'], { notBefore: /^(with|man|person|side|way|place|time|number|bus|train|room|road|house)$/ }],
  [['right', 'correct'], { after: /^(is|are|was|were|not|the)$/, before: /^(|answer|answers|spelling|word|sentence)$/ }],
  [['big', 'large'], { notBefore: /^(brother|sister|brothers|sisters|day|deal|mistake|problem|difference|trouble|fool|man|dream|dreams|cat|boy|girl|enough|cause|danger|hand|reason|mouth|name|star|exam|match|game|news|idea)$/ }],
  [['bigger', 'larger'], { notBefore: /^(brother|sister|problem|mistake)$/ }],
  [['biggest', 'largest'], { notBefore: /^(problem|mistake|day|dream|fear|fool)$/ }],
  [['difficult', 'hard'], { after: /^(is|are|was|were|be|very|so|too|not|really|a)$/, notBefore: /^(work|worker|life|working|time|to)$/, unless: /\b(work|works|worked|working|study|studies|studied|studying|try|tried|tries|rain|rained|raining)\b.*\bhard\b/ }],
  [['ill', 'sick', 'unwell'], { after: BE, notBefore: NOUN_AFTER }],
  [['happy', 'glad'], { after: BE, notBefore: /^(man|woman|family|life|person|people|child|children|with|birthday|in)$/ }],
  [['afraid', 'scared', 'frightened'], { after: BE, before: /^(|of|and|but|so|because)$/ }],
  [['rich', 'wealthy'], { notBefore: /^(in|food)$/ }],
  [['enough', 'sufficient'], { before: /^(money|time|food|water|rice|sleep|light|marks|space|rain)$/ }],
  [['famous', 'wellknown']],
  // how, when
  [['often', 'frequently'], { notAfter: /^(how|very|quite)$/ }],
  [['maybe', 'perhaps']],
  [['usually', 'generally']],
  [['almost', 'nearly'], { notAfter: /^(not)$/ }],
  [['immediately', 'at once', 'right away']],
  [['suddenly', 'all of a sudden']],
  [['till', 'until']],
  [['although', 'though'], { notAfter: /^(even|as)$/, notBefore: /^$/ }],
  [['every day', 'daily'], { before: /^$/ }],
  [['fast', 'quickly'], { after: /^(run|runs|ran|running|walk|walks|walked|walking|speak|speaks|spoke|drive|drives|drove|work|works|worked|learn|learns)$/, before: /^$/ }],
  [['a lot of', 'lots of']],
  [['many', 'a lot of', 'lots of'], { notAfter: /^(so|very|how|too|as|not|the|great|good|his|her|my|their|your|our)$/, before: /^(people|children|men|women|(?!news|maths|times|thanks|mathematics|physics)[a-z]+s)$/ }],
  [['next to', 'beside']],
  [['each other', 'one another']],
  [['everyone', 'everybody']], [['someone', 'somebody']], [['anyone', 'anybody']], [['no one', 'nobody']],
  // things and people
  [['child', 'kid']], [['children', 'kids']],
  [['mother', 'mum', 'mom']], [['father', 'dad']],
  [['shop', 'store'], { after: /^(the|a|this|that|my|his|her|our|their|your|new|old|big|small|book|grocery|near)$/ }],
  [['shops', 'stores'], { notAfter: /^(he|she|it|who)$/ }],
  [['film', 'movie']], [['films', 'movies']],
  [['photo', 'photograph']], [['photos', 'photographs']],
  [['exam', 'examination']], [['exams', 'examinations']],
  [['phone', 'telephone'], { notAfter: /^mobile$/ }], [['phone', 'mobile', 'mobile phone'], { after: /^(the|a|my|your|his|her|new|our|their|this|that|old|s)$/, notBefore: /^phone$/ }],
  [['bicycle', 'cycle'], { after: /^(the|a|my|your|his|her|new|our|their|this|that|old|by|red|blue)$/ }],
  [['taxi', 'cab']], [['truck', 'lorry']], [['garbage', 'rubbish']],
  // doing words, one row per form
  [['begin', 'start'], { notBefore: /^(the|a|my|your|his|with)$/, unless: VEHICLE }], [['begins', 'starts'], { notBefore: /^(the|a|my|with)$/, unless: VEHICLE }],
  [['began', 'started'], { notAfter: PERFECT, notBefore: /^(the|a|my|with)$/, unless: VEHICLE }], [['begun', 'started'], { after: PERFECT, notBefore: /^(the|a|my|with)$/, unless: VEHICLE }],
  [['beginning', 'starting'], { after: /^(am|is|are|was|were|not)$/, unless: VEHICLE }],
  [['finish', 'complete'], { before: OBJECT, unless: MEAL }], [['finishes', 'completes'], { before: OBJECT, unless: MEAL }], [['finished', 'completed'], { before: OBJECT, unless: MEAL }], [['finishing', 'completing'], { before: OBJECT, unless: MEAL }],
  [['buy', 'purchase']], [['buys', 'purchases']], [['bought', 'purchased']], [['buying', 'purchasing']],
  [['help', 'assist'], { before: /^(me|him|her|us|them|you|the|my|his)$/, notAfter: /^(can|could|not|please|cannot|t)$/ }], [['helped', 'assisted'], { before: /^(me|him|us|them|you|the)$/ }],
  [['repair', 'fix', 'mend'], { before: OBJECT }], [['repaired', 'fixed', 'mended'], { notAfter: /^(a|the|no)$/, notBefore: /^(age|time|price|date|rate|income|salary|day|for|on|at)$/ }], [['repairing', 'fixing', 'mending'], { before: OBJECT }],
  [['cry', 'weep'], { notAfter: /^(a|the)$/ }], [['cries', 'weeps']], [['cried', 'wept']], [['crying', 'weeping']],
  [['close', 'shut'], { before: OBJECT }], [['closes', 'shuts'], { before: OBJECT }], [['closed', 'shut'], { after: /^(he|she|is|are|was|were|be|been|remain|remains|remained|kept|has|had)$/, notBefore: /^(at|early|down|for)$/ }],
  [['allow', 'permit'], { before: /^(me|him|her|us|them|you|the|my)$/ }], [['allowed', 'permitted']], [['allows', 'permits'], { before: /^(me|him|her|us|them|you|the|my)$/ }],
  [['look after', 'take care of']], [['looks after', 'takes care of']], [['looked after', 'took care of'], { notAfter: PERFECT }], [['looked after', 'taken care of'], { after: PERFECT }], [['looking after', 'taking care of']],
  [['postponed', 'put off']],
];

const MAX = 4;
/** first word → [{ from: [words], to: [words], when }], in both directions. */
const SWAPS = new Map();
for (const [list, when = {}] of GROUPS) {
  for (const a of list) {
    for (const b of list) {
      if (a === b) continue;
      const from = a.split(' ');
      if (!SWAPS.has(from[0])) SWAPS.set(from[0], []);
      SWAPS.get(from[0]).push({ from, to: b.split(' '), when });
    }
  }
}

const fits = ({ after, notAfter, before, notBefore, unless }, prev, next, sentence) =>
  !(unless && unless.test(sentence)) && (!after || after.test(prev)) && !(notAfter && notAfter.test(prev)) && (!before || before.test(next)) && !(notBefore && notBefore.test(next));

const at = (list, i, words) => words.every((w, k) => list[i + k] === w);

/** "an incorrect answer" = "a wrong answer": the article follows the student's own word. */
const VOWEL = /^[aeio]|^(umbrella|uncle|ugly|under|unhappy|unwell|unusual|hour|honest)/;
const articleFits = (article, word) => Boolean(word) && (article === 'an') === VOWEL.test(word);

/** Do two normalised sentences differ only by words of the same meaning? */
function sameMeaning(given, answer) {
  const g = given.split(' ');
  const t = answer.split(' ');
  const walk = (i, j, swaps) => {
    if (i === g.length && j === t.length) return swaps > 0;
    if (i >= g.length || j >= t.length || swaps > MAX) return false;
    if (g[i] === t[j] && walk(i + 1, j + 1, swaps)) return true;
    if (/^an?$/.test(g[i]) && /^an?$/.test(t[j]) && g[i] !== t[j]) return articleFits(g[i], g[i + 1]) && walk(i + 1, j + 1, swaps);
    return (SWAPS.get(g[i]) || []).some(({ from, to, when }) =>
      at(g, i, from) && at(t, j, to) && fits(when, t[j - 1] || '', t[j + to.length] || '', answer) && walk(i + from.length, j + to.length, swaps + 1));
  };
  return walk(0, 0, 0);
}

/** Every single swap the list allows in a sentence: for checking the list by eye. */
function swapsIn(sentence) {
  const w = sentence.split(' ');
  return w.flatMap((x, i) => (SWAPS.get(x) || [])
    .filter(({ from, when }) => at(w, i, from) && fits(when, w[i - 1] || '', w[i + from.length] || '', sentence))
    .map(({ from, to }) => [...w.slice(0, i), ...to, ...w.slice(i + from.length)].join(' ')));
}

module.exports = { sameMeaning, swapsIn };
