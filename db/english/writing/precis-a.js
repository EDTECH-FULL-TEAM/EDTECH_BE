'use strict';

/** Stage 7 précis, first half (W7-01..W7-06): sources of about 100 to 170 words, in very simple English at first. */

const p = (bn, en, keys) => ({ bn, en, keys });

const TASKS = [
  {
    id: 'W7-01', stage: 7, kind: 'precis',
    title: { en: 'Walking Every Day', bn: 'রোজ হাঁটা' },
    topic: { en: 'Health', bn: 'স্বাস্থ্য' },
    minutes: 12,
    situation_bn: 'অনুচ্ছেদটা রোজ হাঁটা নিয়ে। দুবার পড়ো, তারপর নিজের ভাষায় প্রায় এক-তৃতীয়াংশে précis লেখো আর একটা শিরোনাম দাও।',
    source: `Walking is a very easy exercise. A person does not need money, a machine or a special place to walk. Young people and old people can both do it. Walking every day keeps the body fit. It makes the legs strong and helps the heart to work well. It also helps us to sleep better at night. A walk in the open air makes the mind fresh, and our worries seem smaller. For example, Mina, a tailor, sits at her machine all day. An evening walk makes her feel happy. We should walk for some time every day.`,
    points: [
      p('হাঁটা সহজ ব্যায়াম, খরচ বা যন্ত্র লাগে না', 'walking is easy and costs nothing', [['walk*'], ['easy', 'simple', 'cheap', 'no money', 'free', 'without money', 'costs nothing']]),
      p('সব বয়সের মানুষ হাঁটতে পারে', 'people of all ages can do it', [['young', 'all ages', 'any age', 'every age', 'everyone', 'everybody', 'anyone', 'all people']]),
      p('শরীর সুস্থ রাখে, পা ও হৃদ্‌যন্ত্রের উপকার করে', 'it keeps the body fit and helps the heart', [['body', 'health*', 'fit', 'heart', 'legs', 'physical*']]),
      p('ঘুম ভালো হয়', 'it improves sleep', [['sleep*', 'slept']]),
      p('মন তাজা হয়, দুশ্চিন্তা কমে', 'it refreshes the mind and reduces worry', [['mind', 'mental*', 'worry', 'worries', 'stress', 'tension']]),
      p('তাই রোজ হাঁটা উচিত', 'we should walk daily', [['walk*'], ['every day', 'daily', 'everyday', 'regular*', 'each day']]),
    ],
    model: {
      title: 'Benefits of Daily Walking',
      text: 'Walking is a simple, free exercise for people of all ages. It keeps the body and heart healthy, improves sleep and refreshes a worried mind. Therefore, everyone ought to walk daily.',
    },
    notes_bn: [
      'Mina-র উদাহরণটা বাদ গেছে, কারণ এটা শুধু মূল কথাটা বোঝানোর জন্য।',
      '"does not need money, a machine or a special place" ছোট হয়ে হয়েছে "free"।',
      'শরীর, ঘুম আর মনের উপকার একটা বাক্যেই ধরা আছে।',
      'লেখকের শেষ পরামর্শটা রাখা হয়েছে, নিজের কোনো মত যোগ হয়নি।',
    ],
  },
  {
    id: 'W7-02', stage: 7, kind: 'precis',
    title: { en: 'The Village Pond', bn: 'গ্রামের পুকুর' },
    topic: { en: 'Water and village life', bn: 'জল ও গ্রামজীবন' },
    minutes: 13,
    situation_bn: 'অনুচ্ছেদটা গ্রামের পুকুর নিয়ে। দুবার পড়ো, মূল কথাগুলো দাগাও, তারপর প্রায় এক-তৃতীয়াংশে précis আর শিরোনাম লেখো।',
    source: `A pond is very useful to a village. People use its water to wash clothes and clean utensils. Farmers use it to water their vegetables when there is no rain. Many families keep fish in the pond. They eat some of the fish and sell the rest. The pond also stores rainwater for the dry months. The old pond of Shyampur is a good example.

But many ponds are now in danger. Some people throw rubbish into them. Others fill them with earth to build houses. The water becomes dirty, and the fish die. Villagers must work together to keep their ponds clean. A clean pond is a true friend.`,
    points: [
      p('পুকুর গ্রামের খুব কাজে লাগে', 'a pond is very useful to a village', [['pond*'], ['village*']]),
      p('ধোয়ামোছা আর চাষের জল দেয়', 'water for washing and farming', [['wash*', 'clean*', 'household', 'domestic', 'daily', 'farm*', 'crop*', 'vegetable*', 'irrigat*']]),
      p('মাছ থেকে খাবার আর আয় হয়', 'fish give food and income', [['fish*']]),
      p('শুকনো সময়ের জন্য বৃষ্টির জল ধরে রাখে', 'it stores rainwater for dry months', [['rain*', 'water'], ['stor*', 'sav*', 'keep*', 'kept', 'hold*', 'collect*', 'preserv*', 'conserv*', 'reserv*']]),
      p('আবর্জনা ফেলা ও ভরাট করার ফলে পুকুর বিপদে', 'rubbish and filling put ponds in danger', [['rubbish', 'garbage', 'waste*', 'dirt', 'dirty', 'pollut*', 'litter*', 'fill*']]),
      p('গ্রামবাসীদের একসঙ্গে পুকুর বাঁচাতে হবে', 'villagers must protect ponds together', [['villagers', 'people', 'we', 'community', 'village*'], ['together', 'jointly', 'unitedly', 'protect*', 'sav*', 'keep*', 'preserv*', 'conserv*']]),
    ],
    model: {
      title: 'Save the Village Pond',
      text: 'A village pond provides water for household work and farming, gives fish for food and income, and stores rainwater. However, dumping and filling now threaten many ponds. Villagers must therefore work together to protect them.',
    },
    notes_bn: [
      'Shyampur-এর উদাহরণটা বাদ দেওয়া হয়েছে।',
      '"wash clothes and clean utensils" এক কথায় "household work"।',
      '"However" দিয়ে উপকার থেকে বিপদের কথায় যাওয়া হয়েছে।',
      '"পুকুর গ্রামের বন্ধু" কথাটা পুনরাবৃত্তি, তাই আলাদা করে লেখা হয়নি।',
    ],
  },
  {
    id: 'W7-03', stage: 7, kind: 'precis',
    title: { en: 'Reading Newspapers', bn: 'খবরের কাগজ পড়া' },
    topic: { en: 'Newspaper reading', bn: 'সংবাদপত্র পাঠ' },
    minutes: 14,
    situation_bn: 'অনুচ্ছেদটা খবরের কাগজ পড়ার অভ্যাস নিয়ে। দুবার পড়ো, উদাহরণ বাদ দাও, তারপর প্রায় এক-তৃতীয়াংশে précis আর শিরোনাম লেখো।',
    source: `Reading a newspaper every day is a good habit. A newspaper tells us what is happening in our village, our country and the world. It also gives news about jobs and examinations. This helps young people who need work. Rahim, a village youth, first saw a notice for a clerk's post there.

A newspaper also improves our language. When we read it daily, we learn new words and see how good sentences are made. Slowly, we can speak and write with more confidence. A newspaper costs very little. Many libraries also keep newspapers, so even a poor reader can use them.

However, we should not believe everything quickly. We should think carefully and compare reports when a story seems strange.`,
    points: [
      p('রোজ কাগজ পড়া ভালো অভ্যাস', 'daily newspaper reading is a good habit', [['newspaper*', 'news paper*'], ['habit', 'daily', 'every day', 'everyday', 'regular*', 'useful', 'benefi*', 'good', 'helps', 'helpful']]),
      p('দেশ-বিদেশের খবর জানা যায়', 'it informs us about local and world events', [['world', 'country', 'events', 'happening*', 'current affairs', 'local']]),
      p('চাকরি আর পরীক্ষার খবর দেয়', 'it gives job and examination news', [['job*', 'exam*', 'employment', 'vacanc*', 'career*']]),
      p('ভাষা আর আত্মবিশ্বাস বাড়ে', 'it improves language skills', [['language', 'english', 'vocabulary', 'words', 'writing', 'write', 'speaking', 'speak']]),
      p('খরচ কম, গ্রন্থাগারেও মেলে', 'it is cheap and kept in libraries', [['cheap*', 'little', 'low cost', 'low price', 'inexpensive', 'affordable', 'librar*', 'small cost']]),
      p('সব কথা চট করে বিশ্বাস করা ঠিক নয়', 'readers should not believe everything quickly', [['believ*', 'trust*', 'careful*', 'check*', 'compar*', 'verif*', 'blindly', 'judg*']]),
    ],
    model: {
      title: 'The Value of Newspaper Reading',
      text: 'Daily newspaper reading is useful and cheap. It informs people about local and world events, jobs and examinations, and builds their language skills and confidence. Libraries also offer newspapers to readers. Still, people should carefully compare and check doubtful reports.',
    },
    notes_bn: [
      'Rahim-এর উদাহরণটা বাদ গেছে।',
      'গ্রাম, দেশ, পৃথিবী মিলিয়ে লেখা হয়েছে "local and world events"।',
      'শেষের সতর্কবার্তাটা মূল ভাব, তাই "Still" দিয়ে রাখা হয়েছে।',
      'পুরোটা তৃতীয় পুরুষে: "we"-এর বদলে "people" আর "readers"।',
    ],
  },
  {
    id: 'W7-04', stage: 7, kind: 'precis',
    title: { en: 'Saving Money', bn: 'টাকা জমানো' },
    topic: { en: 'Savings', bn: 'সঞ্চয়' },
    minutes: 15,
    situation_bn: 'অনুচ্ছেদটা টাকা জমানো নিয়ে। দুবার পড়ো, মূল যুক্তিগুলো বেছে নাও, তারপর প্রায় এক-তৃতীয়াংশে précis আর শিরোনাম লেখো।',
    source: `Saving money means keeping a part of what we earn for the future. It is a wise habit for every family. No one knows the future. A person may fall ill, lose work or suffer damage from a flood. At such a time, savings give great help. Without them, a family may have to borrow at high interest.

Savings also help us to fulfil our plans. They can pay for a child's education, a new tool or a small shop. Sunita, a vegetable seller, saved twenty rupees every day. After two years she bought a cart, and her income grew.

It is not necessary to save a large sum. Even a small amount, saved regularly, becomes useful in time. We should avoid needless spending and keep our money in a safe place, such as a bank or a post office.`,
    points: [
      p('সঞ্চয় মানে আয়ের কিছুটা ভবিষ্যতের জন্য রাখা; সবার জন্য ভালো অভ্যাস', 'saving part of income is a wise habit', [['sav*'], ['future', 'habit', 'wise', 'every family', 'everyone', 'all families', 'income', 'earning*', 'earn']]),
      p('বিপদের সময় সঞ্চয় সাহায্য করে', 'savings help in illness, job loss or disaster', [['ill', 'illness', 'sickness', 'disease', 'emergenc*', 'crisis', 'crises', 'trouble*', 'difficult*', 'danger*', 'hard times', 'bad times', 'flood*', 'disaster*']]),
      p('চড়া সুদে ধার করতে হয় না', 'they prevent costly borrowing', [['borrow*', 'loan*', 'debt*', 'interest']]),
      p('পড়াশোনা বা ব্যবসার পরিকল্পনা পূরণ হয়', 'savings help to fulfil plans', [['plan*', 'education', 'study', 'studies', 'business', 'shop', 'goal*', 'dream*', 'aim*']]),
      p('অল্প হলেও নিয়মিত জমালে কাজে লাগে', 'small regular savings are useful', [['small', 'little'], ['regular*', 'daily', 'often', 'steadily', 'gradually', 'in time', 'over time']]),
      p('বাজে খরচ এড়িয়ে ব্যাঙ্ক বা ডাকঘরে টাকা রাখা উচিত', 'avoid waste and keep money safely', [['bank*', 'post office', 'safe*', 'needless', 'unnecessary', 'waste*', 'wasteful']]),
    ],
    model: {
      title: 'The Habit of Saving',
      text: 'Saving part of one\'s income is wise for every family. It helps during illness, unemployment or disaster and prevents costly loans. It also supports education and business plans. Even small regular savings matter, so people should spend carefully and keep money safely.',
    },
    notes_bn: [
      'Sunita-র গল্পটা উদাহরণ, তাই বাদ।',
      '"fall ill, lose work, flood" ছোট করে "illness, unemployment or disaster"।',
      '"borrow at high interest" হয়েছে "costly loans"।',
      'bank আর post office-এর নাম না লিখে ছোট করে "keep money safely" লেখা হয়েছে।',
    ],
  },
  {
    id: 'W7-05', stage: 7, kind: 'precis',
    title: { en: 'Trees in a Town', bn: 'শহরের গাছ' },
    topic: { en: 'Town environment', bn: 'শহরের পরিবেশ' },
    minutes: 16,
    situation_bn: 'অনুচ্ছেদটা শহরে গাছের দরকার নিয়ে। দুবার পড়ো, তারপর নিজের ভাষায় প্রায় এক-তৃতীয়াংশে précis আর শিরোনাম লেখো।',
    source: `A town has many houses, roads and vehicles. In summer, the roads and walls become very hot. Trees can make such a town a much better place. Their leaves give shade to people who walk, sell goods or wait for a bus. The air under a large tree feels cool and pleasant. Trees also catch some of the dust that rises from busy roads. They give birds a place to build their nests. Tired people can rest under them.

Yet trees are often cut down when roads are made wider or new buildings are put up. The main road of Nabin Nagar, for example, now has little shade.

Planting young trees is not enough. They need water, fences and regular care until they grow strong. The town office and the people should share this duty. Old trees should be saved wherever possible, because a new tree takes many years to take their place.`,
    points: [
      p('গরমে শহরকে গাছ ছায়া ও ঠান্ডা দেয়', 'trees give shade and coolness in towns', [['tree*'], ['shade', 'shady', 'cool*', 'heat']]),
      p('ধুলো কমায়', 'they trap dust', [['dust*', 'dirt', 'air']]),
      p('পাখির বাসা আর মানুষের বিশ্রামের জায়গা', 'they shelter birds and give rest to people', [['bird*', 'nest*', 'rest', 'resting']]),
      p('রাস্তা চওড়া ও বাড়ি তৈরিতে গাছ কাটা পড়ে', 'trees are cut for roads and buildings', [['cut*', 'fell', 'felled', 'felling', 'destroy*', 'remov*', 'lost', 'los*'], ['road*', 'building*', 'construction', 'develop*', 'houses']]),
      p('চারাগাছের যত্ন দরকার', 'young trees need care', [['care', 'water*', 'fenc*', 'look after', 'looked after', 'protect*', 'nurs*', 'nurtur*', 'tend*']]),
      p('পৌর অফিস আর মানুষ মিলে দায়িত্ব নেবে, পুরনো গাছ বাঁচাবে', 'officials and residents should care and save old trees', [['old', 'mature', 'existing', 'grown'], ['sav*', 'protect*', 'preserv*', 'keep*', 'kept', 'retain*', 'conserv*', 'not be cut', 'spare*']]),
    ],
    model: {
      title: 'Trees Make Towns Better',
      text: 'Trees improve hot towns by providing shade and cool air, trapping dust, sheltering birds and offering places to rest. However, widening roads and constructing buildings often destroy them. Civic authorities and residents should jointly nurture young plants and preserve old trees, which cannot be replaced quickly.',
    },
    notes_bn: [
      'Nabin Nagar-এর উদাহরণটা বাদ।',
      'ছায়া, ঠান্ডা, ধুলো, পাখি, বিশ্রাম সব উপকার এক বাক্যে গুছিয়ে লেখা।',
      '"water, fences and regular care" এক কথায় "nurture"।',
      '"town office" আর "people" নিজের শব্দে "civic authorities and residents"।',
    ],
  },
  {
    id: 'W7-06', stage: 7, kind: 'precis',
    title: { en: 'Being on Time', bn: 'সময়মতো চলা' },
    topic: { en: 'Punctuality', bn: 'সময়ানুবর্তিতা' },
    minutes: 18,
    situation_bn: 'অনুচ্ছেদটা সময়মতো কাজ করার গুণ নিয়ে। দুবার পড়ো, উদাহরণ আর পুনরাবৃত্তি বাদ দাও, তারপর প্রায় এক-তৃতীয়াংশে précis আর শিরোনাম লেখো।',
    source: `Punctuality means doing things at the proper time. It has great value in every walk of life. A student who reaches school on time does not miss any lesson. A worker who arrives in time can finish the day's duty calmly. A doctor who keeps to time may save a patient much suffering.

People trust a punctual person. They know that he will keep his promise. On the other hand, a person who is often late wastes not only his own time but also that of others. Meetings start late, work piles up and tempers rise. Arun once reached an examination hall after its gate had closed, and a year's study was lost.

The habit of punctuality does not come in a single day. It must be learnt from early childhood. We can plan our work, rise early and keep extra time for delays. Parents and teachers should also set a good example, for children learn more from what they see than from what they hear.`,
    points: [
      p('সময়ানুবর্তিতা মানে ঠিক সময়ে কাজ করা; জীবনের সব ক্ষেত্রে মূল্যবান', 'punctuality is valuable in all parts of life', [['punctual*', 'on time', 'in time', 'proper time', 'right time'], ['valu*', 'important', 'importance', 'useful', 'essential', 'necessary', 'benefi*', 'helps', 'helpful', 'great', 'vital']]),
      p('পড়া ও কাজ ভালোভাবে করা যায়', 'it helps people to study and work well', [['student*', 'stud*', 'lesson*', 'school', 'work*', 'dut*', 'job*']]),
      p('সময়নিষ্ঠ মানুষকে সবাই বিশ্বাস করে', 'punctual people earn trust', [['trust*', 'rely', 'relied', 'reliab*', 'depend*', 'respect*', 'confidence', 'faith']]),
      p('দেরি করলে নিজের ও অন্যের সময় নষ্ট হয়', 'lateness wastes time and causes trouble', [['late*', 'delay*'], ['wast*', 'loss', 'lose', 'loses', 'trouble*', 'problem*', 'anger', 'angry', 'harm*', 'disturb*', 'suffer*', 'pile*']]),
      p('ছোটবেলা থেকে এই অভ্যাস গড়তে হয়', 'the habit must be formed from childhood', [['childhood', 'child', 'children', 'early age', 'young age', 'young']]),
      p('আগে থেকে পরিকল্পনা আর বড়দের দৃষ্টান্ত সাহায্য করে', 'planning and good examples help', [['plan*', 'early', 'in advance', 'beforehand', 'parent*', 'teacher*', 'elders', 'example*']]),
    ],
    model: {
      title: 'The Value of Punctuality',
      text: 'Punctuality is important in all spheres of life. It helps people study and work well and wins others\' trust. Being late, however, wastes everyone\'s time, causes trouble and may destroy opportunities. This habit should be formed in childhood through careful planning, early rising and the good example of parents and teachers.',
    },
    notes_bn: [
      'ছাত্র, কর্মী, ডাক্তার: তিনটে উদাহরণ মিলে হয়েছে "study and work well"।',
      'Arun-এর গল্প বাদ, তবে তার শিক্ষাটা "may destroy opportunities"-এ আছে।',
      '"wins others\' trust" ছোট কথায় পুরো একটা ভাব ধরে।',
      'অভ্যাস গড়ার উপায়গুলো শেষ এক বাক্যে রাখা হয়েছে।',
    ],
  },
];

module.exports = { TASKS };
