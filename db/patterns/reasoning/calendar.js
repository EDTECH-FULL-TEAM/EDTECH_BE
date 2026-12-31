'use strict';

// Question patterns for Calendar. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_calendar.js.
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'calendar',
  patterns: [
    {
      key: 'days_later',
      emoji: '⏭️',
      name: t('Days after or before today', 'আজ থেকে কিছু দিন পরে বা আগে'),
      spot: t(
        'The question gives the day of today, yesterday or tomorrow and asks the day after or before some number of days.',
        'আজ, গতকাল বা আগামীকালের বার দেওয়া থাকে, আর কিছু দিন পরে বা আগে কী বার তা জানতে চায়।',
      ),
      method: [
        t('First find what day today is.', 'আগে আজ কী বার তা বের করো।'),
        t('Divide the number of days by 7 and keep only the remainder.', 'দিনের সংখ্যাকে 7 দিয়ে ভাগ করে শুধু ভাগশেষ রাখো।'),
        t('Move that many days forward (after) or backward (before).', 'ততটা দিন সামনে (পরে) বা পিছনে (আগে) গোনো।'),
      ],
      example: {
        question: t('Today is Tuesday. What day of the week will it be 61 days from today?', 'আজ মঙ্গলবার। আজ থেকে 61 দিন পরে কী বার হবে?'),
        steps: [
          t('61 = 8 × 7 + 5, so only 5 days matter.', '61 = 8 × 7 + 5, তাই শুধু 5 দিন ধরতে হবে।'),
          t('Tuesday + 5 days = Sunday.', 'মঙ্গলবার + 5 দিন = রবিবার।'),
        ],
        answer: t('Sunday', 'রবিবার'),
      },
      tryIt: {
        question: t('The day before yesterday was Thursday. What day will it be the day after tomorrow?', 'গত পরশু ছিল বৃহস্পতিবার। আগামী পরশু কী বার?'),
        options: [t('Sunday', 'রবিবার'), t('Monday', 'সোমবার'), t('Tuesday', 'মঙ্গলবার'), t('Saturday', 'শনিবার')],
        correct: 1,
        explanation: [
          t('The day before yesterday was Thursday, so today is Saturday.', 'গত পরশু বৃহস্পতিবার ছিল, তাই আজ শনিবার।'),
          t('The day after tomorrow is 2 days from today: Monday.', 'আগামী পরশু আজ থেকে 2 দিন পরে: সোমবার।'),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'day_from_date',
      emoji: '🔗',
      name: t('Day of a date from another date', 'একটি তারিখের বার থেকে অন্য তারিখের বার'),
      spot: t(
        'The day of one date is given, and the day of another date (same month, same year or another year) is asked.',
        'একটি তারিখের বার দেওয়া থাকে, আর অন্য একটি তারিখের (একই মাস, একই বছর বা অন্য বছর) বার জানতে চায়।',
      ),
      method: [
        t('Count the days between the two dates.', 'দুই তারিখের মাঝের দিন গোনো।'),
        t('Find the odd days: the remainder after dividing by 7.', 'অতিরিক্ত দিন (odd days) বের করো: 7 দিয়ে ভাগশেষ।'),
        t('Across years, each year adds 1, and each 29 February in between adds 1 more.', 'বছর পার হলে প্রতি বছরে 1, আর মাঝের প্রতিটি 29 ফেব্রুয়ারিতে আরও 1 যোগ হয়।'),
        t('Go forward for a later date, backward for an earlier one.', 'পরের তারিখ হলে সামনে, আগের তারিখ হলে পিছনে গোনো।'),
      ],
      example: {
        question: t('15 August 2020 is a Saturday. What day of the week is 15 August 2023?', '15 আগস্ট 2020 শনিবার। 15 আগস্ট 2023 কী বার?'),
        steps: [
          t('3 years pass, and no 29 February lies between these two dates.', '3 বছর কাটে, আর এই দুই তারিখের মাঝে কোনো 29 ফেব্রুয়ারি নেই।'),
          t('Odd days = 3. Saturday + 3 = Tuesday.', 'অতিরিক্ত দিন = 3। শনিবার + 3 = মঙ্গলবার।'),
        ],
        answer: t('Tuesday', 'মঙ্গলবার'),
      },
      tryIt: {
        question: t('3 March 2025 is a Monday. What day of the week is 27 March 2025?', '3 মার্চ 2025 সোমবার। 27 মার্চ 2025 কী বার?'),
        options: [t('Wednesday', 'বুধবার'), t('Friday', 'শুক্রবার'), t('Thursday', 'বৃহস্পতিবার'), t('Monday', 'সোমবার')],
        correct: 2,
        explanation: [
          t('27 − 3 = 24 days, and 24 = 3 × 7 + 3.', '27 − 3 = 24 দিন, আর 24 = 3 × 7 + 3।'),
          t('Monday + 3 = Thursday.', 'সোমবার + 3 = বৃহস্পতিবার।'),
        ],
      },
      difficulty: 'intermediate',
    },
    {
      key: 'date_to_day',
      emoji: '🗓️',
      name: t('Day of the week of any date', 'যেকোনো তারিখের বার বের করা'),
      spot: t(
        'Only a date is given, with no other day to start from.',
        'শুধু একটি তারিখ দেওয়া থাকে, শুরু করার মতো অন্য কোনো বার দেওয়া থাকে না।',
      ),
      method: [
        t('Split the completed years: 400 years give 0 odd days, 100 years give 5.', 'পূর্ণ বছরগুলি ভাঙো: 400 বছরে অতিরিক্ত দিন 0, 100 বছরে 5।'),
        t('For the remaining years add the number of years and the number of leap years.', 'বাকি বছরের জন্য বছরের সংখ্যা আর লিপ ইয়ারের সংখ্যা যোগ করো।'),
        t('Add the days of the current year up to the date.', 'চলতি বছরে ওই তারিখ পর্যন্ত দিন যোগ করো।'),
        t('Remainder by 7: 0 Sunday, 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday.', '7 দিয়ে ভাগশেষ: 0 রবিবার, 1 সোমবার, 2 মঙ্গলবার, 3 বুধবার, 4 বৃহস্পতিবার, 5 শুক্রবার, 6 শনিবার।'),
      ],
      example: {
        question: t('What day of the week is 26 January 1950?', '26 জানুয়ারি 1950 কী বার?'),
        steps: [
          t('Completed years 1949 = 1600 + 300 + 49. 1600 years give 0, 300 years give 1.', 'পূর্ণ বছর 1949 = 1600 + 300 + 49। 1600 বছরে 0, 300 বছরে 1।'),
          t('49 years have 12 leap years: 49 + 12 = 61, odd days 5.', '49 বছরে লিপ ইয়ার 12টি: 49 + 12 = 61, অতিরিক্ত দিন 5।'),
          t('1 + 5 + 26 = 32, and 32 = 4 × 7 + 4, so Thursday.', '1 + 5 + 26 = 32, আর 32 = 4 × 7 + 4, তাই বৃহস্পতিবার।'),
        ],
        answer: t('Thursday', 'বৃহস্পতিবার'),
      },
      tryIt: {
        question: t('What day of the week is 5 June 2013?', '5 জুন 2013 কী বার?'),
        options: [t('Monday', 'সোমবার'), t('Tuesday', 'মঙ্গলবার'), t('Friday', 'শুক্রবার'), t('Wednesday', 'বুধবার')],
        correct: 3,
        explanation: [
          t('2012 = 2000 + 12. 2000 years give 0; 12 years give 12 + 3 = 15, odd days 1.', '2012 = 2000 + 12। 2000 বছরে 0; 12 বছরে 12 + 3 = 15, অতিরিক্ত দিন 1।'),
          t('Days up to 5 June 2013: 31 + 28 + 31 + 30 + 31 + 5 = 156. 1 + 156 = 157 = 22 × 7 + 3, so Wednesday.', '5 জুন 2013 পর্যন্ত দিন: 31 + 28 + 31 + 30 + 31 + 5 = 156। 1 + 156 = 157 = 22 × 7 + 3, তাই বুধবার।'),
        ],
      },
      difficulty: 'advanced',
    },
    {
      key: 'leap_odd_days',
      emoji: '🐸',
      name: t('Leap years and odd days', 'লিপ ইয়ার ও অতিরিক্ত দিন'),
      spot: t(
        'The question asks which year is a leap year, how many leap years lie in a span, or how many odd days a period has.',
        'কোন বছর লিপ ইয়ার, কোনো সময়ের মধ্যে কতগুলি লিপ ইয়ার, বা কত অতিরিক্ত দিন তা জানতে চায়।',
      ),
      method: [
        t('A leap year divides by 4; a century year must divide by 400.', 'লিপ ইয়ার 4 দিয়ে বিভাজ্য; শতাব্দীর বছর হলে 400 দিয়ে বিভাজ্য হতে হবে।'),
        t('To count, count multiples of 4 and remove the century years that are not multiples of 400.', 'গুনতে হলে 4-এর গুণিতক গোনো, তারপর 400 দিয়ে অবিভাজ্য শতাব্দীর বছর বাদ দাও।'),
        t('Odd days: 1 for an ordinary year, 2 for a leap year, then take the remainder by 7.', 'অতিরিক্ত দিন: সাধারণ বছরে 1, লিপ ইয়ারে 2, তারপর 7 দিয়ে ভাগশেষ নাও।'),
      ],
      example: {
        question: t('How many leap years are there from 1897 to 1924, counting both 1897 and 1924?', '1897 থেকে 1924 সাল পর্যন্ত (1897 ও 1924 দুটিই ধরে) কতগুলি লিপ ইয়ার আছে?'),
        steps: [
          t('Multiples of 4 from 1900 to 1924: 1900, 1904, ..., 1924, that is 7.', '1900 থেকে 1924-এর 4-এর গুণিতক: 1900, 1904, ..., 1924, অর্থাৎ 7টি।'),
          t('1900 does not divide by 400, so remove it: 7 − 1 = 6.', '1900 400 দিয়ে বিভাজ্য নয়, তাই বাদ: 7 − 1 = 6।'),
        ],
        answer: t('6', '6টি'),
      },
      tryIt: {
        question: t('Among the years 1900, 2000, 2100, 2023, which one is a leap year?', '1900, 2000, 2100, 2023 সালগুলির মধ্যে কোনটি লিপ ইয়ার (অধিবর্ষ)?'),
        options: [t('1900', '1900'), t('2000', '2000'), t('2100', '2100'), t('2023', '2023')],
        correct: 1,
        explanation: [
          t('2023 does not divide by 4.', '2023 4 দিয়ে বিভাজ্য নয়।'),
          t('Among the century years only 2000 divides by 400.', 'শতাব্দীর বছরগুলির মধ্যে শুধু 2000 400 দিয়ে বিভাজ্য।'),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'same_calendar',
      emoji: '♻️',
      name: t('Which year has the same calendar?', 'কোন বছরের ক্যালেন্ডার একই?'),
      spot: t(
        'The question asks in which year an old calendar can be used again.',
        'পুরোনো ক্যালেন্ডার আবার কোন বছরে ব্যবহার করা যাবে তা জানতে চায়।',
      ),
      method: [
        t('Both years must start on the same day.', 'দুটি বছর একই বারে শুরু হতে হবে।'),
        t('Both must be leap years, or both ordinary years.', 'দুটিই লিপ ইয়ার, অথবা দুটিই সাধারণ বছর হতে হবে।'),
        t('Add the odd days year by year until the total is a multiple of 7 and the year type matches.', 'বছর ধরে ধরে অতিরিক্ত দিন যোগ করো, যতক্ষণ না যোগফল 7-এর গুণিতক হয় আর বছরের ধরন মেলে।'),
      ],
      example: {
        question: t('Which is the first year after 2023 that has the same calendar as 2023?', '2023 সালের পরে প্রথম কোন সালের ক্যালেন্ডার 2023-এর মতো হবে?'),
        steps: [
          t('From 2023 to 2033 there are 10 years with 3 leap days (2024, 2028, 2032): 13 odd days, not a multiple of 7.', '2023 থেকে 2033: 10 বছর আর 3টি লিপ দিন (2024, 2028, 2032): অতিরিক্ত দিন 13, যা 7-এর গুণিতক নয়।'),
          t('To 2034: 11 years with 3 leap days = 14 = 2 × 7, and 2034 is an ordinary year like 2023.', '2034 পর্যন্ত: 11 বছর আর 3টি লিপ দিন = 14 = 2 × 7, আর 2034-ও 2023-এর মতো সাধারণ বছর।'),
        ],
        answer: t('2034', '2034 সাল'),
      },
      tryIt: {
        question: t('Which of these years has exactly the same calendar as 2024?', 'নিচের কোন সালের ক্যালেন্ডার হুবহু 2024 সালের মতো?'),
        options: [t('2030', '2030'), t('2044', '2044'), t('2052', '2052'), t('2048', '2048')],
        correct: 2,
        explanation: [
          t('2024 is a leap year, so the same calendar returns after 28 years (between 1901 and 2099).', '2024 লিপ ইয়ার, তাই একই ক্যালেন্ডার 28 বছর পরে ফেরে (1901 থেকে 2099-এর মধ্যে)।'),
          t('2024 + 28 = 2052.', 'অর্থাৎ 2024 + 28 = 2052।'),
        ],
      },
      difficulty: 'advanced',
    },
    {
      key: 'month_weekdays',
      emoji: '📅',
      name: t('Days and dates inside a month or year', 'মাস বা বছরের ভিতরের বার ও তারিখ'),
      spot: t(
        'The question gives the day of one date of a month and asks another date, or how many times a day comes.',
        'মাসের একটি তারিখের বার দিয়ে অন্য তারিখ, বা কোনো বার কতবার আসে তা জানতে চায়।',
      ),
      method: [
        t('Find the first date of the asked day.', 'চাওয়া বারটির প্রথম তারিখ বের করো।'),
        t('Add 7 again and again to get all its dates.', 'বারবার 7 যোগ করে তার সব তারিখ লেখো।'),
        t('A month of 29, 30 or 31 days has 5 of only the days falling on the first 1, 2 or 3 dates.', '29, 30 বা 31 দিনের মাসে শুধু প্রথম 1, 2 বা 3 তারিখের বারগুলি 5 বার আসে।'),
      ],
      example: {
        question: t('The 1st of a month is a Monday. What is the date of the third Friday of that month?', 'একটি মাসের 1 তারিখ সোমবার। ওই মাসের তৃতীয় শুক্রবার কত তারিখে?'),
        steps: [
          t('From Monday the 1st, the first Friday is on the 5th.', '1 তারিখ সোমবার থেকে প্রথম শুক্রবার 5 তারিখে।'),
          t('5, 12, 19: the third one is the 19th.', '5, 12, 19: তৃতীয়টি 19 তারিখ।'),
        ],
        answer: t('19th', '19 তারিখ'),
      },
      tryIt: {
        question: t('A month has 31 days and its 1st is a Friday. How many Sundays are there in that month?', 'একটি মাসে 31 দিন, আর তার 1 তারিখ শুক্রবার। ওই মাসে কতগুলি রবিবার আছে?'),
        options: [t('3', '3টি'), t('4', '4টি'), t('5', '5টি'), t('6', '6টি')],
        correct: 2,
        explanation: [
          t('The first Sunday is on the 3rd.', 'প্রথম রবিবার 3 তারিখে।'),
          t('3, 10, 17, 24, 31: that makes 5.', '3, 10, 17, 24, 31: মোট 5টি।'),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'date_puzzle',
      emoji: '🧩',
      name: t('Remembered dates puzzle', 'মনে থাকা তারিখের ধাঁধা'),
      spot: t(
        'Two or more people remember a birthday or an event in different ways; exactly one date fits all of them.',
        'দুই বা বেশি লোক জন্মদিন বা ঘটনার তারিখ আলাদা আলাদা ভাবে মনে রাখে; সব কথার সঙ্গে ঠিক একটি তারিখ মেলে।',
      ),
      method: [
        t('For each statement write the possible dates.', 'প্রতিটি কথার জন্য সম্ভাব্য তারিখগুলি লেখো।'),
        t('"After the 15th" leaves out the 15th; "on or after the 15th" keeps it.', '"15 তারিখের পরে" বললে 15 বাদ; "15 তারিখে বা তার পরে" বললে 15 থাকে।'),
        t('Take the date that is in every list.', 'যে তারিখটি সব তালিকায় আছে সেটি নাও।'),
      ],
      example: {
        question: t('Rina remembers that the birthday of a friend is after the 15th but before the 18th of February. A neighbour remembers that it is after the 16th but before the 19th of February. If both are correct, on which date is the birthday?',
          'রীনার মনে আছে, এক বন্ধুর জন্মদিন ফেব্রুয়ারি মাসের 15 তারিখের পরে কিন্তু 18 তারিখের আগে। এক প্রতিবেশীর মনে আছে, সেটি ফেব্রুয়ারি মাসের 16 তারিখের পরে কিন্তু 19 তারিখের আগে। দুজনের কথাই ঠিক হলে, জন্মদিনটি কোন তারিখে?'),
        steps: [
          t('Rina: 16 or 17. The neighbour: 17 or 18.', 'রীনা: 16 বা 17। প্রতিবেশী: 17 বা 18।'),
          t('The common date is 17.', 'দুটিতেই আছে 17।'),
        ],
        answer: t('17 February', '17 ফেব্রুয়ারি'),
      },
      tryIt: {
        question: t('Mita remembers that the birthday of a friend is on or after the 8th and on or before the 12th of June. A neighbour remembers that it is on or after the 12th and on or before the 15th of June. If both are correct, on which date is the birthday?',
          'মিতার মনে আছে, এক বন্ধুর জন্মদিন জুন মাসের 8 তারিখে বা তার পরে এবং 12 তারিখে বা তার আগে। এক প্রতিবেশীর মনে আছে, সেটি জুন মাসের 12 তারিখে বা তার পরে এবং 15 তারিখে বা তার আগে। দুজনের কথাই ঠিক হলে, জন্মদিনটি কোন তারিখে?'),
        options: [t('12 June', '12 জুন'), t('11 June', '11 জুন'), t('13 June', '13 জুন'), t('8 June', '8 জুন')],
        correct: 0,
        explanation: [
          t('The first list is 8 to 12, the second is 12 to 15.', 'প্রথম তালিকা 8 থেকে 12, দ্বিতীয় তালিকা 12 থেকে 15।'),
          t('"On or after" and "on or before" keep the end dates, so 12 is common.', '"বা তার পরে" ও "বা তার আগে" থাকায় প্রান্তের তারিখও ধরা হয়, তাই 12 দুটিতেই আছে।'),
        ],
      },
      difficulty: 'intermediate',
    },
  ],
};
