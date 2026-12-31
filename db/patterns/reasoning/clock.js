'use strict';

// Question patterns for Clock. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_clock.js.
const { face } = require('../../../scripts/generators/supplement/reasoning_clock');

const r = String.raw;
const t = (en, bn) => ({ en, bn });
/** A sentence followed by a drawn clock showing h:m (the same picture in both languages). */
const pic = (en, bn, h, m, how) => {
  const f = face((h % 12) * 60 + m, how);
  return t(`${en}\n${f}`, `${bn}\n${f}`);
};

module.exports = {
  subject: 'reasoning',
  topic: 'clock',
  patterns: [
    {
      key: 'read_face',
      emoji: '🕒',
      name: t('Read a drawn clock', 'আঁকা ঘড়ি দেখে সময় বলা'),
      spot: t('A picture of a clock is given. The question asks the time now, or the time some minutes later or earlier.', 'একটি ঘড়ির ছবি দেওয়া থাকে। প্রশ্নে এখনকার সময়, অথবা কিছুক্ষণ পরের বা আগের সময় জানতে চায়।'),
      method: [
        t('The short hand shows hours, the long hand shows minutes.', 'ছোটো কাঁটা ঘণ্টা দেখায়, বড়ো কাঁটা মিনিট।'),
        t('For minutes, multiply the number under the long hand by 5.', 'মিনিটের জন্য বড়ো কাঁটার সংখ্যাকে 5 দিয়ে গুণ করো।'),
        t('For the hour, take the number the short hand has already passed.', 'ঘণ্টার জন্য ছোটো কাঁটা যে সংখ্যা পেরিয়ে এসেছে, সেটি নাও।'),
      ],
      examples: [
        {
          question: pic('What time does this clock show?', 'এই ঘড়িতে কটা বাজে?', 4, 40),
          steps: [
            t('The long hand is on 8: 8 × 5 = 40 minutes.', 'বড়ো কাঁটা 8-এ: 8 × 5 = 40 মিনিট।'),
            t('The short hand has passed 4 but not reached 5, so the time is 4:40.', 'ছোটো কাঁটা 4 পেরিয়েছে কিন্তু 5-এ পৌঁছোয়নি, তাই সময় 4:40।'),
          ],
          answer: t('4:40', 'সময় 4:40'),
        },
        {
          question: pic('This clock shows the time now. What time will it be after 50 minutes?', 'ঘড়িটিতে এখনকার সময় দেখানো হয়েছে। 50 মিনিট পরে কটা বাজবে?', 2, 25),
          steps: [
            t('The clock shows 2:25.', 'ঘড়িতে 2:25 বাজে।'),
            t('35 minutes take us to 3:00, and 15 minutes more give 3:15.', '35 মিনিটে 3:00 হয়, আরও 15 মিনিটে 3:15।'),
          ],
          answer: t('3:15', 'সময় 3:15'),
        },
      ],
      tryIt: {
        question: pic('This clock shows the time at which Ravi reached the office. He had left home 45 minutes earlier. At what time did he leave home?', 'রবি যখন অফিসে পৌঁছোল, তখনকার সময় এই ঘড়িতে দেখানো হয়েছে। সে 45 মিনিট আগে বাড়ি থেকে বেরিয়েছিল। সে কটায় বেরিয়েছিল?', 10, 10),
        options: [t('10:55', '10:55'), t('9:25', '9:25'), t('9:35', '9:35'), t('8:25', '8:25')],
        correct: 1,
        explanation: [
          t('The clock shows 10:10.', 'ঘড়িতে 10:10 বাজে।'),
          t('10 minutes back is 10:00, and 35 minutes more back is 9:25.', '10 মিনিট পিছোলে 10:00, আরও 35 মিনিট পিছোলে 9:25।'),
        ],
      },
      trap: t('At 4:40 the short hand is close to 5, but the hour is still 4.', '4:40-এ ছোটো কাঁটা 5-এর কাছে থাকে, কিন্তু ঘণ্টা তখনও 4।'),
      difficulty: 'beginner',
    },
    {
      key: 'hand_angle',
      emoji: '📐',
      name: t('Angle between the two hands', 'দুই কাঁটার মধ্যের কোণ'),
      spot: t('A time (or a drawn clock) is given and the question asks the angle between the hands.', 'একটি সময় (বা আঁকা ঘড়ি) দিয়ে দুই কাঁটার মধ্যের কোণ জানতে চায়।'),
      method: [
        t('Hour hand from 12: 30 × hours + half the minutes. Minute hand from 12: 6 × minutes.', '12 থেকে ঘণ্টার কাঁটা: 30 × ঘণ্টা + মিনিটের অর্ধেক। মিনিটের কাঁটা: 6 × মিনিট।'),
        t('Subtract the smaller from the bigger.', 'বড়োটি থেকে ছোটোটি বিয়োগ করো।'),
        t('Over 180°? Take it from 360° for the smaller angle. The reflex angle is the bigger one.', '180°-এর বেশি হলে ছোটো কোণের জন্য 360° থেকে বাদ দাও। প্রবৃদ্ধ কোণ (reflex angle) হল বড়ো কোণটি।'),
      ],
      examples: [
        {
          question: t('What is the smaller angle between the hour hand and the minute hand of a clock at 4:20?', 'ঘড়িতে যখন 4:20 বাজে, তখন ঘণ্টার কাঁটা ও মিনিটের কাঁটার মধ্যে ছোটো কোণটি কত?'),
          steps: [
            t('Hour hand: 4 × 30 + 10 = 130°. Minute hand: 20 × 6 = 120°.', 'ঘণ্টার কাঁটা: 4 × 30 + 10 = 130°। মিনিটের কাঁটা: 20 × 6 = 120°।'),
            t('Difference = 10°.', 'পার্থক্য = 10°।'),
          ],
          answer: t('10°', 'কোণ 10°'),
        },
        {
          question: t('What is the reflex angle between the hands of a clock at 2:50?', 'ঘড়িতে 2:50 বাজলে দুই কাঁটার মধ্যে প্রবৃদ্ধ কোণ (reflex angle) কত?'),
          steps: [
            t('Hour hand: 2 × 30 + 25 = 85°. Minute hand: 300°. Difference = 215°.', 'ঘণ্টার কাঁটা: 2 × 30 + 25 = 85°। মিনিটের কাঁটা: 300°। পার্থক্য = 215°।'),
            t('215° is already more than 180°, so it is the reflex angle. The smaller one is 145°.', '215° আগে থেকেই 180°-এর বেশি, তাই এটিই প্রবৃদ্ধ কোণ। ছোটো কোণটি 145°।'),
          ],
          answer: t('215°', 'কোণ 215°'),
        },
      ],
      tryIt: {
        question: t('A clock shows 8:24. Find the smaller angle between its two hands.', 'একটি ঘড়িতে 8:24 বাজে। দুটি কাঁটার মধ্যে ছোটো কোণটি বের করো।'),
        options: [t('96°', '96°'), t('252°', '252°'), t('108°', '108°'), t('120°', '120°')],
        correct: 2,
        explanation: [
          t('Hour hand: 8 × 30 + 12 = 252°. Minute hand: 24 × 6 = 144°.', 'ঘণ্টার কাঁটা: 8 × 30 + 12 = 252°। মিনিটের কাঁটা: 24 × 6 = 144°।'),
          t('252 − 144 = 108°. (96° comes from leaving the hour hand exactly on 8.)', '252 − 144 = 108°। (ঘণ্টার কাঁটাকে ঠিক 8-এ ধরলে ভুল করে 96° আসে।)'),
        ],
      },
      formula: t(r`Angle $= |30H - 5.5M|$`, r`কোণ $= |30H - 5.5M|$`),
      trap: t('The hour hand does not stay on the hour number; it moves half a degree every minute.', 'ঘণ্টার কাঁটা ঘণ্টার সংখ্যায় বসে থাকে না; প্রতি মিনিটে আধ ডিগ্রি সরে।'),
      difficulty: 'intermediate',
    },
    {
      key: 'hand_turn',
      emoji: '🔁',
      name: t('How far a hand turns, how often the hands meet', 'কাঁটা কতটা ঘোরে, কতবার মেলে'),
      spot: t('"Through how many degrees does the hand turn" or "How many times in a day do the hands coincide / make a right angle".', '"কাঁটা কত ডিগ্রি ঘোরে" অথবা "দিনে কতবার কাঁটা দুটি মিলে যায় / সমকোণ তৈরি করে"।'),
      method: [
        t('Minute hand: 6° a minute. Hour hand: 0.5° a minute, 30° an hour.', 'মিনিটের কাঁটা: মিনিটে 6°। ঘণ্টার কাঁটা: মিনিটে 0.5°, ঘণ্টায় 30°।'),
        t('In 12 hours: together 11 times, opposite 11 times, right angle 22 times.', '12 ঘণ্টায়: মিলে যায় 11 বার, বিপরীতে 11 বার, সমকোণ 22 বার।'),
        t('For a part of the day, count hour by hour and do not count a shared moment twice.', 'দিনের কোনো অংশের জন্য ঘণ্টা ধরে গোনো, ভাগ করা মুহূর্ত দুবার গুনো না।'),
      ],
      examples: [
        {
          question: t('Through how many degrees does the hour hand of a clock turn in 40 minutes?', '40 মিনিটে ঘড়ির ঘণ্টার কাঁটা কত ডিগ্রি ঘোরে?'),
          steps: [
            t('The hour hand turns 0.5° in one minute.', 'ঘণ্টার কাঁটা এক মিনিটে 0.5° ঘোরে।'),
            t('40 × 0.5 = 20°.', 'তাই 40 × 0.5 = 20°।'),
          ],
          answer: t('20°', 'কোণ 20°'),
        },
        {
          question: t('How many times in a day of 24 hours do the hands of a clock make a right angle?', '24 ঘণ্টার একটি দিনে ঘড়ির দুই কাঁটা কতবার সমকোণ তৈরি করে?'),
          steps: [
            t('In 12 hours it happens 22 times, not 24: around 3 o\'clock and 9 o\'clock neighbouring hours share a moment.', '12 ঘণ্টায় 22 বার হয়, 24 বার নয়: 3টা ও 9টার কাছে পাশাপাশি ঘণ্টা একটি মুহূর্ত ভাগ করে।'),
            t('In 24 hours: 2 × 22 = 44.', '24 ঘণ্টায়: 2 × 22 = 44।'),
          ],
          answer: t('44', '44 বার'),
        },
      ],
      tryIt: {
        question: t('How many times do the hands of a clock coincide (lie one over the other) between 1 o\'clock and 6 o\'clock?', '1টা থেকে 6টার মধ্যে ঘড়ির দুই কাঁটা কতবার একটার ওপর আর একটা মিলে যায়?'),
        options: [t('5', '5'), t('4', '4'), t('6', '6'), t('10', '10')],
        correct: 0,
        explanation: [
          t('There is one meeting in each hour from 1 to 6: a little after 1:05, 2:10, 3:16, 4:21 and 5:27.', '1টা থেকে 6টার প্রতি ঘণ্টায় একবার করে মেলে: 1:05, 2:10, 3:16, 4:21 ও 5:27-এর সামান্য পরে।'),
          t('So the answer is 5.', 'তাই উত্তর 5।'),
        ],
      },
      trap: t('The answer for 12 hours is 11 for meeting, not 12.', '12 ঘণ্টায় কাঁটা মেলে 11 বার, 12 বার নয়।'),
      difficulty: 'intermediate',
    },
    {
      key: 'hand_moment',
      emoji: '⏱️',
      name: t('Exact time when the hands meet, oppose or make an angle', 'কখন কাঁটা মিলবে, বিপরীতে যাবে বা কোণ করবে'),
      spot: t('"At what time between 4 and 5 o\'clock will the hands coincide / be opposite / be at right angles?"', '"4টা ও 5টার মধ্যে কখন কাঁটা দুটি মিলবে / বিপরীতে থাকবে / সমকোণ করবে?"'),
      method: [
        t('At h o\'clock the hour hand is 30 × h degrees ahead.', 'h টায় ঘণ্টার কাঁটা 30 × h ডিগ্রি এগিয়ে থাকে।'),
        t('Find how many degrees the minute hand must gain to reach the asked position.', 'চাওয়া অবস্থায় পৌঁছোতে মিনিটের কাঁটাকে কত ডিগ্রি এগোতে হবে তা বের করো।'),
        t('It gains 5.5° a minute, so time = degrees × 2/11 minutes.', 'সেটি মিনিটে 5.5° এগোয়, তাই সময় = ডিগ্রি × 2/11 মিনিট।'),
      ],
      examples: [
        {
          question: t('At what time between 4 and 5 o\'clock do the two hands of a clock coincide?', '4টা ও 5টার মধ্যে কখন ঘড়ির দুই কাঁটা একটার ওপর আর একটা মিলে যায়?'),
          steps: [
            t('The minute hand has to gain 120°.', 'মিনিটের কাঁটাকে 120° এগোতে হবে।'),
            t(r`120 × 2/11 = $21\frac{9}{11}$ minutes.`, r`120 × 2/11 = $21\frac{9}{11}$ মিনিট।`),
          ],
          answer: t(r`$21\frac{9}{11}$ minutes past 4`, r`4টা বেজে $21\frac{9}{11}$ মিনিটে`),
        },
        {
          question: t('At what time between 4 and 5 o\'clock will the hands of a clock point in exactly opposite directions?', '4টা ও 5টার মধ্যে কখন ঘড়ির দুই কাঁটা ঠিক বিপরীত দিকে থাকবে?'),
          steps: [
            t('The minute hand has to gain 120° and then 180° more: 300°.', 'মিনিটের কাঁটাকে 120° এবং তারপর আরও 180° এগোতে হবে: 300°।'),
            t(r`300 × 2/11 = $54\frac{6}{11}$ minutes.`, r`300 × 2/11 = $54\frac{6}{11}$ মিনিট।`),
          ],
          answer: t(r`$54\frac{6}{11}$ minutes past 4`, r`4টা বেজে $54\frac{6}{11}$ মিনিটে`),
        },
      ],
      tryIt: {
        question: t('Between 5 and 6 o\'clock, at what time do the hands of a clock make a right angle for the first time?', '5টা ও 6টার মধ্যে ঘড়ির দুই কাঁটা প্রথমবার কখন সমকোণ তৈরি করে?'),
        options: [
          t(r`$43\frac{7}{11}$ minutes past 5`, r`5টা বেজে $43\frac{7}{11}$ মিনিটে`),
          t('10 minutes past 5', '5টা বেজে 10 মিনিটে'),
          t(r`$27\frac{3}{11}$ minutes past 5`, r`5টা বেজে $27\frac{3}{11}$ মিনিটে`),
          t(r`$10\frac{10}{11}$ minutes past 5`, r`5টা বেজে $10\frac{10}{11}$ মিনিটে`),
        ],
        correct: 3,
        explanation: [
          t('First right angle: the minute hand is still 90° behind, so it has gained 150 − 90 = 60°.', 'প্রথম সমকোণে মিনিটের কাঁটা তখনও 90° পিছনে, তাই সেটি এগিয়েছে 150 − 90 = 60°।'),
          t(r`60 × 2/11 = $10\frac{10}{11}$ minutes. The second right angle is at $43\frac{7}{11}$ minutes.`, r`60 × 2/11 = $10\frac{10}{11}$ মিনিট। দ্বিতীয় সমকোণ হয় $43\frac{7}{11}$ মিনিটে।`),
        ],
      },
      formula: t(r`$t = \frac{2}{11}(30h \pm \theta)$ minutes`, r`$t = \frac{2}{11}(30h \pm \theta)$ মিনিট`),
      trap: t('"In a straight line" can mean together or opposite. Read which one is asked.', '"এক সরলরেখায়" মানে মিলে থাকাও হতে পারে, বিপরীতেও। কোনটি চেয়েছে তা পড়ে নাও।'),
      difficulty: 'advanced',
    },
    {
      key: 'mirror_time',
      emoji: '🪞',
      name: t('Clock seen in a mirror', 'আয়নায় দেখা ঘড়ি'),
      spot: t('The question says "in a mirror" or "mirror image", with a time or a drawn clock.', 'প্রশ্নে "আয়নায়" বা "দর্পণ প্রতিবিম্ব" থাকে, সঙ্গে একটি সময় বা আঁকা ঘড়ি।'),
      method: [
        t('Real time + mirror time = 12 hours.', 'আসল সময় + আয়নার সময় = 12 ঘণ্টা।'),
        t('So take the given time away from 11:60.', 'তাই দেওয়া সময়কে 11:60 থেকে বাদ দাও।'),
        t('If the given time is 12 something, take it away from 23:60.', 'দেওয়া সময় 12টার কিছু পরে হলে 23:60 থেকে বাদ দাও।'),
      ],
      examples: [
        {
          question: t('A clock seen in a mirror shows 3:15. What is the actual time?', 'আয়নায় দেখলে একটি ঘড়িতে 3:15 দেখায়। আসল সময় কত?'),
          steps: [
            t('11:60 − 3:15 = 8:45.', 'আসল সময় 11:60 − 3:15 = 8:45।'),
            t('Check: 3:15 + 8:45 = 12:00.', 'যাচাই: 3:15 + 8:45 = 12:00।'),
          ],
          answer: t('8:45', 'সময় 8:45'),
        },
        {
          question: t('A clock shows 10:20. What time will its image in a mirror show?', 'একটি ঘড়িতে 10:20 বাজে। আয়নায় তার ছবিতে কটা দেখাবে?'),
          steps: [
            t('The same rule works both ways: 11:60 − 10:20 = 1:40.', 'একই নিয়ম দুই দিকেই খাটে: 11:60 − 10:20 = 1:40।'),
            t('So the mirror shows 1:40.', 'তাই আয়নায় দেখাবে 1:40।'),
          ],
          answer: t('1:40', 'সময় 1:40'),
        },
      ],
      tryIt: {
        question: t('A clock seen in a mirror shows 12:25. What is the actual time?', 'আয়নায় দেখলে একটি ঘড়িতে 12:25 দেখায়। আসল সময় কত?'),
        options: [t('12:35', '12:35'), t('11:35', '11:35'), t('11:25', '11:25'), t('1:35', '1:35')],
        correct: 1,
        explanation: [
          t('The given time is 12 something, so use 23:60.', 'দেওয়া সময় 12টার পরে, তাই 23:60 নাও।'),
          t('23:60 − 12:25 = 11:35.', 'আসল সময় 23:60 − 12:25 = 11:35।'),
        ],
      },
      trap: t('Subtracting from 12:60 gives one hour too many.', '12:60 থেকে বাদ দিলে এক ঘণ্টা বেশি আসে।'),
      difficulty: 'beginner',
    },
    {
      key: 'gain_loss',
      emoji: '🐢',
      name: t('Fast and slow clocks', 'দ্রুত ও ধীর ঘড়ি'),
      spot: t('A clock "gains" or "loses" some minutes every hour or day.', 'একটি ঘড়ি প্রতি ঘণ্টায় বা দিনে কয়েক মিনিট "এগিয়ে যায়" বা "পিছিয়ে পড়ে"।'),
      method: [
        t('Gains: the clock shows more than the correct time. Loses: it shows less.', 'এগিয়ে গেলে ঘড়ি ঠিক সময়ের বেশি দেখায়, পিছিয়ে পড়লে কম।'),
        t('To find the correct time from the clock, see how many clock minutes equal one correct hour.', 'ঘড়ি দেখে ঠিক সময় বের করতে দেখো, ঠিক 1 ঘণ্টা = ঘড়ির কত মিনিট।'),
        t('A 12-hour dial looks right again when the total error is 720 minutes.', 'মোট ভুল 720 মিনিট হলে 12 ঘণ্টার ডায়াল আবার ঠিক দেখায়।'),
      ],
      examples: [
        {
          question: t('A clock gains 5 minutes every hour. It was set right at 8:00 am. What time will it show when the correct time is 2:00 pm on the same day?', 'একটি ঘড়ি প্রতি ঘণ্টায় 5 মিনিট এগিয়ে যায়। সকাল 8:00-য় ঘড়িটি ঠিক করা হল। একই দিনে ঠিক সময় যখন দুপুর 2:00, তখন ঘড়িটিতে কটা দেখাবে?'),
          steps: [
            t('From 8:00 am to 2:00 pm is 6 hours.', 'সকাল 8:00 থেকে দুপুর 2:00 পর্যন্ত 6 ঘণ্টা।'),
            t('Gain = 6 × 5 = 30 minutes, so the clock shows 2:30 pm.', 'এগোনো = 6 × 5 = 30 মিনিট, তাই ঘড়িতে দেখাবে দুপুর 2:30।'),
          ],
          answer: t('2:30 pm', 'দুপুর 2:30'),
        },
        {
          question: t('A clock loses 5 minutes every hour. It was set right at 7:00 am. The clock now shows 12:30 pm on the same day. What is the correct time?', 'একটি ঘড়ি প্রতি ঘণ্টায় 5 মিনিট পিছিয়ে পড়ে। সকাল 7:00-য় ঘড়িটি ঠিক করা হয়েছিল। একই দিনে ঘড়িটি এখন দেখাচ্ছে দুপুর 12:30। ঠিক সময় কত?'),
          steps: [
            t('One correct hour = 55 minutes on this clock.', 'ঠিক 1 ঘণ্টা = এই ঘড়ির 55 মিনিট।'),
            t('The clock has moved 330 minutes: 330 ÷ 55 = 6 hours. Correct time = 1:00 pm.', 'ঘড়িটি এগিয়েছে 330 মিনিট: 330 ÷ 55 = 6 ঘণ্টা। ঠিক সময় = দুপুর 1:00।'),
          ],
          answer: t('1:00 pm', 'দুপুর 1:00'),
        },
      ],
      tryIt: {
        question: t('A clock with a 12-hour dial gains 8 minutes a day. It shows the correct time now. After how many days will it next show the correct time?', '12 ঘণ্টার ডায়ালওয়ালা একটি ঘড়ি দিনে 8 মিনিট করে এগিয়ে যায়। ঘড়িটি এখন ঠিক সময় দেখাচ্ছে। কত দিন পরে সেটি আবার প্রথম ঠিক সময় দেখাবে?'),
        options: [t('180 days', '180 দিন'), t('45 days', '45 দিন'), t('90 days', '90 দিন'), t('60 days', '60 দিন')],
        correct: 2,
        explanation: [
          t('The error must become 12 hours = 720 minutes.', 'ভুল 12 ঘণ্টা = 720 মিনিট হতে হবে।'),
          t('720 ÷ 8 = 90 days.', '720 ÷ 8 = 90 দিন।'),
        ],
      },
      difficulty: 'advanced',
    },
    {
      key: 'striking',
      emoji: '🔔',
      name: t('A clock that strikes', 'ঘণ্টা বাজানো ঘড়ি'),
      spot: t('A clock takes some seconds to strike some number of times.', 'একটি ঘড়ির কয়েকবার বাজতে কয়েক সেকেন্ড লাগে।'),
      method: [
        t('Count the gaps: n strokes have n − 1 gaps.', 'ফাঁক গোনো: n টি ধ্বনিতে ফাঁক n − 1টি।'),
        t('One gap = time ÷ (n − 1).', 'একটি ফাঁক = সময় ÷ (n − 1)।'),
        t('New time = (new strokes − 1) × one gap.', 'নতুন সময় = (নতুন ধ্বনি − 1) × একটি ফাঁক।'),
      ],
      examples: [
        {
          question: t('A clock takes 5 seconds to strike 6 o\'clock. How long will it take to strike 11 o\'clock? The gaps between strokes are equal.', 'একটি ঘড়ি 6টার ঘণ্টা বাজাতে 5 সেকেন্ড সময় নেয়। 11টার ঘণ্টা বাজাতে কত সময় লাগবে? দুটি ধ্বনির মাঝের ফাঁক সমান।'),
          steps: [
            t('6 strokes have 5 gaps, so one gap = 1 second.', '6টি ধ্বনিতে 5টি ফাঁক, তাই একটি ফাঁক = 1 সেকেন্ড।'),
            t('11 strokes have 10 gaps: 10 seconds.', '11টি ধ্বনিতে 10টি ফাঁক: 10 সেকেন্ড।'),
          ],
          answer: t('10 seconds', '10 সেকেন্ড'),
        },
      ],
      tryIt: {
        question: t('A wall clock strikes 4 times in 9 seconds, at equal gaps. In how many seconds will it strike 10 times?', 'একটি দেওয়াল ঘড়ি সমান ফাঁকে 9 সেকেন্ডে 4 বার বাজে। 10 বার বাজতে কত সেকেন্ড লাগবে?'),
        options: [t(r`$22\frac{1}{2}$ seconds`, r`$22\frac{1}{2}$ সেকেন্ড`), t('30 seconds', '30 সেকেন্ড'), t('24 seconds', '24 সেকেন্ড'), t('27 seconds', '27 সেকেন্ড')],
        correct: 3,
        explanation: [
          t('4 strokes have 3 gaps, so one gap = 3 seconds.', '4টি ধ্বনিতে 3টি ফাঁক, তাই একটি ফাঁক = 3 সেকেন্ড।'),
          t('10 strokes have 9 gaps: 9 × 3 = 27 seconds.', '10টি ধ্বনিতে 9টি ফাঁক: 9 × 3 = 27 সেকেন্ড।'),
        ],
      },
      trap: t(r`Do not divide the time by the number of strokes: $9 \times \frac{10}{4}$ is wrong.`, r`সময়কে ধ্বনির সংখ্যা দিয়ে ভাগ কোরো না: $9 \times \frac{10}{4}$ ভুল।`),
      difficulty: 'beginner',
    },
  ],
};
