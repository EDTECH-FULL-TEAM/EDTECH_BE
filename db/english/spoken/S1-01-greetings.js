'use strict';

/** S1-01 Greetings and goodbyes. Format: db/english/spoken.js. */
module.exports = {
  id: 'S1-01',
  level: 'S1',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Greetings and goodbyes', bn: 'শুভেচ্ছা ও বিদায়' },
  minutes: 15,
  goal_bn: 'দিনের সময় বুঝে শুভেচ্ছা জানাতে, "কেমন আছ" জিজ্ঞেস করতে ও উত্তর দিতে, আর ভদ্রভাবে বিদায় নিতে শিখবে।',
  situation_bn: 'সকালে কলেজে ঢুকে স্যারের সঙ্গে দেখা, তারপর পুরোনো বন্ধুর সঙ্গে দেখা — দুজনের সঙ্গে দুরকম ভাষা।',
  speakers: {
    A: { name: 'Riya', role_bn: 'কলেজের ছাত্রী' },
    B: { name: 'Mr Sen', role_bn: 'কলেজের শিক্ষক' },
  },
  dialogue: [
    { speaker: 'A', en: 'Good morning, sir.', bn: 'সুপ্রভাত, স্যার।' },
    { speaker: 'B', en: 'Good morning, Riya. How are you?', bn: 'সুপ্রভাত, রিয়া। কেমন আছ?' },
    { speaker: 'A', en: 'I\'m fine, thank you. How are you, sir?', bn: 'ভালো আছি, ধন্যবাদ। আপনি কেমন আছেন, স্যার?' },
    { speaker: 'B', en: 'I\'m very well, thanks. Are you ready for the test?', bn: 'খুব ভালো আছি, ধন্যবাদ। পরীক্ষার জন্য তৈরি তো?' },
    { speaker: 'A', en: 'Yes, sir. I studied last night.', bn: 'হ্যাঁ স্যার, কাল রাতে পড়েছি।' },
    { speaker: 'B', en: 'Good. All the best!', bn: 'বেশ। শুভেচ্ছা রইল!' },
    { speaker: 'A', en: 'Thank you, sir. Have a nice day.', bn: 'ধন্যবাদ স্যার। আপনার দিনটা ভালো কাটুক।' },
    { speaker: 'B', en: 'You too. See you in class.', bn: 'তোমারও। ক্লাসে দেখা হবে।' },
  ],
  expressions: [
    { en: 'Good morning / Good afternoon / Good evening', bn: 'সুপ্রভাত / শুভ অপরাহ্ন / শুভ সন্ধ্যা', use_bn: 'দুপুর ১২টা পর্যন্ত morning, বিকেল পর্যন্ত afternoon, সন্ধ্যার পরে evening — দেখা হলে বলো।' },
    { en: 'Good night', bn: 'শুভ রাত্রি', use_bn: 'শুধু রাতে বিদায় নেওয়ার সময় বা ঘুমোতে যাওয়ার আগে — দেখা হলে নয়।' },
    { en: 'How are you?', bn: 'কেমন আছ / আছেন?', use_bn: 'দেখা হলে খোঁজ নিতে। উত্তর দিয়ে উল্টে জিজ্ঞেস করাই ভদ্রতা।' },
    { en: 'I\'m fine, thank you. And you?', bn: 'ভালো আছি, ধন্যবাদ। তুমি?', use_bn: '"কেমন আছ"-র সবচেয়ে সহজ উত্তর।' },
    { en: 'Nice to meet you.', bn: 'আলাপ করে ভালো লাগল।', use_bn: 'প্রথমবার কারও সঙ্গে পরিচয় হলে।' },
    { en: 'See you later / See you tomorrow.', bn: 'পরে দেখা হবে / কাল দেখা হবে।', use_bn: 'বিদায় নেওয়ার সময়, যখন আবার দেখা হবে।' },
    { en: 'Take care.', bn: 'ভালো থেকো।', use_bn: 'বন্ধু বা পরিচিতকে বিদায় বলার সময়।' },
  ],
  vocabulary: [
    { en: 'greet', bn: 'শুভেচ্ছা জানানো', example: 'Always greet your teachers.' },
    { en: 'morning', bn: 'সকাল', example: 'I study in the morning.' },
    { en: 'afternoon', bn: 'দুপুর থেকে বিকেল', example: 'The class is in the afternoon.' },
    { en: 'evening', bn: 'সন্ধ্যা', example: 'We play in the evening.' },
    { en: 'ready', bn: 'তৈরি', example: 'Are you ready?' },
    { en: 'nice', bn: 'ভালো, সুন্দর', example: 'Have a nice day.' },
  ],
  pronunciation: [
    { en: 'morning', say_bn: 'মর্‌নিং', tip_bn: 'শেষের "ng" নাক দিয়ে — "মর্নিন্‌গ" নয়।' },
    { en: 'evening', say_bn: 'ঈভ্‌নিং', tip_bn: 'প্রথম অংশ লম্বা "ঈ", মাঝের e প্রায় শোনা যায় না।' },
    { en: 'thank you', say_bn: 'থ্যাংক্‌ ইউ', tip_bn: '"th" বলতে জিভের ডগা দাঁতের মাঝে হালকা রাখো — "ট্যাংক" নয়।' },
  ],
  mistakes: [
    { wrong: 'Good night, sir. (on meeting someone in the evening)', right: 'Good evening, sir.', why_bn: 'Good night শুধু বিদায়ের সময়; সন্ধ্যায় দেখা হলে Good evening।' },
    { wrong: 'I am fine. (and saying nothing more)', right: 'I\'m fine, thank you. And you?', why_bn: 'শুধু "I am fine" একটু কাটা-কাটা শোনায় — ধন্যবাদ দিয়ে উল্টে জিজ্ঞেস করো।' },
    { wrong: 'How are you sir? I am fine sir.', right: 'How are you, sir? I\'m fine, thank you.', why_bn: 'প্রতিটি বাক্যে sir বলার দরকার নেই — একবারই যথেষ্ট।' },
    { wrong: 'Good morning! (at 4 pm)', right: 'Good afternoon!', why_bn: 'দুপুর ১২টার পরে morning নয়, afternoon।' },
  ],
  speak: [
    { en: 'Good morning, sir.', bn: 'সুপ্রভাত, স্যার।' },
    { en: 'How are you?', bn: 'কেমন আছ?' },
    { en: 'I\'m fine, thank you. And you?', bn: 'ভালো আছি, ধন্যবাদ। তুমি?' },
    { en: 'Nice to meet you.', bn: 'আলাপ করে ভালো লাগল।' },
    { en: 'Have a nice day.', bn: 'দিনটা ভালো কাটুক।' },
    { en: 'See you tomorrow.', bn: 'কাল দেখা হবে।' },
  ],
  roleplay: {
    setting_bn: 'বিকেল চারটে। কলেজের গেটে তোমার বন্ধু অর্জুনের সঙ্গে দেখা।',
    you_bn: 'তুমি — অর্জুনের বন্ধু',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Hi! Good afternoon. How are you?', bn: 'হাই! শুভ অপরাহ্ন। কেমন আছ?' },
        options: [
          { en: 'I\'m fine, thanks. And you?', ok: true, next: 'r2' },
          { en: 'Good night.', ok: false, why_bn: 'Good night শুধু রাতে বিদায়ের সময় — এখন বিকেল, আর তোমাকে প্রশ্ন করা হয়েছে।' },
          { en: 'I am Arjun.', ok: false, why_bn: 'তোমাকে নাম নয়, কেমন আছ জিজ্ঞেস করেছে।' },
        ],
      },
      r2: {
        say: { en: 'I\'m good. Are you going home?', bn: 'ভালো আছি। বাড়ি যাচ্ছ?' },
        options: [
          { en: 'Yes, I\'m going home now.', ok: true, next: 'r3' },
          { en: 'Yes, I going home.', ok: false, why_bn: 'am বাদ পড়েছে — I am going বা I\'m going।' },
        ],
      },
      r3: {
        say: { en: 'OK. See you tomorrow, then.', bn: 'আচ্ছা, তাহলে কাল দেখা হবে।' },
        options: [
          { en: 'See you. Take care!', ok: true, next: 'r4' },
          { en: 'Good morning!', ok: false, why_bn: 'Good morning দেখা হওয়ার সময় সকালে বলে — বিদায়ে নয়।' },
        ],
      },
      r4: { say: { en: 'Bye!', bn: 'টাটা!' }, end: true },
    },
  },
  practice: [
    { id: 'S1-01-t01', prompt_bn: 'সকালে স্কুলে ঢুকে প্রধান শিক্ষককে (পুরুষ) শুভেচ্ছা জানাও।', accept: ['Good morning, sir.', 'Good morning sir'] },
    { id: 'S1-01-t02', prompt_bn: 'বন্ধুকে জিজ্ঞেস করো সে কেমন আছে।', accept: ['How are you?', 'How are you doing?', 'How\'s it going?'] },
    { id: 'S1-01-t03', prompt_bn: '"কেমন আছ" — এর উত্তর দাও আর উল্টে জিজ্ঞেস করো।', accept: ['I\'m fine, thank you. And you?', 'I am fine, thank you. And you?', 'I\'m fine, thanks. And you?', 'I\'m good, thank you. How are you?', 'I am fine, thank you. How are you?'] },
    { id: 'S1-01-t04', prompt_bn: 'সন্ধ্যায় এক পরিচিত কাকিমার সঙ্গে দেখা হলো — শুভেচ্ছা জানাও।', accept: ['Good evening, aunty.', 'Good evening.', 'Good evening, madam.'] },
    { id: 'S1-01-t05', prompt_bn: 'নতুন কারও সঙ্গে আলাপ হলো — বলো "আলাপ করে ভালো লাগল"।', accept: ['Nice to meet you.', 'It\'s nice to meet you.', 'Pleased to meet you.', 'Glad to meet you.'] },
  ],
};
