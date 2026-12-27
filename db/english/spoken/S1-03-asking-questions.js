'use strict';

/** S1-03 Asking basic questions. Format: db/english/spoken.js. */
module.exports = {
  id: 'S1-03',
  level: 'S1',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Asking basic questions', bn: 'সহজ প্রশ্ন করা' },
  minutes: 15,
  goal_bn: 'What, where, when, who, how দিয়ে আর Do / Is / Can দিয়ে সঠিক ক্রমে প্রশ্ন করতে শিখবে।',
  situation_bn: 'লাইব্রেরিতে প্রথম দিন। লাইব্রেরিয়ানকে নানা কিছু জিজ্ঞেস করতে হবে।',
  speakers: {
    A: { name: 'Tania', role_bn: 'ছাত্রী' },
    B: { name: 'Mr Das', role_bn: 'লাইব্রেরিয়ান' },
  },
  dialogue: [
    { speaker: 'A', en: 'Excuse me, sir. Can I ask you something?', bn: 'মাফ করবেন স্যার, একটা কথা জিজ্ঞেস করতে পারি?' },
    { speaker: 'B', en: 'Of course. What do you need?', bn: 'নিশ্চয়ই। কী দরকার?' },
    { speaker: 'A', en: 'Where are the history books?', bn: 'ইতিহাসের বইগুলো কোথায়?' },
    { speaker: 'B', en: 'They are on the second shelf, near the window.', bn: 'ওগুলো জানলার কাছে দ্বিতীয় তাকে আছে।' },
    { speaker: 'A', en: 'When does the library close?', bn: 'লাইব্রেরি কখন বন্ধ হয়?' },
    { speaker: 'B', en: 'It closes at six o\'clock.', bn: 'ছ\'টায় বন্ধ হয়।' },
    { speaker: 'A', en: 'Do I need a card to borrow books?', bn: 'বই নিতে কি কার্ড লাগবে?' },
    { speaker: 'B', en: 'Yes, you do. Bring a photo tomorrow.', bn: 'হ্যাঁ, লাগবে। কাল একটা ছবি নিয়ে এসো।' },
    { speaker: 'A', en: 'How many books can I take at a time?', bn: 'একবারে ক\'টা বই নিতে পারব?' },
    { speaker: 'B', en: 'Two books for two weeks.', bn: 'দু\'সপ্তাহের জন্য দুটো বই।' },
  ],
  expressions: [
    { en: 'Can I ask you something?', bn: 'একটা কথা জিজ্ঞেস করতে পারি?', use_bn: 'অচেনা কাউকে প্রশ্ন শুরু করার ভদ্র উপায়।' },
    { en: 'Where is / are …?', bn: '… কোথায়?', use_bn: 'জায়গা জানতে। একটা জিনিস হলে is, অনেক হলে are।' },
    { en: 'When does … ?', bn: '… কখন হয়?', use_bn: 'সময় জানতে: When does the class start?' },
    { en: 'Do I need … ?', bn: 'আমার কি … লাগবে?', use_bn: 'হ্যাঁ / না প্রশ্ন — Do দিয়ে শুরু।' },
    { en: 'How many … ? / How much … ?', bn: 'কতগুলো … ? / কতটা … ?', use_bn: 'গোনা যায় এমন জিনিসে many, না গোনা গেলে much।' },
    { en: 'Who is … ?', bn: '… কে?', use_bn: 'মানুষের কথা জানতে।' },
    { en: 'Could you tell me … ?', bn: 'আমাকে কি বলতে পারবেন … ?', use_bn: 'আরও ভদ্রভাবে জিজ্ঞেস করতে।' },
  ],
  vocabulary: [
    { en: 'shelf', bn: 'তাক', example: 'The books are on the shelf.' },
    { en: 'borrow', bn: 'ধার নেওয়া', example: 'Can I borrow your pen?' },
    { en: 'close', bn: 'বন্ধ হওয়া', example: 'The shop closes at nine.' },
    { en: 'need', bn: 'দরকার হওয়া', example: 'I need a new notebook.' },
    { en: 'at a time', bn: 'একবারে', example: 'Take one at a time.' },
    { en: 'tomorrow', bn: 'আগামীকাল', example: 'See you tomorrow.' },
  ],
  pronunciation: [
    { en: 'where', say_bn: 'ওয়েয়ার্‌', tip_bn: '"হোয়্যার" নয় — শুরুতে h উচ্চারণ হয় না।' },
    { en: 'library', say_bn: 'লাইব্রেরি', tip_bn: 'জোর প্রথম অংশে: LI-brary; "লাইবেরি" নয়, r উচ্চারণ করো।' },
    { en: 'question', say_bn: 'কোয়েশ্‌চন্‌', tip_bn: 'শুরুতে "কোয়ে", মাঝে "শ্চ" — জোর প্রথম অংশে: QUES-tion।' },
  ],
  mistakes: [
    { wrong: 'Where the history books are?', right: 'Where are the history books?', why_bn: 'প্রশ্নে are / is আগে বসে, তারপর কর্তা।' },
    { wrong: 'When the library closes?', right: 'When does the library close?', why_bn: 'সাধারণ verb-এর প্রশ্নে do / does লাগে, আর তার পরে verb-এর মূল রূপ।' },
    { wrong: 'Does she likes tea?', right: 'Does she like tea?', why_bn: 'does বসলে তার পরের verb-এ আর s বসে না — like।' },
    { wrong: 'How many money?', right: 'How much money?', why_bn: 'money গোনা যায় না — তাই much।' },
  ],
  speak: [
    { en: 'Can I ask you something?', bn: 'একটা কথা জিজ্ঞেস করতে পারি?' },
    { en: 'Where are the history books?', bn: 'ইতিহাসের বইগুলো কোথায়?' },
    { en: 'When does the library close?', bn: 'লাইব্রেরি কখন বন্ধ হয়?' },
    { en: 'Do I need a card?', bn: 'আমার কি কার্ড লাগবে?' },
    { en: 'How many books can I take?', bn: 'ক\'টা বই নিতে পারি?' },
    { en: 'Could you tell me the time, please?', bn: 'একটু সময়টা বলবেন?' },
  ],
  roleplay: {
    setting_bn: 'তুমি নতুন একটা কোচিং সেন্টারে ভর্তি হতে এসেছ। অফিসের দিদিকে প্রশ্ন করো।',
    you_bn: 'তুমি — ভর্তি হতে আসা ছাত্র / ছাত্রী',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Hello. How can I help you?', bn: 'নমস্কার। কী সাহায্য করতে পারি?' },
        options: [
          { en: 'When does the new batch start?', ok: true, next: 'r2' },
          { en: 'When the new batch starts?', ok: false, why_bn: 'প্রশ্নে does লাগবে: When does the new batch start?' },
        ],
      },
      r2: {
        say: { en: 'It starts on Monday.', bn: 'সোমবার শুরু হবে।' },
        options: [
          { en: 'How much is the fee?', ok: true, next: 'r3' },
          { en: 'How many is the fee?', ok: false, why_bn: 'টাকার পরিমাণ জানতে How much।' },
        ],
      },
      r3: {
        say: { en: 'It is two thousand rupees a month.', bn: 'মাসে দু\'হাজার টাকা।' },
        options: [
          { en: 'Do you have a weekend batch?', ok: true, next: 'r4' },
          { en: 'You have a weekend batch?', ok: false, why_bn: 'হ্যাঁ / না প্রশ্নে শুরুতে Do: Do you have …?' },
        ],
      },
      r4: { say: { en: 'Yes, we do. It is on Saturday and Sunday.', bn: 'হ্যাঁ, আছে। শনি আর রবিবার।' }, end: true },
    },
  },
  practice: [
    { id: 'S1-03-t01', prompt_bn: 'জিজ্ঞেস করো স্টেশনটা কোথায়।', accept: ['Where is the station?', 'Where\'s the station?', 'Where is the railway station?'] },
    { id: 'S1-03-t02', prompt_bn: 'জিজ্ঞেস করো ক্লাস কখন শুরু হয়।', accept: ['When does the class start?', 'What time does the class start?', 'When does the class begin?'] },
    { id: 'S1-03-t03', prompt_bn: 'বন্ধুকে জিজ্ঞেস করো: "তুমি কি চা খাও?"', accept: ['Do you drink tea?', 'Do you take tea?', 'Do you have tea?'] },
    { id: 'S1-03-t04', prompt_bn: 'জিজ্ঞেস করো বইটার দাম কত।', accept: ['How much is this book?', 'How much does this book cost?', 'What is the price of this book?', 'How much is the book?'] },
    { id: 'S1-03-t05', prompt_bn: 'জিজ্ঞেস করো ওই লোকটি কে।', accept: ['Who is that man?', 'Who is he?', 'Who\'s that man?'] },
  ],
};
