'use strict';

/** S1-04 Answering simple questions. Format: db/english/spoken.js. */
module.exports = {
  id: 'S1-04',
  level: 'S1',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Answering simple questions', bn: 'সহজ প্রশ্নের উত্তর দেওয়া' },
  minutes: 15,
  goal_bn: 'শুধু "yes / no" নয় — ছোট কিন্তু পুরো বাক্যে উত্তর দিতে, আর না বুঝলে আবার জিজ্ঞেস করতে শিখবে।',
  situation_bn: 'নতুন প্রতিবেশী কাকু রাস্তায় দেখা হয়ে নানা প্রশ্ন করছেন।',
  speakers: {
    A: { name: 'Mr Roy', role_bn: 'নতুন প্রতিবেশী' },
    B: { name: 'Sneha', role_bn: 'কলেজের ছাত্রী' },
  },
  dialogue: [
    { speaker: 'A', en: 'Do you live in this building?', bn: 'তুমি কি এই বাড়িতে থাকো?' },
    { speaker: 'B', en: 'Yes, I do. I live on the third floor.', bn: 'হ্যাঁ, থাকি। তিনতলায়।' },
    { speaker: 'A', en: 'Are you a student?', bn: 'তুমি কি ছাত্রী?' },
    { speaker: 'B', en: 'Yes, I am. I study at Bethune College.', bn: 'হ্যাঁ। বেথুন কলেজে পড়ি।' },
    { speaker: 'A', en: 'How do you go to college?', bn: 'কলেজে কীভাবে যাও?' },
    { speaker: 'B', en: 'I usually take the metro.', bn: 'সাধারণত মেট্রোয় যাই।' },
    { speaker: 'A', en: 'Is it far from here?', bn: 'এখান থেকে কি দূরে?' },
    { speaker: 'B', en: 'No, it isn\'t. It takes about twenty minutes.', bn: 'না, দূরে নয়। কুড়ি মিনিটের মতো লাগে।' },
    { speaker: 'A', en: 'Sorry, how long?', bn: 'মাফ কোরো, কতক্ষণ বললে?' },
    { speaker: 'B', en: 'About twenty minutes.', bn: 'প্রায় কুড়ি মিনিট।' },
  ],
  expressions: [
    { en: 'Yes, I do. / No, I don\'t.', bn: 'হ্যাঁ। / না।', use_bn: 'Do you …? প্রশ্নের ছোট উত্তর — প্রশ্নের do-টাই ফিরিয়ে দাও।' },
    { en: 'Yes, I am. / No, I\'m not.', bn: 'হ্যাঁ। / না।', use_bn: 'Are you …? প্রশ্নের ছোট উত্তর।' },
    { en: 'Yes, it is. / No, it isn\'t.', bn: 'হ্যাঁ। / না।', use_bn: 'Is it …? প্রশ্নের ছোট উত্তর।' },
    { en: 'I usually …', bn: 'আমি সাধারণত …', use_bn: 'রোজকার অভ্যাসের কথা বলতে।' },
    { en: 'It takes about …', bn: 'প্রায় … লাগে।', use_bn: 'সময় কত লাগে বলতে।' },
    { en: 'Sorry, could you say that again?', bn: 'মাফ করবেন, আরেকবার বলবেন?', use_bn: 'না বুঝলে চুপ না থেকে ভদ্রভাবে আবার জিজ্ঞেস করো।' },
    { en: 'I\'m not sure.', bn: 'ঠিক জানি না।', use_bn: 'উত্তর নিশ্চিত না হলে।' },
  ],
  vocabulary: [
    { en: 'building', bn: 'বাড়ি, দালান', example: 'I live in this building.' },
    { en: 'floor', bn: 'তলা', example: 'Our flat is on the third floor.' },
    { en: 'usually', bn: 'সাধারণত', example: 'I usually wake up at six.' },
    { en: 'far', bn: 'দূরে', example: 'The station is not far.' },
    { en: 'about', bn: 'প্রায়', example: 'It costs about fifty rupees.' },
    { en: 'take (a bus / the metro)', bn: '(বাস / মেট্রো) ধরা', example: 'I take a bus to school.' },
  ],
  pronunciation: [
    { en: 'usually', say_bn: 'ইউ-ঝুয়ালি', tip_bn: 'মাঝের s উচ্চারণ নরম "ঝ" — "ইউসুয়ালি" নয়।' },
    { en: 'third', say_bn: 'থার্ড্‌', tip_bn: '"th" জিভ দাঁতের মাঝে — "থার্ড" বলতে গিয়ে "টার্ড" নয়।' },
    { en: 'minutes', say_bn: 'মিনিট্‌স্‌', tip_bn: 'শেষের s স্পষ্ট বলো।' },
  ],
  mistakes: [
    { wrong: 'Yes, I live.', right: 'Yes, I do.', why_bn: 'Do you …? এর ছোট উত্তরে do ফিরিয়ে দাও: Yes, I do।' },
    { wrong: 'No, I am not student.', right: 'No, I\'m not a student.', why_bn: 'student-এর আগে a বসবে।' },
    { wrong: 'What?', right: 'Sorry, could you say that again?', why_bn: 'শুধু "What?" কড়া শোনায় — ভদ্রভাবে আবার বলতে বলো।' },
    { wrong: 'I am usually going by metro.', right: 'I usually go by metro.', why_bn: 'রোজকার অভ্যাসে present indefinite — usually go।' },
  ],
  speak: [
    { en: 'Yes, I do. I live on the third floor.', bn: 'হ্যাঁ, থাকি। তিনতলায়।' },
    { en: 'Yes, I am. I study at a college.', bn: 'হ্যাঁ। একটা কলেজে পড়ি।' },
    { en: 'I usually take the metro.', bn: 'সাধারণত মেট্রোয় যাই।' },
    { en: 'No, it isn\'t far.', bn: 'না, দূরে নয়।' },
    { en: 'It takes about twenty minutes.', bn: 'প্রায় কুড়ি মিনিট লাগে।' },
    { en: 'Sorry, could you say that again?', bn: 'মাফ করবেন, আরেকবার বলবেন?' },
  ],
  roleplay: {
    setting_bn: 'ব্যাংকে অ্যাকাউন্ট খুলতে গেছ। কর্মী তোমাকে প্রশ্ন করছেন।',
    you_bn: 'তুমি — অ্যাকাউন্ট খুলতে আসা গ্রাহক',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Do you have an Aadhaar card?', bn: 'আপনার আধার কার্ড আছে?' },
        options: [
          { en: 'Yes, I do. Here it is.', ok: true, next: 'r2' },
          { en: 'Yes, I have.', ok: false, why_bn: 'Do you have …? এর উত্তরে Yes, I do — "Yes, I have" এখানে স্বাভাবিক নয়।' },
        ],
      },
      r2: {
        say: { en: 'Are you a student?', bn: 'আপনি কি ছাত্র / ছাত্রী?' },
        options: [
          { en: 'Yes, I am.', ok: true, next: 'r3' },
          { en: 'Yes, I do.', ok: false, why_bn: 'Are you …? প্রশ্নের উত্তরে am: Yes, I am।' },
        ],
      },
      r3: {
        say: { en: 'Please fill in this form and sign at the bottom.', bn: 'এই ফর্মটা ভরে নিচে সই করুন।' },
        options: [
          { en: 'Sorry, could you say that again?', ok: true, next: 'r4' },
          { en: 'What?', ok: false, why_bn: 'শুধু "What?" অভদ্র শোনায় — Sorry, could you say that again?' },
        ],
      },
      r4: {
        say: { en: 'Of course. Fill in the form and sign here.', bn: 'নিশ্চয়ই। ফর্মটা ভরুন আর এখানে সই করুন।' },
        options: [
          { en: 'OK, thank you.', ok: true, next: 'r5' },
          { en: 'OK, I am fill.', ok: false, why_bn: '"I am fill" ভুল — সহজে বলো OK, thank you।' },
        ],
      },
      r5: { say: { en: 'You\'re welcome.', bn: 'স্বাগত।' }, end: true },
    },
  },
  practice: [
    { id: 'S1-04-t01', prompt_bn: '"Do you like tea?" — হ্যাঁ-বাচক ছোট উত্তর দাও।', accept: ['Yes, I do.', 'Yes I do'] },
    { id: 'S1-04-t02', prompt_bn: '"Are you from Kolkata?" — না-বাচক ছোট উত্তর দাও।', accept: ['No, I\'m not.', 'No, I am not.'] },
    { id: 'S1-04-t03', prompt_bn: '"Is the shop open?" — হ্যাঁ-বাচক ছোট উত্তর দাও।', accept: ['Yes, it is.', 'Yes it is'] },
    { id: 'S1-04-t04', prompt_bn: 'বলো তুমি সাধারণত বাসে কলেজে যাও।', accept: ['I usually go to college by bus.', 'I usually take a bus to college.', 'I usually take the bus to college.', 'Usually I go to college by bus.'] },
    { id: 'S1-04-t05', prompt_bn: 'কথাটা বুঝতে পারোনি — ভদ্রভাবে আবার বলতে বলো।', accept: ['Sorry, could you say that again?', 'Sorry, could you repeat that?', 'Could you say that again, please?', 'Pardon?', 'Sorry, can you say that again?', 'Could you repeat that, please?'] },
  ],
};
