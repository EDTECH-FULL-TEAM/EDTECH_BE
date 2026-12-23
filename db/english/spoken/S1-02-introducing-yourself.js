'use strict';

/** S1-02 Introducing yourself. Format: db/english/spoken.js. */
module.exports = {
  id: 'S1-02',
  level: 'S1',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Introducing yourself', bn: 'নিজের পরিচয় দেওয়া' },
  minutes: 15,
  goal_bn: 'নাম, কোথা থেকে এসেছ, কী পড়ো বা কী করো, শখ কী — এগুলো ছোট ছোট সঠিক বাক্যে বলতে শিখবে।',
  situation_bn: 'কোচিং সেন্টারে প্রথম দিন। পাশের নতুন বন্ধুর সঙ্গে আলাপ।',
  speakers: {
    A: { name: 'Arjun', role_bn: 'নতুন ছাত্র' },
    B: { name: 'Priya', role_bn: 'পাশে বসা ছাত্রী' },
  },
  dialogue: [
    { speaker: 'A', en: 'Hello! I\'m Arjun. What\'s your name?', bn: 'হ্যালো! আমি অর্জুন। তোমার নাম কী?' },
    { speaker: 'B', en: 'Hi, Arjun. My name is Priya. Nice to meet you.', bn: 'হাই অর্জুন। আমার নাম প্রিয়া। আলাপ করে ভালো লাগল।' },
    { speaker: 'A', en: 'Nice to meet you too. Where are you from?', bn: 'আমারও ভালো লাগল। তুমি কোথা থেকে এসেছ?' },
    { speaker: 'B', en: 'I\'m from Bardhaman. And you?', bn: 'আমি বর্ধমান থেকে। আর তুমি?' },
    { speaker: 'A', en: 'I\'m from Malda. I live in a hostel here.', bn: 'আমি মালদা থেকে। এখানে একটা হোস্টেলে থাকি।' },
    { speaker: 'B', en: 'What do you do?', bn: 'তুমি কী করো?' },
    { speaker: 'A', en: 'I\'m a BA student. I\'m preparing for the WBCS exam.', bn: 'আমি বি.এ.-র ছাত্র। ডব্লিউবিসিএস পরীক্ষার প্রস্তুতি নিচ্ছি।' },
    { speaker: 'B', en: 'Me too! What do you like to do in your free time?', bn: 'আমিও! অবসরে কী করতে ভালোবাসো?' },
    { speaker: 'A', en: 'I like reading and playing football.', bn: 'বই পড়তে আর ফুটবল খেলতে ভালোবাসি।' },
  ],
  expressions: [
    { en: 'My name is … / I\'m …', bn: 'আমার নাম … / আমি …', use_bn: 'নিজের নাম বলতে। "Myself …" বলবে না।' },
    { en: 'I\'m from …', bn: 'আমি … থেকে এসেছি', use_bn: 'কোন জেলা বা শহর থেকে এসেছ বলতে।' },
    { en: 'I live in …', bn: 'আমি … থাকি', use_bn: 'এখন কোথায় থাকো বলতে।' },
    { en: 'I\'m a … student.', bn: 'আমি … এর ছাত্র / ছাত্রী।', use_bn: 'কী পড়ো বলতে (a BA student, a Class 12 student)।' },
    { en: 'I\'m preparing for …', bn: 'আমি … এর প্রস্তুতি নিচ্ছি।', use_bn: 'কোন পরীক্ষার জন্য পড়ছ বলতে।' },
    { en: 'I like … -ing', bn: 'আমি … করতে ভালোবাসি।', use_bn: 'শখের কথা বলতে: I like reading, I like singing।' },
    { en: 'What about you? / And you?', bn: 'তোমার কী খবর? / আর তুমি?', use_bn: 'একই প্রশ্ন উল্টে জিজ্ঞেস করতে।' },
  ],
  vocabulary: [
    { en: 'introduce', bn: 'পরিচয় করানো', example: 'Let me introduce myself.' },
    { en: 'hostel', bn: 'ছাত্রাবাস', example: 'I live in a hostel.' },
    { en: 'prepare', bn: 'প্রস্তুতি নেওয়া', example: 'I am preparing for an exam.' },
    { en: 'free time', bn: 'অবসর', example: 'I read in my free time.' },
    { en: 'hobby', bn: 'শখ', example: 'My hobby is drawing.' },
    { en: 'district', bn: 'জেলা', example: 'Malda is a district in West Bengal.' },
  ],
  pronunciation: [
    { en: 'name', say_bn: 'নেইম্‌', tip_bn: 'মাঝে "এই" — "নেম" নয়।' },
    { en: 'hobby', say_bn: 'হবি', tip_bn: 'প্রথম অক্ষরে জোর দাও: HO-bby।' },
    { en: 'prepare', say_bn: 'প্রিপেয়ার্‌', tip_bn: 'জোর দ্বিতীয় অংশে: pre-PARE।' },
  ],
  mistakes: [
    { wrong: 'Myself Arjun.', right: 'I\'m Arjun. / My name is Arjun.', why_bn: '"Myself Arjun" ইংরেজিতে ঠিক নয় — I\'m Arjun বা My name is Arjun বলো।' },
    { wrong: 'I am from Malda district and I am live in hostel.', right: 'I\'m from Malda, and I live in a hostel.', why_bn: 'live নিজেই verb — এর আগে am বসে না; hostel-এর আগে a লাগবে।' },
    { wrong: 'My hobby is read books.', right: 'My hobby is reading books.', why_bn: 'is-এর পরে কাজের নাম -ing রূপে: reading, singing।' },
    { wrong: 'I am a BA.', right: 'I\'m a BA student.', why_bn: 'BA একটি ডিগ্রি — নিজেকে বোঝাতে a BA student।' },
  ],
  speak: [
    { en: 'My name is Arjun.', bn: 'আমার নাম অর্জুন।' },
    { en: 'I\'m from Malda.', bn: 'আমি মালদা থেকে।' },
    { en: 'I live in a hostel.', bn: 'আমি একটা হোস্টেলে থাকি।' },
    { en: 'I\'m preparing for the WBCS exam.', bn: 'আমি ডব্লিউবিসিএস পরীক্ষার প্রস্তুতি নিচ্ছি।' },
    { en: 'I like reading and playing football.', bn: 'আমি বই পড়তে আর ফুটবল খেলতে ভালোবাসি।' },
    { en: 'What about you?', bn: 'তোমার কী খবর?' },
  ],
  roleplay: {
    setting_bn: 'একটি অনলাইন ক্লাসে শিক্ষক সবাইকে নিজের পরিচয় দিতে বলছেন।',
    you_bn: 'তুমি — নতুন ছাত্র / ছাত্রী',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Welcome! Please introduce yourself. What\'s your name?', bn: 'স্বাগত! নিজের পরিচয় দাও। তোমার নাম কী?' },
        options: [
          { en: 'My name is Sumit.', ok: true, next: 'r2' },
          { en: 'Myself Sumit.', ok: false, why_bn: '"Myself Sumit" ভুল — My name is Sumit বা I\'m Sumit বলো।' },
        ],
      },
      r2: {
        say: { en: 'Nice to meet you, Sumit. Where are you from?', bn: 'আলাপ করে ভালো লাগল, সুমিত। কোথা থেকে এসেছ?' },
        options: [
          { en: 'I\'m from Nadia.', ok: true, next: 'r3' },
          { en: 'I am belong to Nadia.', ok: false, why_bn: 'belong নিজেই verb — "I am belong" ভুল। সহজে বলো: I\'m from Nadia।' },
          { en: 'Nadia from I am.', ok: false, why_bn: 'ইংরেজিতে ক্রম: I\'m from Nadia — কর্তা আগে।' },
        ],
      },
      r3: {
        say: { en: 'What do you do?', bn: 'তুমি কী করো?' },
        options: [
          { en: 'I\'m a student. I\'m preparing for the Police SI exam.', ok: true, next: 'r4' },
          { en: 'I am do study.', ok: false, why_bn: '"I am do study" ভুল — I\'m a student বা I study বলো।' },
        ],
      },
      r4: {
        say: { en: 'Great! What are your hobbies?', bn: 'দারুণ! তোমার শখ কী?' },
        options: [
          { en: 'I like singing and cricket.', ok: true, next: 'r5' },
          { en: 'My hobby is sing.', ok: false, why_bn: 'is-এর পরে -ing লাগবে: My hobby is singing।' },
        ],
      },
      r5: { say: { en: 'Thank you, Sumit. Welcome to the class!', bn: 'ধন্যবাদ সুমিত। ক্লাসে স্বাগত!' }, end: true },
    },
  },
  practice: [
    { id: 'S1-02-t01', prompt_bn: 'বলো তোমার নাম রাহুল।', accept: ['My name is Rahul.', 'I\'m Rahul.', 'I am Rahul.'] },
    { id: 'S1-02-t02', prompt_bn: 'বলো তুমি হুগলি থেকে এসেছ।', accept: ['I\'m from Hooghly.', 'I am from Hooghly.', 'I come from Hooghly.'] },
    { id: 'S1-02-t03', prompt_bn: 'বলো তুমি কলকাতায় থাকো।', accept: ['I live in Kolkata.', 'I stay in Kolkata.'] },
    { id: 'S1-02-t04', prompt_bn: 'বলো তুমি বই পড়তে ভালোবাসো।', accept: ['I like reading books.', 'I like reading.', 'I love reading.', 'I love reading books.', 'I like to read books.', 'I like to read.'] },
    { id: 'S1-02-t05', prompt_bn: 'নিজের কথা বলার পরে অন্যজনকে একই প্রশ্ন উল্টে জিজ্ঞেস করো (দুটি শব্দে)।', accept: ['And you?', 'What about you?', 'How about you?'] },
  ],
};
