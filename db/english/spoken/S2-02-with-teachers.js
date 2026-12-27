'use strict';

/** S2-02 Talking with teachers. Format: db/english/spoken.js. */
module.exports = {
  id: 'S2-02',
  level: 'S2',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Talking with teachers', bn: 'শিক্ষকের সঙ্গে কথা' },
  minutes: 18,
  goal_bn: 'শিক্ষকের কাছে ভদ্রভাবে প্রশ্ন করতে, না-বোঝা বিষয় আবার বুঝিয়ে দিতে বলতে, উদাহরণ চাইতে এবং ধন্যবাদ জানাতে শিখবে।',
  situation_bn: 'ক্লাসের পরে তুমি শিক্ষিকার কাছে আজকের পাঠের একটি নিয়ম বুঝতে সাহায্য চাইছ।',
  speakers: {
    A: { name: 'Riya', role_bn: 'কলেজের ছাত্রী' },
    B: { name: 'Ms Sen', role_bn: 'ইংরেজির শিক্ষিকা' },
  },
  dialogue: [
    { speaker: 'A', en: 'Good afternoon, ma\'am. May I ask you a question?', bn: 'শুভ অপরাহ্ন, ম্যাডাম। আপনাকে একটা প্রশ্ন করতে পারি?' },
    { speaker: 'B', en: 'Of course, Riya. What would you like to know?', bn: 'অবশ্যই, রিয়া। তুমি কী জানতে চাও?' },
    { speaker: 'A', en: 'I didn\'t understand the last part of today\'s lesson.', bn: 'আজকের পাঠের শেষ অংশটা আমি বুঝতে পারিনি।' },
    { speaker: 'B', en: 'Which part would you like me to explain?', bn: 'কোন অংশটা আমি বুঝিয়ে দেব?' },
    { speaker: 'A', en: 'The difference between "since" and "for". Could you explain it again, please?', bn: '"Since" আর "for"-এর পার্থক্যটা। দয়া করে আরেকবার বুঝিয়ে দেবেন?' },
    { speaker: 'B', en: 'Certainly. Use "since" with a starting point and "for" with a period of time.', bn: 'নিশ্চয়ই। কখন থেকে বোঝালে "since", আর কতক্ষণ ধরে বোঝালে "for" ব্যবহার করো।' },
    { speaker: 'A', en: 'Could you give me one more example, please?', bn: 'দয়া করে আমাকে আরেকটা উদাহরণ দেবেন?' },
    { speaker: 'B', en: 'Of course. "I have studied here since June" and "I have studied here for six months."', bn: 'অবশ্যই। "I have studied here since June" এবং "I have studied here for six months."' },
    { speaker: 'A', en: 'Thank you, ma\'am. That makes it clear.', bn: 'ধন্যবাদ, ম্যাডাম। এবার বিষয়টা পরিষ্কার হলো।' },
    { speaker: 'B', en: 'You\'re welcome. Please ask whenever you need help.', bn: 'ও কিছু না। সাহায্য দরকার হলে যেকোনো সময় প্রশ্ন কোরো।' },
    { speaker: 'A', en: 'I will. Thank you for explaining it so clearly.', bn: 'করব। এত পরিষ্কার করে বুঝিয়ে দেওয়ার জন্য ধন্যবাদ।' },
    { speaker: 'B', en: 'You\'re welcome. See you in the next class.', bn: 'ঠিক আছে। পরের ক্লাসে দেখা হবে।' },
  ],
  expressions: [
    { en: 'May I ask you a question?', bn: 'আপনাকে একটা প্রশ্ন করতে পারি?', use_bn: 'শিক্ষকের সঙ্গে কথা শুরু করতে ভদ্রভাবে অনুমতি চাইলে।' },
    { en: 'I didn\'t understand …', bn: 'আমি … বুঝতে পারিনি।', use_bn: 'পাঠের যে অংশটি বুঝতে অসুবিধা হয়েছে, সেটি জানাতে।' },
    { en: 'Could you explain it again, please?', bn: 'দয়া করে আরেকবার বুঝিয়ে দেবেন?', use_bn: 'কোনো বিষয় আবার বুঝিয়ে দিতে ভদ্রভাবে অনুরোধ করতে।' },
    { en: 'Could you give me an example?', bn: 'আমাকে একটা উদাহরণ দেবেন?', use_bn: 'নিয়ম বা ব্যাখ্যা বুঝতে উদাহরণ দরকার হলে।' },
    { en: 'Could you repeat the last point, please?', bn: 'দয়া করে শেষ কথাটা আবার বলবেন?', use_bn: 'শিক্ষকের বলা কোনো কথা শুনতে বা বুঝতে না পারলে।' },
    { en: 'Would you mind speaking a little more slowly?', bn: 'একটু ধীরে বললে অসুবিধা হবে?', use_bn: 'কথা বুঝতে অসুবিধা হলে সম্মান রেখে অনুরোধ করতে।' },
    { en: 'That makes it clear.', bn: 'এবার বিষয়টা পরিষ্কার হলো।', use_bn: 'ব্যাখ্যা বুঝতে পারলে শিক্ষককে জানাতে।' },
    { en: 'Thank you for explaining it.', bn: 'বিষয়টা বুঝিয়ে দেওয়ার জন্য ধন্যবাদ।', use_bn: 'সাহায্য পাওয়ার পরে ধন্যবাদ দিতে।' },
    { en: 'Could I speak to you after class?', bn: 'ক্লাসের পরে আপনার সঙ্গে কথা বলতে পারি?', use_bn: 'ক্লাস শেষ হলে আলাদা করে কথা বলার অনুমতি চাইতে।' },
  ],
  vocabulary: [
    { en: 'question', bn: 'প্রশ্ন', example: 'May I ask a question?' },
    { en: 'explain', bn: 'ব্যাখ্যা করা / বুঝিয়ে বলা', example: 'Could you explain this rule?' },
    { en: 'difference', bn: 'পার্থক্য', example: 'What is the difference between these words?' },
    { en: 'example', bn: 'উদাহরণ', example: 'Can you give me an example?' },
    { en: 'clear', bn: 'পরিষ্কার / স্পষ্ট', example: 'Your explanation is clear now.' },
    { en: 'assignment', bn: 'ক্লাসে দেওয়া লেখার কাজ / অ্যাসাইনমেন্ট', example: 'I have an English assignment.' },
    { en: 'submit', bn: 'জমা দেওয়া', example: 'I will submit my assignment tomorrow.' },
    { en: 'deadline', bn: 'জমা দেওয়ার শেষ সময়', example: 'The deadline is Friday.' },
  ],
  pronunciation: [
    { en: 'question', say_bn: 'ক্‌ওয়েস্‌চন্‌', tip_bn: 'প্রথম অংশে "kw" একসঙ্গে বলো; মাঝের t আলাদা করে "টি" বলার দরকার নেই।' },
    { en: 'explain', say_bn: 'ইক্‌স্‌প্লেইন্‌', tip_bn: 'জোর দ্বিতীয় অংশে: ex-PLAIN; শেষে পরিষ্কার n শোনাও।' },
    { en: 'example', say_bn: 'ইগ্‌জ্যাম্‌পল্‌', tip_bn: 'জোর মাঝের অংশে: ex-AM-ple; শুরুতে x-এর ধ্বনি "গ্‌জ"।' },
    { en: 'Could you …?', say_bn: 'কুড্‌ ইউ …?', tip_bn: 'ধীরে ও স্পষ্ট করে বলো; দ্রুত কথায় could you জুড়ে শোনাতে পারে, তবে শব্দ দুটো পরিষ্কার রাখো।' },
  ],
  mistakes: [
    { wrong: 'Could you explain me this rule?', right: 'Could you explain this rule to me?', why_bn: 'কোনো বিষয় বুঝিয়ে বলতে explain-এর পরে বিষয়টি, তারপর to me বসে।' },
    { wrong: 'Please repeat again.', right: 'Could you repeat that, please?', why_bn: 'Repeat মানেই আবার বলা; again যোগ করলে একই কথা দুবার বলা হয়। অনুরোধে please যোগ করো।' },
    { wrong: 'Could you give me one more examples?', right: 'Could you give me one more example, please?', why_bn: 'one more মানে আর একটা, তাই পরে একবচন বসে: one more example।' },
    { wrong: 'I don\'t understand nothing.', right: 'I don\'t understand anything.', why_bn: 'ইংরেজিতে don\'t-এর সঙ্গে nothing একসঙ্গে বসে না; anything ব্যবহার করো।' },
    { wrong: 'Can you tell me what means this word?', right: 'Could you tell me what this word means?', why_bn: 'পরোক্ষ প্রশ্নে what-এর পরে কর্তা, তারপর ক্রিয়া: what this word means।' },
  ],
  speak: [
    { en: 'May I ask you a question, ma\'am?', bn: 'ম্যাডাম, আপনাকে একটা প্রশ্ন করতে পারি?' },
    { en: 'I didn\'t understand the last point.', bn: 'শেষ কথাটা আমি বুঝতে পারিনি।' },
    { en: 'Could you explain it again, please?', bn: 'দয়া করে আরেকবার বুঝিয়ে দেবেন?' },
    { en: 'Could you give me one more example?', bn: 'আমাকে আরেকটা উদাহরণ দেবেন?' },
    { en: 'Would you mind speaking a little more slowly?', bn: 'একটু ধীরে বললে অসুবিধা হবে?' },
    { en: 'That makes it clear. Thank you.', bn: 'এবার বিষয়টা পরিষ্কার হলো। ধন্যবাদ।' },
    { en: 'Could I speak to you after class?', bn: 'ক্লাসের পরে আপনার সঙ্গে কথা বলতে পারি?' },
    { en: 'Thank you for explaining it so clearly.', bn: 'এত পরিষ্কার করে বুঝিয়ে দেওয়ার জন্য ধন্যবাদ।' },
  ],
  roleplay: {
    setting_bn: 'ইংরেজির ক্লাসের পরে তুমি শিক্ষিকার কাছে একটি প্রশ্ন নিয়ে যাচ্ছ।',
    you_bn: 'তুমি — সাহায্য চাইতে আসা ছাত্র / ছাত্রী',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Good afternoon. Do you need help with anything?', bn: 'শুভ অপরাহ্ন। কোনো বিষয়ে সাহায্য দরকার?' },
        options: [
          { en: 'Yes, ma\'am. I have a question about the assignment.', ok: true, next: 'r2' },
          { en: 'Give me help, teacher.', ok: false, why_bn: 'এভাবে আদেশের মতো শোনায়। ভদ্রভাবে বলো: I have a question about the assignment.' },
        ],
      },
      r2: {
        say: { en: 'Of course. Which part is difficult?', bn: 'অবশ্যই। কোন অংশটা কঠিন লাগছে?' },
        options: [
          { en: 'I don\'t understand question three. Could you explain it, please?', ok: true, next: 'r3' },
          { en: 'Question three not understand me.', ok: false, why_bn: 'ইংরেজিতে কর্তা আগে: I don\'t understand question three।' },
        ],
      },
      r3: {
        say: { en: 'Certainly. Let me explain it.', bn: 'নিশ্চয়ই। আমি বুঝিয়ে বলছি।' },
        options: [
          { en: 'Could you give me one more example, please?', ok: true, next: 'r4' },
          { en: 'Explain me one example.', ok: false, why_bn: 'ভদ্র অনুরোধে Could you বলো; explain-এর পরে বিষয়, তারপর to me বসে।' },
        ],
      },
      r4: {
        say: { en: 'Does that make sense now?', bn: 'এবার কি বুঝতে পেরেছ?' },
        options: [
          { en: 'Yes, ma\'am. That makes it clear. Thank you.', ok: true, next: 'r5' },
          { en: 'Yes, I understand nothing now.', ok: false, why_bn: 'এই বাক্যের মানে "এখন আমি কিছুই বুঝি না", অর্থাৎ উল্টো কথা। বলো: I understand now বা That makes it clear।' },
        ],
      },
      r5: { say: { en: 'You\'re welcome. Ask whenever you need help.', bn: 'ও কিছু না। সাহায্য দরকার হলে যেকোনো সময় প্রশ্ন কোরো।' }, end: true },
    },
  },
  practice: [
    { id: 'S2-02-t01', prompt_bn: 'শিক্ষিকাকে ভদ্রভাবে জিজ্ঞেস করো, তাঁকে একটা প্রশ্ন করতে পারো কি না।', accept: ['May I ask you a question, ma\'am?', 'May I ask you a question?', 'Could I ask you a question, ma\'am?', 'Can I ask you a question, ma\'am?'] },
    { id: 'S2-02-t02', prompt_bn: 'বলো যে আজকের পাঠের শেষ অংশটা তুমি বুঝতে পারোনি।', accept: ['I didn\'t understand the last part of today\'s lesson.', 'I did not understand the last part of today\'s lesson.', 'I couldn\'t understand the last part of today\'s lesson.', 'I could not understand the last part of today\'s lesson.'] },
    { id: 'S2-02-t03', prompt_bn: 'শিক্ষিকাকে নিয়মটা আরেকবার বুঝিয়ে দিতে বলো।', accept: ['Could you explain the rule again, please?', 'Could you explain it again, please?', 'Would you explain the rule again, please?', 'Can you explain the rule again, please?'] },
    { id: 'S2-02-t04', prompt_bn: 'নিয়মটা বোঝার জন্য আরেকটা উদাহরণ চাও।', accept: ['Could you give me one more example, please?', 'Could you give me another example, please?', 'Can you give me another example, please?', 'Would you give me another example, please?'] },
    { id: 'S2-02-t05', prompt_bn: 'শিক্ষিকাকে একটু ধীরে কথা বলতে ভদ্রভাবে অনুরোধ করো।', accept: ['Would you mind speaking a little more slowly?', 'Could you speak a little more slowly, please?', 'Could you please speak more slowly?', 'Would you please speak a little more slowly?'] },
    { id: 'S2-02-t06', prompt_bn: 'বলো, এবার বিষয়টা পরিষ্কার হয়েছে এবং ধন্যবাদ জানাও।', accept: ['That makes it clear. Thank you.', 'I understand now. Thank you.', 'It is clear now. Thank you.', 'I understand now. Thank you, ma\'am.'] },
  ],
};
