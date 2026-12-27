'use strict';

/**
 * English writing tasks, stage 3 (a short guided paragraph) and stage 4 (report structure: headline, dateline, lead).
 * Point `keys`: every group must be found, any one alternative inside a group is enough; lowercase whole words or
 * phrases; an alternative ending in * matches a word start. All content is original and fictional.
 */

const w = (bn, en) => ({ bn, en });
const f = (bn, en) => ({ bn, en });
const p = (bn, en, keys, wh) => ({ bn, en, keys, w: wh });

const INJURED = ['injur*', 'hurt*', 'wound*'];

const PARAGRAPH_TASKS = [
  // ---------------------------------------------------------------------------------------------- stage 3: paragraph
  {
    id: 'W3-01', stage: 3, kind: 'paragraph',
    title: { en: 'A Road Accident I Saw', bn: 'আমার দেখা একটি পথ দুর্ঘটনা' },
    topic: { en: 'Road accident', bn: 'পথ দুর্ঘটনা' },
    minutes: 10, words: { min: 50, max: 80 },
    situation_bn: 'গতকাল সকালে তুমি বাস স্ট্যান্ডের কাছে একটি দুর্ঘটনা দেখেছ। একটি বাস একটি সাইকেলকে ধাক্কা মারে। কী কী দেখলে, ইংরেজিতে ছোট একটি অনুচ্ছেদে লেখো।',
    topicSentence: 'Yesterday morning I saw a road accident.',
    questions_bn: [
      'দুর্ঘটনাটি কখন ঘটেছিল?',
      'কোথায় ঘটেছিল?',
      'কী হয়েছিল?',
      'বাসটি কীভাবে চলছিল?',
      'কার কোথায় আঘাত লেগেছিল?',
      'লোকেরা তারপর কী করল?',
    ],
    help: [
      w('দুর্ঘটনা', 'accident'), w('ধাক্কা মারা', 'hit'), w('সাইকেল আরোহী', 'cyclist'), w('আহত', 'injured'),
      w('খুব জোরে', 'very fast'), w('ছুটে আসা', 'run to'), w('নিয়ে যাওয়া', 'take (took)'), w('হাসপাতাল', 'hospital'),
    ],
    points: [
      p('গতকাল সকালের ঘটনা', 'It happened yesterday morning.', [['yesterday', 'morning', 'last day']], 'when'),
      p('বাস স্ট্যান্ডের কাছে', 'It happened near the bus stand.', [['bus stand', 'bus stop', 'bus station', 'busstand', 'bus stoppage', 'bus terminus', 'bus depot']], 'where'),
      p('একটি বাস একটি সাইকেলকে ধাক্কা মারে', 'A bus hit a cycle.', [
        ['bus', 'buses'],
        ['cycle*', 'cyclist*', 'bicycle*', 'bike*'],
        ['hit*', 'collid*', 'collision', 'dash*', 'knock*', 'struck', 'strik*', 'crash*', 'accident', 'ran into', 'run into', 'ran over', 'run over', 'push*', 'bang*'],
      ], 'what'),
      p('বাসটি খুব জোরে চলছিল', 'The bus was running very fast.', [['fast', 'speed*', 'rash*', 'quick*', 'careless*', 'hurry', 'hurried*']], 'why'),
      p('সাইকেল আরোহী পায়ে চোট পান', 'The cyclist was injured in the leg.', [
        ['leg', 'legs'],
        [...INJURED, 'broke*', 'break*', 'fractur*', 'damag*', 'bleed*', 'pain*', 'cut'],
      ], 'who'),
      p('লোকেরা তাঁকে হাসপাতালে নিয়ে যায়', 'People took him to hospital.', [['hospital*', 'health centre', 'health center', 'doctor*', 'nursing home', 'clinic*']], 'how'),
    ],
    model: 'Yesterday morning I saw a road accident near the bus stand. A bus was running very fast and it suddenly hit a cycle. The cyclist was injured in the leg. Some people ran to help him. They took him to a hospital. I felt very sad to see this. We should all be careful on the road.',
    tense: 'past',
  },
  {
    id: 'W3-02', stage: 3, kind: 'paragraph',
    title: { en: 'A Tree-Planting Day', bn: 'বৃক্ষরোপণের দিন' },
    topic: { en: 'Tree planting', bn: 'বৃক্ষরোপণ' },
    minutes: 10, words: { min: 50, max: 80 },
    situation_bn: '৫ জুন বিশ্ব পরিবেশ দিবসে তোমাদের স্কুলের মাঠে ছাত্রছাত্রী ও শিক্ষকরা পঞ্চাশটি চারাগাছ লাগালেন। সেই দিনটির কথা ইংরেজিতে লেখো।',
    topicSentence: 'Our school observed a tree-planting day on 5 June.',
    questions_bn: [
      'দিনটি কবে ছিল?',
      'অনুষ্ঠানটি কোথায় হয়েছিল?',
      'কারা অংশ নিয়েছিল?',
      'তোমরা কী করলে, কতগুলি?',
      'গাছ কেন লাগালে?',
      'শেষে তোমরা কী প্রতিজ্ঞা করলে?',
    ],
    help: [
      w('চারাগাছ', 'sapling'), w('লাগানো (গাছ)', 'plant'), w('স্কুলের মাঠ', 'school ground'), w('শিক্ষক', 'teacher'),
      w('বিশুদ্ধ বাতাস', 'clean air'), w('ছায়া', 'shade'), w('প্রতিজ্ঞা করা', 'promise'), w('জল দেওয়া', 'water'),
    ],
    points: [
      p('৫ জুন, পরিবেশ দিবস', 'The day was 5 June.', [['june', 'environment day', 'environmental day']], 'when'),
      p('স্কুলের মাঠে', 'It was held on the school ground.', [['school*']], 'where'),
      p('ছাত্রছাত্রী ও শিক্ষকরা অংশ নেয়', 'Students and teachers took part.', [
        ['student*', 'pupil*', 'children', 'boys', 'girls', 'classmate*', 'friends', 'we'],
        ['teacher*', 'sir', 'sirs', 'madam*', 'headmaster*', 'headmistress', 'head master', 'head sir', 'master*', 'staff'],
      ], 'who'),
      p('পঞ্চাশটি চারাগাছ লাগানো হয়', 'We planted fifty saplings.', [
        ['50', 'fifty'],
        ['sapling*', 'tree', 'trees', 'plant', 'plants', 'seedling*'],
      ], 'what'),
      p('গাছ বিশুদ্ধ বাতাস ও ছায়া দেয়', 'Trees give us clean air and shade.', [['air', 'shade*', 'shadow*', 'oxygen', 'pollution', 'shelter', 'cool', 'cooler']], 'why'),
      p('চারাগুলির যত্ন নেওয়ার প্রতিজ্ঞা', 'We promised to water the saplings.', [['water', 'watering', 'care', 'look after', 'looked after', 'looking after', 'protect*', 'save', 'nurse', 'nurture*']], null),
    ],
    model: 'Our school observed a tree-planting day on 5 June. The programme was held on the school ground. All the students and teachers took part in it. We planted fifty saplings there. Our teachers helped us to plant them. We know that trees give us clean air and shade. We promised to water the saplings every day. It was a very happy day for us.',
    tense: 'past',
  },
  {
    id: 'W3-03', stage: 3, kind: 'paragraph',
    title: { en: 'A Day of Heavy Rain', bn: 'প্রবল বৃষ্টির একটি দিন' },
    topic: { en: 'Heavy rain', bn: 'প্রবল বৃষ্টি' },
    minutes: 10, words: { min: 50, max: 80 },
    situation_bn: 'গত মঙ্গলবার সারাদিন খুব বৃষ্টি হয়েছিল। রাস্তা জলে ডুবে যায়, স্কুল যাওয়া হয়নি, দোকানপাট বন্ধ ছিল। সন্ধ্যায় বৃষ্টি থামে। দিনটির কথা ইংরেজিতে লেখো।',
    topicSentence: 'Last Tuesday was a day of heavy rain.',
    questions_bn: [
      'দিনটি কবে ছিল?',
      'বৃষ্টি কেমন হয়েছিল?',
      'রাস্তাঘাটের কী অবস্থা হল?',
      'ছেলেমেয়েরা কি স্কুলে যেতে পেরেছিল?',
      'দোকানগুলির কী হল?',
      'বৃষ্টি কখন থামল?',
    ],
    help: [
      w('প্রবল বৃষ্টি', 'heavy rain'), w('সারাদিন', 'all day'), w('জলের নীচে', 'under water'), w('বাড়িতে থাকা', 'stay at home'),
      w('দোকান', 'shop'), w('বন্ধ', 'closed'), w('থামা', 'stop'), w('সন্ধ্যা', 'evening'),
    ],
    points: [
      p('গত মঙ্গলবারের কথা', 'It was last Tuesday.', [['tuesday']], 'when'),
      p('সারাদিন প্রবল বৃষ্টি হয়', 'It rained heavily all day.', [
        ['rain*'],
        ['heav*', 'all day', 'whole day', 'the day long', 'all the day', 'continuous*', 'much', 'a lot', 'lot of', 'hard', 'big', 'non stop', 'nonstop', 'throughout', 'from morning', 'since morning', 'torrential', 'incessant*'],
      ], 'what'),
      p('রাস্তা জলে ডুবে যায়', 'The roads went under water.', [
        ['road*', 'street*', 'lane*', 'way', 'ways', 'path*'],
        ['water*', 'flood*', 'submerg*', 'drown*', 'inundat*', 'sank', 'sink*', 'sunk'],
      ], 'where'),
      p('আমি স্কুলে যেতে পারিনি', 'I could not go to school.', [
        ['school*', 'class', 'classes'],
        ['not', "couldn't", "didn't", "can't", 'cannot', 'no', 'unable', 'closed', 'shut', 'miss*', 'absent', 'holiday', 'stay*'],
      ], 'who'),
      p('দোকানপাট বন্ধ ছিল', 'The shops were closed.', [
        ['shop*', 'store*', 'market*'],
        ['close*', 'shut*', 'not', "didn't", "weren't", 'unopened', 'lock*'],
      ], null),
      p('সন্ধ্যায় বৃষ্টি থামে', 'The rain stopped in the evening.', [
        ['stop*', 'ceas*', 'end', 'ends', 'ended', 'over', 'less', 'reduced', 'finish*', 'clear*', 'halt*'],
        ['evening'],
      ], null),
    ],
    model: 'Last Tuesday was a day of heavy rain. It started to rain in the morning and rained all day. Soon the roads near our house went under water. I could not go to school, so I stayed at home. Most of the shops were closed. At last, the rain stopped in the evening.',
    tense: 'past',
  },
  {
    id: 'W3-04', stage: 3, kind: 'paragraph',
    title: { en: 'A Market near My Home', bn: 'আমার বাড়ির কাছের বাজার' },
    topic: { en: 'Market', bn: 'বাজার' },
    minutes: 10, words: { min: 50, max: 80 },
    situation_bn: 'তোমার বাড়ির কাছে একটি বাজার আছে। সেটি রোজ বসে। সেখানে কী পাওয়া যায়, কারা আসে আর কেমন ভিড় হয়, তা ইংরেজিতে লেখো। যা রোজ হয় তাই present tense-এ লিখবে।',
    topicSentence: 'There is a market near my home.',
    questions_bn: [
      'বাজারটি কোথায়?',
      'বাজারটি কখন খোলা থাকে?',
      'সেখানে কী কী পাওয়া যায়?',
      'কারা সেখানে কেনাকাটা করতে আসে?',
      'কখন খুব ভিড় হয়?',
      'বাজারটি তোমার কেন ভালো লাগে?',
    ],
    help: [
      w('বাজার', 'market'), w('সবজি', 'vegetables'), w('মাছ', 'fish'), w('ফল', 'fruit'),
      w('বিক্রি করা', 'sell'), w('কেনা', 'buy'), w('ভিড়', 'crowded'), w('টাটকা', 'fresh'), w('সস্তা', 'cheap'),
    ],
    points: [
      p('বাজারটি আমার বাড়ির কাছে', 'The market is near my home.', [
        ['near', 'beside', 'close to', 'next to', 'nearby', 'not far', 'in front of', 'behind', 'side of'],
        ['home', 'house'],
      ], 'where'),
      p('রোজ খোলা থাকে', 'It is open every day.', [['every day', 'everyday', 'daily', 'each day', 'all days', 'all the days', 'seven days', 'always', 'morning']], 'when'),
      p('সবজি, মাছ ও ফল পাওয়া যায়', 'Vegetables, fish and fruit are sold there.', [
        ['vegetable*', 'veg', 'sabji'],
        ['fish*'],
        ['fruit*'],
      ], 'what'),
      p('অনেক মানুষ কিনতে আসে', 'Many people come there to buy things.', [
        ['people', 'persons', 'men', 'women', 'customer*', 'buyer*', 'villagers', 'many', 'everyone', 'everybody'],
        ['buy*', 'bought', 'purchas*', 'shop', 'shopping', 'come*', 'go', 'goes', 'visit*', 'market*'],
      ], 'who'),
      p('সন্ধ্যায় খুব ভিড় হয়', 'It is very crowded in the evening.', [
        ['crowd*', 'rush*', 'busy', 'full of people', 'many people', 'a lot of people', 'lot of people', 'packed', 'jam*', 'noisy'],
        ['evening*'],
      ], null),
      p('জিনিস টাটকা ও সস্তা', 'The things are fresh and cheap.', [
        ['fresh*'],
        ['cheap*', 'low price', 'low prices', 'low rate', 'low rates', 'low cost', 'less price', 'less money', 'lower price', 'reasonabl*', 'not costly', 'not expensive'],
      ], 'why'),
    ],
    model: 'There is a market near my home. It is open every day. The shopkeepers there sell vegetables, fish and fruit. Many people come there to buy things. The market is very crowded in the evening. I like this market because the things there are fresh and cheap. It is very useful to us.',
    tense: 'present',
  },

  // ---------------------------------------------------------------------------------------------- stage 4: structure
  {
    id: 'W4-01', stage: 4, kind: 'structure',
    title: { en: 'Bus Accident: Headline, Dateline, Lead', bn: 'বাস দুর্ঘটনা: শিরোনাম, ডেটলাইন, লিড' },
    topic: { en: 'Road accident', bn: 'পথ দুর্ঘটনা' },
    minutes: 8,
    situation_bn: 'তুমি একটি খবরের কাগজের সাংবাদিক। নীচের তথ্যগুলি এলোমেলো করে দেওয়া আছে। শুধু তিনটি জিনিস লেখো: শিরোনাম, ডেটলাইন (জায়গা ও তারিখ) আর প্রথম বাক্য (লিড)।',
    help: [
      w('উল্টে যাওয়া', 'overturn'), w('নয়ানজুলি / খাদ', 'ditch'), w('যাত্রী', 'passenger'), w('আহত', 'injured'),
      w('সেতু', 'bridge'), w('গতকাল', 'yesterday'),
    ],
    facts: [
      f('ছয়জন যাত্রী আহত হন।', 'Six passengers were injured.'),
      f('প্রতিবেদন লেখা হচ্ছে কৃষ্ণনগর থেকে, ১২ জুলাই।', 'The report is from Krishnanagar, dated 12 July.'),
      f('আহতদের হাসপাতালে ভর্তি করা হয়।', 'The injured were taken to hospital.'),
      f('ঘটনাটি পলাশপুর সেতুর কাছে।', 'The place is near Palashpur bridge.'),
      f('গতকাল, ১১ জুলাই সকালের ঘটনা।', 'It happened yesterday, 11 July, in the morning.'),
      f('একটি যাত্রীবোঝাই বাস রাস্তার পাশের খাদে উল্টে যায়।', 'A crowded bus overturned into a roadside ditch.'),
    ],
    points: [
      p('কী: বাস খাদে উল্টে যায়', 'What: a bus overturned into a ditch', [
        ['bus', 'buses'],
        ['overturn*', 'over turn*', 'turned over', 'turn over', 'fell', 'fall*', 'ditch*', 'toppl*', 'upside down', 'upset', 'skid*', 'capsiz*', 'accident', 'crash*', 'drain', 'canal', 'pit'],
      ], 'what'),
      p('কোথায়: পলাশপুর সেতুর কাছে', 'Where: near Palashpur bridge', [['palashpur', 'palashpore', 'bridge']], 'where'),
      p('কখন: গতকাল (১১ জুলাই) সকালে', 'When: yesterday morning, 11 July', [['yesterday', '11', '11th', 'eleventh', 'last morning']], 'when'),
      p('কারা: ছয়জন যাত্রী আহত', 'Who: six passengers were injured', [
        ['six', '6'],
        ['passenger*', 'people', 'persons', 'travellers', 'travelers', 'commuters', 'men'],
        INJURED,
      ], 'who'),
    ],
    sample: {
      headline: 'Science Fair Draws Big Crowd',
      byline: 'By a Staff Correspondent',
      dateline: 'Bankura, 3 February',
      lead: 'Students of Radhanagar High School held a science fair on their school campus yesterday.',
      body: [
        'As many as forty models were shown at the fair. Many guardians and villagers came to see them.',
        'The headmaster said that such fairs make students interested in science. The best three models received prizes.',
      ],
      notes_bn: {
        headline: 'শিরোনাম ছোট, মূল খবরটি বলে, শেষে full stop নেই।',
        byline: 'কে লিখেছেন; নিজের নাম না দিয়ে By a Staff Correspondent লেখা হয়।',
        dateline: 'যে জায়গা থেকে খবর পাঠানো হচ্ছে আর তারিখ।',
        lead: 'প্রথম বাক্যেই কে, কী, কোথায়, কখন বলা হয়েছে।',
        body: 'বাকি তথ্য ছোট ছোট অনুচ্ছেদে, আগে বেশি জরুরিটা।',
      },
    },
    model: {
      headline: 'Six Injured as Bus Overturns',
      dateline: 'Krishnanagar, 12 July',
      lead: 'Six passengers were injured when a crowded bus overturned into a roadside ditch near Palashpur bridge yesterday morning.',
    },
    datelineKeys: [['krishnanagar', 'krishnagar', 'krishna nagar'], ['12', '12th'], ['july']],
  },
  {
    id: 'W4-02', stage: 4, kind: 'structure',
    title: { en: 'Shop Fire: Headline, Dateline, Lead', bn: 'দোকানে আগুন: শিরোনাম, ডেটলাইন, লিড' },
    topic: { en: 'Fire', bn: 'অগ্নিকাণ্ড' },
    minutes: 8,
    situation_bn: 'একটি কাপড়ের দোকানে আগুন লেগেছিল। তথ্যগুলি থেকে শুধু শিরোনাম, ডেটলাইন আর প্রথম বাক্য (লিড) লেখো।',
    help: [
      w('আগুন লাগা', 'catch fire / a fire broke out'), w('কাপড়ের দোকান', 'cloth shop'), w('কর্মচারী', 'worker'),
      w('আহত', 'injured'), w('দমকল', 'fire brigade'), w('গত রাতে', 'last night'),
    ],
    facts: [
      f('দমকল এক ঘণ্টায় আগুন নেভায়।', 'The fire brigade put out the fire in one hour.'),
      f('গত রাতে, অর্থাৎ ১১ জুলাই রাতে ঘটনাটি ঘটে।', 'It happened last night, on 11 July.'),
      f('দোকানটি স্টেশন রোডে।', 'The shop is on Station Road.'),
      f('দোকানের দুজন কর্মচারী আহত হন।', 'Two workers of the shop were injured.'),
      f('প্রতিবেদন লেখা হচ্ছে বর্ধমান থেকে, ১২ জুলাই।', 'The report is from Bardhaman, dated 12 July.'),
      f('একটি কাপড়ের দোকানে আগুন লাগে।', 'A fire broke out in a cloth shop.'),
    ],
    points: [
      p('কী: কাপড়ের দোকানে আগুন', 'What: a fire in a cloth shop', [
        ['fire', 'fired', 'blaze', 'burn*', 'flame*'],
        ['shop*', 'store*'],
      ], 'what'),
      p('কোথায়: স্টেশন রোডে', 'Where: on Station Road', [['station road', 'station rd']], 'where'),
      p('কখন: গত রাতে (১১ জুলাই)', 'When: last night, 11 July', [['yesterday', 'last night', '11', '11th', 'eleventh']], 'when'),
      p('কারা: দুজন কর্মচারী আহত', 'Who: two workers were injured', [
        ['two', '2'],
        ['worker*', 'employee*', 'staff*', 'labour*', 'labor*', 'salesm*', 'men', 'boys', 'people', 'persons'],
        [...INJURED, 'burn*'],
      ], 'who'),
    ],
    sample: {
      headline: 'Cycle Rally for Road Safety',
      byline: 'By a Staff Correspondent',
      dateline: 'Malda, 8 January',
      lead: 'About a hundred students took out a cycle rally in Malda town yesterday to spread road safety awareness.',
      body: [
        'The rally started from the district school ground and went round the main roads. The students carried colourful posters.',
        'Police officers asked people to wear helmets and follow traffic signals.',
      ],
      notes_bn: {
        headline: 'অল্প কথায় মূল ঘটনা; is, a, the সাধারণত বাদ যায়।',
        byline: 'প্রতিবেদকের পরিচয়, শিরোনামের ঠিক নীচে।',
        dateline: 'জায়গা, তারপর comma, তারপর তারিখ।',
        lead: 'এক বাক্যে কারা, কী করল, কোথায়, কখন, কেন।',
        body: 'লিডের পরে বিস্তারিত তথ্য আর কারও বক্তব্য।',
      },
    },
    model: {
      headline: 'Two Hurt in Cloth Shop Fire',
      dateline: 'Bardhaman, 12 July',
      lead: 'Two workers were injured when a fire broke out in a cloth shop on Station Road last night.',
    },
    datelineKeys: [['bardhaman', 'burdwan', 'barddhaman', 'bardwan'], ['12', '12th'], ['july']],
  },
  {
    id: 'W4-03', stage: 4, kind: 'structure',
    title: { en: 'Blood Donation Camp: Headline, Dateline, Lead', bn: 'রক্তদান শিবির: শিরোনাম, ডেটলাইন, লিড' },
    topic: { en: 'Blood donation', bn: 'রক্তদান' },
    minutes: 8,
    situation_bn: 'একটি ক্লাব রক্তদান শিবিরের আয়োজন করেছিল। তথ্যগুলি থেকে শুধু শিরোনাম, ডেটলাইন আর প্রথম বাক্য (লিড) লেখো।',
    help: [
      w('রক্তদান শিবির', 'blood donation camp'), w('আয়োজন করা', 'organise'), w('রক্ত দেওয়া', 'donate blood'),
      w('রক্তদাতা', 'donor'), w('পাঠানো', 'send (sent)'), w('গতকাল', 'yesterday'),
    ],
    facts: [
      f('৬০ জন রক্ত দেন।', 'Sixty people donated blood.'),
      f('শিবিরটি হয় হাকিমপাড়ায়।', 'The camp was held at Hakimpara.'),
      f('সংগৃহীত রক্ত সরকারি হাসপাতালে পাঠানো হয়।', 'The collected blood was sent to the government hospital.'),
      f('প্রতিবেদন লেখা হচ্ছে শিলিগুড়ি থেকে, ১২ জুলাই।', 'The report is from Siliguri, dated 12 July.'),
      f('আয়োজন করে সবুজ সংঘ ক্লাব।', 'Sabuj Sangha club organised it.'),
      f('গতকাল, ১১ জুলাই শিবিরটি হয়।', 'The camp was held yesterday, 11 July.'),
    ],
    points: [
      p('কী: রক্তদান শিবির', 'What: a blood donation camp', [
        ['blood'],
        ['camp*', 'donat*', 'give*', 'gave', 'drive', 'programme', 'program'],
      ], 'what'),
      p('কোথায়: হাকিমপাড়ায়', 'Where: at Hakimpara', [['hakimpara', 'hakim para']], 'where'),
      p('কখন: গতকাল (১১ জুলাই)', 'When: yesterday, 11 July', [['yesterday', '11', '11th', 'eleventh', 'last day']], 'when'),
      p('কারা: সবুজ সংঘ ক্লাব / ৬০ জন রক্তদাতা', 'Who: Sabuj Sangha club and sixty donors', [['sabuj', '60', 'sixty']], 'who'),
    ],
    sample: {
      headline: 'Heavy Rain Floods Town Roads',
      byline: 'By a Staff Correspondent',
      dateline: 'Jalpaiguri, 20 August',
      lead: 'Heavy rain flooded many roads in Jalpaiguri town yesterday and caused great trouble to people.',
      body: [
        'Rain water entered several shops near the main market. Many students could not reach their schools.',
        'The municipality used large pumps to remove the water. The situation slowly became normal in the evening.',
      ],
      notes_bn: {
        headline: 'শিরোনামে সাধারণত present tense: Floods।',
        byline: 'শিরোনামের নীচে প্রতিবেদকের পরিচয়।',
        dateline: 'খবর পাঠানোর জায়গা ও তারিখ।',
        lead: 'ঘটনা হয়ে গেছে, তাই লিডে simple past: flooded, caused।',
        body: 'ক্ষয়ক্ষতি আগে, তারপর কী ব্যবস্থা নেওয়া হল।',
      },
    },
    model: {
      headline: 'Sixty Donate Blood at Club Camp',
      dateline: 'Siliguri, 12 July',
      lead: 'Sabuj Sangha club organised a blood donation camp at Hakimpara yesterday, where sixty people donated blood.',
    },
    datelineKeys: [['siliguri', 'shiliguri'], ['12', '12th'], ['july']],
  },
  {
    id: 'W4-04', stage: 4, kind: 'structure',
    title: { en: 'River Rescue: Headline, Dateline, Lead', bn: 'নদীতে উদ্ধার: শিরোনাম, ডেটলাইন, লিড' },
    topic: { en: 'Rescue', bn: 'উদ্ধার' },
    minutes: 8,
    situation_bn: 'ঝড়ে নৌকা উল্টে গেলে গ্রামবাসীরা তিনজন মৎস্যজীবীকে বাঁচান। তথ্যগুলি থেকে শুধু শিরোনাম, ডেটলাইন আর প্রথম বাক্য (লিড) লেখো।',
    help: [
      w('উদ্ধার করা', 'rescue'), w('মৎস্যজীবী', 'fisherman (fishermen)'), w('গ্রামবাসী', 'villagers'),
      w('নৌকা', 'boat'), w('উল্টে যাওয়া', 'capsize / overturn'), w('ঝড়', 'storm'),
    ],
    facts: [
      f('হঠাৎ ঝড়ে নৌকাটি উল্টে যায়।', 'The boat capsized in a sudden storm.'),
      f('গ্রামবাসীরা তিনজন মৎস্যজীবীকে উদ্ধার করেন।', 'Villagers rescued three fishermen.'),
      f('প্রতিবেদন লেখা হচ্ছে ডায়মন্ড হারবার থেকে, ১২ জুলাই।', 'The report is from Diamond Harbour, dated 12 July.'),
      f('গতকাল, ১১ জুলাই সন্ধ্যার ঘটনা।', 'It happened yesterday, 11 July, in the evening.'),
      f('তিনজনই এখন সুস্থ আছেন।', 'All three are now safe and well.'),
      f('ঘটনাস্থল রায়পুর ঘাটের কাছে হুগলি নদী।', 'The place is the river Hooghly near Raipur ghat.'),
    ],
    points: [
      p('কী: তিনজন মৎস্যজীবী উদ্ধার', 'What: three fishermen were rescued', [
        ['rescu*', 'save', 'saved', 'saves', 'brought', 'pulled'],
        ['fisherm*', 'fisher men', 'fishers', 'men', 'people', 'persons'],
      ], 'what'),
      p('কোথায়: রায়পুর ঘাটের কাছে হুগলি নদীতে', 'Where: in the Hooghly near Raipur ghat', [['raipur', 'hooghly', 'hugli', 'ganga', 'river']], 'where'),
      p('কখন: গতকাল (১১ জুলাই) সন্ধ্যায়', 'When: yesterday evening, 11 July', [['yesterday', '11', '11th', 'eleventh', 'last evening']], 'when'),
      p('কারা: গ্রামবাসীরা', 'Who: villagers', [['villager*', 'village', 'local', 'locals', 'local people', 'residents', 'inhabitants', 'people of']], 'who'),
    ],
    sample: {
      headline: 'Books Stolen from Village Library',
      byline: 'By a Staff Correspondent',
      dateline: 'Purulia, 6 September',
      lead: 'Some unknown persons stole about fifty books from the village library at Sonajhuri on Monday night.',
      body: [
        'The librarian found the lock broken the next morning. An old radio was also missing.',
        'He informed the local police station. The police have started an enquiry, but no one has been arrested yet.',
      ],
      notes_bn: {
        headline: 'Books Stolen: শিরোনামে were বাদ দেওয়া হয়েছে।',
        byline: 'প্রতিবেদকের পরিচয় এক লাইনে।',
        dateline: 'জায়গা ও তারিখ; লিড শুরু হয় এর ঠিক পরে।',
        lead: 'কে, কী, কোথা থেকে, কখন, সব এক বাক্যে।',
        body: 'কীভাবে জানা গেল আর পুলিশ কী করল।',
      },
    },
    model: {
      headline: 'Villagers Rescue Three Fishermen',
      dateline: 'Diamond Harbour, 12 July',
      lead: 'Villagers rescued three fishermen from the river Hooghly near Raipur ghat yesterday evening after their boat capsized in a storm.',
    },
    datelineKeys: [['diamond harbour', 'diamond harbor'], ['12', '12th'], ['july']],
  },
];

module.exports = { PARAGRAPH_TASKS };
