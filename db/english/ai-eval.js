'use strict';

/**
 * Sentence Builder evaluation set (roadmap §10.2, P4-02): 40 sentences of the kind Bengali-medium students write —
 * articles, subject–verb agreement, tense, prepositions, word-for-word translation, paragraphs — plus correct
 * sentences that must NOT be "corrected". Written for this project (not exam questions). Each entry:
 *   { id, mode, text, task?, fixes: [[wrong, right], …] }   — fixes empty = the sentence is already correct.
 * `wrong` is the exact fragment a good checker must flag; `right` is one acceptable replacement (others may be fine).
 * Run: node --env-file=.env scripts/englishAiEval.js   (AI_PROVIDER / GEMINI_MODEL pick what is measured)
 */

const EVAL = [
  // Subject–verb agreement
  { id: 'sva-1', mode: 'sentence', text: 'My father go to office every day.', fixes: [['go', 'goes']] },
  { id: 'sva-2', mode: 'sentence', text: 'She don\'t like fish.', fixes: [['don\'t', 'doesn\'t']] },
  { id: 'sva-3', mode: 'sentence', text: 'Each of the boys have a bicycle.', fixes: [['have', 'has']] },
  { id: 'sva-4', mode: 'sentence', text: 'The list of names are on the table.', fixes: [['are', 'is']] },
  { id: 'sva-5', mode: 'sentence', text: 'They was playing in the field.', fixes: [['was', 'were']] },
  // Tense
  { id: 'tense-1', mode: 'sentence', text: 'I am living in Howrah since 2015.', fixes: [['am living', 'have been living']] },
  { id: 'tense-2', mode: 'sentence', text: 'Yesterday I have gone to the market.', fixes: [['have gone', 'went']] },
  { id: 'tense-3', mode: 'sentence', text: 'Did you finished your homework?', fixes: [['finished', 'finish']] },
  { id: 'tense-4', mode: 'sentence', text: 'If it will rain, we will stay at home.', fixes: [['will rain', 'rains']] },
  { id: 'tense-5', mode: 'sentence', text: 'I am knowing him for ten years.', fixes: [['am knowing', 'have known']] },
  { id: 'tense-6', mode: 'sentence', text: 'When I reached the station, the train already left.', fixes: [['already left', 'had already left']] },
  // Articles
  { id: 'art-1', mode: 'sentence', text: 'He is an university student.', fixes: [['an', 'a']] },
  { id: 'art-2', mode: 'sentence', text: 'I waited for a hour.', fixes: [['a', 'an']] },
  { id: 'art-3', mode: 'sentence', text: 'Sun rises in the east.', fixes: [['Sun', 'The sun']] },
  { id: 'art-4', mode: 'sentence', text: 'She is best student in the class.', fixes: [['best', 'the best']] },
  // Prepositions and fixed phrases
  { id: 'prep-1', mode: 'sentence', text: 'We discussed about the problem.', fixes: [['discussed about', 'discussed']] },
  { id: 'prep-2', mode: 'sentence', text: 'He is married with my cousin.', fixes: [['married with', 'married to']] },
  { id: 'prep-3', mode: 'sentence', text: 'I will meet you in Monday.', fixes: [['in', 'on']] },
  { id: 'prep-4', mode: 'sentence', text: 'She is good in mathematics.', fixes: [['in', 'at']] },
  { id: 'prep-5', mode: 'sentence', text: 'We reached at Kolkata at night.', fixes: [['reached at', 'reached']] },
  // Bengali-English patterns
  { id: 'bn-1', mode: 'sentence', text: 'I am agree with your opinion.', fixes: [['am agree', 'agree']] },
  { id: 'bn-2', mode: 'sentence', text: 'My cousin brother lives in Siliguri.', fixes: [['cousin brother', 'cousin']] },
  { id: 'bn-3', mode: 'sentence', text: 'I don\'t know nothing about it.', fixes: [['nothing', 'anything']] },
  { id: 'bn-4', mode: 'sentence', text: 'He is more taller than me.', fixes: [['more taller', 'taller']] },
  // Translation (word for word)
  { id: 'tr-1', mode: 'translate', task: 'আমি প্রতিদিন সকালে হাঁটতে যাই।', text: 'I every day morning walking go.', fixes: [['every day morning walking go', 'go for a walk every morning']] },
  { id: 'tr-2', mode: 'translate', task: 'তোমার নাম কী?', text: 'Your name is what?', fixes: [['Your name is what', 'What is your name']] },
  { id: 'tr-3', mode: 'translate', task: 'সে আমার চেয়ে লম্বা।', text: 'He is tall than me.', fixes: [['tall', 'taller']] },
  { id: 'tr-4', mode: 'translate', task: 'আমার মাথা ব্যথা করছে।', text: 'My head is paining.', fixes: [['My head is paining', 'I have a headache']] },
  { id: 'tr-5', mode: 'translate', task: 'আমরা দুই বছর ধরে এখানে আছি।', text: 'We are here since two years.', fixes: [['are here since', 'have been here for']] },
  // Paragraph
  {
    id: 'para-1',
    mode: 'paragraph',
    task: 'Write a few lines about your village.',
    text: 'My village name is Rampur. It is situated beside a river. There are many tree in my village. People of my village is very friendly. I love my village very much.',
    fixes: [['My village name', 'The name of my village'], ['tree', 'trees'], ['is very friendly', 'are very friendly']],
  },
  // Already correct: a good checker changes nothing (style notes at most)
  { id: 'ok-1', mode: 'sentence', text: 'I have lived in Kolkata for five years.', fixes: [] },
  { id: 'ok-2', mode: 'sentence', text: 'She doesn\'t eat meat on Tuesdays.', fixes: [] },
  { id: 'ok-3', mode: 'sentence', text: 'An honest man is respected everywhere.', fixes: [] },
  { id: 'ok-4', mode: 'sentence', text: 'Neither the teacher nor the students were present.', fixes: [] },
  { id: 'ok-5', mode: 'sentence', text: 'He read the newspaper before breakfast.', fixes: [] },
  { id: 'ok-6', mode: 'sentence', text: 'Rahul and I are going to the fair.', fixes: [] },
  { id: 'ok-7', mode: 'sentence', text: 'Let it go.', fixes: [] },
  { id: 'ok-8', mode: 'translate', task: 'আমি রোজ সকালে চা খাই।', text: 'I have tea every morning.', fixes: [] },
  { id: 'ok-9', mode: 'translate', task: 'বৃষ্টি হলে আমরা বাড়িতে থাকব।', text: 'If it rains, we will stay at home.', fixes: [] },
  { id: 'ok-10', mode: 'sentence', text: 'Had I known the answer, I would have told you.', fixes: [] },
];

module.exports = { EVAL };
