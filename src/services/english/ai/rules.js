'use strict';

/**
 * Offline "basic check" for the Sentence Builder (roadmap §10.2): used when no AI key is set, the free quota is used
 * up or the model fails. It finds only common, certain mistakes of Bengali-medium students and never says a sentence
 * is fully correct (verdict "unchecked" when it finds nothing). Pure: same text in, same result out.
 */

const { findMore, endsNoun } = require('./reportRules');

const BASE_VERBS = [
  'go', 'eat', 'play', 'read', 'write', 'come', 'like', 'want', 'live', 'work', 'study', 'do', 'have', 'watch', 'take',
  'make', 'know', 'speak', 'need', 'love', 'teach', 'run', 'sing', 'drink', 'see', 'get', 'say', 'sleep', 'walk', 'talk',
  'help', 'give', 'buy', 'sell', 'open', 'close', 'start', 'finish', 'try', 'cry', 'fly', 'wash', 'catch', 'fix', 'miss',
  'pass', 'push', 'reach', 'carry', 'marry', 'worry', 'stay', 'pray', 'enjoy', 'obey', 'pay', 'listen', 'understand',
  'believe', 'think', 'feel', 'bring', 'send', 'tell', 'use', 'cook', 'clean', 'dance', 'swim', 'draw', 'drive', 'ride',
  'wear', 'wait', 'visit', 'answer', 'ask', 'learn', 'travel', 'call', 'keep', 'leave', 'meet', 'sit', 'stand', 'win',
  'lose', 'forget', 'remember', 'go', 'look', 'laugh', 'jump', 'agree', 'begin', 'break', 'choose', 'fall', 'find',
  'hear', 'become', 'build', 'spend', 'grow', 'throw', 'want', 'hope', 'move', 'plan', 'stop', 'rain',
  'happen', 'occur', 'arrive', 'die', 'inform', 'arrest', 'seize', 'rescue', 'injure', 'organise', 'attend', 'inaugurate',
  'distribute', 'donate', 'collect', 'complain', 'investigate', 'receive', 'join', 'save', 'kill', 'destroy', 'escape',
  'return', 'extinguish', 'prevent', 'crash', 'collide', 'announce', 'provide', 'submit', 'enter', 'request', 'hold', 'steal',
];

const IRREGULAR_PAST = {
  went: 'go', ate: 'eat', came: 'come', saw: 'see', wrote: 'write', took: 'take', gave: 'give', did: 'do', had: 'have',
  made: 'make', knew: 'know', spoke: 'speak', ran: 'run', sang: 'sing', drank: 'drink', got: 'get', said: 'say',
  slept: 'sleep', taught: 'teach', bought: 'buy', sold: 'sell', brought: 'bring', sent: 'send', told: 'tell',
  thought: 'think', felt: 'feel', kept: 'keep', left: 'leave', met: 'meet', sat: 'sit', stood: 'stand', won: 'win',
  lost: 'lose', forgot: 'forget', drove: 'drive', rode: 'ride', wore: 'wear', swam: 'swim', drew: 'draw', flew: 'fly',
  paid: 'pay', understood: 'understand', began: 'begin', broke: 'break', chose: 'choose', fell: 'fall', found: 'find',
  heard: 'hear', held: 'hold', stole: 'steal', became: 'become', caught: 'catch', built: 'build', spent: 'spend', grew: 'grow', threw: 'throw',
};

/** Simple-past form → past participle, where they differ (have + went → have gone). */
const PAST_TO_PARTICIPLE = {
  went: 'gone', did: 'done', ate: 'eaten', saw: 'seen', wrote: 'written', came: 'come', took: 'taken', gave: 'given',
  spoke: 'spoken', broke: 'broken', began: 'begun', drank: 'drunk', ran: 'run', sang: 'sung', swam: 'swum', knew: 'known',
  flew: 'flown', drove: 'driven', rode: 'ridden', forgot: 'forgotten', chose: 'chosen', wore: 'worn', fell: 'fallen',
  grew: 'grown', stole: 'stolen', threw: 'thrown', became: 'become', drew: 'drawn',
};

function third(v) {
  if (v === 'have') return 'has';
  if (v === 'do' || v === 'go') return `${v}es`;
  if (/(s|sh|ch|x|z|o)$/.test(v)) return `${v}es`;
  if (/[^aeiou]y$/.test(v)) return `${v.slice(0, -1)}ies`;
  return `${v}s`;
}

function regularPast(v) {
  if (/e$/.test(v)) return `${v}d`;
  if (/[^aeiou]y$/.test(v)) return `${v.slice(0, -1)}ied`;
  if (['stop', 'plan', 'occur', 'submit'].includes(v)) return `${v}${v.at(-1)}ed`;
  return `${v}ed`;
}

const BASES = new Set(BASE_VERBS);
const IRREGULAR_BASES = new Set(Object.values(IRREGULAR_PAST));
const THIRD = new Map(BASE_VERBS.map((v) => [third(v), v]));
const PAST = new Map([...Object.entries(IRREGULAR_PAST), ...BASE_VERBS.filter((v) => !IRREGULAR_BASES.has(v)).map((v) => [regularPast(v), v])]);

/** After these words "he / she / it" is not the subject of a simple-present verb (Does he go? Let it go.). */
const NOT_SUBJECT_BEFORE = new Set([
  'do', 'does', 'did', "don't", "doesn't", "didn't", 'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might',
  'must', 'let', 'lets', 'make', 'makes', 'made', 'help', 'helps', 'helped', 'watch', 'watched', 'see', 'saw', 'hear',
  'heard', 'and', 'or', 'nor', 'to',
]);
/** "Most of the books in it are old", "the shop near you is closed": after these words it / you is not the subject. */
const PREPOSITION_BEFORE = new Set(['of', 'in', 'on', 'at', 'with', 'about', 'from', 'near', 'beside', 'behind', 'inside', 'under', 'around', 'for', 'by']);
const notSubject = (pronoun, before) => NOT_SUBJECT_BEFORE.has(before) || (/^(?:it|you)$/i.test(pronoun) && PREPOSITION_BEFORE.has(before));
/** V1 = V2: "He read it yesterday" is right, so these never count as a missing -s. */
const SAME_PAST = new Set(['read', 'do']);
const MODALS = 'can|could|will|would|shall|should|may|might|must';

const keepCase = (orig, repl) => (orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase() ? repl[0].toUpperCase() + repl.slice(1) : repl);
const prevWord = (text, i) => (text.slice(0, i).match(/([A-Za-z']+)\W*$/)?.[1] || '').toLowerCase();

const TEXT = {
  third: {
    rule_bn: 'Present indefinite-এ he / she / it (বা একজন মানুষ / একটি জিনিস) কর্তা হলে verb-এর শেষে -s / -es বসে।',
    explain_bn: 'কর্তা he / she / it, তাই verb-এর সঙ্গে -s / -es লাগবে।',
    avoid_bn: 'কর্তা he / she / it হলে verb-এর শেষে -s আছে কিনা মিলিয়ে নাও।',
  },
  plural: {
    rule_bn: 'I / you / we / they কর্তা হলে present indefinite-এ verb-এর শেষে -s বসে না।',
    explain_bn: 'কর্তা I / you / we / they, তাই verb-এর মূল রূপ (V1) বসবে।',
    avoid_bn: '-s শুধু he / she / it-এর সঙ্গে।',
  },
  doesnt: {
    rule_bn: 'He / she / it-এর সঙ্গে do নয়, does (না-বাচকে does not / doesn\'t)।',
    explain_bn: 'কর্তা he / she / it, তাই do-এর জায়গায় does বসবে।',
    avoid_bn: 'I / you / we / they → do; he / she / it → does।',
  },
  doV1: {
    rule_bn: 'Do / does / did-এর পরে verb সবসময় মূল রূপে (V1) থাকে — -s বা V2 নয়।',
    explain_bn: '-s বা অতীতের চিহ্ন আগেই do / does / did নিয়েছে, তাই পরের verb-টা V1।',
    avoid_bn: 'did-এর পরে went / ate নয় — go / eat।',
  },
  modal: {
    rule_bn: 'Can / will / should / must ইত্যাদির পরে verb মূল রূপে (V1) বসে; মাঝে to বসে না।',
    explain_bn: 'Modal verb-এর পরে V1 বসে — -s, V2 বা to নয়।',
    avoid_bn: 'can goes / must to go নয় — can go / must go।',
  },
  be: {
    rule_bn: 'I → am; he / she / it → is; you / we / they → are।',
    explain_bn: 'কর্তার সঙ্গে am / is / are মেলেনি।',
    avoid_bn: 'কর্তা দেখে am / is / are বেছে নাও।',
  },
  have: {
    rule_bn: 'I / you / we / they → have; he / she / it → has।',
    explain_bn: 'কর্তা I / you / we / they, তাই has নয়, have।',
    avoid_bn: 'has শুধু he / she / it-এর সঙ্গে।',
  },
  perfect: {
    rule_bn: 'Have / has / had-এর পরে verb-এর V3 (past participle) বসে, V2 নয়।',
    explain_bn: 'Perfect tense-এ have / has / had + V3।',
    avoid_bn: 'have went নয় — have gone; has ate নয় — has eaten।',
  },
  article: {
    rule_bn: 'পরের শব্দের প্রথম আওয়াজ স্বরধ্বনি (অ, আ, ই, উ, এ, ও-র মতো) হলে an, না হলে a — বানান নয়, উচ্চারণ দেখে।',
    explain_bn: 'পরের শব্দের প্রথম আওয়াজ দেখে a / an বসে।',
    avoid_bn: 'an hour (h উচ্চারিত হয় না), a university (ইউ — ব্যঞ্জনের আওয়াজ)।',
  },
  repeat: {
    rule_bn: 'একই শব্দ পরপর দুবার লেখা হয়েছে।',
    explain_bn: 'একটি শব্দ বাদ দাও।',
    avoid_bn: 'লেখার পরে একবার পড়ে নাও।',
  },
  negative: {
    rule_bn: 'ইংরেজিতে এক বাক্যে দুটি না-বাচক শব্দ (not ... nothing) বসে না।',
    explain_bn: 'not / never থাকলে nothing-এর বদলে anything (nobody → anybody)।',
    avoid_bn: 'বাংলার "কিছুই না" → not ... anything।',
  },
  stative: {
    rule_bn: 'know, like, want, understand, believe-এর মতো verb সাধারণত -ing রূপে বসে না।',
    explain_bn: 'মনের অবস্থা বোঝায় এমন verb present indefinite-এ বসে: I know, she likes।',
    avoid_bn: 'am knowing / is wanting লিখবে না।',
  },
  sinceFor: {
    rule_bn: 'কতক্ষণ ধরে (সময়ের পরিমাণ) → for; কবে থেকে (শুরুর সময়) → since।',
    explain_bn: '"দুই বছর" একটা পরিমাণ, তাই for।',
    avoid_bn: 'since 2020, since Monday — কিন্তু for two years, for three days।',
  },
  perfectContinuous: {
    rule_bn: 'কাজ অতীতে শুরু হয়ে এখনো চলছে (since / for থাকলে) → have / has been + verb-ing।',
    explain_bn: 'since / for আছে, তাই am / is / are + -ing নয়।',
    avoid_bn: 'I am living here since 2015 নয় — I have been living here since 2015।',
  },
  ifWill: {
    rule_bn: 'If / unless দিয়ে শুরু শর্তের অংশে will বসে না — present indefinite বসে।',
    explain_bn: 'If it rains, … — will থাকবে শুধু অন্য অংশে।',
    avoid_bn: 'If it will rain নয় — If it rains।',
  },
  perfectPast: {
    rule_bn: 'yesterday, ago, last week-এর মতো শেষ হয়ে যাওয়া সময় থাকলে past indefinite (V2), have / has + V3 নয়।',
    explain_bn: 'নির্দিষ্ট অতীত সময় বলা আছে, তাই V2।',
    avoid_bn: 'Yesterday I have gone নয় — Yesterday I went।',
  },
  superlative: {
    rule_bn: 'best, tallest-এর মতো সবচেয়ে-বোঝানো শব্দের আগে the বসে।',
    explain_bn: 'superlative-এর আগে the লাগে।',
    avoid_bn: 'She is best student নয় — She is the best student।',
  },
  comparative: {
    rule_bn: 'than দিয়ে তুলনা করলে adjective-এর তুলনার রূপ (-er / more) বসে।',
    explain_bn: 'than-এর আগে taller, bigger, better।',
    avoid_bn: 'tall than নয় — taller than।',
  },
  eachOf: {
    rule_bn: 'Each of / one of / neither of + বহুবচন হলেও কর্তা আসলে একজন — verb একবচনে।',
    explain_bn: 'Each of the boys has … — has / is / does।',
    avoid_bn: 'of-এর পরের শব্দ দেখে নয়, each / one দেখে verb বেছে নাও।',
  },
  pluralAfter: {
    rule_bn: 'many, two, these-এর পরে noun বহুবচনে বসে।',
    explain_bn: 'একের বেশি বোঝাচ্ছে, তাই -s / -es।',
    avoid_bn: 'many tree নয় — many trees।',
  },
  people: {
    rule_bn: 'People বহুবচন — এর সঙ্গে are / were / have বসে।',
    explain_bn: 'People is নয় — people are।',
    avoid_bn: 'people-এর পরে is / was / has লিখবে না।',
  },
  capital: {
    rule_bn: 'বাক্যের প্রথম অক্ষর আর "I" সবসময় বড় হাতের।',
    explain_bn: 'এখানে বড় হাতের অক্ষর লাগবে।',
    avoid_bn: 'বাক্য শুরু আর "I" — দুটোতেই capital।',
  },
  stop: {
    rule_bn: 'বাক্যের শেষে full stop (.), প্রশ্নে (?) বা বিস্ময়ে (!) দিতে হয়।',
    explain_bn: 'বাক্যের শেষে চিহ্ন নেই।',
    avoid_bn: 'লেখা শেষ করে শেষ চিহ্নটা দেখে নাও।',
  },
};

/** Fixed phrases Bengali-medium students often write; each with the natural English. */
const PHRASES = [
  { re: /\bin (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, right: (m) => `on ${m[1]}`, concept: 'prep.time_in_on_at', category: 'preposition', bn: ['বারের নামের আগে on বসে।', 'on Monday, on Sunday — in নয়।', 'বার / তারিখ → on; মাস / বছর → in; ঘড়ির সময় → at।'] },
  { re: /\bmy (head|stomach|tooth) is paining\b/gi, right: (m) => `I have a ${{ head: 'headache', stomach: 'stomach ache', tooth: 'toothache' }[m[1].toLowerCase()]}`, concept: null, category: 'naturalness', bn: ['"মাথা ব্যথা করছে" ইংরেজিতে I have a headache।', 'ইংরেজিতে মানুষটির ব্যথা হয় — I have a headache / toothache।', 'my head is paining লিখবে না।'] },
  { re: /^your name is what\b/gi, right: () => 'What is your name', concept: 'svo.order', category: 'structure', bn: ['প্রশ্নে WH-শব্দ (what, where) বাক্যের শুরুতে বসে।', '"তোমার নাম কী?" = What is your name?', 'বাংলার ক্রমে শব্দ সাজিও না।'] },
  { re: /\bmy (village|school|town|district|college|city) name is\b/gi, right: (m) => `the name of my ${m[1].toLowerCase()} is`, concept: null, category: 'structure', bn: ['জায়গার নাম বলতে: The name of my village is ...।', '"আমার গ্রামের নাম" = The name of my village।', 'my village name লিখবে না।'] },
  { re: /\bmy (father|mother|brother|sister|friend|teacher) name\b/gi, right: (m) => `my ${m[1].toLowerCase()}'s name`, concept: 'pronoun.possessive', category: 'grammar', bn: ['কারও জিনিস বোঝাতে \'s লাগে।', '"আমার বাবার নাম" = my father\'s name।', 'my father name নয় — my father\'s name।'] },
  { re: /\b(am|is|are) agree\b/gi, right: () => 'agree', concept: null, category: 'grammar', bn: ['Agree নিজেই verb — এর আগে am / is / are বসে না।', '"আমি একমত" = I agree।', 'I am agree নয় — I agree।'] },
  { re: /\bdiscuss(es|ed|ing)? about\b/gi, right: (m) => `discuss${m[1] || ''}`, concept: null, category: 'preposition', bn: ['Discuss-এর পরে about বসে না।', 'discuss the problem — "সম্পর্কে" কথাটা discuss-এর মধ্যেই আছে।', 'discuss about নয় — discuss।'] },
  { re: /\breturn back\b/gi, right: () => 'return', concept: null, category: 'naturalness', bn: ['Return মানেই ফিরে আসা — back বাড়তি।', 'শুধু return লেখো।', 'return back / repeat again লিখবে না।'] },
  { re: /\brepeat again\b/gi, right: () => 'repeat', concept: null, category: 'naturalness', bn: ['Repeat মানেই আবার করা — again বাড়তি।', 'শুধু repeat লেখো।', 'repeat again লিখবে না।'] },
  { re: /\bcousin (brother|sister)\b/gi, right: () => 'cousin', concept: null, category: 'vocabulary', bn: ['ইংরেজিতে শুধু cousin — ভাই না বোন আলাদা করে বলা হয় না।', 'cousin brother / sister নয় — cousin।', 'দরকার হলে my cousin Rina লেখো।'] },
  { re: /\btoday (morning|evening|night)\b/gi, right: (m) => (m[1].toLowerCase() === 'night' ? 'tonight' : `this ${m[1].toLowerCase()}`), concept: null, category: 'naturalness', bn: ['"আজ সকালে" = this morning; "আজ রাতে" = tonight।', 'today morning ইংরেজিতে বলা হয় না।', 'this morning, this evening, tonight।'] },
  { re: /\byesterday night\b/gi, right: () => 'last night', concept: null, category: 'naturalness', bn: ['"গতকাল রাতে" = last night।', 'yesterday night নয় — last night।', 'yesterday morning চলে, কিন্তু রাতের বেলা last night।'] },
  { re: /\bcope up with\b/gi, right: () => 'cope with', concept: null, category: 'preposition', bn: ['cope with — মাঝে up বসে না।', 'cope up with ভুল।', 'cope with the pressure।'] },
  { re: /\bexplain me\b/gi, right: () => 'explain to me', concept: 'prep.to_from_with_by', category: 'preposition', bn: ['Explain-এর পরে মানুষ বসাতে হলে to লাগে।', 'explain to me / explain it to me।', 'explain me নয়।'] },
  { re: /\bmarried with\b/gi, right: () => 'married to', concept: null, category: 'preposition', bn: ['"কারও সঙ্গে বিয়ে হয়েছে" = married to।', 'married with নয় — married to।', 'She is married to a doctor।'] },
  { re: /\b[Rr]each(ed|es)? at(?= (?:the|a|an|my|his|her|our|their|your|home|school|office|college)\b| [A-Z])/g, right: (m) => `${m[0][0]}each${m[1] || ''}`, concept: null, category: 'preposition', bn: ['Reach-এর পরে at বসে না।', 'reach the station — সরাসরি জায়গা।', 'reach at নয় — reach।'] },
  { re: /\bcomprises? of\b/gi, right: (m) => m[0].replace(/\s+of$/i, ''), concept: null, category: 'preposition', bn: ['Comprise-এর পরে of বসে না (consist of বসে)।', 'comprises five members অথবা consists of five members।', 'comprise of লিখবে না।'] },
  { re: /\bmore (better|worse|bigger|smaller|taller|faster|easier|harder|higher|longer)\b/gi, right: (m) => m[1], concept: null, category: 'grammar', bn: ['Better, bigger নিজেই তুলনা বোঝায় — আগে more বসে না।', 'more better নয় — better।', '-er শব্দের আগে more নয়।'] },
  { re: /^myself\s+([A-Za-z]+)/gi, right: (m) => `I am ${m[1]}`, concept: null, category: 'structure', bn: ['নিজের পরিচয় দিতে Myself ... নয়, I am ... বা My name is ...।', 'I am Rahul / My name is Rahul।', 'Myself Rahul কথ্য ভুল।'] },
];

const STATIVE_BASE = { knowing: 'know', liking: 'like', wanting: 'want', understanding: 'understand', believing: 'believe', loving: 'love', hating: 'hate', owning: 'own', needing: 'need', preferring: 'prefer' };
const STATIVE_V3 = { know: 'known', like: 'liked', want: 'wanted', understand: 'understood', believe: 'believed', love: 'loved', hate: 'hated', own: 'owned', need: 'needed', prefer: 'preferred' };
const PARTICIPLE_TO_PAST = Object.fromEntries(Object.entries(PAST_TO_PARTICIPLE).map(([past, pp]) => [pp, past]).filter(([pp]) => pp !== 'come' && pp !== 'become' && pp !== 'run'));
/** Finished past time in the same sentence: present perfect does not go with it. */
const PAST_TIME = /\b(yesterday|ago|last (?:night|week|month|year|sunday|monday|tuesday|wednesday|thursday|friday|saturday)|in (?:19|20)\d\d)\b/i;
const NOT_NOUN_AFTER = new Set(['at', 'in', 'of', 'for', 'to', 'when', 'if', 'and', 'but', 'with', 'on', 'by', 'than', 'because', 'that']);
const COMPARABLE = new Set(['tall', 'short', 'big', 'small', 'old', 'young', 'rich', 'poor', 'strong', 'fast', 'clever', 'near', 'great', 'long', 'high', 'large', 'cheap', 'hard', 'heavy', 'busy', 'early', 'late', 'happy', 'easy', 'good', 'bad', 'nice', 'smart', 'weak', 'cold', 'hot', 'warm', 'kind', 'thin', 'fat', 'sad', 'wet']);
const COMPARATIVE = { good: 'better', bad: 'worse', big: 'bigger', hot: 'hotter', fat: 'fatter', thin: 'thinner', sad: 'sadder', wet: 'wetter' };
const comparative = (a) => COMPARATIVE[a] || (/[^aeiou]y$/.test(a) ? `${a.slice(0, -1)}ier` : /e$/.test(a) ? `${a}r` : `${a}er`);
const COUNT_NOUNS = new Set(['tree', 'book', 'student', 'boy', 'girl', 'friend', 'house', 'river', 'flower', 'bird', 'school', 'village', 'day', 'year', 'room', 'car', 'teacher', 'child', 'man', 'woman', 'person', 'city', 'country', 'table', 'chair', 'pen', 'animal', 'cow', 'goat', 'shop', 'road', 'language', 'song', 'game', 'dog', 'cat', 'window', 'door', 'mango', 'apple', 'egg', 'brother', 'sister', 'month', 'week', 'hour', 'minute', 'question', 'answer', 'letter', 'word', 'sentence', 'paper', 'exam', 'subject', 'class', 'bus', 'train', 'box', 'leaf']);
const IRREGULAR_PLURAL = { child: 'children', man: 'men', woman: 'women', person: 'people', leaf: 'leaves' };
const pluralOf = (n) => IRREGULAR_PLURAL[n] || (/[^aeiou]y$/.test(n) ? `${n.slice(0, -1)}ies` : /(s|sh|ch|x|z)$/.test(n) ? `${n}es` : /o$/.test(n) && n !== 'radio' ? `${n}es` : `${n}s`);
const NOT_SUBJUNCTIVE_BEFORE = new Set(['if', 'wish', 'though', 'as', 'even']);
const NUM_WORDS = '\\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|several|a few';

function edit(m, offset, wrong, right, kind, extra = {}) {
  const start = m.index + offset;
  return { start, end: start + wrong.length, wrong, right: keepCase(wrong, right), severity: 'error', ...kind, ...extra };
}

function vowelSound(word) {
  const w = word.toLowerCase();
  if (/^[A-Z]{2,5}$/.test(word)) return /^[aefhilmnorsx]/i.test(word); // acronyms: "an MLA", "a UPSC exam"
  if (/^(hour|honest|honou?r|heir)/.test(w)) return true;
  if (/^(uni|use|usu|uti|ure|uro|eu|ewe|one|once|ufo)/.test(w)) return false;
  return /^[aeiou]/.test(w);
}

/** Candidate mistakes in `text`, each { start, end, wrong, right, category, severity, concept, rule_bn, explain_bn, avoid_bn }. */
function findMistakes(text, { past = false } = {}) {
  const out = [];
  const add = (key, fields) => out.push({ ...TEXT[key], ...fields });
  let m;

  const heShe = /\b(he|she|it)\s+([a-z']+)\b/gi;
  while ((m = heShe.exec(text))) {
    if (notSubject(m[1], prevWord(text, m.index))) continue;
    const verb = m[2].toLowerCase();
    const at = m[0].length - m[2].length;
    if (verb === "don't") add('doesnt', edit(m, at, m[2], "doesn't", { category: 'sva', concept: 'tense.present_simple.negative' }));
    else if (verb === 'do' && /^\s+not\b/i.test(text.slice(m.index + m[0].length))) add('doesnt', edit(m, at, m[2], 'does', { category: 'sva', concept: 'tense.present_simple.negative' }));
    else if (verb === 'are' || verb === 'am') add('be', edit(m, at, m[2], 'is', { category: 'sva', concept: 'aux.be_forms' }));
    else if (verb === 'were' && !NOT_SUBJUNCTIVE_BEFORE.has(prevWord(text, m.index))) add('be', edit(m, at, m[2], 'was', { category: 'sva', concept: 'aux.be_forms' }));
    else if (verb === 'have') add('third', edit(m, at, m[2], 'has', { category: 'sva', concept: 'aux.have_forms' }));
    else if (BASES.has(verb) && !SAME_PAST.has(verb)) add('third', edit(m, at, m[2], third(verb), { category: 'sva', concept: 'tense.present_simple.third_person_s' }));
  }

  const plural = /\b(I|you|we|they)\s+([a-z']+)\b/gi;
  while ((m = plural.exec(text))) {
    if (notSubject(m[1], prevWord(text, m.index))) continue; // Rahul and I are …, Do they …
    const subj = m[1].toLowerCase();
    const verb = m[2].toLowerCase();
    const at = m[0].length - m[2].length;
    if (subj === 'i' && (verb === 'is' || verb === 'are')) add('be', edit(m, at, m[2], 'am', { category: 'sva', concept: 'aux.be_forms' }));
    else if (subj !== 'i' && (verb === 'is' || verb === 'am')) add('be', edit(m, at, m[2], 'are', { category: 'sva', concept: 'aux.be_forms' }));
    else if (subj !== 'i' && verb === 'was') add('be', edit(m, at, m[2], 'were', { category: 'sva', concept: 'aux.be_forms' }));
    else if (subj === 'i' && verb === 'were' && !NOT_SUBJUNCTIVE_BEFORE.has(prevWord(text, m.index))) add('be', edit(m, at, m[2], 'was', { category: 'sva', concept: 'aux.be_forms' }));
    else if (verb === 'has') add('have', edit(m, at, m[2], 'have', { category: 'sva', concept: 'aux.have_forms' }));
    else if (verb === "doesn't") add('doesnt', edit(m, at, m[2], "don't", { category: 'sva', concept: 'tense.present_simple.negative' }));
    else if (THIRD.has(verb) && verb !== 'is') add('plural', edit(m, at, m[2], THIRD.get(verb), { category: 'sva', concept: 'tense.present_simple.third_person_s' }));
  }

  const doQ = /\b(do|don't)\s+(he|she|it)\b/gi;
  while ((m = doQ.exec(text))) if (!/[a-z,'] *$/i.test(text.slice(0, m.index)) || /\b(?:what|where|when|why|how|who|which|and|but)\s*$/i.test(text.slice(0, m.index))) add('doesnt', edit(m, 0, m[1], m[1].toLowerCase() === 'do' ? 'does' : "doesn't", { category: 'sva', concept: 'tense.present_simple.question' }));

  const doV = /\b(do|does|did|don't|doesn't|didn't)(\s+not)?(\s+(?:I|you|we|they|he|she|it))?\s+([a-z]+)\b/gi;
  while ((m = doV.exec(text))) {
    const verb = m[4].toLowerCase();
    const base = THIRD.get(verb) || PAST.get(verb);
    if (!base || base === verb || BASES.has(verb)) continue;
    const past = /^did/i.test(m[1]);
    add('doV1', edit(m, m[0].length - m[4].length, m[4], base, { category: 'tense', concept: past ? 'tense.past_simple.did_v1' : 'tense.present_simple.negative' }));
  }

  const modal = new RegExp(`\\b(${MODALS})(\\s+not)?\\s+(to\\s+)?([a-z]+)\\b`, 'gi');
  while ((m = modal.exec(text))) {
    const verb = m[4].toLowerCase();
    const base = THIRD.get(verb) || (IRREGULAR_PAST[verb] && !BASES.has(verb) ? IRREGULAR_PAST[verb] : null);
    if (m[3] && (BASES.has(verb) || base)) {
      const at = m[0].length - m[3].length - m[4].length;
      add('modal', edit(m, at, `${m[3]}${m[4]}`, base || m[4], { category: 'grammar', concept: 'aux.helping_vs_main' }));
    } else if (base) {
      add('modal', edit(m, m[0].length - m[4].length, m[4], base, { category: 'grammar', concept: 'aux.helping_vs_main' }));
    }
  }

  const perfect = /\b(have|has|had|having)\s+([a-z]+)\b/gi;
  while ((m = perfect.exec(text))) {
    const v3 = PAST_TO_PARTICIPLE[m[2].toLowerCase()];
    if (v3 && v3 !== m[2].toLowerCase()) add('perfect', edit(m, m[0].length - m[2].length, m[2], v3, { category: 'tense', concept: 'tense.present_perfect.form' }));
  }

  const art = /\b(a|an)\s+([A-Za-z][\w'-]*)/gi;
  while ((m = art.exec(text))) {
    const needAn = vowelSound(m[2]);
    const isAn = m[1].toLowerCase() === 'an';
    if (needAn !== isAn) add('article', edit(m, 0, m[1], needAn ? 'an' : 'a', { category: 'article', concept: 'article.a_an_sound' }));
  }

  const rep = /\b([A-Za-z]+)\s+\1\b/gi;
  while ((m = rep.exec(text))) {
    if (['had', 'that'].includes(m[1].toLowerCase())) continue;
    add('repeat', edit(m, 0, m[0], m[1], { category: 'clarity', concept: null }));
  }

  const neg = /\b(?:not|never|don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't)\b[^.!?]{0,40}?\b(nothing|nobody|nowhere|no one)\b/gi;
  while ((m = neg.exec(text))) {
    const word = m[1];
    const right = { nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere', 'no one': 'anyone' }[word.toLowerCase()];
    add('negative', edit(m, m[0].length - word.length, word, right, { category: 'grammar', concept: null }));
  }

  const stative = /\b(I|you|we|they|he|she|it)\s+(am|is|are)\s+(knowing|liking|wanting|understanding|believing|loving|hating|owning|needing|preferring)\b/gi;
  while ((m = stative.exec(text))) {
    const base = STATIVE_BASE[m[3].toLowerCase()];
    const one = ['he', 'she', 'it'].includes(m[1].toLowerCase());
    const lasting = /\bsince\b|\bfor\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|several|a long|a few|ages)\b/i.test(text.slice(m.index + m[0].length).split(/[.!?]/)[0]);
    const verb = lasting ? `${one ? 'has' : 'have'} ${STATIVE_V3[base]}` : one ? third(base) : base;
    const at = m[1].length + m[0].slice(m[1].length).search(/\S/);
    add('stative', edit(m, at, m[0].slice(at), verb, { category: 'tense', concept: 'tense.present_continuous.stative' }));
  }

  const since = new RegExp(`\\bsince\\s+(${NUM_WORDS})\\s+(years?|months?|weeks?|days?|hours?|minutes?)\\b`, 'gi');
  while ((m = since.exec(text))) add('sinceFor', edit(m, 0, m[0].slice(0, 5), 'for', { category: 'preposition', concept: 'tense.since_for' }));

  const sentences = [];
  for (const s of text.matchAll(/[^.!?]+[.!?]*/g)) sentences.push({ at: s.index, text: s[0] });
  const sentenceAt = (i) => sentences.find((s) => i >= s.at && i < s.at + s.text.length)?.text || '';
  const restOf = (i) => {
    const s = sentences.find((x) => i >= x.at && i < x.at + x.text.length);
    return s ? s.text.slice(i - s.at) : '';
  };

  const cont = /\b(I|you|we|they|he|she|it)\s+(am|is|are)\s+([a-z]+ing)\b/gi;
  while ((m = cont.exec(text))) {
    if (STATIVE_BASE[m[3].toLowerCase()]) continue;
    if (!/\bsince\b/i.test(restOf(m.index))) continue; // "for two days" can be a plan (He is staying for two days)
    const at = m[1].length + m[0].slice(m[1].length).search(/\S/);
    const have = ['he', 'she', 'it'].includes(m[1].toLowerCase()) ? 'has' : 'have';
    add('perfectContinuous', edit(m, at, m[0].slice(at), `${have} been ${m[3]}`, { category: 'tense', concept: 'tense.present_perfect_continuous' }));
  }

  const ifWill = /(^|[.!?]\s+)(If|Unless|As soon as)\s+(I|you|we|they|he|she|it)\s+will\s+([a-z]+)\b/gi;
  while ((m = ifWill.exec(text))) {
    const subj = m[3].toLowerCase();
    const v = m[4].toLowerCase();
    const one = ['he', 'she', 'it'].includes(subj);
    const right = v === 'be' ? (subj === 'i' ? 'am' : one ? 'is' : 'are') : one ? third(v) : v;
    const wrong = `will ${m[4]}`;
    add('ifWill', edit(m, m[0].length - wrong.length, m[0].slice(m[0].length - wrong.length), right, { category: 'tense', concept: 'tense.no_will_after_if' }));
  }

  const perfectPast = /\b(have|has)\s+([a-z]+)\b/gi;
  while ((m = perfectPast.exec(text))) {
    if (!PAST_TIME.test(sentenceAt(m.index))) continue;
    const w = m[2].toLowerCase();
    const past = PARTICIPLE_TO_PAST[w] || (PAST.has(w) && !IRREGULAR_PAST[w] ? w : null);
    if (past) add('perfectPast', edit(m, 0, m[0], past, { category: 'tense', concept: 'tense.present_perfect_vs_past' }));
  }

  const sup = /\b(?:is|was|are|were|am)\s+(best|worst|biggest|smallest|tallest|largest|highest|longest|oldest|youngest|richest|poorest|strongest|fastest|greatest|nearest|cleverest|happiest|easiest)\s+([a-z]+)\b/gi;
  while ((m = sup.exec(text))) {
    if (NOT_NOUN_AFTER.has(m[2].toLowerCase()) || /(?:ed|nt|wn|en|ne)$/.test(m[2].toLowerCase()) && !/^(?:student|parent|event|point|town|man|men|women|children|den|garden|one|accident|incident|monument)$/i.test(m[2])) continue; // "is best learnt by doing"
    add('superlative', edit(m, m[0].length - m[2].length - 1 - m[1].length, m[1], `the ${m[1]}`, { category: 'article', concept: 'article.the_specific' }));
  }

  const than = /\b([a-z]+)\s+than\b/gi;
  while ((m = than.exec(text))) {
    const adj = m[1].toLowerCase();
    if (!COMPARABLE.has(adj) || ['more', 'less'].includes(prevWord(text, m.index))) continue;
    add('comparative', edit(m, 0, m[1], comparative(adj), { category: 'grammar', concept: null }));
  }

  const eachOf = /\b(?:each|every one|neither|either|one) of (?:the|my|his|her|our|their|these|those|your) [a-z]+ (have|are|were|do|don't)\b/gi;
  while ((m = eachOf.exec(text))) {
    const right = { have: 'has', are: 'is', were: 'was', do: 'does', "don't": "doesn't" }[m[1].toLowerCase()];
    add('eachOf', edit(m, m[0].length - m[1].length, m[1], right, { category: 'sva', concept: null }));
  }

  const many = /\b(many|several|few|two|three|four|five|six|seven|eight|nine|ten|these|those|both|various)\s+([a-z]+)\b/gi;
  while ((m = many.exec(text))) {
    const noun = m[2].toLowerCase();
    if (!COUNT_NOUNS.has(noun) || !endsNoun(text, m.index + m[0].length)) continue; // not "many window panes"
    add('pluralAfter', edit(m, m[0].length - m[2].length, m[2], pluralOf(noun), { category: 'grammar', concept: 'number.plural_after_number' }));
  }

  const people = /\bpeople(?:\s+(?:of|in|from)\s+(?:the\s+|my\s+|our\s+|this\s+|that\s+)?[a-z]+)?\s+(is|was|has)\b/gi;
  while ((m = people.exec(text))) {
    if (/\b(?:of|among|for|to|by|with|from|in|on|about|than)(?: the| these| those| all| some| many| other| local| young| poor)*\s$/i.test(text.slice(0, m.index))) continue; // "awareness among people is"
    add('people', edit(m, m[0].length - m[1].length, m[1], { is: 'are', was: 'were', has: 'have' }[m[1].toLowerCase()], { category: 'sva', concept: null }));
  }

  for (const p of PHRASES) {
    p.re.lastIndex = 0;
    while ((m = p.re.exec(text))) {
      const [rule_bn, explain_bn, avoid_bn] = p.bn;
      out.push({ start: m.index, end: m.index + m[0].length, wrong: m[0], right: keepCase(m[0], p.right(m)), category: p.category, severity: 'error', concept: p.concept, rule_bn, explain_bn, avoid_bn });
    }
  }
  out.push(...findMore(text, { past })); // last: on the same words the rule above explains better
  return out;
}

/** Capital letters (sentence starts, "I") and the end mark, checked last and only where nothing else was found. */
function findMechanics(text) {
  const out = [];
  let m;
  const starts = /(^|[.!?]\s+)([a-z])/g;
  while ((m = starts.exec(text))) {
    if (afterAbbreviation(text, m.index)) continue;
    const start = m.index + m[1].length;
    out.push({ ...TEXT.capital, start, end: start + 1, wrong: m[2], right: m[2].toUpperCase(), category: 'punctuation', severity: 'error', concept: 'sentence.capital_full_stop' });
  }
  const lonely = /\bi\b(?!\.e\.)/g;
  while ((m = lonely.exec(text))) {
    if (m.index === 0 || /[.!?]\s+$/.test(text.slice(0, m.index))) continue; // already a sentence start
    out.push({ ...TEXT.capital, start: m.index, end: m.index + 1, wrong: 'i', right: 'I', category: 'punctuation', severity: 'error', concept: 'sentence.capital_full_stop' });
  }
  const trimmed = text.replace(/\s+$/, '');
  if (trimmed && !/[.!?]["')\]]?$/.test(trimmed)) {
    out.push({ ...TEXT.stop, start: trimmed.length, end: trimmed.length, wrong: '', right: '.', category: 'punctuation', severity: 'error', concept: 'sentence.capital_full_stop' });
  }
  return out;
}

/** "e.g. the", "Mr. das", "11 p.m. and": a full stop that does not end a sentence. */
const afterAbbreviation = (text, i) => /\b(e\.g|i\.e|[ap]\.m|etc|mr|mrs|dr|vs|no)\.$/i.test(text.slice(0, i + 1).trimEnd());

const overlaps = (a, b) => a.start < b.end && b.start < a.end;

/** Apply non-overlapping edits (sorted by start) to text. */
function applyEdits(text, edits) {
  let out = '';
  let at = 0;
  for (const e of [...edits].sort((a, b) => a.start - b.start || a.end - b.end)) {
    out += text.slice(at, e.start) + e.right;
    at = e.end;
  }
  return out + text.slice(at);
}

/**
 * The rules analysis in the shared shape (schema.js). `verdict` is "errors" when something was found, otherwise
 * "unchecked": the rules cannot say a sentence is correct.
 */
function analyzeRules({ text, past = false }) {
  const kept = [];
  for (const e of findMistakes(text, { past }).sort((a, b) => a.start - b.start || b.end - a.end)) {
    if (!kept.some((k) => overlaps(k, e))) kept.push(e);
  }
  for (const e of findMechanics(text)) {
    if (!kept.some((k) => overlaps(k, e) || (e.start === e.end && k.start === e.start && k.end === e.end))) kept.push(e);
  }
  kept.sort((a, b) => a.start - b.start);
  let corrected = applyEdits(text, kept);
  corrected = corrected.replace(/(^|[.!?]\s+)([a-z])/g, (s, a, b, i, all) => (afterAbbreviation(all, i) ? s : a + b.toUpperCase())).replace(/\bi\b(?!\.e\.)/g, 'I');
  const n = kept.length;
  return {
    original: text,
    corrected,
    verdict: n ? 'errors' : 'unchecked',
    errors: kept,
    steps_bn: [],
    alternatives: [],
    literal_note_bn: null,
    practice: [],
    encouragement_bn: n
      ? `সাধারণ যাচাইয়ে ${n}টি ভুল পাওয়া গেছে। ঠিক করে আবার লিখে দেখো।`
      : 'সাধারণ যাচাইয়ে চেনা কোনো ভুল পাওয়া যায়নি। তবে এটা AI যাচাই নয় — পুরো বাক্য ঠিক কিনা নিশ্চিত বলা যাচ্ছে না।',
    uncertain: false,
  };
}

module.exports = { analyzeRules, applyEdits, findMistakes, third, vowelSound, IRREGULAR_PAST, PAST_TO_PARTICIPLE };
