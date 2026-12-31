'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Clock.
 * Format: see ./validate.js header.
 */

const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = [
  {
    subject: 'reasoning',
    topic: 'clock',
    title: { en: 'Clock', bn: 'ঘড়ি', hi: 'घड़ी' },
    overview: t(
      r`Clock questions are about **how the two hands move**. The minute hand turns $6^\circ$ a minute and the hour hand $0.5^\circ$ a minute, so the minute hand gains $5.5^\circ$ every minute. The common types are: the **angle** between the hands, the **time** when they meet or make an angle, **how many times** something happens, the **mirror** view, **fast or slow** clocks and a clock that **strikes**. Decide the type first, then use its one rule, and keep fractions such as $\frac{2}{11}$ exact.`,
      r`ঘড়ির প্রশ্ন আসলে **দুই কাঁটা কীভাবে চলে** তার প্রশ্ন। মিনিটের কাঁটা মিনিটে $6^\circ$ আর ঘণ্টার কাঁটা $0.5^\circ$ ঘোরে, তাই মিনিটের কাঁটা প্রতি মিনিটে $5.5^\circ$ এগোয়। প্রচলিত ধরনগুলি হল: দুই কাঁটার **কোণ**, কখন তারা মিলবে বা কোণ করবে সেই **সময়**, কোনো ঘটনা **কতবার** ঘটে, **আয়নায়** দেখা ঘড়ি, **দ্রুত বা ধীর** ঘড়ি, আর **ঘণ্টা বাজানো** ঘড়ি। আগে ধরনটি চেনো, তারপর তার নিয়মটি বসাও, আর $\frac{2}{11}$-এর মতো ভগ্নাংশ ঠিকঠাক রেখে দাও।`,
    ),
    formulas: [
      {
        key: 'hand_angle',
        label: t('Angle between the hands', 'দুই কাঁটার মধ্যে কোণ'),
        latex: r`\theta = |30H - 5.5M|`,
        variables: [
          { symbol: 'H', meaning: t('Hour (take 0 for 12)', 'ঘণ্টা (12টার জন্য 0)') },
          { symbol: 'M', meaning: t('Minutes', 'মিনিট') },
        ],
        explanation: t(
          r`At 4:20, $120 - 110 = 10^\circ$. If the result is above $180^\circ$, the smaller angle is $360^\circ - \theta$.`,
          r`4:20-এ $120 - 110 = 10^\circ$। ফল $180^\circ$-এর বেশি হলে ছোটো কোণ $360^\circ - \theta$।`,
        ),
      },
      {
        key: 'hand_moment',
        label: t('Time between h and h + 1', 'h ও h + 1 টার মধ্যে সময়'),
        latex: r`t = \dfrac{2}{11}\,(30h \pm \theta)`,
        explanation: t(
          r`Hands meet between 4 and 5 at $\frac{2}{11} \times 120 = 21\frac{9}{11}$ minutes past 4.`,
          r`4টা ও 5টার মধ্যে কাঁটা মেলে 4টা বেজে $\frac{2}{11} \times 120 = 21\frac{9}{11}$ মিনিটে।`,
        ),
      },
      {
        key: 'striking',
        label: t('Time for m strokes', 'm বার বাজার সময়'),
        latex: r`T_m = \dfrac{(m-1)\,T_n}{n-1}`,
        explanation: t('6 strokes in 5 seconds: 11 strokes take 10 seconds.', '5 সেকেন্ডে 6 বার বাজলে 11 বার বাজতে 10 সেকেন্ড লাগে।'),
      },
    ],
    derivation_rules: [
      {
        title: t('Angles on the dial', 'ডায়ালের কোণ'),
        body: t(
          r`Full circle $360^\circ$, one number to the next $30^\circ$, one minute space $6^\circ$. Hour hand: $30^\circ$ an hour, $0.5^\circ$ a minute. Minute hand: $6^\circ$ a minute.`,
          r`পুরো বৃত্ত $360^\circ$, এক সংখ্যা থেকে পরের সংখ্যা $30^\circ$, এক মিনিট-ঘর $6^\circ$। ঘণ্টার কাঁটা: ঘণ্টায় $30^\circ$, মিনিটে $0.5^\circ$। মিনিটের কাঁটা: মিনিটে $6^\circ$।`,
        ),
      },
      {
        title: t('How often it happens', 'কতবার ঘটে'),
        body: t(
          r`In 12 hours the hands coincide **11** times, are opposite **11** times and are at right angles **22** times. So in a day: 22, 22 and 44. Two meetings are $65\frac{5}{11}$ minutes apart.`,
          r`12 ঘণ্টায় দুই কাঁটা মেলে **11** বার, বিপরীতে থাকে **11** বার, সমকোণে থাকে **22** বার। তাই পুরো দিনে: 22, 22 ও 44 বার। দুবার মেলার মাঝে সময় $65\frac{5}{11}$ মিনিট।`,
        ),
      },
      {
        title: t('Mirror', 'আয়না'),
        body: t(
          'Real time + mirror time = 12 hours. Take the given time from 11:60; for a time after 12:00 and before 1:00 take it from 23:60.\n\nExample: mirror shows 4:35, real time is 11:60 − 4:35 = 7:25.',
          'আসল সময় + আয়নার সময় = 12 ঘণ্টা। দেওয়া সময়কে 11:60 থেকে বাদ দাও; 12:00-র পর থেকে 1:00-র আগের সময় হলে 23:60 থেকে।\n\nউদাহরণ: আয়নায় 4:35 দেখালে আসল সময় 11:60 − 4:35 = 7:25।',
        ),
      },
      {
        title: t('Fast and slow clocks', 'দ্রুত ও ধীর ঘড়ি'),
        body: t(
          'If a clock gains g minutes an hour, 60 correct minutes = 60 + g clock minutes; if it loses g minutes, 60 − g clock minutes. A 12-hour dial shows the right time again after a total error of 720 minutes.',
          'ঘড়ি ঘণ্টায় g মিনিট এগোলে ঠিক 60 মিনিট = ঘড়ির 60 + g মিনিট; g মিনিট পিছোলে 60 − g মিনিট। মোট ভুল 720 মিনিট হলে 12 ঘণ্টার ডায়াল আবার ঠিক সময় দেখায়।',
        ),
      },
    ],
    speed_tricks: [
      {
        title: t('Angle in one line', 'এক লাইনে কোণ'),
        body: t(r`Compute $30H$ and $5.5M$ (half of $11M$) and subtract. For 8:24: $240 - 132 = 108^\circ$.`, r`$30H$ আর $5.5M$ ($11M$-এর অর্ধেক) বের করে বিয়োগ করো। 8:24-এ: $240 - 132 = 108^\circ$।`),
        approx_time_saved_sec: 20,
      },
      {
        title: t('Meeting times are multiples of 12/11', 'মেলার সময় 12/11-এর গুণিতক'),
        body: t(
          r`Between $h$ and $h+1$ the hands meet at $5h \times \frac{12}{11}$ minutes past $h$: take the minute spaces $5h$ and multiply by $\frac{12}{11}$.`,
          r`$h$ ও $h+1$ টার মধ্যে কাঁটা মেলে $h$ টা বেজে $5h \times \frac{12}{11}$ মিনিটে: মিনিট-ঘর $5h$ নিয়ে $\frac{12}{11}$ দিয়ে গুণ করো।`,
        ),
        approx_time_saved_sec: 20,
      },
      {
        title: t('Check the mirror answer by adding', 'আয়নার উত্তর যোগ করে যাচাই'),
        body: t('The given time and your answer must add up to 12:00 (or 24:00 for a 12 something time). Two options usually fail at once.', 'দেওয়া সময় আর তোমার উত্তর যোগ করলে 12:00 হবে (12টার পরের সময় হলে 24:00)। সাধারণত দুটি বিকল্প সঙ্গে সঙ্গে বাদ যায়।'),
        approx_time_saved_sec: 15,
      },
    ],
    common_traps: [
      t('**Leaving the hour hand on the hour number.** At 3:30 the angle is $75^\\circ$, not $90^\\circ$.', '**ঘণ্টার কাঁটাকে ঘণ্টার সংখ্যায় বসিয়ে রাখা।** 3:30-এ কোণ $75^\\circ$, $90^\\circ$ নয়।'),
      t('**Saying 12 meetings in 12 hours.** It is 11; right angles are 22, not 24.', '**12 ঘণ্টায় 12 বার মেলে ভাবা।** মেলে 11 বার; সমকোণ 22 বার, 24 বার নয়।'),
      t('**Dividing by strokes instead of gaps.** n strokes have only n − 1 gaps.', '**ফাঁকের বদলে ধ্বনি দিয়ে ভাগ করা।** n টি ধ্বনিতে ফাঁক মাত্র n − 1টি।'),
      t('**Taking the error off the shown hours of a faulty clock.** Divide by the clock minutes in one correct hour.', '**খারাপ ঘড়ির দেখানো ঘণ্টা ধরে ভুল বাদ দেওয়া।** ঠিক এক ঘণ্টায় ঘড়ির যত মিনিট, তা দিয়ে ভাগ করো।'),
    ],
  },
];
