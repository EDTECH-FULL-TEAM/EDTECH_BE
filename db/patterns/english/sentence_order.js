'use strict';

const t = (en, bn) => ({ en, bn });
const same = (s) => t(s, s);
const q = (lines) => t(`Arrange in the correct order:\n\n${lines}`, `সঠিক ক্রমে সাজাও:\n\n${lines}`);

module.exports = {
  subject: 'english',
  topic: 'sentence_order',
  patterns: [
    {
      key: 'pronoun_link',
      emoji: '🔗',
      name: t('Name first, then he / she / it / they', 'আগে নাম, তারপর he / she / it / they'),
      spot: t('Some sentences have he, she, it or they, and one sentence has the name of the person or thing.', 'কয়েকটা বাক্যে he, she, it বা they আছে, আর একটা বাক্যে মানুষ বা জিনিসটার নাম আছে।'),
      method: [
        t('Find the sentence with the name; it is usually first.', 'নাম-ওয়ালা বাক্যটা খোঁজো; সাধারণত সেটাই প্রথম।'),
        t('For every pronoun ask: who or what is this?', 'প্রতিটা pronoun দেখে জিজ্ঞেস করো: এটা কে বা কী?'),
        t('Put each pronoun sentence after the one that names it.', 'যে বাক্যে নাম আছে তার পরে pronoun-ওয়ালা বাক্য বসাও।'),
      ],
      example: {
        question: q('A. He waters them every morning.\nB. My neighbour grows roses.\nC. They bloom well in winter.'),
        steps: [
          t('B names "my neighbour" and "roses", so B is first.', 'B-তে "my neighbour" আর "roses" নাম আছে, তাই B প্রথম।'),
          t('"He" is the neighbour and "them" are the roses (A); "They bloom" follows the watering (C).', 'A-র "He" প্রতিবেশী, "them" গোলাপ; তারপর C-র "They bloom"।'),
        ],
        answer: t('BAC', 'উত্তর: BAC'),
      },
      tryIt: {
        question: q('A. She sells them at the market.\nB. My aunt makes clay lamps.\nC. With that money, she buys rice.'),
        options: [same('ABC'), same('BAC'), same('CAB'), same('BCA')],
        correct: 1,
        explanation: [t('B names the aunt and the lamps.', 'B-তে মাসি আর প্রদীপের পরিচয়।'), t('"them" (A) are the lamps; "that money" (C) comes from selling.', 'A-র "them" প্রদীপ; C-র "that money" বিক্রির টাকা।')],
      },
    },
    {
      key: 'article_link',
      emoji: '🅰️',
      name: t('"a / an" first, "the / this" later', '"a / an" আগে, "the / this" পরে'),
      spot: t('The same noun appears with "a" in one sentence and with "the" or "this" in another.', 'একই noun এক বাক্যে "a" দিয়ে, আরেক বাক্যে "the" বা "this" দিয়ে এসেছে।'),
      method: [
        t('Find the repeated noun.', 'যে noun বারবার এসেছে সেটা খোঁজো।'),
        t('The "a / an" sentence comes first.', '"a / an"-ওয়ালা বাক্য আগে।'),
        t('The "the / this" sentence comes after it.', '"the / this"-ওয়ালা বাক্য তার পরে।'),
      ],
      example: {
        question: q('A. The parcel had no name on it.\nB. A parcel arrived at our office.\nC. So we sent the parcel back.'),
        steps: [t('"A parcel" (B) is the first mention.', '"A parcel" (B) প্রথমবার এসেছে।'), t('"The parcel" (A) gives the problem; "So" (C) gives the result.', 'A-র "The parcel" সমস্যা; C-র "So" তার ফল।')],
        answer: t('BAC', 'উত্তর: BAC'),
      },
      tryIt: {
        question: q('A. The notice gave the date of the meeting.\nB. On that date, everyone came early.\nC. A notice was put on the board.'),
        options: [same('CAB'), same('ACB'), same('BCA'), same('CBA')],
        correct: 0,
        explanation: [t('"A notice" (C) comes before "The notice" (A).', '"A notice" (C) আগে, "The notice" (A) পরে।'), t('"that date" (B) needs the date given in A.', 'B-র "that date" বুঝতে A-র তারিখ লাগে।')],
      },
    },
    {
      key: 'time_sequence',
      emoji: '⏱️',
      name: t('Steps and time words', 'ধাপ আর সময়ের শব্দ'),
      spot: t('The sentences tell how to do something or what happened, with first, then, next, finally or clock times.', 'কীভাবে কিছু করতে হয় বা কী ঘটল তা বলা আছে, সঙ্গে first, then, next, finally বা ঘড়ির সময়।'),
      method: [
        t('Start with "first" or the earliest time.', '"first" বা সবচেয়ে আগের সময় দিয়ে শুরু করো।'),
        t('Check what must already be done before each step.', 'প্রতিটা ধাপের আগে কী হয়ে থাকা চাই দেখো।'),
        t('Put "finally / at last" at the end.', '"finally / at last" শেষে রাখো।'),
      ],
      example: {
        question: q('A. Then press the green button.\nB. First, put the paper on the glass of the copier.\nC. Finally, collect the copy from the tray.\nD. Next, close the lid.'),
        steps: [t('"First" (B) starts; "Next, close the lid" (D) follows.', '"First" (B) দিয়ে শুরু; তারপর "Next, close the lid" (D)।'), t('"Then press" (A), and "Finally" (C) ends.', 'তারপর "Then press" (A), শেষে "Finally" (C)।')],
        answer: t('BDAC', 'উত্তর: BDAC'),
      },
      tryIt: {
        question: q('A. After that, she locked the drawer.\nB. At five o\'clock, Nisha counted the cash.\nC. Then she put it in the drawer.\nD. Finally, she went home with the key.'),
        options: [same('BACD'), same('CBAD'), same('BCAD'), same('BCDA')],
        correct: 2,
        explanation: [t('Counting at five (B) is first; "it" (C) is the cash.', 'পাঁচটায় গোনা (B) প্রথম; C-র "it" টাকা।'), t('The drawer is locked (A) after the cash goes in; "Finally" (D) is last.', 'টাকা রাখার পরে তালা (A); "Finally" (D) শেষে।')],
      },
    },
    {
      key: 'connector_link',
      emoji: '🌉',
      name: t('However, therefore, for example', 'However, therefore, for example-এর সূত্র'),
      spot: t('Sentences begin with connectors such as however, so, therefore, for example or otherwise.', 'বাক্য শুরু হয়েছে however, so, therefore, for example বা otherwise-এর মতো connector দিয়ে।'),
      method: [
        t('The sentence without a connector is the likely opening.', 'যে বাক্যে connector নেই সেটাই সম্ভবত প্রথম।'),
        t('However = opposite; so / therefore = result; for example = example.', 'However মানে উল্টো কথা; so / therefore মানে ফল; for example মানে উদাহরণ।'),
        t('Find the sentence each connector answers to.', 'প্রতিটা connector কোন বাক্যের পিঠে বসে খোঁজো।'),
      ],
      example: {
        question: q('A. Therefore, he now carries a bottle from home.\nB. Tarun used to buy water on the way to work.\nC. However, this cost him a lot every month.'),
        steps: [t('B has no connector: first.', 'B-তে connector নেই: প্রথম।'), t('"However" (C) gives the problem; "Therefore" (A) gives the result.', 'C-র "However" সমস্যা; A-র "Therefore" ফল।')],
        answer: t('BCA', 'উত্তর: BCA'),
      },
      tryIt: {
        question: q('A. For example, it can cause pain in the back.\nB. So one should get up and walk now and then.\nC. Sitting for long hours harms the body.'),
        options: [same('ACB'), same('BCA'), same('CBA'), same('CAB')],
        correct: 3,
        explanation: [t('C is the general statement; "For example" (A) follows.', 'C সাধারণ কথা; তারপর "For example" (A)।'), t('"So" (B) is the advice at the end.', '"So" (B) শেষের উপদেশ।')],
      },
    },
    {
      key: 'sentence_parts',
      emoji: '✂️',
      name: t('Parts of one sentence (P Q R S)', 'একটা বাক্যের টুকরো (P Q R S)'),
      spot: t('One sentence is cut into four parts between a given beginning and end.', 'দেওয়া শুরু আর শেষের মাঝে একটা বাক্যকে চার টুকরো করা থাকে।'),
      method: [
        t('After the subject, find the verb.', 'কর্তার পরে verb খোঁজো।'),
        t('A part ending in the, to, of or in needs the next word at once.', 'the, to, of বা in দিয়ে শেষ হওয়া টুকরোর ঠিক পরেই পরের শব্দ চাই।'),
        t('Join the last part to the given ending.', 'শেষ টুকরোটা দেওয়া সমাপ্তির সঙ্গে জোড়ো।'),
      ],
      example: {
        question: q('Beginning: The shopkeeper\nP. a discount\nQ. to every\nR. customer who\nS. has announced\nEnd: pays in cash.'),
        steps: [t('"The shopkeeper has announced a discount": S P.', 'আগে কর্তা আর verb: "The shopkeeper has announced a discount": S P।'), t('"to every customer who pays": Q R.', 'তারপর কাকে: "to every customer who pays": Q R।')],
        answer: t('SPQR', 'উত্তর: SPQR'),
      },
      tryIt: {
        question: q('Beginning: My father\nP. the newspaper\nQ. a cup of\nR. reads\nS. while drinking\nEnd: tea.'),
        options: [same('PRSQ'), same('RPSQ'), same('RSPQ'), same('SQRP')],
        correct: 1,
        explanation: [t('"My father reads the newspaper": R P.', 'আগে কর্তা আর verb: "My father reads the newspaper": R P।'), t('"while drinking a cup of tea": S Q.', 'তারপর কখন: "while drinking a cup of tea": S Q।')],
      },
    },
    {
      key: 'fixed_ends',
      emoji: '📌',
      name: t('First and last sentences fixed', 'প্রথম আর শেষ বাক্য দেওয়া'),
      spot: t('Sentences 1 and 6 are given and only the middle is jumbled.', '1 আর 6 নম্বর বাক্য দেওয়া থাকে, শুধু মাঝেরগুলো এলোমেলো।'),
      method: [
        t('Read 1 and see which middle sentence continues it.', '1 নম্বর পড়ে দেখো মাঝের কোনটা সেটা এগিয়ে নেয়।'),
        t('Read 6 and see which middle sentence leads into it.', '6 নম্বর পড়ে দেখো কোনটা তার আগে মানায়।'),
        t('Join the pairs with pronouns and time words.', 'pronoun আর সময়ের শব্দ দিয়ে জোড়াগুলো জোড়ো।'),
      ],
      example: {
        question: q('1. Ria lost her umbrella.\nP. There she found it lying under a bench.\nQ. She remembered that she had sat at the bus stop.\n6. She picked it up happily.'),
        steps: [t('Q tells where she had been.', 'Q বলছে সে কোথায় বসেছিল।'), t('"There" (P) is the bus stop, and "it" in 6 is the umbrella.', 'P-র "There" বাস স্ট্যান্ড; 6-এর "it" ছাতা।')],
        answer: t('QP', 'উত্তর: QP'),
      },
      tryIt: {
        question: q('1. We wanted to send a gift to my sister.\nP. At the post office, the clerk weighed it.\nQ. Then we took the packed box to the post office.\nR. First, we packed a sari in a box.\n6. She received it a week later.'),
        options: [same('PQR'), same('RPQ'), same('RQP'), same('QRP')],
        correct: 2,
        explanation: [t('"First" (R) starts; "the packed box" (Q) needs the packing.', '"First" (R) দিয়ে শুরু; Q-র "packed box" বুঝতে প্যাক করা লাগে।'), t('The clerk weighs it (P) after we reach the post office.', 'পোস্ট অফিসে পৌঁছনোর পরে ওজন (P)।')],
      },
    },
  ],
};
