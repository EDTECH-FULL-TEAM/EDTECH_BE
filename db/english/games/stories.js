'use strict';

const MORE = require('./stories.more');

/**
 * "Complete the story": a short original story with typed gaps, then the last two sentences are the student's own.
 * In `text`, {1} … {n} are the gaps. A gap: [concept, hint, accepted answers, why]. The hint is the verb to change,
 * or what kind of word goes in. Ids come from the position in this file (G-S01-1): add new stories at the end of stories.more.js only.
 */

const gap = (concept, hint, accept, why) => ({ concept, hint, accept, why });

const LIST = [
  {
    level: 1, after: 'L2-06', title: { en: 'The Lost Umbrella', bn: 'হারানো ছাতা' },
    text: 'Yesterday Mita {1} to the market with her new umbrella. It {2} raining at that time. She {3} some fish and vegetables. {4} she came out of the shop, the rain had stopped, {5} she forgot the umbrella. At home her mother asked, "Where {6} your umbrella?" Mita {7} back to the shop at once. The shopkeeper smiled and {8} her the umbrella.',
    gaps: [
      gap('tense.past_simple.positive', 'go', ['went'], 'Yesterday আছে, তাই V2: went।'),
      gap('tense.past_continuous', 'be', ['was'], 'It একবচন, আর তখন চলছিল: was raining।'),
      gap('tense.past_simple.positive', 'buy', ['bought'], 'গল্প অতীতে, তাই V2: bought।'),
      gap('tense.when_while', 'যখন', ['When', 'As'], '"যখন" বোঝাতে When।'),
      gap('conj.coordinating', 'তাই', ['so', 'and so'], 'আগেরটা কারণ, পরেরটা ফল: so।'),
      gap('aux.be_forms', 'be', ['is'], 'মা এখনকার কথা জিজ্ঞেস করছেন: is।'),
      gap('tense.past_simple.positive', 'run', ['ran'], 'run-এর V2 ran।'),
      gap('tense.past_simple.positive', 'give', ['gave', 'handed'], 'give-এর V2 gave।'),
    ],
    end: { bn: 'শেষে কী হলো? মিতা দোকানদারকে কী বলল, আর বাড়ি ফিরে কী করল? দুটো বাক্য লেখো।', model: 'Mita thanked the shopkeeper. She went home happily and told her mother the whole story.' },
  },
  {
    level: 1, after: 'L2-06', title: { en: 'An Honest Driver', bn: 'সৎ চালক' },
    text: 'Karim {1} a toto in our town. Last Friday an old man {2} his bag in the toto. Karim {3} the bag in the evening. There {4} many notes and coins in it. He did not {5} the money. He took the bag {6} the police station. The police {7} the old man that night. The old man {8} very happy.',
    gaps: [
      gap('tense.present_simple.third_person_s', 'drive', ['drives'], 'Karim একজন, আর এটা তার রোজকার কাজ: drives।'),
      gap('tense.past_simple.positive', 'leave', ['left'], 'Last Friday আছে, তাই V2: left।'),
      gap('tense.past_simple.positive', 'find', ['found'], 'find-এর V2 found।'),
      gap('there.is_are', 'be', ['were'], 'many notes and coins বহুবচন, আর গল্প অতীতে: There were।'),
      gap('tense.past_simple.did_v1', 'keep', ['keep'], 'did not-এর পরে V1: keep।'),
      gap('prep.movement', 'preposition', ['to'], 'কোথাও নিয়ে যাওয়া: take … to।'),
      gap('tense.past_simple.positive', 'call', ['called'], 'that night অতীত, তাই called।'),
      gap('tense.past_simple.positive', 'be', ['was'], 'The old man একজন: was।'),
    ],
    end: { bn: 'বৃদ্ধ মানুষটি করিমকে কী দিলেন বা বললেন? করিম কী করল? দুটো বাক্য লেখো।', model: 'The old man wanted to give Karim a reward. Karim smiled and refused the money politely.' },
  },
  {
    level: 1, after: 'L2-06', title: { en: 'The First Day at Work', bn: 'কাজের প্রথম দিন' },
    text: 'Last Monday Rahul {1} his new job. He {2} up at five o\'clock and took a bath. He reached the office {3} nine o\'clock. The office was big {4} he could not find his room. A woman {5} him the way. She said, "I {6} here for ten years." Rahul {7} her. He did not {8} any mistake that day.',
    gaps: [
      gap('tense.past_simple.positive', 'begin', ['began', 'started'], 'Last Monday আছে, তাই V2: began।'),
      gap('tense.past_simple.positive', 'get', ['got', 'woke'], 'get up-এর অতীত got up।'),
      gap('prep.time_in_on_at', 'preposition', ['at', 'by', 'before'], 'ঘড়ির সময়ের আগে at। by মানে তার মধ্যে, সেটাও চলে।'),
      gap('conj.coordinating', 'conjunction', ['and', 'so', 'and so'], 'দুটো কথা জুড়তে and; ফল বোঝাতে so-ও চলে।'),
      gap('tense.past_simple.positive', 'show', ['showed'], 'show-এর V2 showed।'),
      gap('tense.present_perfect_continuous', 'work', ['have worked', 'have been working'], 'দশ বছর আগে শুরু, এখনও চলছে: have been working বা have worked।'),
      gap('tense.past_simple.positive', 'thank', ['thanked'], 'গল্প অতীতে: thanked।'),
      gap('tense.past_simple.did_v1', 'make', ['make'], 'did not-এর পরে V1: make।'),
    ],
    end: { bn: 'দিনের শেষে রাহুলের কেমন লাগল? বাড়ি ফিরে সে কী করল? দুটো বাক্য লেখো।', model: 'At the end of the day Rahul was tired but happy. He went home and told his parents about his new office.' },
  },
  {
    level: 2, after: 'L2-09', title: { en: 'Fire in the Night', bn: 'রাতের আগুন' },
    text: 'It was a cold night in January. All the villagers {1} when a fire broke out in a hut. A dog {2} it first and began to bark. {3} the noise was loud, only one man woke up. He {4}, "Fire!" and everybody came out. The fire engine arrived after the villagers {5} the fire {6} buckets of water. The hut {7}, but nobody was hurt. The owner of the hut {8} not know how to thank them.',
    gaps: [
      gap('tense.past_continuous', 'sleep', ['were sleeping', 'were asleep'], 'আগুন লাগার সময় ঘুম চলছিল: were sleeping।'),
      gap('tense.past_simple.positive', 'see', ['saw'], 'see-এর V2 saw।'),
      gap('conj.subordinating', 'যদিও', ['Though', 'Although', 'Even though'], '"যদিও" বোঝাতে Though বা Although।'),
      gap('tense.past_simple.positive', 'shout', ['shouted'], 'গল্প অতীতে: shouted।'),
      gap('tense.past_perfect', 'put out', ['had put out', 'put out'], 'দমকল আসার আগেই নেভানো শেষ: had put out। after থাকলে শুধু put out-ও চলে।'),
      gap('prep.by_with_about', 'preposition', ['with', 'using'], 'কী দিয়ে নেভানো হলো: with।'),
      gap('voice.basics', 'burn, passive', ['was burnt', 'was burned', 'was burnt down', 'was burned down'], 'কুঁড়েঘরটা পুড়ে গিয়েছিল: was + V3।'),
      gap('tense.past_simple.did_v1', 'do', ['did'], 'অতীতের না-বাচকে did not।'),
    ],
    end: { bn: 'পরের দিন গ্রামের লোকেরা মালিকের জন্য কী করল? দুটো বাক্য লেখো।', model: 'The next day the villagers gave him food and clothes. They also helped him to build a new hut.' },
  },
  {
    level: 2, after: 'L2-09', title: { en: 'The Missed Train', bn: 'ট্রেন ফসকে গেল' },
    text: 'Anita had an examination in Kolkata, so she {1} home early. Her bus {2} in a traffic jam for an hour. When she reached the station, the train {3}. She was worried {4} the examination would start at eleven. A young man {5} there with his motorcycle. He said, "If you {6} with me, you will reach in time." Anita trusted him because he {7} a neighbour. They reached the centre ten minutes {8} the examination began.',
    gaps: [
      gap('tense.past_simple.positive', 'leave', ['left'], 'leave-এর V2 left।'),
      gap('voice.basics', 'be + stick', ['was stuck', 'got stuck', 'had been stuck'], 'আটকে ছিল: was stuck।'),
      gap('tense.past_perfect', 'leave', ['had left', 'had already left', 'had just left'], 'পৌঁছানোর আগেই ট্রেন চলে গিয়েছিল: had + V3।'),
      gap('conj.subordinating', 'কারণ', ['because', 'as', 'since'], 'কারণ বোঝাতে because।'),
      gap('tense.past_continuous', 'stand / wait', ['was standing', 'was waiting', 'stood', 'waited'], 'তখন দাঁড়িয়ে ছিল: was standing।'),
      gap('cond.first', 'come', ['come'], 'If অংশে will বসে না: If you come।'),
      gap('tense.past_simple.positive', 'be', ['was'], 'he একজন, গল্প অতীতে: was।'),
      gap('conj.subordinating', 'আগে', ['before'], 'শুরু হওয়ার আগে: before।'),
    ],
    end: { bn: 'পরীক্ষা কেমন হলো? পরে অনিতা কী করল? দুটো বাক্য লেখো।', model: 'Anita answered all the questions calmly. After the examination she thanked the young man for his help.' },
  },
  {
    level: 2, after: 'L2-09', title: { en: 'A Tree for Every Child', bn: 'প্রতিটি শিশুর একটি গাছ' },
    text: 'Our village {1} very few trees ten years ago. The summer was hotter {2} it is now. Then a teacher {3} Mr Das came to our school. He asked every child {4} a tree. Since then we {5} more than five hundred trees. Every tree {6} by one child. Many birds {7} back to the village. If we had not met Mr Das, our village {8} so green today.',
    gaps: [
      gap('aux.have_forms', 'have', ['had'], 'ten years ago আছে, তাই had।'),
      gap('degree.structures', 'চেয়ে', ['than'], 'hotter-এর পরে than।'),
      gap('nonfinite.participle', 'name / call', ['named', 'called'], '"নামের একজন শিক্ষক": a teacher named …।'),
      gap('nonfinite.infinitive', 'plant', ['to plant'], 'ask + মানুষ + to + V1।'),
      gap('tense.present_perfect.form', 'plant', ['have planted'], 'Since then থাকলে have + V3।'),
      gap('voice.basics', 'look after, passive', ['is looked after', 'was looked after', 'has been looked after'], 'গাছের যত্ন নেওয়া হয়: is looked after।'),
      gap('tense.present_perfect.form', 'come', ['have come', 'came'], 'এখনও আছে, তাই have come; শুধু অতীত ধরলে came-ও চলে।'),
      gap('cond2.mixed', 'not be', ['would not be'], 'দেখা না হলে আজ এত সবুজ হতো না: today আছে, তাই would not be।'),
    ],
    end: { bn: 'এখন গ্রামের লোকেরা কী ভাবে, আর তুমি নিজে কী করতে চাও? দুটো বাক্য লেখো।', model: 'The villagers are proud of their trees. I want to plant one tree every year.' },
  },
];

const pad = (n) => String(n + 1).padStart(2, '0');
/** The sentence of a text that holds gap n, with ___ and the hint, for the question and the mistake notebook. */
function sentenceOf(text, n) {
  const parts = text.match(/[^.!?]+[.!?]+["”]*\s*/g) || [text];
  const s = parts.find((x) => x.includes(`{${n}}`)) || text;
  return s.trim().replace(/\{(\d+)\}/g, (m, k) => (Number(k) === n ? '___' : '…'));
}

const STORIES = Object.freeze([...LIST, ...MORE].map((s, i) => ({
  id: `G-S${pad(i)}`,
  level: s.level,
  after: s.after,
  title: s.title,
  text: s.text,
  items: [
    ...s.gaps.map((g, k) => ({
      id: `G-S${pad(i)}-${k + 1}`,
      type: 'gap',
      difficulty: s.level,
      concept: g.concept,
      prompt: { en: sentenceOf(s.text, k + 1), bn: `${'১২৩৪৫৬৭৮৯'[k]} নম্বর ফাঁকা: ${/[\u0980-\u09FF]/.test(g.hint) ? `"${g.hint}" বোঝানো শব্দ` : ['preposition', 'conjunction', 'article'].includes(g.hint) ? `ঠিক ${g.hint}` : `(${g.hint})-এর ঠিক রূপ`} লেখো।` },
      accept: g.accept,
      explain: { bn: g.why },
    })),
    { id: `G-S${pad(i)}-${s.gaps.length + 1}`, type: 'free', difficulty: s.level, concept: 'tense.consistency', prompt: { bn: s.end.bn }, accept: [s.end.model], explain: { bn: 'এটা একটা নমুনা। তোমার শেষটা অন্যরকম হতেই পারে।' } },
  ],
})));

module.exports = { STORIES };
