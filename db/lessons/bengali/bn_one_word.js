'use strict';

const { T, E, rule, sec, table } = require('../kit');

/** Word and meaning: rows of [word, English, Bengali]. */
const words = (rows) => table([['Word', 'শব্দ'], ['Meaning', 'অর্থ']], rows.map(([w, en, bn]) => [`**${w}**`, [en, bn]]));

module.exports = {
  subject: 'bengali',
  topic: 'bn_one_word',
  title: T('One word for many (এক কথায় প্রকাশ)', 'এক কথায় প্রকাশ'),
  emoji: '🎯',
  intro: T(
    'Instead of saying "one who does not know letters" we say নিরক্ষর. One word does the work of a whole phrase. In this chapter you learn these words in small families, so that one clue gives you many words.',
    '"যার অক্ষরজ্ঞান নেই" না বলে আমরা বলি "নিরক্ষর"। একটি শব্দেই পুরো কথাটা বলা হয়ে যায়। এই অধ্যায়ে শব্দগুলো ছোট ছোট দলে শিখবে, যাতে একটি সূত্র জানলেই অনেক শব্দ মনে পড়ে।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('What does the question ask?', 'প্রশ্নে কী চায়?',
          T(`The exam gives a phrase and four words. You choose the one word that means the whole phrase.

- যা সহজে পাওয়া যায় না = **দুর্লভ**
- যার অক্ষরজ্ঞান নেই = **নিরক্ষর**
- যে মাছ ধরে = **ধীবর**

It is also called **বাক্য সংকোচন** (making a sentence short).`,
          `পরীক্ষায় একটি কথা আর চারটি শব্দ দেওয়া থাকে। যে শব্দটি পুরো কথাটা বোঝায়, সেটি বাছতে হয়।

- যা সহজে পাওয়া যায় না = **দুর্লভ**
- যার অক্ষরজ্ঞান নেই = **নিরক্ষর**
- যে মাছ ধরে = **ধীবর**

এর আর এক নাম **বাক্য সংকোচন**, অর্থাৎ বাক্য ছোট করা।`)),
        sec('Start with অ- or নিঃ-: "not"', 'শুরুতে অ- বা নিঃ- থাকলে "না"',
          words([
            ['অনুক্ত', 'not said', 'যা বলা হয়নি'],
            ['অনিবার্য', 'cannot be stopped', 'যা নিবারণ করা যায় না'],
            ['অপরিহার্য', 'cannot be left out', 'যা বাদ দেওয়া যায় না'],
            ['অখণ্ডনীয়', 'cannot be proved wrong', 'যা খণ্ডন করা যায় না'],
            ['অদৃষ্টপূর্ব', 'never seen before', 'যা আগে দেখা যায়নি'],
            ['অশ্রুতপূর্ব', 'never heard before', 'যা আগে শোনা যায়নি'],
            ['নিরক্ষর', 'cannot read or write', 'যার অক্ষরজ্ঞান নেই'],
            ['নিরাকার', 'has no form', 'যার আকার নেই'],
            ['নিরপেক্ষ', 'takes no side', 'যে কোনো পক্ষ নেয় না'],
          ])),
        sec('দুঃ- is hard, সু- is easy', 'দুঃ- মানে কঠিন, সু- মানে সহজ',
          words([
            ['দুর্লভ / সুলভ', 'hard / easy to get', 'পাওয়া কঠিন / পাওয়া সহজ'],
            ['দুর্বোধ্য / সুবোধ্য', 'hard / easy to understand', 'বোঝা কঠিন / বোঝা সহজ'],
            ['দুষ্পাচ্য', 'hard to digest', 'হজম করা কঠিন'],
            ['দুর্ভেদ্য', 'hard to pierce', 'ভেদ করা কঠিন'],
            ['দুর্জয়', 'hard to conquer', 'জয় করা কঠিন'],
          ])),
        sec('Calls and sounds', 'ডাক আর শব্দ',
          words([
            ['বৃংহণ', 'call of an elephant', 'হাতির ডাক'],
            ['হ্রেষা', 'call of a horse', 'ঘোড়ার ডাক'],
            ['কেকা', 'call of a peacock', 'ময়ূরের ডাক'],
            ['কুহু', 'call of a cuckoo', 'কোকিলের ডাক'],
            ['কূজন', 'call of birds', 'পাখির ডাক'],
            ['গুঞ্জন', 'hum of bees', 'ভ্রমরের শব্দ'],
            ['মর্মর', 'rustle of dry leaves', 'শুকনো পাতার শব্দ'],
            ['টঙ্কার', 'twang of a bowstring', 'ধনুকের ছিলার শব্দ'],
            ['শিঞ্জন', 'tinkle of ornaments', 'অলংকারের শব্দ'],
          ])),
      ],
      examples: [
        E(T('One word for: যা সহজে বোঝা যায় না', 'এক কথায়: যা সহজে বোঝা যায় না'),
          [T('Hard to do: the word starts with দুঃ-.', 'কাজটি কঠিন, তাই শুরুতে দুঃ-।'), T('Understanding is বোধ.', 'বোঝা মানে বোধ।')],
          T('**দুর্বোধ্য**', 'উত্তর: **দুর্বোধ্য**')),
        E(T('One word for: যা আগে শোনা যায়নি', 'এক কথায়: যা আগে শোনা যায়নি'),
          [T('Heard is শ্রুত. Not heard is অশ্রুত.', 'শোনা মানে শ্রুত। শোনা যায়নি মানে অশ্রুত।'), T('Before is পূর্ব. Put it at the end.', 'আগে মানে পূর্ব। সেটি শেষে বসাও।')],
          T('**অশ্রুতপূর্ব**', 'উত্তর: **অশ্রুতপূর্ব**')),
        E(T('Whose call is হ্রেষা?', 'হ্রেষা কার ডাক?'),
          [T('Elephant is বৃংহণ, peacock is কেকা.', 'হাতির বৃংহণ, ময়ূরের কেকা।'), T('হ্রেষা is left for the horse.', 'হ্রেষা তাহলে ঘোড়ার।')],
          T('**The horse (ঘোড়া)**', 'উত্তর: **ঘোড়া**')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('The wish family', 'ইচ্ছার দল',
          T('These words look alike, so learn them together. The **wish** ends in -আ. The **person** who has the wish ends in -উ.', 'এই শব্দগুলো দেখতে প্রায় এক, তাই একসঙ্গে শেখো। **ইচ্ছা** বোঝালে শেষে -আ। যার **ইচ্ছা আছে** তাকে বোঝালে শেষে -উ।'),
          table([['Wish', 'ইচ্ছা'], ['To do what', 'কীসের ইচ্ছা']], [
            ['**জিজ্ঞাসা**', ['to know', 'জানার']],
            ['**জিগীষা**', ['to win', 'জয় করার']],
            ['**জিজীবিষা**', ['to live', 'বেঁচে থাকার']],
            ['**জিঘাংসা**', ['to kill', 'হত্যা করার']],
            ['**জিগমিষা**', ['to go', 'যাওয়ার']],
            ['**চিকীর্ষা**', ['to do', 'করার']],
            ['**উপচিকীর্ষা**', ['to do good to others', 'উপকার করার']],
            ['**মুমুক্ষা**', ['to be free', 'মুক্তি পাওয়ার']],
            ['**বুভুক্ষা**', ['to eat', 'খাওয়ার']],
            ['**দিদৃক্ষা**', ['to see', 'দেখার']],
            ['**বিবক্ষা**', ['to speak', 'বলার']],
            ['**যুযুৎসা**', ['to fight', 'যুদ্ধ করার']],
            ['**লিপ্সা**', ['to get (strongly)', 'পাওয়ার প্রবল ইচ্ছা']],
          ]),
          T('Person: জিজ্ঞাসু (wants to know), জিগীষু (wants to win), মুমুক্ষু (wants to be free). But **মুমূর্ষু** is a person about to die.', 'মানুষ: জিজ্ঞাসু (জানতে চায়), জিগীষু (জয় করতে চায়), মুমুক্ষু (মুক্তি চায়)। কিন্তু **মুমূর্ষু** মানে মৃত্যু যার আসন্ন।')),
        sec('Two words that go together', 'জোড়ায় শেখো',
          T(`- **অগ্রজ** born before; **অনুজ** born after
- **উত্তমর্ণ** gives a loan; **অধমর্ণ** takes a loan
- **কৃতজ্ঞ** remembers the help; **কৃতঘ্ন** harms the helper
- **আস্তিক** believes in God; **নাস্তিক** does not
- **ঐহিক** of this world; **পারলৌকিক** of the next world
- **পৌত্র** son's son; **দৌহিত্র** daughter's son; **ভাগিনেয়** sister's son
- **নশ্বর** will end; **শাশ্বত** is for ever
- **বাগ্মী** speaks well; **বাচাল** speaks too much; **মিতভাষী** speaks little`,
          `- **অগ্রজ** আগে জন্মেছে; **অনুজ** পরে জন্মেছে
- **উত্তমর্ণ** ঋণ দেয়; **অধমর্ণ** ঋণ নেয়
- **কৃতজ্ঞ** উপকার মনে রাখে; **কৃতঘ্ন** উপকারীর ক্ষতি করে
- **আস্তিক** ঈশ্বরে বিশ্বাস করে; **নাস্তিক** করে না
- **ঐহিক** এই জগতের; **পারলৌকিক** পরলোকের
- **পৌত্র** পুত্রের পুত্র; **দৌহিত্র** কন্যার পুত্র; **ভাগিনেয়** বোনের ছেলে
- **নশ্বর** যার বিনাশ আছে; **শাশ্বত** চিরকালের
- **বাগ্মী** ভালো বক্তা; **বাচাল** বেশি কথা বলে; **মিতভাষী** কম কথা বলে`)),
        sec('Animals, trees and land', 'প্রাণী, গাছ ও জমি',
          words([
            ['জলচর / খেচর / উভচর', 'moves in water / sky / both water and land', 'জলে / আকাশে / জলে ও স্থলে চরে'],
            ['সরীসৃপ', 'crawls on its belly', 'বুকে ভর দিয়ে চলে'],
            ['ওষধি', 'plant that dies after one fruiting', 'ফল পাকলে যে গাছ মরে যায়'],
            ['বনস্পতি', 'gives fruit without visible flowers', 'ফুল না ফুটেই যে গাছে ফল হয়'],
            ['পর্ণমোচী', 'sheds its leaves', 'যে গাছের পাতা ঝরে যায়'],
            ['পরগাছা', 'grows on another tree', 'অন্য গাছের উপর জন্মায়'],
            ['ঊষর / উর্বর', 'barren / fertile', 'ফসল হয় না / প্রচুর ফসল হয়'],
            ['উপত্যকা', 'low land between two mountains', 'দুই পাহাড়ের মাঝের নিচু জমি'],
            ['দ্বীপ / উপদ্বীপ', 'water on all sides / on three sides', 'চারদিকে জল / তিন দিকে জল'],
          ])),
        sec('How often?', 'কত দিন পরপর?',
          T('দৈনিক (day), সাপ্তাহিক (week), **পাক্ষিক** (15 days), মাসিক (month), **ত্রৈমাসিক** (3 months), **ষাণ্মাসিক** (6 months).', 'দৈনিক (রোজ), সাপ্তাহিক (সপ্তাহে), **পাক্ষিক** (পনেরো দিনে), মাসিক (মাসে), **ত্রৈমাসিক** (তিন মাসে), **ষাণ্মাসিক** (ছয় মাসে)।')),
      ],
      examples: [
        E(T('জিগীষা / জিঘাংসা / জিজীবিষা: which is the wish to live?', 'জিগীষা / জিঘাংসা / জিজীবিষা: কোনটি বেঁচে থাকার ইচ্ছা?'),
          [T('Look inside the word: জি-**জীবি**-ষা has জীব, life.', 'শব্দের ভিতরে দেখো: জি-**জীবি**-ষা-তে জীবন আছে।'), T('জিগীষা is to win, জিঘাংসা is to kill.', 'জিগীষা জয়ের, জিঘাংসা হত্যার।')],
          T('**জিজীবিষা**', 'উত্তর: **জিজীবিষা**')),
        E(T('Is মুমূর্ষু a person who wants freedom?', 'মুমূর্ষু মানে কি যে মুক্তি চায়?'),
          [T('Freedom is মুক্তি: that person is মুমুক্ষু, with ক্ষ.', 'যে মুক্তি চায় সে মুমুক্ষু, বানানে ক্ষ।'), T('মুমূর্ষু is linked with মৃত্যু, with র্ষ.', 'মুমূর্ষু-র যোগ মৃত্যুর সঙ্গে, বানানে র্ষ।')],
          T('**No, one who is about to die**', 'উত্তর: **না, মৃত্যু যার আসন্ন**')),
        E(T('One word for: কন্যার পুত্র', 'এক কথায়: কন্যার পুত্র'),
          [T('Daughter is also দুহিতা.', 'কন্যার আর এক নাম দুহিতা।'), T('From দুহিতা comes দৌহিত্র. পৌত্র is from পুত্র.', 'দুহিতা থেকে দৌহিত্র। পুত্র থেকে পৌত্র।')],
          T('**দৌহিত্র**', 'উত্তর: **দৌহিত্র**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Words about women', 'নারী বোঝায় এমন শব্দ',
          words([
            ['অনূঢ়া', 'not married', 'যে মেয়ের বিয়ে হয়নি'],
            ['প্রিয়ংবদা', 'speaks sweetly', 'যে নারী প্রিয় কথা বলে'],
            ['প্রোষিতভর্তৃকা', 'her husband lives abroad', 'যে নারীর স্বামী বিদেশে থাকে'],
            ['অসূর্যম্পশ্যা', 'never sees even the sun', 'যে নারী সূর্যের মুখও দেখে না'],
          ])),
        sec('People', 'নানা রকম মানুষ',
          words([
            ['অরিন্দম', 'defeats enemies', 'শত্রুকে দমন করে'],
            ['অজাতশত্রু', 'has no enemy', 'যার শত্রু জন্মায়নি'],
            ['জিতেন্দ্রিয়', 'has won over the senses', 'ইন্দ্রিয় জয় করেছে'],
            ['সব্যসাচী', 'both hands work equally', 'দুই হাত সমান চলে'],
            ['সংশপ্তক', 'has sworn to win or die', 'মৃত্যুপণ করে যুদ্ধ করে'],
            ['পরশ্রীকাতর', 'is pained by the good fortune of others', 'পরের উন্নতি দেখে কষ্ট পায়'],
            ['পরমুখাপেক্ষী', 'depends on others', 'পরের উপর নির্ভর করে'],
            ['বৈয়াকরণ', 'knows grammar', 'ব্যাকরণে পণ্ডিত'],
            ['সতীর্থ', 'pupil of the same teacher', 'একই গুরুর শিষ্য'],
            ['বিপত্নীক / স্ত্রৈণ', 'wife is dead / ruled by his wife', 'স্ত্রী মারা গেছে / স্ত্রীর বশীভূত'],
          ])),
        sec('Things and places', 'জিনিস আর জায়গা',
          words([
            ['নির্মোক', 'cast skin of a snake', 'সাপের খোলস'],
            ['বল্কল', 'bark of a tree', 'গাছের ছাল'],
            ['বল্মীক', 'hill of white ants', 'উইপোকার ঢিবি'],
            ['মন্দুরা', 'stable for horses', 'ঘোড়া রাখার স্থান'],
            ['নীড়', 'nest', 'পাখির বাসা'],
            ['নির্ঝর', 'waterfall', 'ঝরনা'],
            ['হিরণ্ময় / মৃন্ময়', 'made of gold / of earth', 'সোনার তৈরি / মাটির তৈরি'],
            ['চর্ব্য, চোষ্য, লেহ্য, পেয়', 'chewed, sucked, licked, drunk', 'চিবিয়ে, চুষে, চেটে, পান করে খেতে হয়'],
          ])),
        sec('Close pairs that trap', 'কাছাকাছি শব্দের ফাঁদ',
          T(`- **ক্ষীয়মাণ** is wearing away now; **নশ্বর** will end some day.
- **ক্ষণজন্মা** was born at a lucky moment; **ক্ষণস্থায়ী** lasts a moment.
- **কবোষ্ণ** is slightly warm; **নাতিশীতোষ্ণ** is neither cold nor hot.
- **অনন্যমনা** has one thing in mind; **অনন্যোপায়** has no other way.
- **দূরদর্শী** thinks far ahead; **বহুদর্শী** has seen much.
- **অনুক্ত** was not said; **অনির্বচনীয়** cannot be said in words.`,
          `- **ক্ষীয়মাণ** এখন ক্ষয় পাচ্ছে; **নশ্বর** একদিন শেষ হবে।
- **ক্ষণজন্মা** শুভক্ষণে জন্ম; **ক্ষণস্থায়ী** অল্পক্ষণ থাকে।
- **কবোষ্ণ** অল্প গরম; **নাতিশীতোষ্ণ** বেশি ঠান্ডাও নয়, বেশি গরমও নয়।
- **অনন্যমনা**-র মন এক দিকে; **অনন্যোপায়**-এর অন্য উপায় নেই।
- **দূরদর্শী** ভবিষ্যৎ ভাবেন; **বহুদর্শী** অনেক দেখেছেন।
- **অনুক্ত** বলা হয়নি; **অনির্বচনীয়** ভাষায় বলাই যায় না।`)),
      ],
      examples: [
        E(T('One word for: উইপোকার ঢিবি (বল্কল / বল্মীক / নির্মোক / মন্দুরা)', 'এক কথায়: উইপোকার ঢিবি (বল্কল / বল্মীক / নির্মোক / মন্দুরা)'),
          [T('বল্কল is bark, নির্মোক is a snake skin, মন্দুরা is a stable.', 'বল্কল গাছের ছাল, নির্মোক সাপের খোলস, মন্দুরা ঘোড়াশাল।'), T('The poet Valmiki (বাল্মীকি) has his name from বল্মীক.', 'বল্মীক থেকেই কবি বাল্মীকির নাম।')],
          T('**বল্মীক**', 'উত্তর: **বল্মীক**')),
        E(T('One word for: যে নারীর স্বামী বিদেশে থাকে', 'এক কথায়: যে নারীর স্বামী বিদেশে থাকে'),
          [T('Living away is প্রোষিত.', 'প্রবাসে থাকা মানে প্রোষিত।'), T('Husband is ভর্তা.', 'স্বামী মানে ভর্তা।')],
          T('**প্রোষিতভর্তৃকা**', 'উত্তর: **প্রোষিতভর্তৃকা**')),
        E(T('"The candle is ___ (wearing away)": ক্ষীয়মাণ or নশ্বর?', '"মোমবাতিটি জ্বলে জ্বলে ___": ক্ষীয়মাণ না নশ্বর?'),
          [T('The wearing away is going on now.', 'ক্ষয় এখনই চলছে।'), T('-মাণ shows a thing going on.', 'শেষে -মাণ থাকলে কাজ চলছে বোঝায়।')],
          T('**ক্ষীয়মাণ**', 'উত্তর: **ক্ষীয়মাণ**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. Find the main word', '১. আসল শব্দটা ধরো', T('In যা সহজে পাওয়া যায় না the main word is "get" (লভ). Look for it in the options.', '"যা সহজে পাওয়া যায় না"-তে আসল কথা পাওয়া (লভ)। বিকল্পে সেটা খোঁজো।')),
      sec('2. Look at the front', '২. শব্দের শুরু দেখো', T('অ- and নিঃ- say no. দুঃ- says hard. সু- says easy.', 'অ- আর নিঃ- মানে না। দুঃ- মানে কঠিন। সু- মানে সহজ।')),
      sec('3. A wish or a person?', '৩. ইচ্ছা না মানুষ?', T('-আ is the wish (জিগীষা), -উ is the person (জিগীষু).', '-আ হলে ইচ্ছা (জিগীষা), -উ হলে মানুষ (জিগীষু)।')),
      sec('4. Cut the ones you know', '৪. চেনাগুলো কাটো', T('Say the meaning of each option. If only two are left, guess; otherwise leave it, because a wrong answer costs 0.33.', 'প্রতিটি বিকল্পের অর্থ বলো। দুটিতে নামলে আন্দাজ করো, নইলে ছেড়ে দাও, কারণ ভুলে 0.33 কাটা যায়।')),
    ],
  },
  practice: E(T('One word for: যা সহজে হজম হয় না', 'এক কথায়: যা সহজে হজম হয় না'),
    [T('Hard: দুঃ-.', 'সহজে হয় না, তাই দুঃ-।'), T('Digesting is পাচন.', 'হজম মানে পাচন।')],
    T('**দুষ্পাচ্য**', 'উত্তর: **দুষ্পাচ্য**')),
  rules: [
    rule('অ- and নিঃ-', 'অ- আর নিঃ-', 'They mean "not" or "without": অনুক্ত, নিরক্ষর.', 'মানে "না" বা "নেই": অনুক্ত, নিরক্ষর।'),
    rule('দুঃ- and সু-', 'দুঃ- আর সু-', 'Hard and easy: দুর্লভ, সুলভ.', 'কঠিন আর সহজ: দুর্লভ, সুলভ।'),
    rule('-আ and -উ', '-আ আর -উ', 'The wish and the person: মুমুক্ষা, মুমুক্ষু.', 'ইচ্ছা আর মানুষ: মুমুক্ষা, মুমুক্ষু।'),
    rule('-জ', '-জ', 'Born: অগ্রজ, অনুজ, পঙ্কজ.', 'জন্মেছে: অগ্রজ, অনুজ, পঙ্কজ।'),
    rule('-পূর্ব', '-পূর্ব', 'Before: অদৃষ্টপূর্ব, অশ্রুতপূর্ব, ভূতপূর্ব.', 'আগে: অদৃষ্টপূর্ব, অশ্রুতপূর্ব, ভূতপূর্ব।'),
    rule('-ইক', '-ইক', 'Linked with: ঐহিক, মাসিক, ঐতিহাসিক.', 'সম্বন্ধ বোঝায়: ঐহিক, মাসিক, ঐতিহাসিক।'),
  ],
  tips: [
    T('মুমুক্ষু wants freedom; মুমূর্ষু is about to die.', 'মুমুক্ষু মুক্তি চায়; মুমূর্ষু-র মৃত্যু আসন্ন।'),
    T('উত্তমর্ণ gives the loan, অধমর্ণ takes it.', 'উত্তমর্ণ ঋণ দেয়, অধমর্ণ ঋণ নেয়।'),
    T('ভূতপূর্ব has no link with ghosts: it means former.', 'ভূতপূর্ব-র সঙ্গে ভূতের যোগ নেই, মানে আগে ছিল।'),
    T('খ is the sky, so খেচর moves in the sky.', '‘খ’ মানে আকাশ, তাই খেচর আকাশে চরে।'),
    T('Learn five words a day and use each one in a sentence.', 'রোজ পাঁচটি শব্দ শেখো, প্রতিটি দিয়ে একটি বাক্য বলো।'),
  ],
};
