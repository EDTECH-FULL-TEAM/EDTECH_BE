'use strict';

// Chapter lesson: Calendar. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const ex = (question, given, find, method, steps, answer, why) => ({ question, given, find, method, steps, answer, why });

module.exports = {
  subject: 'reasoning',
  topic: 'calendar',
  title: t('Calendar', 'ক্যালেন্ডার'),
  emoji: '🗓️',
  intro: t(
    'When is the next holiday, what day will the rent be due after 45 days, on which day were you born? Calendar questions need only one idea: the days of the week repeat every 7 days.',
    'পরের ছুটি কবে, 45 দিন পরে ভাড়া দেওয়ার দিন কী বার পড়বে, তুমি কোন বারে জন্মেছিলে? ক্যালেন্ডারের প্রশ্নে একটাই মূল কথা: প্রতি 7 দিন পরে সপ্তাহের বার ঘুরে আসে।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('The week is a circle of 7', 'সপ্তাহ হল 7-এর একটা চক্র'),
          body: t(
            r`The days go **Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday** and then Sunday again.

So after 7, 14, 21 or 70 days it is the **same day**. For any number of days, only the **remainder** after dividing by 7 matters.

Example: 30 days after a Monday. $30 = 4 \times 7 + 2$, so move 2 days: **Wednesday**. For "days ago", move backwards.`,
            r`বারগুলি পরপর আসে: **রবিবার, সোমবার, মঙ্গলবার, বুধবার, বৃহস্পতিবার, শুক্রবার, শনিবার**, তারপর আবার রবিবার।

তাই 7, 14, 21 বা 70 দিন পরে **একই বার** থাকে। যত দিনই হোক, 7 দিয়ে ভাগ করে শুধু **ভাগশেষ** ধরতে হবে।

উদাহরণ: সোমবারের 30 দিন পরে। $30 = 4 \times 7 + 2$, তাই 2 দিন এগোও: **বুধবার**। "দিন আগে" হলে পিছন দিকে গোনো।`,
          ),
        },
        {
          heading: t('Yesterday, tomorrow and the days around', 'গতকাল, আগামীকাল ও আশেপাশের দিন'),
          body: t(
            r`Draw five boxes in a row:

| day before yesterday | yesterday | **today** | tomorrow | day after tomorrow |
|---|---|---|---|---|
| −2 | −1 | **0** | +1 | +2 |

First find **today** from the clue, then go to the day asked.`,
            r`পরপর পাঁচটা ঘর আঁকো:

| গত পরশু | গতকাল | **আজ** | আগামীকাল | আগামী পরশু |
|---|---|---|---|---|
| −2 | −1 | **0** | +1 | +2 |

আগে দেওয়া তথ্য থেকে **আজ** বের করো, তারপর চাওয়া দিনে যাও।`,
          ),
        },
        {
          heading: t('Months and leap years', 'মাস ও লিপ ইয়ার'),
          body: t(
            r`- 31 days: January, March, May, July, August, October, December
- 30 days: April, June, September, November
- February: 28 days, but **29 days in a leap year**

A year is a leap year if it divides by 4. A **century year** (1800, 1900, 2000) must divide by **400**. So 2000 is a leap year, 1900 is not.`,
            r`- 31 দিন: জানুয়ারি, মার্চ, মে, জুলাই, আগস্ট, অক্টোবর, ডিসেম্বর
- 30 দিন: এপ্রিল, জুন, সেপ্টেম্বর, নভেম্বর
- ফেব্রুয়ারি: 28 দিন, তবে **লিপ ইয়ারে (অধিবর্ষে) 29 দিন**

4 দিয়ে বিভাজ্য বছর লিপ ইয়ার। তবে **শতাব্দীর বছর** (1800, 1900, 2000) হলে **400** দিয়ে বিভাজ্য হতে হবে। তাই 2000 লিপ ইয়ার, 1900 নয়।`,
          ),
        },
      ],
      examples: [
        ex(t('Today is Tuesday. What day of the week will it be 61 days from today?', 'আজ মঙ্গলবার। আজ থেকে 61 দিন পরে কী বার হবে?'),
          t('Today is Tuesday.', 'আজ মঙ্গলবার।'), t('The day after 61 days.', '61 দিন পরের বার।'), t('Keep the remainder of 61 ÷ 7.', '61 ÷ 7-এর ভাগশেষ নাও।'),
          [t('61 = 8 × 7 + 5.', '61 = 8 × 7 + 5, ভাগশেষ 5।'), t('Tuesday + 5 = Sunday.', 'মঙ্গলবার + 5 = রবিবার।')],
          t('Sunday', 'রবিবার'), t('The 56 full-week days bring us back to Tuesday.', '56 দিন পুরো সপ্তাহ, তাতে আবার মঙ্গলবারই হয়।')),
        ex(t('Today is Friday. What day of the week was it 45 days ago?', 'আজ শুক্রবার। আজ থেকে 45 দিন আগে কী বার ছিল?'),
          t('Today is Friday.', 'আজ শুক্রবার।'), t('The day 45 days ago.', '45 দিন আগের বার।'), t('Remainder of 45 ÷ 7, then go back.', '45 ÷ 7-এর ভাগশেষ বের করে পিছোও।'),
          [t('45 = 6 × 7 + 3.', '45 = 6 × 7 + 3, ভাগশেষ 3।'), t('3 days before Friday is Tuesday.', 'শুক্রবারের 3 দিন আগে মঙ্গলবার।')],
          t('Tuesday', 'মঙ্গলবার'), t('"Ago" means backwards.', '"আগে" মানে পিছন দিকে।')),
        ex(t('Yesterday was Monday. What day will it be the day after tomorrow?', 'গতকাল ছিল সোমবার। আগামী পরশু কী বার?'),
          t('Yesterday was Monday.', 'গতকাল সোমবার ছিল।'), t('The day after tomorrow.', 'আগামী পরশুর বার।'), t('Find today first.', 'আগে আজ বের করো।'),
          [t('Today is Tuesday.', 'আজ মঙ্গলবার।'), t('Tuesday + 2 = Thursday.', 'মঙ্গলবার + 2 = বৃহস্পতিবার।')],
          t('Thursday', 'বৃহস্পতিবার'), t('Yesterday to the day after tomorrow is 3 steps.', 'গতকাল থেকে আগামী পরশু 3 ধাপ।')),
        ex(t('The day before yesterday was Thursday. What day will it be the day after tomorrow?', 'গত পরশু ছিল বৃহস্পতিবার। আগামী পরশু কী বার?'),
          t('2 days ago was Thursday.', '2 দিন আগে বৃহস্পতিবার ছিল।'), t('2 days from today.', 'আজ থেকে 2 দিন পরের বার।'), t('Total jump is 4 days.', 'মোট 4 দিনের লাফ।'),
          [t('Today = Thursday + 2 = Saturday.', 'আজ = বৃহস্পতিবার + 2 = শনিবার।'), t('Saturday + 2 = Monday.', 'শনিবার + 2 = সোমবার।')],
          t('Monday', 'সোমবার'), t('From −2 to +2 is 4 days.', '−2 থেকে +2 হল 4 দিন।')),
        ex(t('The first day of a training course is a Monday. It runs every day without a break. On which day of the week is its 30th day?', 'একটি প্রশিক্ষণ কোর্সের প্রথম দিন সোমবার। কোনো ছুটি ছাড়া রোজ চলে। এর 30তম দিনটি কী বার?'),
          t('Day 1 is Monday.', '1ম দিন সোমবার।'), t('The day of the 30th day.', '30তম দিনের বার।'), t('Day 30 is 29 days after day 1.', '30তম দিন 1ম দিনের 29 দিন পরে।'),
          [t('29 = 4 × 7 + 1.', '29 = 4 × 7 + 1, ভাগশেষ 1।'), t('Monday + 1 = Tuesday.', 'সোমবার + 1 = মঙ্গলবার।')],
          t('Tuesday', 'মঙ্গলবার'), t('Days 1, 8, 15, 22, 29 are Mondays.', '1, 8, 15, 22, 29 নম্বর দিন সোমবার।')),
        ex(t('The 1st of a month is a Monday. What is the date of the third Friday of that month?', 'একটি মাসের 1 তারিখ সোমবার। ওই মাসের তৃতীয় শুক্রবার কত তারিখে?'),
          t('1st is Monday.', '1 তারিখ সোমবার।'), t('The third Friday.', 'তৃতীয় শুক্রবার।'), t('First Friday, then add 7 twice.', 'প্রথম শুক্রবার, তারপর দুবার 7 যোগ।'),
          [t('Friday is 4 days after Monday: the 5th.', 'সোমবারের 4 দিন পরে শুক্রবার: 5 তারিখ।'), t('5 + 14 = 19.', '5 + 14 = 19, তাই 19 তারিখ।')],
          t('19th', '19 তারিখ'), t('Fridays are 5, 12, 19.', 'শুক্রবারগুলি 5, 12, 19।')),
        ex(t('A month has 31 days and its 1st is a Friday. How many Sundays are there in that month?', 'একটি মাসে 31 দিন, আর তার 1 তারিখ শুক্রবার। ওই মাসে কতগুলি রবিবার আছে?'),
          t('31 days; 1st is Friday.', '31 দিন; 1 তারিখ শুক্রবার।'), t('The number of Sundays.', 'রবিবারের সংখ্যা।'), t('List every Sunday.', 'সব রবিবার লেখো।'),
          [t('First Sunday: the 3rd.', 'প্রথম রবিবার: 3 তারিখ।'), t('3, 10, 17, 24, 31.', 'রবিবার: 3, 10, 17, 24, 31।')],
          t('5', '5টি'), t('The first 3 dates of a 31-day month give the days that come 5 times.', '31 দিনের মাসে প্রথম 3 তারিখের বার 5 বার আসে।')),
        ex(t('3 March 2025 is a Monday. What day of the week is 27 March 2025?', '3 মার্চ 2025 সোমবার। 27 মার্চ 2025 কী বার?'),
          t('3 March is Monday.', '3 মার্চ সোমবার।'), t('The day on 27 March.', '27 মার্চের বার।'), t('Same month: subtract the dates.', 'একই মাস: তারিখ বিয়োগ করো।'),
          [t('27 − 3 = 24 = 3 × 7 + 3.', '27 − 3 = 24 = 3 × 7 + 3, ভাগশেষ 3।'), t('Monday + 3 = Thursday.', 'সোমবার + 3 = বৃহস্পতিবার।')],
          t('Thursday', 'বৃহস্পতিবার'), t('Only the 3 extra days move the day.', 'বাড়তি 3 দিনই বার বদলায়।')),
        ex(t('Which is the first leap year after 2096?', '2096 সালের পরে প্রথম লিপ ইয়ার কোনটি?'),
          t('2096 is a leap year.', '2096 একটি লিপ ইয়ার।'), t('The next leap year.', 'পরের লিপ ইয়ার।'), t('Check multiples of 4 and the century rule.', '4-এর গুণিতক আর শতাব্দীর নিয়ম দেখো।'),
          [t('2100 divides by 4 but not by 400.', '2100 4 দিয়ে বিভাজ্য, কিন্তু 400 দিয়ে নয়।'), t('The next one is 2104.', 'তার পরেরটি 2104।')],
          t('2104', '2104 সাল'), t('2100 has only 28 days in February.', '2100 সালের ফেব্রুয়ারিতে 28 দিন।')),
        ex(t('1 January of an ordinary (non-leap) year is a Wednesday. What day is 31 December of the same year?', 'একটি সাধারণ বছরের (লিপ ইয়ার নয়) 1 জানুয়ারি বুধবার। ওই বছরের 31 ডিসেম্বর কী বার?'),
          t('1 January is Wednesday; 365 days.', '1 জানুয়ারি বুধবার; বছরে 365 দিন।'), t('The last day of the year.', 'বছরের শেষ দিনের বার।'), t('31 December is 364 days later.', '31 ডিসেম্বর 364 দিন পরে।'),
          [t('364 = 52 × 7, remainder 0.', '364 = 52 × 7, ভাগশেষ 0।'), t('So it is also Wednesday.', 'তাই সেটিও বুধবার।')],
          t('Wednesday', 'বুধবার'), t('An ordinary year starts and ends on the same day.', 'সাধারণ বছর যে বারে শুরু, সেই বারেই শেষ।')),
        ex(t('Rina remembers that the birthday of a friend is after the 15th but before the 18th of February. A neighbour remembers that it is after the 16th but before the 19th of February. If both are correct, on which date is the birthday?', 'রীনার মনে আছে, এক বন্ধুর জন্মদিন ফেব্রুয়ারি মাসের 15 তারিখের পরে কিন্তু 18 তারিখের আগে। এক প্রতিবেশীর মনে আছে, সেটি ফেব্রুয়ারি মাসের 16 তারিখের পরে কিন্তু 19 তারিখের আগে। দুজনের কথাই ঠিক হলে, জন্মদিনটি কোন তারিখে?'),
          t('Two ranges of dates.', 'তারিখের দুটি সীমা।'), t('The one date in both.', 'দুটিতেই থাকা তারিখ।'), t('Write both lists.', 'দুটি তালিকা লেখো।'),
          [t('First list: 16, 17.', 'প্রথম তালিকা: 16, 17।'), t('Second list: 17, 18. Common: 17.', 'দ্বিতীয় তালিকা: 17, 18। সাধারণ: 17।')],
          t('17 February', '17 ফেব্রুয়ারি'), t('"After 15" and "before 18" leave out 15 and 18.', '"15-র পরে" আর "18-র আগে" বললে 15 ও 18 বাদ।')),
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Odd days', 'অতিরিক্ত দিন (odd days)'),
          body: t(
            r`**Odd days** are the days left over after taking away full weeks.

- Ordinary year: $365 = 52 \times 7 + 1$, so **1** odd day.
- Leap year: $366 = 52 \times 7 + 2$, so **2** odd days.
- A 31-day month has 3, a 30-day month has 2, February has 0 (1 in a leap year).

So the same date in the next year moves **1 day** ahead, or **2 days** if 29 February lies in between.`,
            r`পুরো সপ্তাহ বাদ দিলে যে কয়টা দিন বাকি থাকে, সেগুলিই **অতিরিক্ত দিন**।

- সাধারণ বছর: $365 = 52 \times 7 + 1$, তাই অতিরিক্ত দিন **1**।
- লিপ ইয়ার: $366 = 52 \times 7 + 2$, তাই অতিরিক্ত দিন **2**।
- 31 দিনের মাসে 3, 30 দিনের মাসে 2, ফেব্রুয়ারিতে 0 (লিপ ইয়ারে 1)।

তাই পরের বছরে একই তারিখের বার **1 দিন** এগোয়, আর মাঝে 29 ফেব্রুয়ারি পড়লে **2 দিন**।`,
          ),
        },
        {
          heading: t('The same calendar again', 'আবার একই ক্যালেন্ডার'),
          body: t(
            r`An old calendar can be used again when the new year (1) starts on the **same day** and (2) is of the **same type** (leap or ordinary).

Between 1901 and 2099 there is a fixed pattern:

- leap year: repeats after **28** years
- year just after a leap year: after **6** years
- the other two ordinary years: after **11** years`,
            r`পুরোনো ক্যালেন্ডার তখনই আবার চলে যখন নতুন বছরটি (1) **একই বারে** শুরু হয় আর (2) **একই ধরনের** (লিপ বা সাধারণ) হয়।

1901 থেকে 2099-এর মধ্যে একটা বাঁধা নিয়ম আছে:

- লিপ ইয়ার: **28** বছর পরে ফেরে
- লিপ ইয়ারের ঠিক পরের বছর: **6** বছর পরে
- বাকি দুটি সাধারণ বছর: **11** বছর পরে`,
          ),
        },
      ],
      examples: [
        {
          question: t('15 August 2020 is a Saturday. What day of the week is 15 August 2023?', '15 আগস্ট 2020 শনিবার। 15 আগস্ট 2023 কী বার?'),
          steps: [
            t('3 years, and no 29 February between these two dates.', '3 বছর, আর দুই তারিখের মাঝে কোনো 29 ফেব্রুয়ারি নেই।'),
            t('Saturday + 3 = Tuesday.', 'শনিবার + 3 = মঙ্গলবার।'),
          ],
          answer: t('Tuesday', 'মঙ্গলবার'),
        },
        {
          question: t('How many leap years are there from 1897 to 1924, counting both 1897 and 1924?', '1897 থেকে 1924 সাল পর্যন্ত (1897 ও 1924 দুটিই ধরে) কতগুলি লিপ ইয়ার আছে?'),
          steps: [
            t('Multiples of 4: 1900, 1904, ..., 1924 = 7.', '4-এর গুণিতক: 1900, 1904, ..., 1924 = 7টি।'),
            t('1900 is not a leap year: 7 − 1 = 6.', '1900 লিপ ইয়ার নয়: 7 − 1 = 6।'),
          ],
          answer: t('6', '6টি'),
        },
        {
          question: t('Which is the first year after 2023 that has the same calendar as 2023?', '2023 সালের পরে প্রথম কোন সালের ক্যালেন্ডার 2023-এর মতো হবে?'),
          steps: [
            t('2023 is three years after the leap year 2020, so wait 11 years.', '2023 হল লিপ ইয়ার 2020-র তিন বছর পরের, তাই 11 বছর অপেক্ষা।'),
            t('2023 + 11 = 2034.', 'অর্থাৎ 2023 + 11 = 2034।'),
          ],
          answer: t('2034', '2034 সাল'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Day of any date', 'যেকোনো তারিখের বার'),
          body: t(
            r`Count the odd days from the very beginning. Remainder 0 = Sunday, 1 = Monday, 2 = Tuesday, ..., 6 = Saturday.

| Years | Odd days |
|---|---|
| 100 | 5 |
| 200 | 3 |
| 300 | 1 |
| 400 | 0 |

Steps: (1) take the completed years (year − 1); (2) remove 400s, use the table for the 100s; (3) for the rest add years + leap years; (4) add the days of this year up to the date; (5) divide by 7.`,
            r`একেবারে শুরু থেকে অতিরিক্ত দিন গোনো। ভাগশেষ 0 = রবিবার, 1 = সোমবার, 2 = মঙ্গলবার, ..., 6 = শনিবার।

| বছর | অতিরিক্ত দিন |
|---|---|
| 100 | 5 |
| 200 | 3 |
| 300 | 1 |
| 400 | 0 |

ধাপ: (1) পূর্ণ বছর নাও (সাল − 1); (2) 400-র ভাগ বাদ দাও, 100-র জন্য ছকটি দেখো; (3) বাকির জন্য বছর + লিপ ইয়ার যোগ করো; (4) চলতি বছরে ওই তারিখ পর্যন্ত দিন যোগ করো; (5) 7 দিয়ে ভাগ করো।`,
          ),
        },
        {
          heading: t('Puzzles with a weekday clue', 'বারের সূত্রওয়ালা ধাঁধা'),
          body: t(
            r`If the clue names a day ("a Wednesday in March"), first write all the dates of that day. If the 1st of March is a Saturday, the Wednesdays are 5, 12, 19, 26. Then cut the list with the other clues until one date is left.`,
            r`সূত্রে কোনো বারের নাম থাকলে ("মার্চের কোনো এক বুধবার"), আগে সেই বারের সব তারিখ লেখো। 1 মার্চ শনিবার হলে বুধবারগুলি 5, 12, 19, 26। তারপর বাকি সূত্র দিয়ে তালিকা ছাঁটো, যতক্ষণ একটি তারিখ থাকে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('What day of the week is 26 January 1950?', '26 জানুয়ারি 1950 কী বার?'),
          steps: [
            t('1949 = 1600 + 300 + 49. 1600 gives 0 and 300 gives 1.', '1949 = 1600 + 300 + 49। 1600-তে 0, 300-তে 1।'),
            t('49 years: 49 + 12 = 61, which leaves 5.', '49 বছর: 49 + 12 = 61, ভাগশেষ 5।'),
            t('1 + 5 + 26 = 32, remainder 4: Thursday.', '1 + 5 + 26 = 32, ভাগশেষ 4: বৃহস্পতিবার।'),
          ],
          answer: t('Thursday', 'বৃহস্পতিবার'),
        },
        {
          question: t('It will be Saturday 9 days after tomorrow. What day was it 11 days before yesterday?', 'আগামীকালের 9 দিন পরে শনিবার হবে। গতকালের 11 দিন আগে কী বার ছিল?'),
          steps: [
            t('10 days after today is Saturday, so today is Wednesday.', 'আজ থেকে 10 দিন পরে শনিবার, তাই আজ বুধবার।'),
            t('11 days before yesterday is 12 days ago: 12 leaves 5, and 5 days before Wednesday is Friday.', 'গতকালের 11 দিন আগে মানে আজ থেকে 12 দিন আগে: ভাগশেষ 5, বুধবারের 5 দিন আগে শুক্রবার।'),
          ],
          answer: t('Friday', 'শুক্রবার'),
        },
        {
          question: t('A month of 30 days has five Mondays and five Tuesdays. What day of the week is the 1st of that month?', '30 দিনের একটি মাসে পাঁচটি সোমবার ও পাঁচটি মঙ্গলবার আছে। ওই মাসের 1 তারিখ কী বার?'),
          steps: [
            t('30 = 4 weeks + 2 days, so only the days of the 1st and 2nd come five times.', '30 = 4 সপ্তাহ + 2 দিন, তাই শুধু 1 ও 2 তারিখের বার পাঁচবার আসে।'),
            t('So the 1st is Monday and the 2nd is Tuesday.', 'তাই 1 তারিখ সোমবার আর 2 তারিখ মঙ্গলবার।'),
          ],
          answer: t('Monday', 'সোমবার'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A simple plan for every calendar question', 'ক্যালেন্ডারের যেকোনো প্রশ্নের সহজ কৌশল'),
    sections: [
      { heading: t('1. Decide the direction', '১. দিক ঠিক করো'), body: t('Is the asked day later (go forward) or earlier (go backward)? Mark it before counting.', 'চাওয়া দিনটি পরে (সামনে গোনো) না আগে (পিছনে গোনো)? গোনার আগেই ঠিক করে নাও।') },
      { heading: t('2. Count the gap, then keep the remainder', '২. ব্যবধান গোনো, তারপর ভাগশেষ রাখো'), body: t('Divide by 7. The full weeks never change the day.', '7 দিয়ে ভাগ করো। পুরো সপ্তাহে বার বদলায় না।') },
      { heading: t('3. Watch the end points', '৩. শুরু আর শেষ খেয়াল করো'), body: t('The 30th day is 29 days after the 1st. "Counting both days" adds 1 to the difference.', '30তম দিন 1ম দিনের 29 দিন পরে। "দুটি দিনই ধরে" বললে বিয়োগফলে 1 যোগ হয়।') },
      { heading: t('4. Look for 29 February', '৪. 29 ফেব্রুয়ারি খোঁজো'), body: t('When you cross years, check every leap year in between. Remember that 1900 and 2100 are not leap years.', 'বছর পার হলে মাঝের প্রতিটি লিপ ইয়ার দেখো। মনে রাখো 1900 ও 2100 লিপ ইয়ার নয়।') },
      { heading: t('5. Check with a nearby fact', '৫. কাছের কোনো তথ্য দিয়ে মিলিয়ে নাও'), body: t('Wrong options are usually one day off or in the wrong direction. Recount the gap once before marking.', 'ভুল বিকল্পগুলি সাধারণত একদিন আগে-পরে বা উল্টো দিকের হয়। দাগ দেওয়ার আগে ব্যবধান আর একবার গোনো।') },
    ],
  },
  practice: {
    question: t('1 January 2024 is a Monday. What day of the week is 1 March 2024?', '1 জানুয়ারি 2024 সোমবার। 1 মার্চ 2024 কী বার?'),
    steps: [
      t('2024 is a leap year. Days from 1 January to 1 March = 31 + 29 = 60.', '2024 লিপ ইয়ার। 1 জানুয়ারি থেকে 1 মার্চ পর্যন্ত ব্যবধান = 31 + 29 = 60 দিন।'),
      t('60 = 8 × 7 + 4, and Monday + 4 = Friday.', '60 = 8 × 7 + 4, আর সোমবার + 4 = শুক্রবার।'),
    ],
    answer: t('Friday', 'শুক্রবার'),
  },
  rules: [
    { label: t('Only the remainder matters', 'শুধু ভাগশেষই আসল'), latex: r`\text{day shift} = \text{days} \bmod 7`, explain: t('Full weeks bring you back to the same day.', 'পুরো সপ্তাহ পরে আবার একই বার।') },
    { label: t('Leap year', 'লিপ ইয়ার'), explain: t('Divisible by 4; a century year only if divisible by 400.', '4 দিয়ে বিভাজ্য; শতাব্দীর বছর হলে 400 দিয়ে বিভাজ্য হতে হবে।') },
    { label: t('Odd days of a year', 'বছরের অতিরিক্ত দিন'), latex: r`365 \to 1,\qquad 366 \to 2`, explain: t('The next year\'s same date moves 1 or 2 days ahead.', 'পরের বছরের একই তারিখের বার 1 বা 2 দিন এগোয়।') },
    { label: t('Odd days of centuries', 'শতাব্দীর অতিরিক্ত দিন'), latex: r`100 \to 5,\ 200 \to 3,\ 300 \to 1,\ 400 \to 0`, explain: t('Used to find the day of any date.', 'যেকোনো তারিখের বার বের করতে লাগে।') },
  ],
  tips: [
    t('1900 is not a leap year but 2000 is.', '1900 লিপ ইয়ার নয়, কিন্তু 2000 লিপ ইয়ার।'),
    t('For "ago" or an earlier date, go backwards on the week.', '"আগে" বা আগের তারিখ হলে সপ্তাহে পিছন দিকে গোনো।'),
    t('"After the 15th" does not include the 15th.', '"15 তারিখের পরে" বললে 15 ধরা হয় না।'),
    t('Today is 0, tomorrow +1, yesterday −1: write it down before counting.', 'আজ 0, আগামীকাল +1, গতকাল −1: গোনার আগে লিখে নাও।'),
  ],
};
