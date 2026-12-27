'use strict';

/** S2-01 Talking with friends. Format: db/english/spoken.js. */
module.exports = {
  id: 'S2-01',
  level: 'S2',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Talking with friends', bn: 'বন্ধুদের সঙ্গে কথা' },
  minutes: 15,
  goal_bn: 'বন্ধুর খোঁজ নিতে, নিজের দিনের কথা বলতে, একসঙ্গে কোথাও যাওয়ার প্রস্তাব দিতে এবং ভদ্রভাবে রাজি হতে শিখবে।',
  situation_bn: 'ক্লাসের পরে কলেজের গেটে বন্ধুর সঙ্গে দেখা। দুজনেই লাইব্রেরিতে যাবে কি না, তা নিয়ে কথা হচ্ছে।',
  speakers: {
    A: { name: 'Riya', role_bn: 'কলেজের ছাত্রী' },
    B: { name: 'Arjun', role_bn: 'রিয়ার বন্ধু' },
  },
  dialogue: [
    { speaker: 'A', en: 'Hey, Arjun! How\'s it going?', bn: 'এই অর্জুন! কেমন চলছে?' },
    { speaker: 'B', en: 'Pretty good, thanks. How about you?', bn: 'বেশ ভালো, ধন্যবাদ। তোমার কী খবর?' },
    { speaker: 'A', en: 'I\'m a little tired. We had two tests today.', bn: 'আমি একটু ক্লান্ত। আজ আমাদের দুটো পরীক্ষা ছিল।' },
    { speaker: 'B', en: 'That sounds tiring. Did you do well?', bn: 'শুনেই তো ক্লান্তিকর মনে হচ্ছে। পরীক্ষা ভালো হয়েছে?' },
    { speaker: 'A', en: 'I think so. What are you doing after class?', bn: 'মনে হয় ভালোই হয়েছে। ক্লাসের পরে তুমি কী করবে?' },
    { speaker: 'B', en: 'I\'m going to the library. Do you want to come with me?', bn: 'আমি লাইব্রেরিতে যাচ্ছি। তুমি কি আমার সঙ্গে যাবে?' },
    { speaker: 'A', en: 'Sure, I\'d love to. I need to return a book.', bn: 'নিশ্চয়ই, যেতে ভালো লাগবে। আমাকে একটা বই ফেরত দিতে হবে।' },
    { speaker: 'B', en: 'Great! We can grab a snack afterward.', bn: 'দারুণ! তার পরে কিছু হালকা খাবার খেতে পারি।' },
    { speaker: 'A', en: 'Sounds good. Let\'s meet at the gate at four.', bn: 'বেশ। চারটের সময় গেটে দেখা করি।' },
    { speaker: 'B', en: 'See you there!', bn: 'ওখানে দেখা হবে!' },
  ],
  expressions: [
    { en: 'How\'s it going?', bn: 'কেমন চলছে?', use_bn: 'বন্ধুর সঙ্গে দেখা হলে অনানুষ্ঠানিকভাবে খোঁজ নিতে।' },
    { en: 'Pretty good. / Not bad.', bn: 'বেশ ভালো। / মন্দ নয়।', use_bn: 'How are you? বা How\'s it going? শুনলে সহজ উত্তর হিসেবে।' },
    { en: 'How about you? / And you?', bn: 'তোমার কী খবর? / আর তুমি?', use_bn: 'নিজের উত্তর দেওয়ার পরে একই প্রশ্ন বন্ধুকে ফিরিয়ে করতে।' },
    { en: 'What are you up to?', bn: 'কী করছ?', use_bn: 'বন্ধু এখন কী করছে বা কী করার পরিকল্পনা আছে জানতে।' },
    { en: 'Do you want to …?', bn: 'তুমি কি … করতে চাও?', use_bn: 'বন্ধুকে কোনো কাজে যোগ দেওয়ার প্রস্তাব দিতে।' },
    { en: 'Sure, I\'d love to.', bn: 'নিশ্চয়ই, যেতে ভালো লাগবে।', use_bn: 'কোনো প্রস্তাবে উৎসাহ নিয়ে রাজি হতে।' },
    { en: 'I\'m afraid I can\'t.', bn: 'দুঃখিত, আমি পারব না।', use_bn: 'বন্ধুর প্রস্তাবে নরমভাবে না বলতে; চাইলে কারণও যোগ করো।' },
    { en: 'Sounds good.', bn: 'বেশ / ভালো মনে হচ্ছে।', use_bn: 'কোনো পরিকল্পনা বা প্রস্তাব পছন্দ হলে।' },
  ],
  vocabulary: [
    { en: 'tired', bn: 'ক্লান্ত', example: 'I feel tired after class.' },
    { en: 'test', bn: 'পরীক্ষা', example: 'We have a test today.' },
    { en: 'afterward', bn: 'তার পরে', example: 'Let\'s have some tea afterward.' },
    { en: 'library', bn: 'লাইব্রেরি / গ্রন্থাগার', example: 'I study in the library.' },
    { en: 'return', bn: 'ফেরত দেওয়া', example: 'I need to return this book.' },
    { en: 'grab a snack', bn: 'হালকা কিছু খাওয়া', example: 'Let\'s grab a snack after class.' },
  ],
  pronunciation: [
    { en: 'How\'s it going?', say_bn: 'হাউজিট্‌ গো-ইং', tip_bn: 'কথায় how\'s it একসঙ্গে জুড়ে শোনায়; ধীরে বলো: how is it going?' },
    { en: 'library', say_bn: 'লাই-ব্রে-রি', tip_bn: 'তিনটি ছোট অংশে বলো: লাই-ব্রে-রি; মাঝের অংশটি বাদ দিও না।' },
    { en: 'I\'d love to', say_bn: 'আইড্‌ লাভ্‌ টু', tip_bn: 'I\'d-এর শেষে d হালকা; love-এর v স্পষ্ট করে বলো।' },
  ],
  mistakes: [
    { wrong: 'How you are?', right: 'How are you? / How\'s it going?', why_bn: 'প্রশ্নে are কর্তার আগে বসে: How are you? বন্ধুর সঙ্গে How\'s it going? আরও স্বাভাবিক।' },
    { wrong: 'I am go to the library.', right: 'I\'m going to the library.', why_bn: 'এখনকার বা ঠিক করা পরিকল্পনার কথা বলতে am-এর সঙ্গে going বলো; go নয়।' },
    { wrong: 'Let\'s meet on four.', right: 'Let\'s meet at four.', why_bn: 'নির্দিষ্ট সময়ের আগে at বসে: at four, at 5:30।' },
    { wrong: 'Let\'s go to library.', right: 'Let\'s go to the library.', why_bn: 'নির্দিষ্ট জায়গা library-র আগে the বসে।' },
  ],
  speak: [
    { en: 'Hey, how\'s it going?', bn: 'এই, কেমন চলছে?' },
    { en: 'Pretty good, thanks. How about you?', bn: 'বেশ ভালো, ধন্যবাদ। তোমার কী খবর?' },
    { en: 'I\'m a little tired today.', bn: 'আজ আমি একটু ক্লান্ত।' },
    { en: 'What are you doing after class?', bn: 'ক্লাসের পরে তুমি কী করবে?' },
    { en: 'Sure, I\'d love to come with you.', bn: 'নিশ্চয়ই, তোমার সঙ্গে যেতে ভালো লাগবে।' },
    { en: 'Let\'s meet at the gate at four.', bn: 'চারটের সময় গেটে দেখা করি।' },
  ],
  roleplay: {
    setting_bn: 'ক্লাসের পরে কলেজের গেটে বন্ধুর সঙ্গে দেখা। বন্ধু জানতে চাইছে ক্লাসের পরে তুমি কী করবে।',
    you_bn: 'তুমি — বন্ধুর সঙ্গে দেখা করতে এসেছ',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Hey! How\'s it going?', bn: 'এই! কেমন চলছে?' },
        options: [
          { en: 'Pretty good, thanks. How about you?', ok: true, next: 'r2' },
          { en: 'I am go fine.', ok: false, why_bn: 'am-এর পরে go বসে না। How\'s it going? শুনে বলো: Pretty good বা I\'m doing well।' },
        ],
      },
      r2: {
        say: { en: 'I\'m fine. What are you doing after class?', bn: 'আমি ভালো আছি। ক্লাসের পরে তুমি কী করবে?' },
        options: [
          { en: 'I\'m going to the library. Do you want to come?', ok: true, next: 'r3' },
          { en: 'I go library now.', ok: false, why_bn: 'এখনকার পরিকল্পনায় I\'m going to বলো, আর library-র আগে the বসাও।' },
        ],
      },
      r3: {
        say: { en: 'Sure! What time shall we meet?', bn: 'নিশ্চয়ই! কখন দেখা করব?' },
        options: [
          { en: 'Let\'s meet at the gate at four.', ok: true, next: 'r4' },
          { en: 'We meet on four at gate.', ok: false, why_bn: 'সময়ের আগে at, আর নির্দিষ্ট জায়গার আগে the: at four, at the gate।' },
        ],
      },
      r4: {
        say: { en: 'Sounds good. See you then!', bn: 'বেশ। তাহলে দেখা হবে!' },
        options: [
          { en: 'See you there!', ok: true, next: 'r5' },
          { en: 'Good night!', ok: false, why_bn: 'এখন বিদায়ে Good night বলার সময় নয়; See you there বলো।' },
        ],
      },
      r5: { say: { en: 'See you!', bn: 'দেখা হবে!' }, end: true },
    },
  },
  practice: [
    { id: 'S2-01-t01', prompt_bn: 'বন্ধুকে জিজ্ঞেস করো কেমন চলছে।', accept: ['How\'s it going?', 'How is it going?', 'How are you doing?'] },
    { id: 'S2-01-t02', prompt_bn: 'বলো আজ তুমি একটু ক্লান্ত।', accept: ['I\'m a little tired today.', 'I am a little tired today.', 'I feel a little tired today.', 'I\'m feeling a bit tired today.'] },
    { id: 'S2-01-t03', prompt_bn: 'বন্ধুকে জিজ্ঞেস করো সে তোমার সঙ্গে লাইব্রেরিতে যাবে কি না।', accept: ['Do you want to come to the library with me?', 'Would you like to come to the library with me?', 'Do you want to come with me to the library?'] },
    { id: 'S2-01-t04', prompt_bn: 'বন্ধুর প্রস্তাবে রাজি হয়ে বলো যে যেতে তোমার ভালো লাগবে।', accept: ['Sure, I\'d love to.', 'Sure, I would love to.', 'I\'d love to.', 'I would love to.'] },
    { id: 'S2-01-t05', prompt_bn: 'চারটের সময় গেটে দেখা করার প্রস্তাব দাও।', accept: ['Let\'s meet at the gate at four.', 'Let us meet at the gate at four.', 'Let\'s meet at the gate at 4.'] },
  ],
};
