'use strict';

/**
 * "How to solve" concept sheet: English / Sentence Order (Para Jumbles).
 * Format: see ./validate.js header.
 */

const t = (en, bn) => ({ en, bn });

module.exports = [
  {
    subject: 'english',
    topic: 'sentence_order',
    title: { en: 'Sentence Order (Para Jumbles)', bn: 'বাক্য সাজানো (Para Jumbles)', hi: 'वाक्य क्रम (Para Jumbles)' },
    overview: {
      en: 'The sentences of a paragraph, or the parts of one sentence, are given in a mixed order and you choose the correct order from four options. Do not try to arrange everything at once. Find the **opening sentence**, then one **sure pair** (noun and pronoun, *a* and *the*, cause and result), remove the options that break it, and read the remaining order once.',
      bn: 'একটা অনুচ্ছেদের বাক্য, বা একটা বাক্যের টুকরো, এলোমেলো করে দেওয়া থাকে, আর চারটে option থেকে ঠিক ক্রমটা বাছতে হয়। সব একবারে সাজাতে যেও না। আগে **প্রথম বাক্য** খোঁজো, তারপর একটা **পাকা জোড়া** (noun আর pronoun, *a* আর *the*, কারণ আর ফল), জোড়া ভাঙে এমন option বাদ দাও, আর বাকি ক্রমটা একবার পড়ে দেখো।',
    },
    formulas: [],
    derivation_rules: [
      {
        title: t('Find the opening sentence', 'প্রথম বাক্য খোঁজো'),
        body: t('It makes sense alone and introduces a person, place or idea. It does not lean on *he, this, so, however*.', 'সেটা একা পড়লে বোঝা যায় আর কোনো মানুষ, জায়গা বা বিষয়ের পরিচয় দেয়। *he, this, so, however*-এর ওপর ভর করে না।'),
      },
      {
        title: t('Join the hard links', 'পাকা সূত্রগুলো জোড়ো'),
        body: t('Name → pronoun; *a man* → *the man*; full name → short name; question → answer; cause → *therefore*.', 'নাম → pronoun; *a man* → *the man*; পুরো নাম → ছোট নাম; প্রশ্ন → উত্তর; কারণ → *therefore*।'),
      },
      {
        title: t('Follow time and logic', 'সময় আর যুক্তি মেনে চলো'),
        body: t('*First → then → after that → finally*; earlier date before later date; general statement before *for example*.', '*First → then → after that → finally*; আগের তারিখ আগে; সাধারণ কথা আগে, *for example* পরে।'),
      },
      {
        title: t('Parts of a sentence', 'বাক্যের টুকরো'),
        body: t('Look for subject, then verb, then object or place. A part ending in *the, to, of* must be followed at once by the word it needs.', 'আগে কর্তা, তারপর verb, তারপর object বা জায়গা। *the, to, of* দিয়ে শেষ হওয়া টুকরোর ঠিক পরেই তার দরকারি শব্দ বসে।'),
      },
    ],
    speed_tricks: [
      {
        title: t('Check only the first letters in the options', 'Option-এর প্রথম অক্ষরগুলোই আগে দেখো'),
        body: t('If the options start with only B or D, test just those two as openers.', 'Option যদি শুধু B বা D দিয়ে শুরু হয়, প্রথম বাক্য হিসেবে ওই দুটোই যাচাই করো।'),
        approx_time_saved_sec: 15,
      },
      {
        title: t('One sure pair removes options', 'একটা পাকা জোড়ায় option বাদ'),
        body: t('If A must follow C, strike every option without **CA**.', 'A যদি C-এর পরেই বসে, **CA** নেই এমন সব option কেটে দাও।'),
        approx_time_saved_sec: 20,
      },
      {
        title: t('Settle the last sentence', 'শেষ বাক্যটা ঠিক করো'),
        body: t('*Finally*, *Since then*, *Therefore we should* usually close the paragraph.', '*Finally*, *Since then*, *Therefore we should* সাধারণত অনুচ্ছেদের শেষে থাকে।'),
        approx_time_saved_sec: 10,
      },
    ],
    common_traps: [
      t('A sentence with *the* is not always late: *the sun* or *the government* can open a paragraph.', '*the* থাকলেই বাক্যটা পরে বসবে এমন নয়: *the sun* বা *the government* দিয়ে শুরু হতে পারে।'),
      t('Choosing an option after checking only the first two sentences.', 'শুধু প্রথম দুটো বাক্য মিলিয়েই option বেছে ফেলা।'),
      t('Taking a pronoun for the wrong noun; check *he/she*, *it/they* and singular or plural.', 'Pronoun-কে ভুল noun-এর সঙ্গে জোড়া; *he/she*, *it/they*, একবচন না বহুবচন মিলিয়ে দেখো।'),
      t('In P Q R S questions, forgetting to check that the last part joins the given ending.', 'P Q R S প্রশ্নে শেষ টুকরো দেওয়া সমাপ্তির সঙ্গে জুড়ছে কি না না দেখা।'),
    ],
  },
];
