'use strict';

/** S1-05 Please, sorry, excuse me. Format: db/english/spoken.js. */
module.exports = {
  id: 'S1-05',
  level: 'S1',
  status: 'PUBLISHED',
  review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
  title: { en: 'Please, sorry, excuse me', bn: 'রোজকার ভদ্রতার কথা' },
  minutes: 12,
  goal_bn: 'Please, thank you, sorry, excuse me — কখন কোনটা বলতে হয়, আর এগুলোর ঠিক উত্তর কী, শিখবে।',
  situation_bn: 'ভিড় বাসে ওঠা থেকে দোকানে জিনিস চাওয়া — রোজকার ছোট ছোট মুহূর্ত।',
  speakers: {
    A: { name: 'Amit', role_bn: 'যাত্রী' },
    B: { name: 'Conductor', role_bn: 'বাসের কন্ডাক্টর' },
  },
  dialogue: [
    { speaker: 'A', en: 'Excuse me, does this bus go to Esplanade?', bn: 'শুনছেন, এই বাস কি এসপ্ল্যানেড যায়?' },
    { speaker: 'B', en: 'Yes, it does. Please get in quickly.', bn: 'হ্যাঁ, যায়। তাড়াতাড়ি উঠুন।' },
    { speaker: 'A', en: 'One ticket to Esplanade, please.', bn: 'এসপ্ল্যানেডের একটা টিকিট দিন।' },
    { speaker: 'B', en: 'Fifteen rupees.', bn: 'পনেরো টাকা।' },
    { speaker: 'A', en: 'Sorry, I only have a hundred-rupee note.', bn: 'মাফ করবেন, আমার কাছে শুধু একশো টাকার নোট।' },
    { speaker: 'B', en: 'No problem. Here is your change.', bn: 'অসুবিধা নেই। এই নিন খুচরো।' },
    { speaker: 'A', en: 'Thank you very much.', bn: 'অনেক ধন্যবাদ।' },
    { speaker: 'B', en: 'You\'re welcome. Please move to the back.', bn: 'ঠিক আছে। পেছনের দিকে এগিয়ে যান।' },
    { speaker: 'A', en: 'Excuse me, can I get past? Sorry about that!', bn: 'একটু সরবেন? দুঃখিত!' },
  ],
  expressions: [
    { en: 'Excuse me', bn: 'শুনছেন / একটু সরবেন', use_bn: 'কারও মনোযোগ চাইতে বা পাশ দিয়ে যেতে — কিছু করার আগে।' },
    { en: 'Sorry', bn: 'দুঃখিত', use_bn: 'ভুল বা অসুবিধা হয়ে যাওয়ার পরে।' },
    { en: '…, please.', bn: '… দিন / করুন।', use_bn: 'কিছু চাইলে please জুড়ে দাও — না দিলে রূঢ় শোনায়।' },
    { en: 'Thank you (very much).', bn: '(অনেক) ধন্যবাদ।', use_bn: 'সাহায্য বা জিনিস পেলে।' },
    { en: 'You\'re welcome. / No problem.', bn: 'ঠিক আছে / কোনো ব্যাপার না।', use_bn: 'কেউ ধন্যবাদ দিলে উত্তরে।' },
    { en: 'Could you … , please?', bn: 'একটু … করবেন?', use_bn: 'ভদ্রভাবে অনুরোধ করতে।' },
    { en: 'Never mind. / It\'s OK.', bn: 'থাক / ঠিক আছে।', use_bn: 'কেউ sorry বললে উত্তরে।' },
  ],
  vocabulary: [
    { en: 'ticket', bn: 'টিকিট', example: 'One ticket, please.' },
    { en: 'change', bn: 'খুচরো টাকা', example: 'Do you have change?' },
    { en: 'note', bn: 'নোট (টাকা)', example: 'I have a five-hundred-rupee note.' },
    { en: 'move', bn: 'সরে যাওয়া', example: 'Please move to the back.' },
    { en: 'get past', bn: 'পাশ কাটিয়ে যাওয়া', example: 'Can I get past?' },
    { en: 'quickly', bn: 'তাড়াতাড়ি', example: 'Please come quickly.' },
  ],
  pronunciation: [
    { en: 'excuse me', say_bn: 'ইক্‌স্‌কিউজ্‌ মি', tip_bn: 'excuse-এর s-টা "জ"-এর মতো, জোর দ্বিতীয় অংশে: ex-CUSE।' },
    { en: 'sorry', say_bn: 'সরি', tip_bn: 'ছোট "অ" — "সোরি" নয়।' },
    { en: 'welcome', say_bn: 'ওয়েল্‌কাম্‌', tip_bn: 'জোর প্রথম অংশে: WEL-come।' },
  ],
  mistakes: [
    { wrong: 'Give one ticket.', right: 'One ticket, please. / Could I have one ticket, please?', why_bn: 'কাকে দেবেন (me) বলা হয়নি, please-ও নেই — তাই ভুল আর আদেশের মতো শোনায়।' },
    { wrong: 'Can you please to help me?', right: 'Can you please help me?', why_bn: 'can-এর পরে to বসে না — সরাসরি help।' },
    { wrong: 'Please repeat again.', right: 'Please say that again. / Please repeat that.', why_bn: 'repeat মানেই আবার বলা — তাই সঙ্গে again বসে না।' },
    { wrong: 'Do you have a change?', right: 'Do you have change?', why_bn: 'খুচরো টাকা বোঝালে change গোনা যায় না — আগে a বসে না।' },
  ],
  speak: [
    { en: 'Excuse me, does this bus go to Esplanade?', bn: 'শুনছেন, এই বাস কি এসপ্ল্যানেড যায়?' },
    { en: 'One ticket, please.', bn: 'একটা টিকিট দিন।' },
    { en: 'Sorry, I don\'t have change.', bn: 'দুঃখিত, খুচরো নেই।' },
    { en: 'Thank you very much.', bn: 'অনেক ধন্যবাদ।' },
    { en: 'You\'re welcome.', bn: 'ঠিক আছে / ধন্যবাদের কিছু নেই।' },
    { en: 'Could you help me, please?', bn: 'একটু সাহায্য করবেন?' },
  ],
  roleplay: {
    setting_bn: 'চায়ের দোকানে। ভিড় — তুমি চা আর বিস্কুট নেবে।',
    you_bn: 'তুমি — খদ্দের',
    start: 'r1',
    nodes: {
      r1: {
        say: { en: 'Yes? What would you like?', bn: 'হ্যাঁ, কী নেবেন?' },
        options: [
          { en: 'One cup of tea, please.', ok: true, next: 'r2' },
          { en: 'Give tea.', ok: false, why_bn: 'please ছাড়া রূঢ় শোনায় — One cup of tea, please।' },
        ],
      },
      r2: {
        say: { en: 'Anything else?', bn: 'আর কিছু?' },
        options: [
          { en: 'Could I have a packet of biscuits too, please?', ok: true, next: 'r3' },
          { en: 'Biscuit also give.', ok: false, why_bn: 'বাংলার ক্রমে বলা হয়েছে — Could I have a packet of biscuits too, please?' },
        ],
      },
      r3: {
        say: { en: 'Oh, sorry! I spilled some tea on your bag.', bn: 'ইশ্‌, দুঃখিত! আপনার ব্যাগে একটু চা পড়ে গেল।' },
        options: [
          { en: 'It\'s OK. No problem.', ok: true, next: 'r4' },
          { en: 'Welcome.', ok: false, why_bn: 'কেউ sorry বললে It\'s OK বা No problem বলো — Welcome নয়।' },
        ],
      },
      r4: {
        say: { en: 'That\'s twenty rupees.', bn: 'কুড়ি টাকা হলো।' },
        options: [
          { en: 'Here you are. Thank you.', ok: true, next: 'r5' },
          { en: 'Take.', ok: false, why_bn: 'টাকা দেওয়ার সময় Here you are বলো।' },
        ],
      },
      r5: { say: { en: 'Thank you. Have a nice day!', bn: 'ধন্যবাদ। দিনটা ভালো কাটুক!' }, end: true },
    },
  },
  practice: [
    { id: 'S1-05-t01', prompt_bn: 'দোকানে একটা কলম চাও — ভদ্রভাবে।', accept: ['One pen, please.', 'Could I have a pen, please?', 'Can I have a pen, please?', 'A pen, please.'] },
    { id: 'S1-05-t02', prompt_bn: 'কেউ তোমাকে ধন্যবাদ দিল — উত্তর দাও।', accept: ['You\'re welcome.', 'You are welcome.', 'No problem.', 'My pleasure.'] },
    { id: 'S1-05-t03', prompt_bn: 'ভিড়ের মধ্যে কাউকে সরতে বলো।', accept: ['Excuse me.', 'Excuse me, can I get past?', 'Excuse me, please.', 'Excuse me, may I get past?'] },
    { id: 'S1-05-t04', prompt_bn: 'ভুল করে কারও পা মাড়িয়ে দিয়েছ — ক্ষমা চাও।', accept: ['Sorry.', 'I\'m sorry.', 'I am sorry.', 'Sorry about that.', 'Oh, sorry!'] },
    { id: 'S1-05-t05', prompt_bn: 'শিক্ষককে ভদ্রভাবে বলো দরজাটা খুলে দিতে।', accept: ['Could you open the door, please?', 'Could you please open the door?', 'Can you open the door, please?', 'Would you open the door, please?'] },
  ],
};
