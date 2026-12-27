'use strict';

/**
 * Police SI practice papers X-P1 and X-P2 (shape: see papers.js). 50 marks, 1 hour: report OR précis 10, translation 20,
 * prepositions 5, idioms and phrases 10, correction 5. All texts, people and places are original and invented.
 */

const p = (bn, en, keys, w = null) => ({ bn, en, keys, w });
const s = (bn, accept, concept, hint_bn) => ({ bn, accept, concept, hint_bn });
const gap = (en, bn, accept, concept, why_bn) => ({ type: 'word', en, bn, accept, concept, why_bn });
const fix = (en, bn, accept, concept, why_bn) => ({ type: 'fix', en, bn, accept, concept, why_bn });
const use = (key, en, bn, accept, concept, why_bn) => ({ type: 'sentence', key, en, bn, accept, concept, why_bn });

const NOTE = 'এই পেপারের ছক আর নম্বর ভাগ সাম্প্রতিক দুটো পুলিশ পেপার (২০২৫ ও ২০২৬) অনুযায়ী করা হয়েছে। পরে এগুলো বদলাতে পারে, তাই সর্বশেষ বিজ্ঞপ্তি দেখে নাও।';

const PREP = { en: 'Fill in the blanks with prepositions', bn: 'Preposition দিয়ে শূন্যস্থান পূরণ' };
const IDIOM = { en: 'Make sentences with these phrases', bn: 'এই phrase-গুলো দিয়ে বাক্য রচনা' };
const CORRECT = { en: 'Correct the sentences', bn: 'বাক্য সংশোধন' };

const PAPERS = [
  // ================================================================================================ paper 1
  {
    id: 'X-P1', exam: 'police', minutes: 60, marks: 50,
    title: { en: 'Police SI Main: practice paper 1', bn: 'Police SI Main: অনুশীলন পেপার ১' },
    note_bn: NOTE,
    sections: [
      {
        marks: 10, minutes: 16,
        tasks: [
          {
            id: 'X-P1-1a', kind: 'official',
            title: { en: 'Missing Persons Traced at a Fair', bn: 'মেলায় হারিয়ে যাওয়া মানুষদের খোঁজ' },
            topic: { en: 'Missing persons at a fair', bn: 'মেলায় নিখোঁজ মানুষ' },
            minutes: 16, words: { min: 120, max: 170 },
            situation_bn: 'ধরে নাও তুমি পলাশডাঙা থানার Sub-Inspector, তোমার নাম S. Roy। মেলায় হারিয়ে যাওয়া মানুষদের খুঁজে পাওয়া নিয়ে নিচের বিন্দুগুলো থেকে Officer-in-Charge-কে প্রতিবেদন দাও।',
            reporter: { to: 'The Officer-in-Charge, Palashdanga Police Station', from: 'Sub-Inspector of Police, Palashdanga Police Station', date: '19 January 2026' },
            points: [
              p('পলাশডাঙা শীতমেলায় হারিয়ে যাওয়া মানুষদের খুঁজে পাওয়া গেছে', 'missing persons traced at Palashdanga Winter Fair', [['missing', 'lost'], ['trac*', 'found', 'find*', 'locat*', 'recover*'], ['fair', 'mela']], 'what'),
              p('১৪ থেকে ১৭ জানুয়ারি, পলাশডাঙা স্কুল মাঠে', '14 to 17 January, Palashdanga school ground', [['14', '14th', 'fourteen*'], ['17', '17th', 'seventeen*'], ['school ground', 'school field', 'school playground', 'ground of the school', 'field of the school', 'ground of palashdanga school', 'ground of palashdanga high school', 'school s ground']], 'when'),
              p('২৩ জন নিখোঁজ বলে জানানো হয়, তাঁদের মধ্যে ৯ জন শিশু', '23 persons reported missing, including 9 children', [['23', 'twenty three'], ['9', 'nine'], ['child*', 'kid*', 'minor*']], 'who'),
              p('মূল ফটকের কাছে পুলিশের একটা সহায়তা শিবির খোলা হয়', 'police help booth opened near the main gate', [['booth', 'help desk', 'helpdesk', 'help centre', 'help center', 'assistance camp', 'help camp', 'assistance centre', 'kiosk', 'counter'], ['gate', 'entrance']], 'how'),
              p('মাইকে বারবার ঘোষণা করা হয়', 'repeated announcements on loudspeakers', [['announc*', 'anounc*'], ['loudspeaker*', 'loud speaker*', 'mike*', 'mic', 'microphone*', 'public address']], 'how'),
              p('স্থানীয় স্বেচ্ছাসেবকেরা খোঁজে পুলিশকে সাহায্য করেন', 'local volunteers helped police in the search', [['volunt*', 'volant*'], ['help*', 'assist*', 'support*', 'joined', 'aided']], 'who'),
              p('২২ জনকে সেদিনই খুঁজে পাওয়া যায় এবং পরিচয় যাচাই করে পরিবারের হাতে তুলে দেওয়া হয়', '22 traced the same day and handed over to families after checking identity', [['22', 'twenty two'], ['same day', 'that day', 'the same date', 'very day'], ['famil*', 'relative*', 'relation*', 'parents', 'guardian*'], ['identi*', 'verif*']]),
              p('একজন বৃদ্ধকে পরদিন সকালে বাস স্ট্যান্ডে পাওয়া যায়', 'one old man found next morning at the bus stand', [['old man', 'elderly man', 'aged man', 'senior citizen', 'old person', 'elderly person'], ['next morning', 'following morning', 'next day', 'following day'], ['bus stand', 'bus stop', 'bus terminus', 'bus station', 'busstand']], 'where'),
              p('ভিড়ে পরিবার আলাদা হয়ে যাওয়াই মূল কারণ', 'main reason: families got separated in the heavy crowd', [['crowd*', 'rush', 'gathering'], ['separat*', 'seperat*', 'lost touch', 'lost sight', 'lost their famil*', 'got lost', 'parted', 'missed their']], 'why'),
              p('প্রস্তাব: পরের বছর আরও সহায়তা শিবির আর শিশুদের জামায় পরিচয়-চিরকুট', 'suggestion: more help booths and identity slips for children next year', [['more', 'additional', 'increase*', 'extra'], ['slip*', 'identity card*', 'identity tag*', 'id card*', 'id tag*', 'tags', 'badge*', 'identification']]),
            ],
            model: `To
The Officer-in-Charge, Palashdanga Police Station

Date: 19 January 2026

Subject: Report on missing persons traced during Palashdanga Winter Fair

Sir,
All the persons reported missing at Palashdanga Winter Fair, held on the school ground from 14 to 17 January, have been traced.

In all, 23 persons, including 9 children, were reported missing. The main reason was that families got separated in the heavy crowd.

We opened a help booth near the main gate and made repeated announcements on loudspeakers. Local volunteers also helped the police in the search.

As many as 22 persons were traced the same day and were handed over to their families after their identity had been checked. Only an old man was missing overnight, and he was found the next morning at the bus stand.

I suggest that more help booths be opened next year and that every child carry an identity slip.

Yours faithfully,
S. Roy
Sub-Inspector of Police, Palashdanga Police Station`,
            notes_bn: [
              'To, Date, Subject, Sir, Yours faithfully — দাপ্তরিক ধাঁচ পুরো আছে।',
              'প্রথম বাক্যেই ফলাফল বলা হয়েছে: সবাইকে খুঁজে পাওয়া গেছে।',
              'সংখ্যা মিলিয়ে লেখা: 23 জনের মধ্যে 22 জন সেদিনই, বাকি একজন পরদিন।',
              'বাক্যের শুরুতে 22 না লিখে As many as 22 persons লেখা হয়েছে।',
              'শেষে I suggest that ... be opened — প্রস্তাব দেওয়ার ভদ্র ও ঠিক ধরন।',
            ],
          },
          {
            id: 'X-P1-1b', kind: 'precis',
            title: { en: 'Community Policing', bn: 'জনসংযোগভিত্তিক পুলিশি ব্যবস্থা' },
            topic: { en: 'Police and the public', bn: 'পুলিশ ও জনসাধারণ' },
            minutes: 16,
            situation_bn: 'নিচের অংশটা পুলিশ আর পাড়ার মানুষের একসঙ্গে কাজ করা নিয়ে। প্রায় এক-তৃতীয়াংশে précis লেখো আর একটা শিরোনাম দাও।',
            source: `In the old way of working, the police usually reached a place only after something had gone wrong. Community policing tries to change this. Under this system, an officer is given charge of a particular area and visits it regularly, even when there is no complaint. He talks to shopkeepers, teachers, elderly people and young men, and listens to their small worries. A broken street light, a group of idlers near a girls' school or a stranger moving about at night may seem a minor matter. Yet such things, if noticed early, can be dealt with before they lead to a serious crime. For example, a lane that is lit again becomes much safer for people returning home late. Residents, too, have a part to play. They can share information and form groups to keep watch at night. However, these volunteers must not punish anyone or take the law into their own hands; their duty is only to inform and assist. When both sides work in this way, crime is checked at an early stage and people feel safe in their own neighbourhood.`,
            points: [
              p('আগে পুলিশ ঘটনা ঘটার পরেই আসত; community policing তা বদলাতে চায়', 'aims at prevention, not only action after a crime', [['communit*', 'police', 'policing'], ['after', 'prevent*', 'before', 'early']]),
              p('একজন অফিসার একটা এলাকার দায়িত্ব নিয়ে নিয়মিত যান ও মানুষের কথা শোনেন', 'an officer regularly visits his area and listens to people', [['officer*', 'police*'], ['visit*', 'meet*', 'talk*', 'contact*', 'touch'], ['regular*', 'often', 'frequent*']]),
              p('ছোট সমস্যা আগে ধরা পড়লে বড় অপরাধ আটকানো যায়', 'small problems noticed early can be solved before serious crime', [['small', 'minor', 'little', 'petty'], ['crime*', 'offence*']]),
              p('বাসিন্দারা খবর দিতে আর পাহারা দিতে পারেন', 'residents can give information and keep watch', [['resident*', 'people', 'public', 'locals', 'citizens', 'volunteers'], ['inform*', 'watch*', 'guard*']]),
              p('স্বেচ্ছাসেবকেরা আইন নিজের হাতে তুলে নেবেন না', 'volunteers must not take the law into their own hands', [['law', 'punish*']]),
              p('ফলে অপরাধ কমে ও মানুষ নিরাপদ বোধ করেন', 'crime is checked and people feel safe', [['crime*', 'offence*'], ['safe*', 'secur*']]),
            ],
            model: {
              title: 'Preventing Crime Together',
              text: 'Community policing aims at prevention. An officer regularly visits his area and hears local people, so that even minor problems are noticed and solved early, before they lead to grave crime. Residents should supply information and help in guarding the locality, but must never punish offenders themselves. Such joint effort controls crime and gives people a sense of safety.',
            },
            notes_bn: [
              'প্রথম বাক্যেই মূল ভাব: অপরাধ হওয়ার আগে আটকানো।',
              'রাস্তার আলো, অচেনা লোক ইত্যাদি উদাহরণ বাদ দিয়ে minor problems বলা হয়েছে।',
              'একটা জরুরি সীমা (নিজে শাস্তি দেওয়া চলবে না) রাখা হয়েছে, কারণ এটা মূল কথার অংশ।',
              'মূল লেখার বাক্য না তুলে নিজের শব্দে লেখা হয়েছে।',
            ],
          },
        ],
      },
      {
        marks: 20, minutes: 20,
        tasks: [
          {
            id: 'X-P1-2', kind: 'passage',
            title: { en: 'A Night Patrol', bn: 'রাতের টহল' },
            topic: { en: 'Police', bn: 'পুলিশ' },
            sentences: [
              s('গত শনিবার রাতে দুজন কনস্টেবল বাজার এলাকায় টহল দিচ্ছিলেন।', [
                'Last Saturday night, two constables were patrolling the market area.',
                'Two constables were patrolling the market area last Saturday night.',
                'Last Saturday night, two constables were on patrol in the market area.',
                'Two constables were on patrol duty in the market area on Saturday night last.',
                'Last Saturday night, two constables were going on their rounds in the market area.',
                'On the night of last Saturday, two constables were patrolling in the market area.',
              ], 'tense.past_continuous', 'টহল দিচ্ছিলেন — were patrolling।'),
              s('রাত প্রায় দুটোর সময় তাঁরা একটা দোকানের ভেতর থেকে শব্দ শুনতে পান।', [
                'At about 2 a.m., they heard a sound from inside a shop.',
                'At around two at night, they heard a noise from inside a shop.',
                'They heard a sound coming from inside a shop at about 2 a.m.',
                'At about two o\'clock at night, they heard a noise inside a shop.',
                'Around 2 a.m., they heard some noise from within a shop.',
                'At nearly two in the morning, they heard a sound from inside a shop.',
              ], 'prep.time_detail', 'রাত দুটোর সময় — at about 2 a.m.।'),
              s('দোকানের তালাটা ভাঙা ছিল।', [
                'The lock of the shop was broken.',
                'The shop\'s lock was broken.',
                'The lock on the shop was broken.',
                'The lock of the shop had been broken.',
                'The shop\'s lock had been broken.',
                'The lock on the shop had been broken.',
              ], 'be.past_v3', 'ভাঙা ছিল — was broken।'),
              s('তাঁরা সঙ্গে সঙ্গে থানায় খবর দেন এবং দরজার কাছে অপেক্ষা করেন।', [
                'They at once informed the police station and waited near the door.',
                'They immediately informed the police station and waited by the door.',
                'They informed the police station at once and waited near the door.',
                'They sent word to the police station immediately and waited near the door.',
                'At once, they informed the police station and waited close to the door.',
                'They immediately reported it to the police station and waited near the door.',
              ], 'tense.past_simple.positive', 'খবর দেন, অপেক্ষা করেন — দুটোই simple past।'),
              s('কিছুক্ষণ পরে একজন লোক একটা বস্তা হাতে বেরিয়ে আসে।', [
                'After some time, a man came out with a sack in his hand.',
                'A little later, a man came out with a sack in his hand.',
                'Some time later, a man came out carrying a sack.',
                'After a while, a man came out holding a sack.',
                'Shortly afterwards, a man came out with a sack.',
                'After some time, a man came out, carrying a sack in his hand.',
              ], 'nonfinite.participle', 'বস্তা হাতে — with a sack in his hand।'),
              s('কনস্টেবলদের দেখে সে পালানোর চেষ্টা করে, কিন্তু ধরা পড়ে যায়।', [
                'On seeing the constables, he tried to run away, but he was caught.',
                'Seeing the constables, he tried to escape but was caught.',
                'When he saw the constables, he tried to run away, but he was caught.',
                'He tried to flee on seeing the constables, but he was caught.',
                'He tried to run away when he saw the constables, but was caught.',
                'At the sight of the constables, he tried to escape, but he got caught.',
              ], 'nonfinite.infinitive', 'পালানোর চেষ্টা করে — tried to run away।'),
              s('বস্তার মধ্যে নগদ টাকা আর কয়েকটা নতুন মোবাইল ফোন ছিল।', [
                'There were cash and some new mobile phones in the sack.',
                'The sack contained cash and some new mobile phones.',
                'There was cash and several new mobile phones in the sack.',
                'Cash and a few new mobile phones were in the sack.',
                'Inside the sack, there was cash and a few new mobile phones.',
                'The sack had cash and some new mobile phones in it.',
              ], 'there.is_are', 'বস্তার মধ্যে ... ছিল — There were ... / The sack contained ...।'),
              s('সকালে দোকানের মালিক সতর্ক কনস্টেবলদের ধন্যবাদ জানান।', [
                'In the morning, the owner of the shop thanked the alert constables.',
                'The shop owner thanked the alert constables in the morning.',
                'In the morning, the shopkeeper thanked the watchful constables.',
                'The next morning, the owner of the shop thanked the alert constables.',
                'In the morning, the shop\'s owner expressed his thanks to the alert constables.',
                'In the morning, the alert constables were thanked by the owner of the shop.',
              ], 'pattern.svo', 'ধন্যবাদ জানান — thanked (to বসে না)।'),
            ],
          },
        ],
      },
      {
        marks: 5, minutes: 5,
        tasks: [{
          id: 'X-P1-3', kind: 'usage', title: PREP,
          items: [
            gap('The old man has been suffering ___ fever since Sunday.', 'বৃদ্ধটি রবিবার থেকে জ্বরে ভুগছেন।', ['from'], 'prep.verb', 'রোগে ভোগা বোঝাতে suffer from বসে, যেমন She suffers from headaches.'),
            gap('The success of the plan depends ___ your help.', 'পরিকল্পনাটার সাফল্য তোমার সাহায্যের ওপর নির্ভর করছে।', ['on', 'upon'], 'prep.verb', 'নির্ভর করা হল depend on বা depend upon, যেমন It depends on the weather.'),
            gap('Many villagers are not aware ___ the new traffic rule.', 'অনেক গ্রামবাসী নতুন ট্রাফিক নিয়মটার কথা জানেন না।', ['of'], 'prep.adjective', 'aware-এর পরে of বসে, যেমন He is aware of the danger.'),
            gap('The two brothers quarrelled ___ each other over a small matter.', 'দুই ভাই সামান্য ব্যাপার নিয়ে একে অপরের সঙ্গে ঝগড়া করল।', ['with'], 'prep.verb', 'কারও সঙ্গে ঝগড়া করা হল quarrel with, আর বিষয় নিয়ে হল quarrel over।'),
            gap('The witness insisted ___ speaking to the officer alone.', 'সাক্ষী অফিসারের সঙ্গে একা কথা বলার জন্য জোর করলেন।', ['on', 'upon'], 'prep.verb', 'insist on-এর পরে verb-এর -ing রূপ বসে, যেমন She insisted on paying.'),
          ],
        }],
      },
      {
        marks: 10, minutes: 11,
        tasks: [{
          id: 'X-P1-4', kind: 'usage', title: IDIOM,
          items: [
            use('red-handed', 'red-handed', 'হাতেনাতে — অপরাধ করার সময়েই। এটা দিয়ে একটা বাক্য লেখো।', ['The thief was caught red-handed while opening the cupboard.', 'The police caught the man red-handed with the stolen bag.'], 'idiom.basics', 'catch someone red-handed মানে কাউকে হাতেনাতে ধরা।'),
            use('keep an eye on/keeps an eye on/kept an eye on/keeping an eye on', 'keep an eye on', 'নজর রাখা। এটা দিয়ে একটা বাক্য লেখো।', ['Please keep an eye on my bag.', 'The police are keeping an eye on the suspected man.'], 'idiom.usage', 'keep an eye on-এর পরে যার ওপর নজর, সে বসে, যেমন Keep an eye on the baby.'),
            use('in broad daylight', 'in broad daylight', 'প্রকাশ্য দিবালোকে। এটা দিয়ে একটা বাক্য লেখো।', ['The shop was robbed in broad daylight.', 'A man snatched her chain in broad daylight.'], 'idiom.usage', 'দিনের আলোয় সবার সামনে কিছু ঘটলে in broad daylight বলা হয়।'),
            use('once in a blue moon', 'once in a blue moon', 'কালেভদ্রে, খুব কম। এটা দিয়ে একটা বাক্য লেখো।', ['My uncle visits us once in a blue moon.', 'He goes to the cinema once in a blue moon.'], 'idiom.basics', 'যা খুবই কম ঘটে, তার জন্য once in a blue moon বসে।'),
            use('carry out/carries out/carried out/carrying out', 'carry out', 'পালন করা, সম্পন্ন করা। এটা দিয়ে একটা বাক্য লেখো।', ['A soldier must carry out the orders of his officer.', 'The police carried out a search in the area.'], 'phrasal.work_people', 'কোনো আদেশ, তল্লাশি বা পরিকল্পনা কাজে করা হল carry out।'),
          ],
        }],
      },
      {
        marks: 5, minutes: 8,
        tasks: [{
          id: 'X-P1-5', kind: 'usage', title: CORRECT,
          items: [
            fix('The man which lost his wallet is waiting outside.', 'যে লোকটি মানিব্যাগ হারিয়েছেন, তিনি বাইরে অপেক্ষা করছেন।', ['The man who lost his wallet is waiting outside.', 'The man that lost his wallet is waiting outside.', 'The man who has lost his wallet is waiting outside.', 'The man that has lost his wallet is waiting outside.'], 'pronoun.relative_basic', 'মানুষের জন্য who (বা that) বসে, which বসে জিনিসের জন্য।'),
            fix('She did not went to the police station yesterday.', 'সে গতকাল থানায় যায়নি।', ['She did not go to the police station yesterday.', 'She didn\'t go to the police station yesterday.', 'Yesterday she did not go to the police station.'], 'tense.past_simple.did_v1', 'did-এর পরে verb-এর মূল রূপ বসে: did not go.'),
            fix('The officer discussed about the case with his team.', 'অফিসার তাঁর দলের সঙ্গে মামলাটা নিয়ে আলোচনা করলেন।', ['The officer discussed the case with his team.', 'The officer discussed the case with the members of his team.', 'The officer had a discussion about the case with his team.'], 'prep.no_preposition', 'discuss-এর পরে about বসে না, যেমন We discussed the plan.'),
            fix('Hardly had the bus started than it broke down.', 'বাসটা ছাড়তে না ছাড়তেই খারাপ হয়ে গেল।', ['Hardly had the bus started when it broke down.', 'Hardly had the bus started before it broke down.', 'No sooner had the bus started than it broke down.', 'The bus had hardly started when it broke down.'], 'tense.past_perfect_connectors', 'Hardly-র জুড়ি when, আর No sooner-এর জুড়ি than।'),
            fix('If you will call the police, they will help you.', 'তুমি পুলিশকে ডাকলে তারা তোমাকে সাহায্য করবে।', ['If you call the police, they will help you.', 'The police will help you if you call them.', 'If you call the police, the police will help you.'], 'tense.no_will_after_if', 'ভবিষ্যতের শর্তে if-এর অংশে will বসে না: If you call, they will help.'),
          ],
        }],
      },
    ],
  },
  // ================================================================================================ paper 2
  {
    id: 'X-P2', exam: 'police', minutes: 60, marks: 50,
    title: { en: 'Police SI Main: practice paper 2', bn: 'Police SI Main: অনুশীলন পেপার ২' },
    note_bn: NOTE,
    sections: [
      {
        marks: 10, minutes: 16,
        tasks: [
          {
            id: 'X-P2-1a', kind: 'newspaper',
            title: { en: 'Stolen Phones Returned', bn: 'চুরি যাওয়া ফোন ফেরত' },
            topic: { en: 'Recovery of stolen mobile phones', bn: 'চুরি যাওয়া মোবাইল ফোন উদ্ধার' },
            minutes: 16, words: { min: 120, max: 170 },
            situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। মাধবপুর থানার পুলিশ চুরি যাওয়া মোবাইল ফোন উদ্ধার করে মালিকদের ফিরিয়ে দিয়েছে। ৮ ফেব্রুয়ারির কাগজের জন্য প্রতিবেদন লেখো।',
            reporter: { place: 'Madhabpur', date: '8 February' },
            points: [
              p('পুলিশ চুরি যাওয়া মোবাইল ফোন উদ্ধার করে মালিকদের ফিরিয়ে দিল', 'police recovered stolen mobile phones and returned them to owners', [['police*'], ['phone*', 'mobile*', 'handset*'], ['return*', 'gave back', 'given back', 'handed over', 'handed back', 'hand over', 'restored', 'got back']], 'what'),
              p('৪২টি ফোন', '42 phones', [['42', 'forty two']], 'what'),
              p('মাধবপুর থানায়', 'at Madhabpur Police Station', [['police station', 'thana'], ['madhabpur']], 'where'),
              p('৭ ফেব্রুয়ারি', 'on 7 February', [['7 february', '7th february', 'february 7', 'february 7th', '7th of february', 'yesterday']], 'when'),
              p('গত ছ\'মাসে বাজার, বাস আর ট্রেন থেকে চুরি হয়েছিল', 'stolen from markets, buses and trains in the last six months', [['market*', 'bazar*', 'bazaar*'], ['bus', 'buses'], ['train*'], ['six months', '6 months', 'half a year', 'six month']], 'when'),
              p('জেলা সাইবার সেলের সাহায্যে IMEI নম্বর ধরে খোঁজ', 'traced by IMEI numbers with help of district cyber cell', [['imei'], ['cyber']], 'how'),
              p('থানার অফিসার-ইন-চার্জ একটা ছোট অনুষ্ঠানে ফোনগুলো তুলে দেন', 'Officer-in-Charge handed them over at a small function', [['officer in charge', 'oc', 'inspector in charge'], ['function', 'ceremony', 'programme', 'program', 'event']], 'who'),
              p('একজন কলেজ ছাত্রী বলেন, ফোনে তাঁর পড়ার নোট ছিল, তাই তিনি খুশি', 'a college student said she was happy as her study notes were in the phone', [['student*', 'girl'], ['note*'], ['happy', 'glad', 'delight*', 'relie*', 'pleased', 'joy*', 'overjoy*']], 'who'),
              p('পরামর্শ: ফোন হারালে সঙ্গে সঙ্গে অভিযোগ করো আর SIM বন্ধ করাও', 'advice: lodge a complaint at once and get the SIM blocked', [['complain*', 'diary', 'report*', 'fir'], ['sim'], ['block*', 'deactivat*', 'stopped', 'disabl*']]),
            ],
            model: `Police Return Forty-two Stolen Phones
By a Staff Correspondent

Madhabpur, 8 February: The police returned 42 stolen mobile phones to their owners at Madhabpur Police Station on 7 February.

The phones had been stolen from markets, buses and trains during the last six months. The police traced them through their IMEI numbers with the help of the district cyber cell.

The Officer-in-Charge of the police station handed over the phones to the owners at a small function. A college student said that she was very happy because all her study notes were in her phone.

The Officer-in-Charge advised people to lodge a complaint at once if a phone is lost or stolen. He also asked them to get the SIM card blocked without delay.`,
            notes_bn: [
              'শিরোনাম ছোট, বর্তমান কালে (Police Return), শেষে full stop নেই।',
              'প্রথম বাক্যেই কী, কারা, কোথায়, কবে — সব আছে।',
              'খবরের দিনের আগে চুরি হয়েছিল, তাই had been stolen (past perfect passive)।',
              'মত বা প্রশংসা নিজের মুখে নেই; খুশির কথাটা ছাত্রীর কথা হিসেবে লেখা।',
            ],
          },
          {
            id: 'X-P2-1b', kind: 'precis',
            title: { en: 'Courage', bn: 'সাহস' },
            topic: { en: 'The meaning of courage', bn: 'সাহসের অর্থ' },
            minutes: 16,
            situation_bn: 'নিচের অংশটা সাহস কাকে বলে, তা নিয়ে। প্রায় এক-তৃতীয়াংশে précis লেখো আর একটা শিরোনাম দাও।',
            source: `Many people think that courage means having no fear at all. This is a mistake. A person who feels no fear may simply fail to understand the danger before him. A truly brave person feels afraid, but he does not allow fear to stop him from doing what is right. Nor is courage seen only in battles, fires and floods. It is also needed in ordinary life. A student who admits that he broke a window, though he may be scolded, shows courage. So does a clerk who refuses to sign a false paper, or a woman who speaks up when a neighbour is ill-treated. Such acts win no medals and are seldom reported in newspapers, yet they keep society honest and safe. Courage should not be confused with rashness, either. A man who jumps into a deep river without knowing how to swim does not save anyone; he only adds to the danger. Real courage thinks before it acts. Fortunately, it is not a gift that only a few are born with. It grows each time we face a small fear.`,
            points: [
              p('সাহস মানে ভয় না থাকা নয়; ভয় সত্ত্বেও ঠিক কাজ করা', 'courage is doing right in spite of fear', [['fear*', 'afraid'], ['right', 'just', 'good', 'proper', 'correct']]),
              p('সাধারণ জীবনেও সাহস লাগে', 'courage is needed in daily life too', [['daily', 'ordinary', 'everyday', 'every day', 'common', 'routine', 'normal']]),
              p('সততা আর অন্যায়ের প্রতিবাদও সাহস', 'honesty and protest against wrong are also courage', [['truth*', 'honest*', 'fault*', 'mistake*', 'wrong*', 'injustice', 'dishonest*', 'false*']]),
              p('হঠকারিতা সাহস নয়; সাহসী আগে ভেবে কাজ করে', 'rashness is not courage; think before acting', [['rash*', 'reckless*', 'foolish*', 'think*', 'thought*', 'careless*']]),
              p('অভ্যাসে সাহস বাড়ে', 'courage grows with practice', [['grow*', 'develop*', 'increas*', 'gain*', 'acquir*', 'learn*', 'built', 'build*', 'strengthen*', 'practi*']]),
            ],
            model: {
              title: 'What Real Courage Means',
              text: 'Being brave does not mean being fearless; it means doing what is right despite fear. This quality matters in everyday life as much as in disasters, for example when people admit faults or oppose dishonesty and cruelty. It differs from recklessness because it involves careful thought. Fortunately, anyone can develop this quality gradually by overcoming little fears.',
            },
            notes_bn: [
              'প্রথম বাক্যে সাহসের আসল সংজ্ঞা দেওয়া হয়েছে।',
              'ছাত্র, কেরানি আর মহিলার তিনটে উদাহরণ একসঙ্গে admit faults or oppose dishonesty and cruelty হয়ে গেছে।',
              'নদীতে ঝাঁপ দেওয়ার উদাহরণ বাদ, শুধু তার ভাবটা রাখা হয়েছে।',
              'মূল লেখার বাক্য না তুলে নিজের শব্দে লেখা হয়েছে।',
            ],
          },
        ],
      },
      {
        marks: 20, minutes: 20,
        tasks: [
          {
            id: 'X-P2-2', kind: 'passage',
            title: { en: 'A Road Accident and a Helpful Witness', bn: 'পথ দুর্ঘটনা ও এক সহৃদয় প্রত্যক্ষদর্শী' },
            topic: { en: 'Road safety', bn: 'পথ নিরাপত্তা' },
            sentences: [
              s('গতকাল বিকেলে একটা লরি হাইওয়েতে একজন সাইকেল আরোহীকে ধাক্কা মারে।', [
                'Yesterday afternoon, a lorry hit a cyclist on the highway.',
                'A lorry hit a cyclist on the highway yesterday afternoon.',
                'Yesterday afternoon, a truck knocked down a cyclist on the highway.',
                'Yesterday afternoon, a lorry knocked a cyclist down on the highway.',
                'A truck struck a cyclist on the highway yesterday afternoon.',
                'Yesterday afternoon, a cyclist was hit by a lorry on the highway.',
              ], 'tense.past_simple.positive', 'ধাক্কা মারে — hit (অতীতেও hit)।'),
              s('লরিচালক না থেমেই পালিয়ে যায়।', [
                'The lorry driver fled without stopping.',
                'The driver of the lorry fled without stopping.',
                'The lorry driver ran away without stopping.',
                'The truck driver drove away without stopping.',
                'Without stopping, the lorry driver fled.',
                'The driver of the lorry escaped without stopping.',
              ], 'nonfinite.gerund', 'না থেমেই — without stopping।'),
              s('রাস্তার ধারের একজন চা-দোকানদার পুরো ঘটনাটা দেখেন।', [
                'A tea seller by the roadside saw the whole incident.',
                'A roadside tea seller saw the whole incident.',
                'A tea-stall owner by the road saw the entire incident.',
                'A man who ran a tea stall by the road saw the whole incident.',
                'A roadside tea-stall keeper witnessed the whole incident.',
                'The whole incident was seen by a roadside tea seller.',
              ], 'phrase.adjective', 'রাস্তার ধারের — by the roadside / roadside।'),
              s('তিনি সঙ্গে সঙ্গে অ্যাম্বুলেন্সে ফোন করেন এবং আহত লোকটিকে জল দেন।', [
                'He at once phoned for an ambulance and gave the injured man some water.',
                'He immediately called an ambulance and gave water to the injured man.',
                'He called an ambulance at once and gave the injured man water.',
                'He immediately phoned for an ambulance and offered water to the injured man.',
                'At once, he called for an ambulance and gave some water to the injured man.',
                'He instantly rang for an ambulance and gave the injured person some water.',
              ], 'pattern.svoo', 'লোকটিকে জল দেন — gave the man water।'),
              s('তিনি লরির নম্বরটাও লিখে রেখেছিলেন।', [
                'He had also written down the number of the lorry.',
                'He had also noted down the lorry\'s number.',
                'He had also noted the number of the lorry.',
                'He had written down the lorry number too.',
                'He had also taken down the registration number of the lorry.',
                'He had also written down the truck\'s number.',
              ], 'tense.past_perfect', 'লিখে রেখেছিলেন — had written down।'),
              s('পুলিশ পৌঁছোলে তিনি যা দেখেছিলেন সব খুলে বলেন।', [
                'When the police arrived, he told them everything that he had seen.',
                'When the police arrived, he told them all that he had seen.',
                'He told the police everything he had seen when they arrived.',
                'When the police reached the place, he described to them everything he had seen.',
                'On the arrival of the police, he told them all he had seen.',
                'When the police came, he told them in detail what he had seen.',
              ], 'complex.adverb_clause', 'পুলিশ পৌঁছোলে — When the police arrived।'),
              s('তাঁর দেওয়া তথ্যের সাহায্যে সেই রাতেই লরিটা আটক করা হয়।', [
                'With the help of his information, the lorry was seized that very night.',
                'The lorry was seized that very night with the help of the information given by him.',
                'The information given by him helped the police to seize the lorry that very night.',
                'Using his information, the police seized the lorry that very night.',
                'With the help of the information he gave, the lorry was caught the same night.',
                'Thanks to his information, the police seized the truck that same night.',
              ], 'voice.tenses', 'আটক করা হয় — was seized।'),
              s('ডাক্তার বলেছেন, সময়মতো চিকিৎসা হওয়ায় সাইকেল আরোহী এখন বিপদমুক্ত।', [
                'The doctor has said that the cyclist is now out of danger because he was treated in time.',
                'The doctor said that the cyclist was now out of danger because he had been treated in time.',
                'The doctor has said that, as he received treatment in time, the cyclist is now out of danger.',
                'According to the doctor, the cyclist is now out of danger because he got timely treatment.',
                'The doctor says that the cyclist is now out of danger since he was treated in time.',
                'The doctor has said that the cyclist is now out of danger thanks to timely treatment.',
              ], 'complex.noun_clause', 'বিপদমুক্ত — out of danger।'),
            ],
          },
        ],
      },
      {
        marks: 5, minutes: 5,
        tasks: [{
          id: 'X-P2-3', kind: 'usage', title: PREP,
          items: [
            gap('The doctor advised him to abstain ___ smoking.', 'ডাক্তার তাঁকে ধূমপান থেকে বিরত থাকতে বললেন।', ['from'], 'prep.verb', 'কিছু থেকে বিরত থাকা হল abstain from।'),
            gap('The clerk is not satisfied ___ his salary.', 'কেরানি তাঁর বেতনে সন্তুষ্ট নন।', ['with'], 'prep.adjective', 'satisfied-এর পরে with বসে, যেমন I am satisfied with the result.'),
            gap('These rules apply ___ all vehicles.', 'এই নিয়মগুলো সব যানবাহনের ক্ষেত্রে খাটে।', ['to'], 'prep.verb', 'কারও ক্ষেত্রে নিয়ম খাটা হল apply to।'),
            gap('The boy takes ___ his father; both have the same calm nature.', 'ছেলেটি বাবার মতো হয়েছে; দুজনেরই স্বভাব শান্ত।', ['after'], 'phrasal.daily', 'take after মানে বাবা-মা বা আত্মীয়ের মতো হওয়া।'),
            gap('The shopkeeper was cheated ___ five thousand rupees.', 'দোকানদারকে ঠকিয়ে পাঁচ হাজার টাকা নেওয়া হয়েছে।', ['of', 'out of'], 'prep.verb', 'টাকা ঠকিয়ে নেওয়া বোঝাতে cheat someone of বা out of money বলে।'),
          ],
        }],
      },
      {
        marks: 10, minutes: 11,
        tasks: [{
          id: 'X-P2-4', kind: 'usage', title: IDIOM,
          items: [
            use('narrow escape', 'a narrow escape', 'অল্পের জন্য রক্ষা। এটা দিয়ে একটা বাক্য লেখো।', ['The child had a narrow escape when the wall fell.', 'It was a narrow escape for the driver.'], 'idiom.basics', 'বিপদ থেকে একটুর জন্য বেঁচে গেলে have a narrow escape বলা হয়।'),
            use('by leaps and bounds', 'by leaps and bounds', 'খুব দ্রুত (বৃদ্ধি বা উন্নতি)। এটা দিয়ে একটা বাক্য লেখো।', ['The population of the town is growing by leaps and bounds.', 'Her English has improved by leaps and bounds.'], 'idiom.usage', 'কিছু খুব তাড়াতাড়ি বাড়লে বা ভালো হলে by leaps and bounds বসে।'),
            use('at the eleventh hour', 'at the eleventh hour', 'একেবারে শেষ মুহূর্তে। এটা দিয়ে একটা বাক্য লেখো।', ['He submitted his form at the eleventh hour.', 'The match was called off at the eleventh hour.'], 'idiom.basics', 'at the eleventh hour মানে সময় প্রায় শেষ হওয়ার মুখে।'),
            use('look into/looks into/looked into/looking into', 'look into', 'খতিয়ে দেখা, তদন্ত করা। এটা দিয়ে একটা বাক্য লেখো।', ['The police will look into the matter.', 'The manager is looking into our complaint.'], 'phrasal.work_people', 'কোনো অভিযোগ বা ব্যাপার খতিয়ে দেখা হল look into।'),
            use('break into/breaks into/broke into/broken into/breaking into', 'break into', 'জোর করে ভেতরে ঢোকা। এটা দিয়ে একটা বাক্য লেখো।', ['Thieves tried to break into the bank at night.', 'Someone broke into our house last week.'], 'phrasal.basics', 'তালা বা দরজা ভেঙে ভেতরে ঢোকা হল break into।'),
          ],
        }],
      },
      {
        marks: 5, minutes: 8,
        tasks: [{
          id: 'X-P2-5', kind: 'usage', title: CORRECT,
          items: [
            fix('The furnitures in the office are very old.', 'অফিসের আসবাবপত্র খুব পুরোনো।', ['The furniture in the office is very old.', 'The furniture of the office is very old.', 'The pieces of furniture in the office are very old.'], 'number.uncountable', 'furniture গোনা যায় না, তাই s বসে না আর verb একবচন হয়।'),
            fix('He is senior than me in the department.', 'তিনি বিভাগে আমার চেয়ে সিনিয়র।', ['He is senior to me in the department.', 'In the department, he is senior to me.', 'He is my senior in the department.'], 'degree.errors', 'senior, junior-এর পরে than নয়, to বসে।'),
            fix('She asked me where was I going.', 'সে আমাকে জিজ্ঞেস করল আমি কোথায় যাচ্ছি।', ['She asked me where I was going.', 'She asked me where I was going to.', 'She asked me, "Where are you going?"'], 'narr.questions', 'indirect speech-এ আগে subject, পরে verb: where I was going.'),
            fix('I look forward to hear from you.', 'আমি তোমার উত্তরের অপেক্ষায় রইলাম।', ['I look forward to hearing from you.', 'I am looking forward to hearing from you.', 'I shall look forward to hearing from you.'], 'nonfinite.gerund', 'look forward to-র পরে verb-এর -ing রূপ বসে।'),
            fix('The boy is too weak that he cannot walk.', 'ছেলেটি এত দুর্বল যে হাঁটতে পারে না।', ['The boy is so weak that he cannot walk.', 'The boy is too weak to walk.', 'The boy is so weak that he is unable to walk.'], 'join.too_so', 'so ... that একসঙ্গে বসে; too-র পরে to + verb হয়।'),
          ],
        }],
      },
    ],
  },
];

module.exports = { PAPERS };
