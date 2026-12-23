'use strict';

const { SPOKEN_MODULES } = require('../spoken');

function expressionUse(phrase) {
  const text = phrase.toLowerCase().trim();
  if (/^(could you tell me|can you tell me|do you know)\b/.test(text)) return 'ভদ্রভাবে কোনো তথ্য বা পথ জানতে।';
  if (/^(excuse me|sorry to bother you)\b/.test(text)) return 'কথা শুরু করার আগে কারও মনোযোগ ভদ্রভাবে পেতে।';
  if (/^(could you|would you mind)\b/.test(text)) return 'কারও কাছে ভদ্রভাবে সাহায্য বা কাজ চাইতে।';
  if (/^(could i|may i|can i)\b/.test(text)) return 'অনুমতি চাইতে বা কোনো কাজ করা যাবে কি না জানতে।';
  if (/^(would you like|do you want)\b/.test(text)) return 'কাউকে কিছু দিতে চাওয়া বা তার পছন্দ জানতে।';
  if (/^(do you have|is there|are there)\b/.test(text)) return 'কোনো জিনিস, পরিষেবা বা জায়গা আছে কি না জানতে।';
  if (/^(how much|how far|how long|how many|how often|where|when|what|which|why)\b/.test(text)) return 'দাম, দূরত্ব, সময় বা নির্দিষ্ট তথ্য জানতে।';
  if (/^(should i|do i|is it)\b/.test(text)) return 'পরের কাজ বা কোনো তথ্য ঠিক কি না নিশ্চিত হতে।';
  if (/^(will i|will it)\b/.test(text)) return 'এরপর কী দেখতে বা ঘটতে পারে তা জানতে।';
  if (/^let me\b/.test(text)) return 'একটু সময় নিয়ে দেখা, ভাবা বা যাচাই করার কথা জানাতে।';
  if (/^(i would like|i'd like|i want|i need)\b/.test(text)) return 'নিজের পছন্দ, চাহিদা বা অনুরোধ জানাতে।';
  if (/^(i will|i'll)\b/.test(text)) return 'ভবিষ্যতে কী করবে তা জানাতে বা সিদ্ধান্ত বলতে।';
  if (/^(thank|thanks|i appreciate|you are welcome)\b/.test(text)) return 'সাহায্য, সময় বা তথ্যের জন্য কৃতজ্ঞতা জানাতে।';
  if (/^(for example|for instance)\b/.test(text)) return 'কোনো বক্তব্যের সঙ্গে উদাহরণ যোগ করতে।';
  if (/^(let us|let's|we could|perhaps|one practical step|i would suggest)\b/.test(text)) return 'পরিকল্পনা বা বিকল্প প্রস্তাব করতে।';
  if (/^(in my|i think|i agree|i see|i am not sure|my view)\b/.test(text)) return 'নিজের মত, সম্মতি বা দ্বিধা ভদ্রভাবে জানাতে।';
  if (/^(yes|no|exactly|that is|not really|of course|certainly)\b/.test(text)) return 'অন্যজনের কথায় স্বাভাবিকভাবে সাড়া দিতে।';
  if (/^(first|then|after|finally|to summarise|to summarize|in summary)\b/.test(text)) return 'ঘটনার ধাপ বা আলোচনার সারাংশ গুছিয়ে বলতে।';
  if (/^(i am sorry|i'm sorry|sorry)\b/.test(text)) return 'ভুল বা অসুবিধার জন্য দুঃখ প্রকাশ করতে।';
  return 'এই পরিস্থিতিতে নিজের কাজ, অভিজ্ঞতা বা প্রয়োজন স্পষ্ট করে জানাতে।';
}

function createBookModule({
  id, titleBn, minutes, goal, situation, speakers, dialogue, vocabulary, mistakes, roleplay, practice,
}) {
  const toc = SPOKEN_MODULES.find((item) => item.id === id);
  if (!toc) throw new Error(`Unknown spoken module: ${id}`);

  const nodes = {};
  roleplay.forEach(([en, bn, right, wrong, why], index) => {
    const nodeId = `r${index + 1}`;
    const next = `r${index + 2}`;
    nodes[nodeId] = {
      say: { en, bn },
      options: [
        { en: right, ok: true, next },
        { en: wrong, ok: false, why_bn: why },
      ],
    };
  });
  nodes[`r${roleplay.length + 1}`] = {
    say: { en: 'That sounds good. Thank you for your help.', bn: 'বেশ, ভালো কথা। সাহায্যের জন্য ধন্যবাদ।' },
    end: true,
  };

  return {
    id,
    level: toc.level,
    status: 'PUBLISHED',
    review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
    title: { en: toc.title.en, bn: titleBn },
    minutes,
    goal_bn: goal,
    situation_bn: situation,
    speakers,
    dialogue: dialogue.map(([speaker, en, bn]) => ({ speaker, en, bn })),
    expressions: dialogue.slice(0, 10).map(([, en, bn]) => ({ en, bn, use_bn: expressionUse(en) })),
    vocabulary: vocabulary.map(([en, bn, example]) => ({ en, bn, example })),
    pronunciation: vocabulary.slice(0, 4).map(([en, , , say_bn, tip_bn]) => ({ en, say_bn, tip_bn })),
    mistakes: mistakes.map(([wrong, right, why_bn]) => ({ wrong, right, why_bn })),
    speak: dialogue.filter(([speaker]) => speaker === 'A').slice(0, 8).map(([, en, bn]) => ({ en, bn })),
    roleplay: {
      setting_bn: situation,
      you_bn: speakers.A.role_bn,
      start: 'r1',
      nodes,
    },
    practice: practice.map(([prompt_bn, accept], index) => ({
      id: `${id}-t${String(index + 1).padStart(2, '0')}`,
      prompt_bn,
      accept,
    })),
  };
}

module.exports = { createBookModule };
