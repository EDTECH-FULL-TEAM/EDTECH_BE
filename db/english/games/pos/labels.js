'use strict';

/**
 * Parts of Speech Detective: the labels, how each is explained, and the pairs students mix up.
 * The words "determiner" and "adjective" follow L0-04 and L1-04: number words (five, many) are adjectives, a / the / my /
 * this are determiners, and since many school books call the second group adjectives too, both answers are accepted.
 */

const t = (en, bn) => ({ en, bn });

/** What a word can be called. `base`: the part of speech it belongs to in totals (gerund and participle stand alone). */
const LABELS = Object.freeze({
  n: { base: 'n', title: t('Noun', 'বিশেষ্য'), lesson: 'L1-01-p01' },
  pr: { base: 'pr', title: t('Pronoun', 'সর্বনাম'), lesson: 'L1-02-p02' },
  v: { base: 'v', title: t('Verb', 'ক্রিয়া'), lesson: 'L0-04-p01' },
  adj: { base: 'adj', title: t('Adjective', 'বিশেষণ'), lesson: 'L1-04-p01' },
  adv: { base: 'adv', title: t('Adverb', 'ক্রিয়া-বিশেষণ'), lesson: 'L1-05-p02' },
  prep: { base: 'prep', title: t('Preposition', 'পদান্বয়ী অব্যয়'), lesson: 'L0-04-p02' },
  conj: { base: 'conj', title: t('Conjunction', 'সংযোজক অব্যয়'), lesson: 'L1-07-p01' },
  intj: { base: 'intj', title: t('Interjection', 'আবেগসূচক অব্যয়'), lesson: 'L1-08-p01' },
  det: { base: 'det', title: t('Determiner', 'a, the, my, this'), lesson: 'L1-04-p06' },
  main: { base: 'v', title: t('Main verb', 'মূল ক্রিয়া'), lesson: 'L1-11-p01' },
  aux: { base: 'v', title: t('Helping verb', 'সাহায্যকারী ক্রিয়া'), lesson: 'L1-11-p01' },
  modal: { base: 'v', title: t('Modal verb', 'can, should, must'), lesson: 'L1-11-p01' },
  inf: { base: 'v', title: t('Infinitive', 'to + verb'), lesson: 'L4-07-p01' },
  gerund: { base: 'gerund', title: t('Gerund', 'কাজের নাম (-ing)'), lesson: 'L4-07-p02' },
  part: { base: 'part', title: t('Participle', 'বিশেষণের কাজে -ing / V3'), lesson: 'L4-07-p03' },
});
const PARTS = Object.freeze(['n', 'pr', 'v', 'adj', 'adv', 'prep', 'conj', 'intj', 'det']);

const b = (w) => `**${w}**`;
/** Why a word is what it is: by part and kind. `w` the word, `x` the word it goes with. */
const WHY = {
  n: {
    common: (w) => `${b(w)} একটা নাম (মানুষ, প্রাণী, জায়গা, জিনিস বা কোনো বিষয়ের), তাই **noun**।`,
    proper: (w) => `${b(w)} নির্দিষ্ট একটা নিজস্ব নাম, তাই **noun**।`,
    abstract: (w) => `${b(w)} এমন কিছুর নাম, যা ছোঁয়া যায় না (গুণ, ভাব বা ধারণা)। নাম মানেই **noun**।`,
    collective: (w) => `${b(w)} গোটা একটা দলের নাম, তাই **noun**।`,
    material: (w) => `${b(w)} একটা পদার্থের নাম, তাই **noun**।`,
    time: (w) => `${b(w)} একটা সময়ের নাম, তাই **noun**।`,
    gerund: (w) => `${b(w)} দেখতে verb-এর মতো, কিন্তু এখানে একটা কাজের নাম। verb + ing যখন নামের কাজ করে, তাকে **gerund** বলে, আর gerund বাক্যে **noun**-এর জায়গায় বসে।`,
  },
  pr: {
    personal: (w) => `${b(w)} কারও বা কিছুর নামের বদলে বসেছে, তাই **pronoun**।`,
    poss: (w) => `${b(w)} একাই বসেছে, পরে কোনো noun নেই; "কার জিনিস" তা বলছে নামের বদলে। তাই **pronoun**।`,
    refl: (w) => `${b(w)} মানে "${/selves$/i.test(w) ? 'নিজেরা / নিজেদের' : 'নিজে / নিজেকে'}"। -self / -selves দিয়ে শেষ হওয়া এই শব্দগুলো **pronoun**।`,
    dem: (w) => `${b(w)} একাই "এটা / ওটা / ওগুলো" বোঝাচ্ছে, ঠিক পরেই কোনো noun নেই। তাই **pronoun**।`,
    ques: (w) => `${b(w)} দিয়ে কে, কী বা কাকে জানতে চাওয়া হচ্ছে; শব্দটা noun-এর জায়গায় একাই বসেছে। তাই **pronoun**।`,
    rel: (w, x) => `${b(w)} আগের ${b(x)}-এর বদলে বসে পরের কথাটা তার সঙ্গে জুড়েছে, তাই **pronoun** (relative)।`,
    indef: (w) => `${b(w)} কারও বা কিছুর নাম না বলে একাই বসেছে, পরে কোনো noun নেই। তাই **pronoun**।`,
    it: (w) => `${b(w)} এখানে আবহাওয়ার কথা বলতে কর্তার জায়গায় বসেছে; it একটা **pronoun**।`,
  },
  v: {
    action: (w) => `${b(w)} একটা কাজ বা ঘটনা বোঝাচ্ছে, তাই **verb**।`,
    state: (w) => `${b(w)} চোখে দেখা কাজ নয়; থাকা, মনের ভাব, জানা, দরকার বা অবস্থা বোঝাচ্ছে। এটাও **verb**, আর helping verb নয়, নিজেই আসল verb।`,
    link: (w) => `${b(w)} কর্তার সঙ্গে তার পরিচয় বা অবস্থা জুড়েছে। এটাও **verb**, আর helping verb নয়, নিজেই আসল verb।`,
    aux: (w, x) => `${b(w)} মূল verb ${b(x)}-কে সাহায্য করছে (helping verb), তাই এটাও **verb**।`,
    modal: (w, x) => `${b(w)} মূল verb ${b(x)}-এর সঙ্গে বসে পারা, উচিত, বাধ্যতা, সম্ভাবনা বা ভবিষ্যতের ভাব যোগ করছে। এগুলো **modal verb**।`,
    inf: (w) => `${b(w)} হলো to + verb (infinitive), কাজটা কী তা বলছে। তাই **verb**-এর রূপ।`,
  },
  adj: {
    quality: (w, x) => `${b(w)} বলছে ${b(x)} কেমন বা কোনটা। noun বা pronoun-এর বর্ণনা, তাই **adjective**।`,
    after: (w, x) => `${b(w)} বসেছে verb-এর পরে, কিন্তু বর্ণনা দিচ্ছে ${b(x)}-এর (কেমন?)। তাই **adjective**।`,
    number: (w, x) => `${b(w)} বলছে ${b(x)} কটা বা কতটা, তাই **adjective**। (অনেক বইয়ে determiner-ও বলে।)`,
    participle: (w, x) => `${b(w)} verb থেকে তৈরি (participle), কিন্তু এখানে বলছে ${b(x)} কেমন। তাই এই বাক্যে শব্দটা **adjective**।`,
  },
  adv: {
    manner: (w, x) => `${b(w)} বলছে ${b(x)} কাজটা কীভাবে হচ্ছে। কাজের বর্ণনা, তাই **adverb**।`,
    time: (w, x) => `${b(w)} সময়ের কথা বলছে (কখন বা কতক্ষণ), আর ${b(x)}-এর সঙ্গে যুক্ত। তাই **adverb**।`,
    place: (w, x) => `${b(w)} বলছে ${b(x)} কাজটা কোথায় বা কোন দিকে। তাই **adverb**।`,
    freq: (w, x) => `${b(w)} বলছে ${b(x)} কতবার বা কত ঘন ঘন হয়। তাই **adverb**।`,
    degree: (w, x) => `${b(w)} বলছে ${b(x)} কতটা। মাত্রা বোঝায়, তাই **adverb**।`,
    neg: (w, x) => `${b(w)} এখানে ${b(x)}-এর সঙ্গে বসে কথাটা না-বাচক করেছে; not একটা **adverb**।`,
    whole: (w) => `${b(w)} গোটা বাক্যটা সম্পর্কে বক্তার মনোভাব জানাচ্ছে, তাই **adverb**।`,
    focus: (w, x) => `${b(w)} মানে "শুধু", আর জোর দিচ্ছে ${b(x)} অংশটার ওপর; কোনো noun-এর বর্ণনা নয়। তাই **adverb**।`,
    ques: (w) => `${b(w)} দিয়ে জায়গাটা জানতে চাওয়া হচ্ছে (কোথায়?)। কাজের জায়গা বোঝায়, তাই **adverb**।`,
  },
  prep: {
    place: (w, x) => `${b(w)} বসেছে ${b(x)}-এর আগে, আর জায়গা, দিক বা সম্পর্ক বোঝাচ্ছে। পরে noun বা pronoun আছে, তাই **preposition**।`,
    time: (w, x) => `${b(w)} বসেছে ${b(x)}-এর আগে, আর সময় বোঝাচ্ছে। পরে আস্ত বাক্য নেই, তাই **preposition**।`,
    link: (w, x) => `${b(w)} পরের ${b(x)}-কে বাক্যের বাকি অংশের সঙ্গে সম্পর্কে বেঁধেছে। পরে আস্ত বাক্য নেই, তাই **preposition**।`,
  },
  conj: {
    join: (w) => `${b(w)} দুটো শব্দ বা দুটো বাক্যকে জুড়েছে, তাই **conjunction**।`,
    sub: (w) => `${b(w)}-এর পরে নিজের কর্তা আর verb নিয়ে একটা কথা আছে, আর সেটাকে মূল বাক্যের সঙ্গে জুড়েছে। তাই **conjunction**।`,
    than: (w) => `${b(w)} তুলনার দুটো দিককে জুড়েছে, তাই **conjunction**। পরে শুধু একটা noun থাকলে অনেক বইয়ে একে **preposition**-ও বলে; দুটোই ঠিক ধরা হয়।`,
  },
  intj: { feel: (w) => `${b(w)} হঠাৎ মনের আবেগ বোঝাচ্ছে, বাক্যের বাকি অংশের সঙ্গে ব্যাকরণে জোড়া নয়। তাই **interjection**।` },
  det: {
    art: (w, x) => `${b(w)} একটা article। ${b(x)}-এর আগে বসে বোঝাচ্ছে ${/^the$/i.test(w) ? 'কোনটার কথা হচ্ছে, তা জানা আছে' : 'যে কোনো একটা'}। article হলো **determiner**-এর দলের। (কিছু বইয়ে adjective বলে, সেটাও ধরা হয়।)`,
    poss: (w, x) => `${b(w)} বলছে ${b(x)} কার, আর বসেছে noun-এর আগে। তাই **determiner**। (অনেক বইয়ে possessive adjective বলে।)`,
    dem: (w, x) => `${b(w)} বলছে কোন ${b(x)}, আর বসেছে noun-এর আগে। তাই **determiner**। (অনেক বইয়ে demonstrative adjective বলে।)`,
    number: (w, x) => `${b(w)} বসেছে ${b(x)}-এর আগে, আর বলছে কটা বা কতটা। তাই **determiner**। (অনেক বইয়ে adjective-ও বলে।)`,
  },
  x: { part: (w, x) => `${b(w)} verb থেকে তৈরি, কিন্তু বাক্যের মূল verb নয়; ${b(x)}-এর কথা বলছে। একে **participle** বলে।` },
};
const DEFAULT_KIND = { n: 'common', pr: 'personal', v: 'action', adj: 'quality', prep: 'place', conj: 'join', intj: 'feel', det: 'art' };

/** Two labels often mixed up: how to tell them apart, with one example of each. Key: the two ids in alphabetical order. */
const CONFUSED = Object.freeze({
  'adj|adv': { lesson: 'L1-04-p05', bn: 'কার বর্ণনা, সেটা দেখো। **noun বা pronoun** কেমন হলে adjective; **কাজটা** কীভাবে হয়, বা কোনো গুণ কতটা, তা বললে adverb।', examples: ['a **slow** car (গাড়ি কেমন)', 'drive **slowly** (কীভাবে চালাও)'] },
  'n|pr': { lesson: 'L0-04-p01', bn: 'শব্দটা নিজেই নাম হলে noun; নাম না বলে তার বদলে বসলে pronoun।', examples: ['**Rina** is here.', '**She** is here.'] },
  'n|v': { lesson: 'L0-04-p03', bn: 'একই শব্দ দুটোই হতে পারে। কাজ বা অবস্থা বোঝালে verb; নাম বোঝালে noun (তখন প্রায়ই আগে a, the, my বসে)।', examples: ['I **work** here.', 'The **work** is easy.'] },
  'adj|n': { lesson: 'L1-04-p01', bn: 'কোনো কিছুর নাম হলে noun; মানুষ বা জিনিসটা কেমন, তা বললে adjective।', examples: ['She has **beauty**.', 'She is **beautiful**.'] },
  'adj|v': { lesson: 'L4-07-p03', bn: 'কর্তা কী করছে বা কী হলো, তা বললে verb; মানুষ বা জিনিসটা কেমন, তা বললে adjective, দেখতে verb-এর মতো হলেও।', examples: ['He has **broken** the cup.', 'a **broken** cup'] },
  'adv|v': { lesson: 'L1-05-p02', bn: 'কাজটাই বোঝালে verb; কাজটা কীভাবে, কখন বা কোথায় হয়, তা বললে adverb।', examples: ['They **run**.', 'They run **fast**.'] },
  'adv|prep': { lesson: 'L0-04-p02', bn: 'পরে তার সঙ্গে জোড়া noun বা pronoun থাকলে preposition (মাঝে a বা the থাকতে পারে); একা বসলে adverb।', examples: ['She is **in** the room.', 'Come **in**.'] },
  'adv|conj': { lesson: 'L1-07-p01', bn: 'দুটো অংশ জুড়লে conjunction; কাজের সময়, জায়গা, ধরন বা কোনো কিছু কতটা, তা বললে adverb।', examples: ['He is ill, **so** he left.', 'He is **so** ill.'] },
  'conj|prep': { lesson: 'L1-07-p04', bn: 'পরে শুধু noun, pronoun বা -ing থাকলে preposition; পরে কর্তা + verb থাকলে conjunction।', examples: ['before **lunch**', 'before **you eat**'] },
  'conj|pr': { lesson: 'L1-02-p03', bn: 'that / who আগের noun-এর বদলে বসলে pronoun; শুধু দুটো বাক্য জুড়লে conjunction।', examples: ['the pen **that** broke', 'I know **that** he is ill.'] },
  'det|pr': { lesson: 'L1-04-p06', bn: 'পরে noun থাকলে determiner; একা বসলে pronoun।', examples: ['**This** pen is new.', '**This** is new.'] },
  'adj|pr': { lesson: 'L1-04-p06', bn: 'noun-এর আগে বসে তার কথা বললে adjective বা determiner; নামের বদলে একা বসলে pronoun।', examples: ['**many** people', '**Many** have tried.'] },
  'aux|main': { lesson: 'L1-11-p01', bn: 'পরে আরেকটা মূল verb থাকলে helping verb; আর কোনো মূল verb না থাকলে সেটাই main verb।', examples: ['He **has** gone.', 'He **has** a car.'] },
  'main|modal': { lesson: 'L1-11-p01', bn: 'can, should, must, will, may-র পরে মূল verb আসে; এরা নিজেরা কাজ বোঝায় না।', examples: ['You **should** rest.', 'They **need** money.'] },
  'aux|modal': { lesson: 'L1-11-p01', bn: 'be, have, do দিয়ে সময়, প্রশ্ন, না-বাচক বা passive বাক্য তৈরি হয়; can, should, must, may, will ভাব (পারা, উচিত, সম্ভাবনা) যোগ করে।', examples: ['She **has** left.', 'She **should** leave.'] },
  'gerund|part': { lesson: 'L4-07-p03', bn: '"কোন কাজটা?"-র উত্তর হলে, অর্থাৎ নামের জায়গায় বসলে gerund; মানুষ বা জিনিসটা কেমন বা কী করছিল, তা বললে participle।', examples: ['**Swimming** is fun.', 'the **swimming** boy'] },
  'gerund|v': { lesson: 'L4-07-p02', bn: 'কর্তা নিজে কাজটা করছে বোঝালে verb; কাজটার নাম হলে gerund, আগে is থাকলেও (My hobby is **swimming**)।', examples: ['He is **swimming**.', '**Swimming** is fun.'] },
  'gerund|n': { lesson: 'L4-07-p02', bn: 'gerund নামের কাজই করে, তবে তৈরি হয় verb + ing দিয়ে; তাই পরীক্ষায় gerund থাকলে সেটাই বাছবে।', examples: ['She likes **reading**.', 'She likes **books**.'] },
});
const pairKey = (x, y) => [x, y].sort().join('|');

module.exports = { LABELS, PARTS, WHY, DEFAULT_KIND, CONFUSED, pairKey };
