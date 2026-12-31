'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Calendar.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'calendar',
    title: { en: 'Calendar', bn: 'ক্যালেন্ডার', hi: 'कैलेंडर' },
    overview: {
      en: `Calendar questions ask for the **day of the week**: after or before some days, on another date, or in a month. Others ask about **leap years**, a year with the **same calendar**, or a date that several people remember. Everything rests on one fact: the days repeat every **7** days, so only the **odd days** (the remainder after dividing by 7) matter.`,
      bn: `ক্যালেন্ডারের প্রশ্নে **সপ্তাহের বার** জানতে চায়: কিছু দিন পরে বা আগে, অন্য কোনো তারিখে, বা মাসের ভিতরে। আবার **লিপ ইয়ার**, **একই ক্যালেন্ডারের** বছর, বা কয়েকজনের মনে থাকা তারিখও জিজ্ঞাসা করে। সবকিছুর মূলে একটাই কথা: প্রতি **7** দিন পরে বার ঘুরে আসে, তাই শুধু **অতিরিক্ত দিন** (7 দিয়ে ভাগশেষ) ধরতে হয়।`,
    },
    formulas: [
      {
        key: 'odd_days',
        label: { en: 'Odd days', bn: 'অতিরিক্ত দিন' },
        latex: '\\text{odd days} = \\text{number of days} \\bmod 7',
        explanation: {
          en: '61 days give $61 - 8 \\times 7 = 5$ odd days, so 61 days after Tuesday is Sunday.',
          bn: '61 দিনে অতিরিক্ত দিন $61 - 8 \\times 7 = 5$, তাই মঙ্গলবারের 61 দিন পরে রবিবার।',
        },
      },
      {
        key: 'year_odd_days',
        label: { en: 'Odd days of years and centuries', bn: 'বছর ও শতাব্দীর অতিরিক্ত দিন' },
        latex: '1\\text{ ordinary}=1,\\ 1\\text{ leap}=2,\\ 100=5,\\ 200=3,\\ 300=1,\\ 400=0',
        explanation: {
          en: 'For 26 January 1950: 1600 years give 0, 300 years give 1, 49 years give $49 + 12 = 61 \\to 5$, and 26 days: $1 + 5 + 26 = 32 \\to 4$, Thursday.',
          bn: '26 জানুয়ারি 1950: 1600 বছরে 0, 300 বছরে 1, 49 বছরে $49 + 12 = 61 \\to 5$, আর 26 দিন: $1 + 5 + 26 = 32 \\to 4$, বৃহস্পতিবার।',
        },
      },
    ],
    derivation_rules: [
      {
        title: { en: 'Find today first', bn: 'আগে আজ বের করো' },
        body: {
          en: 'Today is 0, tomorrow +1, yesterday −1. Example: the day before yesterday was Thursday, so today is Saturday and the day after tomorrow is Monday.',
          bn: 'আজ 0, আগামীকাল +1, গতকাল −1। উদাহরণ: গত পরশু বৃহস্পতিবার ছিল, তাই আজ শনিবার আর আগামী পরশু সোমবার।',
        },
      },
      {
        title: { en: 'Leap year test', bn: 'লিপ ইয়ার পরীক্ষা' },
        body: {
          en: 'Divisible by 4, but a century year must be divisible by 400. 2024 and 2000 are leap years; 2023, 1900 and 2100 are not.',
          bn: '4 দিয়ে বিভাজ্য, তবে শতাব্দীর বছর হলে 400 দিয়ে বিভাজ্য হতে হবে। 2024 ও 2000 লিপ ইয়ার; 2023, 1900 ও 2100 নয়।',
        },
      },
      {
        title: { en: 'Same date in another year', bn: 'অন্য বছরের একই তারিখ' },
        body: {
          en: 'Add 1 for every year passed and 1 more for every 29 February in between. 15 August 2020 is Saturday; to 2023 there are 3 years and no 29 February, so Tuesday.',
          bn: 'প্রতিটি পার হওয়া বছরে 1 যোগ করো, আর মাঝের প্রতিটি 29 ফেব্রুয়ারির জন্য আরও 1। 15 আগস্ট 2020 শনিবার; 2023 পর্যন্ত 3 বছর, মাঝে 29 ফেব্রুয়ারি নেই, তাই মঙ্গলবার।',
        },
      },
      {
        title: { en: 'Five times in a month', bn: 'মাসে পাঁচবার' },
        body: {
          en: 'A month of 29, 30 or 31 days has 1, 2 or 3 extra days. Only the days falling on the 1st, 2nd and 3rd (as many as the extra days) come 5 times.',
          bn: '29, 30 বা 31 দিনের মাসে বাড়তি দিন 1, 2 বা 3টি। 1, 2, 3 তারিখের (যতগুলি বাড়তি দিন) বারগুলিই শুধু 5 বার আসে।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Same calendar: 6, 11, 28', bn: 'একই ক্যালেন্ডার: 6, 11, 28' },
        body: {
          en: 'From 1901 to 2099: a leap year repeats after **28** years, the year just after a leap year after **6**, the other two after **11**. 2023 → 2034.',
          bn: '1901 থেকে 2099: লিপ ইয়ার **28** বছর পরে ফেরে, লিপ ইয়ারের ঠিক পরের বছর **6** বছর পরে, বাকি দুটি **11** বছর পরে। 2023 → 2034।',
        },
        approx_time_saved_sec: 40,
      },
      {
        title: { en: 'Ordinary year starts and ends alike', bn: 'সাধারণ বছরের শুরু আর শেষ একই বারে' },
        body: {
          en: '1 January and 31 December of an ordinary year are the same day; in a leap year 31 December is one day later.',
          bn: 'সাধারণ বছরের 1 জানুয়ারি আর 31 ডিসেম্বর একই বার; লিপ ইয়ারে 31 ডিসেম্বর এক দিন পরের বার।',
        },
        approx_time_saved_sec: 20,
      },
      {
        title: { en: 'Jump by 7 inside a month', bn: 'মাসের ভিতরে 7 করে লাফাও' },
        body: {
          en: 'Once you know one date of a day, add or subtract 7. A first Friday on the 5th gives 12, 19, 26.',
          bn: 'কোনো বারের একটি তারিখ জানলে 7 যোগ বা বিয়োগ করো। প্রথম শুক্রবার 5 তারিখ হলে পরেরগুলি 12, 19, 26।',
        },
        approx_time_saved_sec: 15,
      },
    ],
    common_traps: [
      {
        en: '**1900 and 2100 taken as leap years.** A century year needs to divide by 400.',
        bn: '**1900 ও 2100-কে লিপ ইয়ার ধরা।** শতাব্দীর বছরকে 400 দিয়ে বিভাজ্য হতে হবে।',
      },
      {
        en: '**Off by one.** The 30th day is 29 days after the 1st day, not 30.',
        bn: '**এক দিনের ভুল।** 30তম দিন 1ম দিনের 29 দিন পরে, 30 দিন পরে নয়।',
      },
      {
        en: '**Wrong direction.** An earlier date or "days ago" means going back on the week.',
        bn: '**উল্টো দিকে গোনা।** আগের তারিখ বা "দিন আগে" মানে সপ্তাহে পিছনে যাওয়া।',
      },
      {
        en: '**Matching only the start day for the same calendar.** The leap or ordinary type must match too.',
        bn: '**একই ক্যালেন্ডারে শুধু শুরুর বার মেলানো।** লিপ না সাধারণ, সেটাও মিলতে হবে।',
      },
    ],
  },
];
