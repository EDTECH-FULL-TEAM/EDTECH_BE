'use strict';

// Chapter lesson: Clock. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const { face } = require('../../../scripts/generators/supplement/reasoning_clock');

const r = String.raw;
const t = (en, bn) => ({ en, bn });
/** A sentence followed by a drawn clock showing h:m (the same picture in both languages). */
const pic = (en, bn, h, m, how) => {
  const f = face((h % 12) * 60 + m, how);
  return t(`${en}\n${f}`, `${bn}\n${f}`);
};
const basic = (question, given, find, method, steps, answer, why) => ({ question, given, find, method, steps, answer, why });

module.exports = {
  subject: 'reasoning',
  topic: 'clock',
  title: t('Clock', 'ঘড়ি'),
  emoji: '🕒',
  intro: t(
    'We look at a clock every day. Exam questions ask small puzzles about it: the angle between the two hands, when the hands meet, what the clock looks like in a mirror, what a fast or slow clock shows, and how long the striking takes. All of them come from knowing how fast each hand moves.',
    'ঘড়ি আমরা রোজ দেখি। পরীক্ষায় ঘড়ি নিয়ে ছোটো ছোটো ধাঁধা আসে: দুই কাঁটার মধ্যে কোণ কত, কাঁটা দুটি কখন মিলবে, আয়নায় ঘড়ি কেমন দেখায়, দ্রুত বা ধীর ঘড়িতে কটা বাজে, আর ঘণ্টা বাজতে কত সময় লাগে। প্রতিটি কাঁটা কত জোরে চলে তা জানলেই সব হয়ে যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('The face of a clock', 'ঘড়ির মুখ'),
          body: pic(
            r`A clock face is a full circle, $360^\circ$. It has 12 numbers, so the space from one number to the next is $360 \div 12 = 30^\circ$. It also has 60 small minute spaces, each $6^\circ$.

The **short** hand shows the hour. The **long** hand shows the minutes. For minutes, multiply the number under the long hand by 5. The clock below shows 3:00.`,
            r`ঘড়ির মুখ একটি পুরো বৃত্ত, $360^\circ$। এতে 12টি সংখ্যা, তাই একটি সংখ্যা থেকে পরেরটি পর্যন্ত $360 \div 12 = 30^\circ$। আবার 60টি ছোটো মিনিট-ঘর আছে, প্রতিটি $6^\circ$।

**ছোটো** কাঁটা ঘণ্টা দেখায়। **বড়ো** কাঁটা মিনিট দেখায়। মিনিট পেতে বড়ো কাঁটার নিচের সংখ্যাকে 5 দিয়ে গুণ করো। নিচের ঘড়িতে 3:00 বাজে।`,
            3, 0,
          ),
        },
        {
          heading: t('How fast the hands move', 'কাঁটা কত জোরে চলে'),
          body: t(
            r`| Hand | In 1 minute | In 1 hour |
|---|---|---|
| Minute hand | $6^\circ$ | $360^\circ$ |
| Hour hand | $0.5^\circ$ | $30^\circ$ |

The second hand turns $6^\circ$ in one **second**.

So the hour hand never jumps: at 3:30 it stands exactly halfway between 3 and 4.`,
            r`| কাঁটা | 1 মিনিটে | 1 ঘণ্টায় |
|---|---|---|
| মিনিটের কাঁটা | $6^\circ$ | $360^\circ$ |
| ঘণ্টার কাঁটা | $0.5^\circ$ | $30^\circ$ |

সেকেন্ডের কাঁটা এক **সেকেন্ডে** $6^\circ$ ঘোরে।

তাই ঘণ্টার কাঁটা লাফ দেয় না: 3:30-এ সেটি ঠিক 3 আর 4-এর মাঝখানে থাকে।`,
          ),
        },
        {
          heading: t('Mirror and striking', 'আয়না ও ঘণ্টা বাজা'),
          body: t(
            r`**Mirror:** a mirror swaps left and right. The real time and the time seen in the mirror always add up to 12 hours. So take the given time away from 11:60.

**Striking:** think of 4 poles in a line. There are only 3 gaps between them. In the same way 4 strokes of a clock have 3 gaps, and the time is spent in the gaps.`,
            r`**আয়না:** আয়নায় ডান-বাঁ উল্টে যায়। আসল সময় আর আয়নায় দেখা সময় যোগ করলে সবসময় 12 ঘণ্টা হয়। তাই দেওয়া সময়কে 11:60 থেকে বাদ দাও।

**ঘণ্টা বাজা:** সারিতে 4টি খুঁটি ভাবো। তাদের মাঝে ফাঁক মাত্র 3টি। তেমনই ঘড়ির 4টি ধ্বনিতে ফাঁক 3টি, আর সময় লাগে ফাঁকগুলিতেই।`,
          ),
        },
      ],
      examples: [
        basic(
          pic('What time does this clock show?', 'এই ঘড়িতে কটা বাজে?', 7, 25),
          t('A drawn clock.', 'একটি আঁকা ঘড়ি।'),
          t('The time.', 'সময়।'),
          t('Short hand gives the hour, long hand × 5 gives the minutes.', 'ছোটো কাঁটায় ঘণ্টা, বড়ো কাঁটার সংখ্যা × 5 = মিনিট।'),
          [
            t('The long hand is on 5: 5 × 5 = 25 minutes.', 'বড়ো কাঁটা 5-এ: 5 × 5 = 25 মিনিট।'),
            t('The short hand has passed 7, so the time is 7:25.', 'ছোটো কাঁটা 7 পেরিয়েছে, তাই সময় 7:25।'),
          ],
          t('7:25', 'সময় 7:25'),
          t('The hour is the number already passed, not the next one.', 'ঘণ্টা হল পেরিয়ে আসা সংখ্যা, পরেরটি নয়।'),
        ),
        basic(
          t('Through how many degrees does the minute hand of a clock turn in 25 minutes?', '25 মিনিটে ঘড়ির মিনিটের কাঁটা কত ডিগ্রি ঘোরে?'),
          t('Time = 25 minutes.', 'সময় = 25 মিনিট।'),
          t('The angle turned by the minute hand.', 'মিনিটের কাঁটা কত কোণ ঘোরে।'),
          t('6° for every minute.', 'প্রতি মিনিটে 6°।'),
          [
            t('One minute gives 6°.', 'এক মিনিটে 6°।'),
            t('25 × 6 = 150°.', 'তাই 25 × 6 = 150°।'),
          ],
          t('150°', 'কোণ 150°'),
          t('60 minutes make 360°, so 1 minute makes 6°.', '60 মিনিটে 360°, তাই 1 মিনিটে 6°।'),
        ),
        basic(
          t('Through how many degrees does the hour hand of a clock turn in 50 minutes?', '50 মিনিটে ঘড়ির ঘণ্টার কাঁটা কত ডিগ্রি ঘোরে?'),
          t('Time = 50 minutes.', 'সময় = 50 মিনিট।'),
          t('The angle turned by the hour hand.', 'ঘণ্টার কাঁটা কত কোণ ঘোরে।'),
          t('0.5° for every minute.', 'প্রতি মিনিটে 0.5°।'),
          [
            t('One minute gives 0.5°.', 'এক মিনিটে 0.5°।'),
            t('50 × 0.5 = 25°.', 'তাই 50 × 0.5 = 25°।'),
          ],
          t('25°', 'কোণ 25°'),
          t('The hour hand takes 60 minutes to move 30°.', 'ঘণ্টার কাঁটার 30° সরতে 60 মিনিট লাগে।'),
        ),
        basic(
          t('Through what angle does the hour hand of a clock turn from 9 o\'clock to the next 2 o\'clock?', '9টা থেকে পরের 2টা পর্যন্ত ঘড়ির ঘণ্টার কাঁটা কত কোণ ঘোরে?'),
          t('From 9 o\'clock to 2 o\'clock.', '9টা থেকে 2টা।'),
          t('The angle turned by the hour hand.', 'ঘণ্টার কাঁটার ঘোরা কোণ।'),
          t('Count the hours, then × 30°.', 'ঘণ্টা গুনে 30° দিয়ে গুণ করো।'),
          [
            t('9 → 10 → 11 → 12 → 1 → 2 is 5 hours.', '9 → 10 → 11 → 12 → 1 → 2, মোট 5 ঘণ্টা।'),
            t('5 × 30 = 150°.', 'কোণ = 5 × 30 = 150°।'),
          ],
          t('150°', 'কোণ 150°'),
          t('The hand goes forward only, through 12.', 'কাঁটা শুধু সামনের দিকে যায়, 12 পেরিয়ে।'),
        ),
        basic(
          t('A clock shows 5:00. Find the smaller angle between its two hands.', 'একটি ঘড়িতে 5:00 বাজে। দুটি কাঁটার মধ্যে ছোটো কোণটি বের করো।'),
          t('Time 5:00.', 'সময় 5:00।'),
          t('The smaller angle.', 'ছোটো কোণ।'),
          t('Count the number spaces between the hands, × 30°.', 'দুই কাঁটার মাঝের ঘর গুনে 30° দিয়ে গুণ করো।'),
          [
            t('The minute hand is on 12 and the hour hand is on 5: 5 spaces.', 'মিনিটের কাঁটা 12-তে, ঘণ্টার কাঁটা 5-এ: 5টি ঘর।'),
            t('5 × 30 = 150°.', 'কোণ = 5 × 30 = 150°।'),
          ],
          t('150°', 'কোণ 150°'),
          t('150° is less than 180°, so it is the smaller angle.', '150° হল 180°-এর কম, তাই এটিই ছোটো কোণ।'),
        ),
        basic(
          t('A clock shows 3:30. Find the smaller angle between its two hands.', 'একটি ঘড়িতে 3:30 বাজে। দুটি কাঁটার মধ্যে ছোটো কোণটি বের করো।'),
          t('Time 3:30.', 'সময় 3:30।'),
          t('The smaller angle.', 'ছোটো কোণ।'),
          t('Find where each hand is, measured from 12.', '12 থেকে প্রতিটি কাঁটা কোথায় তা বের করো।'),
          [
            t('Hour hand: 3 × 30 + 30 × 0.5 = 105°.', 'ঘণ্টার কাঁটা: 3 × 30 + 30 × 0.5 = 105°।'),
            t('Minute hand: 30 × 6 = 180°.', 'মিনিটের কাঁটা: 30 × 6 = 180°।'),
            t('180 − 105 = 75°.', 'কোণ = 180 − 105 = 75°।'),
          ],
          t('75°', 'কোণ 75°'),
          t('Not 90°: the hour hand has already moved halfway towards 4.', '90° নয়: ঘণ্টার কাঁটা 4-এর দিকে অর্ধেক এগিয়ে গেছে।'),
        ),
        basic(
          pic('What is the smaller angle between the two hands of this clock?', 'এই ঘড়ির দুই কাঁটার মধ্যে ছোটো কোণটি কত?', 2, 0),
          t('A drawn clock.', 'একটি আঁকা ঘড়ি।'),
          t('The smaller angle.', 'ছোটো কোণ।'),
          t('Read the time, then count the spaces.', 'আগে সময় পড়ো, তারপর ঘর গোনো।'),
          [
            t('The clock shows 2:00.', 'ঘড়িতে 2:00 বাজে।'),
            t('There are 2 spaces between the hands: 2 × 30 = 60°.', 'দুই কাঁটার মাঝে 2টি ঘর: 2 × 30 = 60°।'),
          ],
          t('60°', 'কোণ 60°'),
          t('At a full hour the angle is simply hours × 30°.', 'পূর্ণ ঘণ্টায় কোণ হল ঘণ্টা × 30°।'),
        ),
        basic(
          t('A clock seen in a mirror shows 9:00. What is the actual time?', 'আয়নায় দেখলে একটি ঘড়িতে 9:00 দেখায়। আসল সময় কত?'),
          t('Mirror time 9:00.', 'আয়নার সময় 9:00।'),
          t('The actual time.', 'আসল সময়।'),
          t('12:00 − mirror time.', '12:00 − আয়নার সময়।'),
          [
            t('The two times add up to 12 hours.', 'দুটি সময়ের যোগফল 12 ঘণ্টা।'),
            t('12 − 9 = 3, so the time is 3:00.', '12 − 9 = 3, তাই সময় 3:00।'),
          ],
          t('3:00', 'সময় 3:00'),
          t('The hand pointing left in the mirror really points right.', 'আয়নায় যে কাঁটা বাঁ দিকে, আসলে সেটি ডান দিকে।'),
        ),
        basic(
          t('A clock seen in a mirror shows 4:35. What is the actual time?', 'আয়নায় দেখলে একটি ঘড়িতে 4:35 দেখায়। আসল সময় কত?'),
          t('Mirror time 4:35.', 'আয়নার সময় 4:35।'),
          t('The actual time.', 'আসল সময়।'),
          t('11:60 − mirror time.', '11:60 − আয়নার সময়।'),
          [
            t('Minutes: 60 − 35 = 25.', 'মিনিট: 60 − 35 = 25।'),
            t('Hours: 11 − 4 = 7, so the time is 7:25.', 'ঘণ্টা: 11 − 4 = 7, তাই সময় 7:25।'),
          ],
          t('7:25', 'সময় 7:25'),
          t('11:60 is the same as 12:00, written so that minutes can be subtracted.', '11:60 আর 12:00 একই, শুধু মিনিট বিয়োগ করার সুবিধার জন্য এভাবে লেখা।'),
        ),
        basic(
          t('A clock takes 6 seconds to strike 4 o\'clock. How long will it take to strike 8 o\'clock? The gaps between strokes are equal.', 'একটি ঘড়ি 4টার ঘণ্টা বাজাতে 6 সেকেন্ড সময় নেয়। 8টার ঘণ্টা বাজাতে কত সময় লাগবে? দুটি ধ্বনির মাঝের ফাঁক সমান।'),
          t('4 strokes in 6 seconds.', '6 সেকেন্ডে 4টি ধ্বনি।'),
          t('Time for 8 strokes.', '8টি ধ্বনির সময়।'),
          t('Work with gaps.', 'ফাঁক ধরে হিসাব করো।'),
          [
            t('4 strokes have 3 gaps: one gap = 2 seconds.', '4টি ধ্বনিতে 3টি ফাঁক: একটি ফাঁক = 2 সেকেন্ড।'),
            t('8 strokes have 7 gaps: 7 × 2 = 14 seconds.', '8টি ধ্বনিতে 7টি ফাঁক: 7 × 2 = 14 সেকেন্ড।'),
          ],
          t('14 seconds', '14 সেকেন্ড'),
          t('The answer is not 12 seconds, because strokes and gaps are different.', 'উত্তর 12 সেকেন্ড নয়, কারণ ধ্বনি আর ফাঁক আলাদা জিনিস।'),
        ),
        basic(
          t('A clock gains 2 minutes every hour. It was set right at 6:00 am. What time will it show when the correct time is 11:00 am on the same day?', 'একটি ঘড়ি প্রতি ঘণ্টায় 2 মিনিট এগিয়ে যায়। সকাল 6:00-য় ঘড়িটি ঠিক করা হল। একই দিনে ঠিক সময় যখন সকাল 11:00, তখন ঘড়িটিতে কটা দেখাবে?'),
          t('Gain 2 minutes an hour; set at 6:00 am.', 'ঘণ্টায় 2 মিনিট এগোয়; সকাল 6:00-য় ঠিক করা।'),
          t('The reading at 11:00 am.', 'সকাল 11:00-য় ঘড়ির দেখানো সময়।'),
          t('Count the hours, then the total gain.', 'ঘণ্টা গোনো, তারপর মোট এগোনো।'),
          [
            t('6:00 am to 11:00 am is 5 hours.', 'সকাল 6:00 থেকে 11:00 পর্যন্ত 5 ঘণ্টা।'),
            t('Gain = 5 × 2 = 10 minutes, so it shows 11:10 am.', 'এগোনো = 5 × 2 = 10 মিনিট, তাই দেখাবে সকাল 11:10।'),
          ],
          t('11:10 am', 'সকাল 11:10'),
          t('A fast clock is ahead of the correct time.', 'দ্রুত ঘড়ি ঠিক সময়ের চেয়ে এগিয়ে থাকে।'),
        ),
        basic(
          pic('This clock shows the time now. What time will it be after 1 hour 20 minutes?', 'ঘড়িটিতে এখনকার সময় দেখানো হয়েছে। 1 ঘণ্টা 20 মিনিট পরে কটা বাজবে?', 10, 50),
          t('A drawn clock and a gap of 1 hour 20 minutes.', 'একটি আঁকা ঘড়ি ও 1 ঘণ্টা 20 মিনিটের ব্যবধান।'),
          t('The later time.', 'পরের সময়।'),
          t('Read the clock, add the hour, then the minutes.', 'ঘড়ি পড়ো, আগে ঘণ্টা তারপর মিনিট যোগ করো।'),
          [
            t('The clock shows 10:50.', 'ঘড়িতে 10:50 বাজে।'),
            t('One hour later it is 11:50, and 20 minutes more make 12:10.', 'এক ঘণ্টা পরে 11:50, আরও 20 মিনিটে 12:10।'),
          ],
          t('12:10', 'সময় 12:10'),
          t('Minutes start again from 0 after 60.', '60 মিনিট পূর্ণ হলে মিনিট আবার 0 থেকে শুরু হয়।'),
        ),
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('One formula for the angle', 'কোণের একটাই সূত্র'),
          body: t(
            r`At $H$ hours $M$ minutes, the hour hand is at $30H + 0.5M$ degrees and the minute hand at $6M$ degrees. Subtract:

$$\text{angle} = |30H - 5.5M|$$

Take $H = 0$ for 12. If the result is more than $180^\circ$, the smaller angle is $360^\circ$ minus it. The **reflex angle** is the bigger of the two.`,
            r`$H$টা বেজে $M$ মিনিটে ঘণ্টার কাঁটা থাকে $30H + 0.5M$ ডিগ্রিতে, মিনিটের কাঁটা $6M$ ডিগ্রিতে। বিয়োগ করলে:

$$\text{কোণ} = |30H - 5.5M|$$

12টার জন্য $H = 0$ ধরো। ফল $180^\circ$-এর বেশি হলে ছোটো কোণ = $360^\circ$ − ফল। দুটির মধ্যে বড়োটি হল **প্রবৃদ্ধ কোণ** (reflex angle)।`,
          ),
        },
        {
          heading: t('The minute hand is chasing the hour hand', 'মিনিটের কাঁটা ঘণ্টার কাঁটাকে তাড়া করছে'),
          body: t(
            r`Every minute the minute hand gets $6 - 0.5 = 5.5^\circ$ closer. At $h$ o'clock it has to make up $30h$ degrees, so the hands meet after

$$\frac{30h}{5.5} = \frac{60h}{11} \text{ minutes.}$$

In minute spaces: it gains 55 spaces in 60 minutes, so to gain $k$ spaces it needs $\frac{12k}{11}$ minutes.

In 12 hours the hands meet 11 times, stand opposite 11 times and make a right angle 22 times.`,
            r`প্রতি মিনিটে মিনিটের কাঁটা $6 - 0.5 = 5.5^\circ$ করে কাছে আসে। $h$ টায় তাকে $30h$ ডিগ্রি পূরণ করতে হয়, তাই কাঁটা দুটি মেলে

$$\frac{30h}{5.5} = \frac{60h}{11} \text{ মিনিট পরে।}$$

মিনিট-ঘরে হিসাব: 60 মিনিটে সেটি 55 ঘর এগোয়, তাই $k$ ঘর এগোতে লাগে $\frac{12k}{11}$ মিনিট।

12 ঘণ্টায় কাঁটা দুটি 11 বার মেলে, 11 বার বিপরীতে থাকে আর 22 বার সমকোণ তৈরি করে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('A clock shows 6:20. Find the smaller angle between its two hands.', 'একটি ঘড়িতে 6:20 বাজে। দুটি কাঁটার মধ্যে ছোটো কোণটি বের করো।'),
          steps: [
            t('30 × 6 − 5.5 × 20 = 180 − 110.', 'কোণ = 30 × 6 − 5.5 × 20 = 180 − 110।'),
            t('= 70°.', 'অর্থাৎ = 70°।'),
          ],
          answer: t('70°', 'কোণ 70°'),
        },
        {
          question: t('What is the reflex angle between the hands of a clock at 9:12?', 'ঘড়িতে 9:12 বাজলে দুই কাঁটার মধ্যে প্রবৃদ্ধ কোণ (reflex angle) কত?'),
          steps: [
            t('30 × 9 − 5.5 × 12 = 270 − 66 = 204°.', 'পার্থক্য = 30 × 9 − 5.5 × 12 = 270 − 66 = 204°।'),
            t('The smaller angle is 360 − 204 = 156°, so the reflex angle is 204°.', 'ছোটো কোণ 360 − 204 = 156°, তাই প্রবৃদ্ধ কোণ 204°।'),
          ],
          answer: t('204°', 'কোণ 204°'),
        },
        {
          question: t('At what time between 7 and 8 o\'clock do the two hands of a clock coincide?', '7টা ও 8টার মধ্যে কখন ঘড়ির দুই কাঁটা একটার ওপর আর একটা মিলে যায়?'),
          steps: [
            t('At 7 o\'clock the gap is 210°.', '7টায় ফারাক 210°।'),
            t(r`210 ÷ 5.5 = $38\frac{2}{11}$ minutes.`, r`210 ÷ 5.5 = $38\frac{2}{11}$ মিনিট।`),
          ],
          answer: t(r`$38\frac{2}{11}$ minutes past 7`, r`7টা বেজে $38\frac{2}{11}$ মিনিটে`),
        },
        {
          question: t('In how many minutes does the minute hand gain 22 minute spaces on the hour hand?', 'মিনিটের কাঁটা ঘণ্টার কাঁটার চেয়ে 22 মিনিট-ঘর এগিয়ে যেতে কত মিনিট সময় নেয়?'),
          steps: [
            t('55 spaces are gained in 60 minutes.', '60 মিনিটে 55 ঘর এগোয়।'),
            t('22 × 60 ÷ 55 = 24 minutes.', '22 × 60 ÷ 55 = 24 মিনিট।'),
          ],
          answer: t('24 minutes', '24 মিনিট'),
        },
        {
          question: t('How many times in 12 hours do the hands of a clock make a right angle?', '12 ঘণ্টায় ঘড়ির দুই কাঁটা কতবার সমকোণ তৈরি করে?'),
          steps: [
            t('Twice in most hours would give 24.', 'প্রতি ঘণ্টায় দুবার ধরলে 24 হয়।'),
            t('But 3:00 and 9:00 are each shared by two hours, so there are 22.', 'কিন্তু 3:00 আর 9:00 দুটি করে ঘণ্টার ভাগে পড়ে, তাই 22 বার।'),
          ],
          answer: t('22', '22 বার'),
        },
        {
          question: pic('The figure shows a clock as it looks in a mirror. What is the actual time?', 'আয়নায় একটি ঘড়িকে যেমন দেখায়, ছবিতে তা-ই আছে। আসল সময় কত?', 2, 40, { mirror: true }),
          steps: [
            t('Read the picture by the usual places on the dial: it looks like 9:20.', 'ডায়ালের স্বাভাবিক জায়গা ধরে ছবিটি পড়ো: 9:20 মনে হয়।'),
            t('11:60 − 9:20 = 2:40.', 'আসল সময় 11:60 − 9:20 = 2:40।'),
          ],
          answer: t('2:40', 'সময় 2:40'),
        },
        {
          question: t('A clock strikes 5 times in 12 seconds at equal gaps. Starting with a stroke, how many times will it strike in 27 seconds?', 'একটি ঘড়ি সমান ফাঁকে 12 সেকেন্ডে 5 বার বাজে। একটি ধ্বনি দিয়ে শুরু করলে 27 সেকেন্ডে সেটি কতবার বাজবে?'),
          steps: [
            t('5 strokes have 4 gaps: one gap = 3 seconds.', '5টি ধ্বনিতে 4টি ফাঁক: একটি ফাঁক = 3 সেকেন্ড।'),
            t('27 ÷ 3 = 9 gaps, so 10 strokes.', '27 ÷ 3 = 9টি ফাঁক, তাই 10টি ধ্বনি।'),
          ],
          answer: t('10', '10 বার'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Any angle between h and h + 1', 'h ও h + 1 টার মধ্যে যেকোনো কোণ'),
          body: t(
            r`To get an angle of $\theta$ degrees, the minute hand must be either $\theta$ **behind** the hour hand (first time) or $\theta$ **ahead** of it (second time):

$$t = \frac{2}{11}(30h - \theta) \quad\text{and}\quad t = \frac{2}{11}(30h + \theta)$$

A value below 0 or above 60 falls outside this hour. For opposite hands take $\theta = 180$; only one of the two values stays inside the hour. Between 5 and 6 o'clock, and between 6 and 7, the hands are opposite only at exactly 6:00.`,
            r`$\theta$ ডিগ্রি কোণ পেতে মিনিটের কাঁটাকে ঘণ্টার কাঁটার $\theta$ **পিছনে** (প্রথমবার) বা $\theta$ **সামনে** (দ্বিতীয়বার) থাকতে হয়:

$$t = \frac{2}{11}(30h - \theta) \quad\text{এবং}\quad t = \frac{2}{11}(30h + \theta)$$

0-র কম বা 60-এর বেশি মান এই ঘণ্টার বাইরে। বিপরীত কাঁটার জন্য $\theta = 180$ ধরো; দুটি মানের একটিই ঘণ্টার ভিতরে থাকে। 5টা-6টা এবং 6টা-7টার মধ্যে কাঁটা বিপরীতে থাকে শুধু ঠিক 6:00-য়।`,
          ),
        },
        {
          heading: t('Fast and slow clocks', 'দ্রুত ও ধীর ঘড়ি'),
          body: t(
            r`A clock that gains 4 minutes an hour counts 64 minutes while 60 real minutes pass. So from its reading you find the correct time by **dividing by 64**, not by taking 4 minutes off each shown hour.

A watch that goes from slow to fast passes through the correct time on the way. If it is $a$ minutes slow and, after $D$ hours, $b$ minutes fast, it was right after $\frac{a}{a+b} \times D$ hours.`,
            r`যে ঘড়ি ঘণ্টায় 4 মিনিট এগোয়, আসল 60 মিনিটে সে 64 মিনিট গোনে। তাই তার দেখানো সময় থেকে ঠিক সময় বের করতে **64 দিয়ে ভাগ** করো; দেখানো প্রতি ঘণ্টা থেকে 4 মিনিট বাদ দিলে ভুল হবে।

যে ঘড়ি পিছিয়ে থাকা অবস্থা থেকে এগিয়ে যায়, সে মাঝখানে একবার ঠিক সময় দেখায়। যদি $a$ মিনিট পিছিয়ে থাকে এবং $D$ ঘণ্টা পরে $b$ মিনিট এগিয়ে যায়, তবে সে ঠিক ছিল $\frac{a}{a+b} \times D$ ঘণ্টা পরে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Between 7 and 8 o\'clock, at what time do the hands of a clock make a right angle for the second time?', '7টা ও 8টার মধ্যে ঘড়ির দুই কাঁটা দ্বিতীয়বার কখন সমকোণ তৈরি করে?'),
          steps: [
            t('Second right angle: the minute hand is 90° ahead, so it gains 210 + 90 = 300°.', 'দ্বিতীয় সমকোণে মিনিটের কাঁটা 90° সামনে, তাই সেটি এগোয় 210 + 90 = 300°।'),
            t(r`300 × 2/11 = $54\frac{6}{11}$ minutes.`, r`300 × 2/11 = $54\frac{6}{11}$ মিনিট।`),
          ],
          answer: t(r`$54\frac{6}{11}$ minutes past 7`, r`7টা বেজে $54\frac{6}{11}$ মিনিটে`),
        },
        {
          question: t('Between 4 and 5 o\'clock the hands of a clock are 60° apart twice. When does this happen for the second time?', '4টা ও 5টার মধ্যে ঘড়ির দুই কাঁটার কোণ দুবার 60° হয়। দ্বিতীয়বার কখন হয়?'),
          steps: [
            t('The minute hand must gain 120 + 60 = 180°.', 'মিনিটের কাঁটাকে এগোতে হবে 120 + 60 = 180°।'),
            t(r`180 × 2/11 = $32\frac{8}{11}$ minutes.`, r`180 × 2/11 = $32\frac{8}{11}$ মিনিট।`),
          ],
          answer: t(r`$32\frac{8}{11}$ minutes past 4`, r`4টা বেজে $32\frac{8}{11}$ মিনিটে`),
        },
        {
          question: t('A clock gains 4 minutes in every 3 hours of correct time. It was set right at 6:00 am. The clock now shows 6:16 pm on the same day. What is the correct time?', 'একটি ঘড়ি ঠিক সময়ের প্রতি 3 ঘণ্টায় 4 মিনিট এগিয়ে যায়। সকাল 6:00-য় ঘড়িটি ঠিক করা হয়েছিল। একই দিনে ঘড়িটি এখন দেখাচ্ছে সন্ধ্যা 6:16। ঠিক সময় কত?'),
          steps: [
            t('3 correct hours = 184 minutes on this clock.', 'ঠিক 3 ঘণ্টা = এই ঘড়ির 184 মিনিট।'),
            t('The clock has moved 736 minutes: 736 ÷ 184 = 4 blocks = 12 hours. Correct time = 6:00 pm.', 'ঘড়িটি এগিয়েছে 736 মিনিট: 736 ÷ 184 = 4টি ভাগ = 12 ঘণ্টা। ঠিক সময় = সন্ধ্যা 6:00।'),
          ],
          answer: t('6:00 pm', 'সন্ধ্যা 6:00'),
        },
        {
          question: t('A watch is 3 minutes slow at 8:00 am on Monday. It gains uniformly and is 5 minutes fast at 8:00 am on Tuesday. When did it show the correct time?', 'সোমবার সকাল 8:00-য় একটি হাতঘড়ি 3 মিনিট পিছিয়ে ছিল। ঘড়িটি সমান হারে এগোতে থাকে এবং মঙ্গলবার সকাল 8:00-য় 5 মিনিট এগিয়ে যায়। কখন ঘড়িটি ঠিক সময় দেখিয়েছিল?'),
          steps: [
            t('In 24 hours it gains 3 + 5 = 8 minutes.', '24 ঘণ্টায় এগোয় 3 + 5 = 8 মিনিট।'),
            t('It is right after gaining 3 minutes: 24 × 3/8 = 9 hours, that is at 5:00 pm on Monday.', '3 মিনিট এগোলেই ঠিক হয়: 24 × 3/8 = 9 ঘণ্টা, অর্থাৎ সোমবার বিকেল 5:00-য়।'),
          ],
          answer: t('5:00 pm on Monday', 'সোমবার বিকেল 5:00'),
        },
        {
          question: t('Two clocks are set right at the same moment. One gains 2 minutes an hour and the other loses 3 minutes an hour. After how many hours will they differ by 45 minutes?', 'দুটি ঘড়ি একই সময়ে ঠিক করা হল। একটি ঘণ্টায় 2 মিনিট এগিয়ে যায়, অন্যটি ঘণ্টায় 3 মিনিট পিছিয়ে পড়ে। কত ঘণ্টা পরে ঘড়ি দুটির সময়ের তফাত 45 মিনিট হবে?'),
          steps: [
            t('The gap grows by 2 + 3 = 5 minutes an hour.', 'তফাত ঘণ্টায় বাড়ে 2 + 3 = 5 মিনিট।'),
            t('45 ÷ 5 = 9 hours.', '45 ÷ 5 = 9 ঘণ্টা।'),
          ],
          answer: t('9 hours', '9 ঘণ্টা'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A simple plan for every clock question', 'ঘড়ির যেকোনো প্রশ্নের সহজ কৌশল'),
    sections: [
      { heading: t('1. See what kind it is', '১. প্রশ্নের ধরন চেনো'), body: t('Angle, meeting time, mirror, fast or slow clock, or striking. Each has one small rule.', 'কোণ, কাঁটা মেলার সময়, আয়না, দ্রুত-ধীর ঘড়ি, নাকি ঘণ্টা বাজা। প্রতিটির একটি করে ছোটো নিয়ম আছে।') },
      { heading: t('2. Measure both hands from 12', '২. দুই কাঁটাকেই 12 থেকে মাপো'), body: t(r`Hour hand $30H + 0.5M$, minute hand $6M$. Draw a small circle if you are unsure.`, r`ঘণ্টার কাঁটা $30H + 0.5M$, মিনিটের কাঁটা $6M$। সন্দেহ হলে একটি ছোটো বৃত্ত আঁকো।`) },
      { heading: t('3. For meeting times, think of a chase', '৩. কাঁটা মেলার প্রশ্নে তাড়া করার কথা ভাবো'), body: t('Find the degrees to be gained, then multiply by 2/11. Keep the fraction; do not round it.', 'কত ডিগ্রি এগোতে হবে বের করো, তারপর 2/11 দিয়ে গুণ করো। ভগ্নাংশটি রেখে দাও, কাছাকাছি সংখ্যা ধরো না।') },
      { heading: t('4. Mirror: make 12 hours', '৪. আয়না: 12 ঘণ্টা পূরণ করো'), body: t('The answer plus the given time must be 12:00. Check by adding.', 'উত্তর আর দেওয়া সময় যোগ করলে 12:00 হতে হবে। যোগ করে মিলিয়ে নাও।') },
      { heading: t('5. Fast or slow: more or less?', '৫. দ্রুত না ধীর: বেশি না কম?'), body: t('Before choosing, ask: should the answer be later or earlier than the correct time? This removes half the options.', 'বিকল্প বাছার আগে ভাবো: উত্তরটি ঠিক সময়ের পরে হওয়া উচিত, না আগে? এতে অর্ধেক বিকল্প বাদ যায়।') },
      { heading: t('6. Striking: count gaps', '৬. ঘণ্টা বাজা: ফাঁক গোনো'), body: t('Write "strokes − 1 = gaps" first, then do the division.', 'আগে লেখো "ধ্বনি − 1 = ফাঁক", তারপর ভাগ করো।') },
    ],
  },
  practice: {
    question: t('At what time between 8 and 9 o\'clock do the two hands of a clock coincide?', '8টা ও 9টার মধ্যে কখন ঘড়ির দুই কাঁটা একটার ওপর আর একটা মিলে যায়?'),
    steps: [
      t('At 8 o\'clock the minute hand is 240° behind.', '8টায় মিনিটের কাঁটা 240° পিছনে।'),
      t(r`240 × 2/11 = $43\frac{7}{11}$ minutes.`, r`240 × 2/11 = $43\frac{7}{11}$ মিনিট।`),
    ],
    answer: t(r`$43\frac{7}{11}$ minutes past 8`, r`8টা বেজে $43\frac{7}{11}$ মিনিটে`),
  },
  rules: [
    {
      label: t('Angle between the hands', 'দুই কাঁটার মধ্যে কোণ'),
      latex: r`\theta = |30H - 5.5M|`,
      explain: t('If it is more than 180°, subtract from 360° for the smaller angle.', '180°-এর বেশি হলে ছোটো কোণের জন্য 360° থেকে বাদ দাও।'),
    },
    {
      label: t('Time when the hands reach an angle', 'কাঁটা নির্দিষ্ট কোণে পৌঁছোনোর সময়'),
      latex: r`t = \tfrac{2}{11}(30h \pm \theta)`,
      explain: t('Minutes after h o\'clock. For meeting, θ = 0.', 'h টার পরে মিনিট। মিলে যাওয়ার জন্য θ = 0।'),
    },
    {
      label: t('Mirror time', 'আয়নার সময়'),
      latex: r`\text{mirror} = 11{:}60 - \text{time}`,
      explain: t('For 12 something, use 23:60.', '12টার কিছু পরের সময় হলে 23:60 নাও।'),
    },
    {
      label: t('Strokes and gaps', 'ধ্বনি ও ফাঁক'),
      latex: r`T_m = \frac{(m-1)\,T_n}{n-1}`,
      explain: t(r`If $n$ strokes take $T_n$ seconds, this gives the time for $m$ strokes. The time depends on the gaps.`, r`$n$ টি ধ্বনিতে $T_n$ সেকেন্ড লাগলে এটি থেকে $m$ টি ধ্বনির সময় পাওয়া যায়। সময় নির্ভর করে ফাঁকের ওপর।`),
    },
    {
      label: t('A watch that was slow and became fast', 'পিছিয়ে থাকা ঘড়ি যখন এগিয়ে যায়'),
      latex: r`\text{right after } \frac{a}{a+b} \times D`,
      explain: t('a = minutes slow at first, b = minutes fast after time D.', 'a = শুরুতে কত মিনিট পিছিয়ে, b = D সময় পরে কত মিনিট এগিয়ে।'),
    },
  ],
  tips: [
    t('The hour hand moves all the time; at 4:30 it is halfway between 4 and 5.', 'ঘণ্টার কাঁটা সবসময় চলে; 4:30-এ সেটি 4 আর 5-এর মাঝখানে।'),
    t('In 12 hours: meet 11, opposite 11, right angle 22. Double them for a day.', '12 ঘণ্টায়: মেলে 11 বার, বিপরীতে 11 বার, সমকোণ 22 বার। পুরো দিনের জন্য দ্বিগুণ করো।'),
    t('Two meetings of the hands are 65 and 5/11 minutes apart, not 60.', 'কাঁটা দুবার মেলার মাঝে সময় 65 পূর্ণ 5/11 মিনিট, 60 মিনিট নয়।'),
    t('A gaining clock shows a later time; a losing clock shows an earlier time.', 'এগিয়ে যাওয়া ঘড়ি পরের সময় দেখায়, পিছিয়ে পড়া ঘড়ি আগের সময়।'),
    t('For striking, divide by strokes − 1, never by strokes.', 'ঘণ্টা বাজার অঙ্কে ধ্বনি − 1 দিয়ে ভাগ করো, ধ্বনি দিয়ে নয়।'),
  ],
};
