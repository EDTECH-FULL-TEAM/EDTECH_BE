'use strict';

/**
 * Same word, different part of speech (SAME) and grammar traps (TRAPS): the marked word is named in every line of a set,
 * and the set is right only when all lines are. PYQ: questions of real papers, with the paper's own options.
 * A question's id holds its place in the list: add new sets at the end.
 *   line: ['Sentence with one *marked* word.', 'part:kind>target', 'Bengali']   (labels as in sentences.js)
 */

const w = (level, ...lines) => ({ level, lines });
const x = (level, concept, choices, ...lines) => ({ level, concept, choices, lines });

const SAME = [
  w(1, ['Please *water* the plants every morning.', 'v', 'রোজ সকালে গাছগুলোতে জল দিও।'], ['Drink clean *water* during summer.', 'n:material', 'গরমকালে পরিষ্কার জল খেও।']),
  w(2, ['He is a *fast* bowler.', 'adj>bowler', 'সে একজন ফাস্ট বোলার।'], ['He runs *fast*.', 'adv:manner>runs', 'সে জোরে দৌড়ায়।'], ['Many Muslims *fast* during Ramzan.', 'v', 'রমজানে অনেক মুসলিম রোজা রাখেন।']),
  w(2, ['The *round* table is broken.', 'adj>table', 'গোল টেবিলটা ভাঙা।'], ['The boxer lost in the second *round*.', 'n', 'বক্সারটি দ্বিতীয় রাউন্ডে হেরে গেল।'], ['The earth moves *round* the sun.', 'prep>sun', 'পৃথিবী সূর্যের চারদিকে ঘোরে।']),
  w(1, ['This bag is very *light*.', 'adj:after>bag', 'এই ব্যাগটা খুব হালকা।'], ['Please switch on the *light*.', 'n', 'আলোটা জ্বালাও।']),
  w(2, ['They dug a deep *well* in the village.', 'n', 'তারা গ্রামে একটা গভীর কুয়ো খুঁড়ল।'], ['She sings *well*.', 'adv:manner>sings', 'সে ভালো গান গায়।'], ['Thank you, I am *well*.', 'adj:after>I', 'ধন্যবাদ, আমি ভালো আছি।']),
  w(3, ['Wash your hands *before* lunch.', 'prep:time>lunch', 'দুপুরের খাওয়ার আগে হাত ধোও।'], ['Wash your hands *before* you eat.', 'conj:sub', 'খাওয়ার আগে হাত ধোও।'], ['I have seen this film *before*.', 'adv:time>seen', 'এই ছবিটা আমি আগে দেখেছি।']),
  w(3, ['*That* is my bag.', 'pr:dem', 'ওটা আমার ব্যাগ।'], ['*That* bag is mine.', 'det:dem>bag', 'ওই ব্যাগটা আমার।'], ['I know *that* she is honest.', 'conj:sub', 'আমি জানি যে সে সৎ।']),
  w(3, ['She *only* wanted a glass of water.', 'adv:focus>wanted', 'সে শুধু এক গ্লাস জল চেয়েছিল।'], ['He is the *only* son of the doctor.', 'adj>son', 'সে ডাক্তারবাবুর একমাত্র ছেলে।']),
  w(1, ['I *work* in a shop.', 'v', 'আমি একটা দোকানে কাজ করি।'], ['This *work* is easy.', 'n', 'এই কাজটা সহজ।']),
  w(1, ['The children *play* in the evening.', 'v', 'বাচ্চারা সন্ধেয় খেলে।'], ['We watched a *play* last night.', 'n', 'কাল রাতে আমরা একটা নাটক দেখলাম।']),
  w(1, ['The stone is *hard*.', 'adj:after>stone', 'পাথরটা শক্ত।'], ['She studies *hard*.', 'adv:manner>studies', 'সে মন দিয়ে পড়ে।']),
  w(1, ['Please *clean* the room before the guests arrive.', 'v', 'অতিথিরা আসার আগে ঘরটা পরিষ্কার করো।'], ['The room is *clean*.', 'adj:after>room', 'ঘরটা পরিষ্কার।']),
  w(1, ['*Open* the door.', 'v', 'দরজাটা খোলো।'], ['The door is *open*.', 'adj:after>door', 'দরজাটা খোলা।']),
  w(1, ['They *cook* rice every day.', 'v', 'তারা রোজ ভাত রাঁধে।'], ['He is a good *cook*.', 'n', 'সে ভালো রাঁধুনি।']),
  w(3, ['He climbed *up* the hill.', 'prep>hill', 'সে পাহাড় বেয়ে উঠল।'], ['Please stand *up*.', 'adv:place>stand', 'উঠে দাঁড়াও।']),
  w(2, ['We met *after* the class.', 'prep:time>class', 'ক্লাসের পরে আমাদের দেখা হলো।'], ['We left *after* the rain stopped.', 'conj:sub', 'বৃষ্টি থামার পরে আমরা বেরোলাম।']),
  w(2, ['She is *in* the kitchen.', 'prep>kitchen', 'সে রান্নাঘরে আছে।'], ['Please come *in*.', 'adv:place>come', 'ভেতরে এসো।']),
  w(2, ['This is *his* pen.', 'det:poss>pen', 'এটা ওর কলম।'], ['This pen is *his*.', 'pr:poss', 'এই কলমটা ওর।']),
  w(2, ['I *like* mangoes.', 'v:state', 'আমি আম পছন্দ করি।'], ['She sings *like* a bird.', 'prep:link>bird', 'সে পাখির মতো গান গায়।']),
  w(2, ['Turn to the *right*.', 'n', 'ডান দিকে ঘোরো।'], ['Your answer is *right*.', 'adj:after>answer', 'তোমার উত্তরটা ঠিক।']),
  w(3, ['*Close* the window.', 'v', 'জানলাটা বন্ধ করো।'], ['He is my *close* friend.', 'adj>friend', 'সে আমার ঘনিষ্ঠ বন্ধু।'], ['Do not stand too *close*.', 'adv:place>stand', 'অত কাছে দাঁড়িও না।']),
  w(3, ['He walked *past* the shop without stopping.', 'prep>shop', 'সে না থেমে দোকানটা পেরিয়ে গেল।'], ['Forget the *past*.', 'n:abstract', 'অতীত ভুলে যাও।'], ['The *past* week was busy.', 'adj>week', 'গত সপ্তাহটা ব্যস্ততায় কেটেছে।']),
  w(3, ['My *back* hurts.', 'n', 'আমার পিঠে ব্যথা করছে।'], ['He came *back* late.', 'adv:place>came', 'সে দেরিতে ফিরে এল।'], ['The *back* door is locked.', 'adj>door', 'পেছনের দরজাটা তালাবন্ধ।']),
  w(3, ['The ball rolled *down* the hill.', 'prep>hill', 'বলটা পাহাড় বেয়ে গড়িয়ে নামল।'], ['Please sit *down*.', 'adv:place>sit', 'বসে পড়ো।']),
  w(4, ['It was a *long* day.', 'adj>day', 'দিনটা লম্বা ছিল।'], ['Have you waited *long*?', 'adv:time>waited', 'তুমি কি অনেকক্ষণ অপেক্ষা করেছ?'], ['We *long* for peace.', 'v:state', 'আমরা শান্তির জন্য আকুল।']),
  w(2, ['We reached the office *early*.', 'adv:time>reached', 'আমরা তাড়াতাড়ি অফিসে পৌঁছলাম।'], ['He took an *early* train.', 'adj>train', 'সে আগের দিকের একটা ট্রেন ধরল।']),
  w(3, ['He is old *enough* to vote.', 'adv:degree>old', 'তার ভোট দেওয়ার মতো বয়স হয়েছে।'], ['We have *enough* food.', 'adj:number>food', 'আমাদের যথেষ্ট খাবার আছে।']),
  w(4, ['He is poor *but* honest.', 'conj', 'সে গরিব, কিন্তু সৎ।'], ['Nobody *but* Rahul knew it.', 'prep:link>Rahul', 'রাহুল ছাড়া কেউ এটা জানত না।']),
  w(4, ['She gave me a *present*.', 'n', 'সে আমাকে একটা উপহার দিল।'], ['All the members were *present*.', 'adj:after>members', 'সব সদস্য উপস্থিত ছিলেন।'], ['They will *present* the report tomorrow.', 'v', 'তারা কাল রিপোর্টটা পেশ করবে।']),
  w(2, ['She is a *kind* nurse.', 'adj>nurse', 'তিনি একজন দয়ালু নার্স।'], ['What *kind* of book is this?', 'n', 'এটা কী ধরনের বই?']),
  w(4, ['The meeting is *still* going on.', 'adv:time>going', 'সভাটা এখনও চলছে।'], ['The water was completely *still*.', 'adj:after>water', 'জলটা একদম স্থির ছিল।']),
];

const AA = 'adj.vs_adverb';
const MAIN = 'aux.helping_vs_main';
const PC = 'conj.vs_preposition';
const ING = 'nonfinite.participle';
const DET = 'adj.determiners';
const TRAPS = [
  x(1, AA, ['adj', 'adv'], ['She is a *careful* driver.', 'adj>driver', 'সে একজন সাবধানী চালক।'], ['She drives *carefully*.', 'adv:manner>drives', 'সে সাবধানে গাড়ি চালায়।'], ['The *friendly* dog wagged its tail.', 'adj>dog', 'মিশুকে কুকুরটা লেজ নাড়ল।']),
  x(2, AA, ['adj', 'adv'], ['The soup smells *good*.', 'adj:after>soup', 'স্যুপটার গন্ধ ভালো।'], ['He plays cricket *well*.', 'adv:manner>plays', 'সে ভালো ক্রিকেট খেলে।'], ['Please speak *slowly*.', 'adv:manner>speak', 'একটু আস্তে আস্তে বলো।']),
  x(3, AA, ['adj', 'adv'], ['He looked *angry*.', 'adj:after>He', 'তাকে রাগী দেখাচ্ছিল।'], ['He looked *angrily* at me.', 'adv:manner>looked', 'সে রেগে আমার দিকে তাকাল।'], ['The *daily* newspaper came late.', 'adj>newspaper', 'দৈনিক কাগজটা দেরিতে এল।'], ['The milkman comes *daily*.', 'adv:freq>comes', 'দুধওয়ালা রোজ আসে।']),
  x(2, AA, ['adj', 'adv'], ['It was a *lovely* evening.', 'adj>evening', 'সন্ধেটা দারুণ ছিল।'], ['The boy answered *politely*.', 'adv:manner>answered', 'ছেলেটা ভদ্রভাবে উত্তর দিল।'], ['The train was *late*.', 'adj:after>train', 'ট্রেনটার দেরি হয়েছিল।'], ['The train arrived *late*.', 'adv:time>arrived', 'ট্রেনটা দেরিতে পৌঁছল।']),
  x(3, AA, ['adj', 'adv'], ['She felt *sad*.', 'adj:after>She', 'তার মন খারাপ লাগছিল।'], ['She spoke *sadly*.', 'adv:manner>spoke', 'সে দুঃখের সঙ্গে কথা বলল।'], ['I *nearly* missed the bus.', 'adv:degree>missed', 'আমি আর একটু হলেই বাসটা ফসকাতাম।']),
  x(4, AA, ['adj', 'adv'], ['The *elderly* man needs help.', 'adj>man', 'বয়স্ক মানুষটির সাহায্য দরকার।'], ['He *highly* praised my work.', 'adv:degree>praised', 'তিনি আমার কাজের খুব প্রশংসা করলেন।'], ['Prices are *high*.', 'adj:after>Prices', 'জিনিসের দাম চড়া।']),
  x(1, 'pos.identify', ['n', 'pr'], ['*Rina* lost her bag.', 'n:proper', 'রিনা তার ব্যাগ হারাল।'], ['*She* lost her bag.', 'pr', 'সে তার ব্যাগ হারাল।'], ['*Everybody* came on time.', 'pr:indef', 'সবাই ঠিক সময়ে এল।']),
  x(2, 'pos.identify', ['n', 'pr'], ['*Something* fell from the shelf.', 'pr:indef', 'তাক থেকে কিছু একটা পড়ল।'], ['That *thing* is heavy.', 'n', 'ওই জিনিসটা ভারী।'], ['*Somebody* called you.', 'pr:indef', 'কেউ একজন তোমাকে ডাকল।'], ['This *person* called you.', 'n', 'এই লোকটি তোমাকে ডাকল।']),
  x(3, 'pos.identify', ['n', 'pr'], ['This book is *mine*.', 'pr:poss', 'এই বইটা আমার।'], ['The coal *mine* is closed.', 'n', 'কয়লাখনিটা বন্ধ।'], ['I hurt *myself*.', 'pr:refl', 'আমি নিজেকে আঘাত দিয়ে ফেললাম।']),
  x(2, MAIN, ['main', 'aux'], ['He *has* a car.', 'v:state', 'তার একটা গাড়ি আছে।'], ['He *has* bought a car.', 'v:aux>bought', 'সে একটা গাড়ি কিনেছে।'], ['She *is* a nurse.', 'v:link', 'তিনি একজন নার্স।'], ['She *is* helping a patient.', 'v:aux>helping', 'তিনি একজন রোগীকে সাহায্য করছেন।']),
  x(3, MAIN, ['main', 'aux'], ['I *did* my homework.', 'v', 'আমি বাড়ির কাজ করলাম।'], ['I *did* not see you.', 'v:aux>see', 'আমি তোমাকে দেখিনি।'], ['They *do* yoga daily.', 'v', 'তারা রোজ যোগব্যায়াম করে।'], ['*Do* you drink tea?', 'v:aux>drink', 'তুমি কি চা খাও?']),
  x(3, MAIN, ['main', 'aux'], ['We *had* lunch at noon.', 'v', 'আমরা দুপুরে খেয়েছিলাম।'], ['We *had* eaten lunch by noon.', 'v:aux>eaten', 'দুপুরের মধ্যে আমাদের খাওয়া হয়ে গিয়েছিল।'], ['The shop *was* near the school.', 'v:state', 'দোকানটা স্কুলের কাছে ছিল।'], ['The shop *was* closed by the police.', 'v:aux>closed', 'পুলিশ দোকানটা বন্ধ করে দিয়েছিল।']),
  x(3, MAIN, ['main', 'aux', 'modal'], ['You *should* rest.', 'v:modal>rest', 'তোমার বিশ্রাম নেওয়া উচিত।'], ['She *has* left.', 'v:aux>left', 'সে চলে গেছে।'], ['They *need* money.', 'v:state', 'তাদের টাকা দরকার।'], ['*Can* you swim?', 'v:modal>swim', 'তুমি কি সাঁতার জানো?']),
  x(2, PC, ['prep', 'conj'], ['I have lived here *since* 2015.', 'prep:time>2015', 'আমি ২০১৫ সাল থেকে এখানে থাকি।'], ['I have lived here *since* I was born.', 'conj:sub', 'জন্ম থেকেই আমি এখানে থাকি।'], ['She waited *for* an hour.', 'prep:time>hour', 'সে এক ঘণ্টা অপেক্ষা করল।']),
  x(2, PC, ['prep', 'conj'], ['Wait *until* Monday.', 'prep:time>Monday', 'সোমবার পর্যন্ত অপেক্ষা করো।'], ['Wait *until* I come.', 'conj:sub', 'আমি না আসা পর্যন্ত অপেক্ষা করো।'], ['He left *after* dinner.', 'prep:time>dinner', 'রাতের খাওয়ার পরে সে চলে গেল।'], ['He left *after* he had eaten.', 'conj:sub', 'খাওয়া সেরে সে চলে গেল।']),
  x(3, PC, ['prep', 'conj'], ['*During* the match, it rained.', 'prep:time>match', 'ম্যাচ চলার সময় বৃষ্টি হলো।'], ['*While* we were playing, it rained.', 'conj:sub', 'আমরা যখন খেলছিলাম, তখন বৃষ্টি হলো।'], ['*Despite* the rain, they played.', 'prep:link>rain', 'বৃষ্টি সত্ত্বেও তারা খেলল।'], ['*Although* it rained, they played.', 'conj:sub', 'বৃষ্টি হলেও তারা খেলল।']),
  x(4, PC, ['prep', 'conj'], ['*As* he was ill, he stayed home.', 'conj:sub', 'অসুস্থ বলে সে বাড়িতে রইল।'], ['He works *as* a driver.', 'prep:link>driver', 'সে চালক হিসেবে কাজ করে।'], ['She is taller *than* I am.', 'conj:sub', 'সে আমার চেয়ে লম্বা।']),
  x(4, ING, ['gerund', 'part'], ['*Smoking* is harmful.', 'n:gerund', 'ধূমপান ক্ষতিকর।'], ['The *crying* baby wanted milk.', 'x:part>baby', 'কাঁদতে থাকা বাচ্চাটা দুধ চাইছিল।'], ['She enjoys *painting*.', 'n:gerund', 'সে ছবি আঁকতে ভালোবাসে।'], ['The boy *standing* there is my brother.', 'x:part>boy', 'ওখানে দাঁড়ানো ছেলেটা আমার ভাই।']),
  x(4, ING, ['gerund', 'part'], ['He is good at *drawing*.', 'n:gerund', 'সে আঁকায় ভালো।'], ['*Seeing* the snake, he ran away.', 'x:part>he', 'সাপটা দেখে সে পালিয়ে গেল।'], ['Stop *talking*.', 'n:gerund', 'কথা বলা বন্ধ করো।'], ['I saw a *burning* house.', 'x:part>house', 'আমি একটা জ্বলন্ত বাড়ি দেখলাম।']),
  x(4, ING, ['gerund', 'part'], ['*Running* every morning keeps him fit.', 'n:gerund', 'রোজ সকালে দৌড়ানো তাকে সুস্থ রাখে।'], ['*Running* down the stairs, she slipped.', 'x:part>she', 'সিঁড়ি দিয়ে দৌড়ে নামতে গিয়ে সে পিছলে গেল।'], ['Thank you for *coming*.', 'n:gerund', 'আসার জন্য ধন্যবাদ।']),
  x(3, ING, ['adj', 'v'], ['The *broken* glass cut his hand.', 'adj:participle>glass', 'ভাঙা কাচে তার হাত কেটে গেল।'], ['He has *broken* the glass.', 'v', 'সে গ্লাসটা ভেঙে ফেলেছে।'], ['It was a *boring* speech.', 'adj:participle>speech', 'বক্তৃতাটা একঘেয়ে ছিল।'], ['The speaker was *boring* the audience.', 'v', 'বক্তা শ্রোতাদের বিরক্ত করছিলেন।']),
  x(3, ING, ['adj', 'v'], ['She looked *worried*.', 'adj:after>She', 'তাকে চিন্তিত দেখাচ্ছিল।'], ['The news *worried* her.', 'v', 'খবরটা তাকে চিন্তায় ফেলল।'], ['The *locked* room was empty.', 'adj:participle>room', 'তালাবন্ধ ঘরটা খালি ছিল।'], ['The guard *locked* the room.', 'v', 'পাহারাদার ঘরটায় তালা দিল।']),
  x(4, ING, ['adj', 'v'], ['The film is *interesting*.', 'adj:after>film', 'ছবিটা আকর্ষণীয়।'], ['The *fallen* leaves covered the road.', 'adj:participle>leaves', 'ঝরা পাতায় রাস্তা ঢেকে গেল।'], ['Prices have *fallen*.', 'v', 'দাম কমে গেছে।']),
  x(2, DET, ['pr', 'det'], ['*This* is my school.', 'pr:dem', 'এটা আমার স্কুল।'], ['*This* school is old.', 'det:dem>school', 'এই স্কুলটা পুরনো।'], ['*Those* are ripe mangoes.', 'pr:dem', 'ওগুলো পাকা আম।'], ['*Those* mangoes are ripe.', 'det:dem>mangoes', 'ওই আমগুলো পাকা।']),
  x(2, DET, ['pr', 'det'], ['*Her* brother is a singer.', 'det:poss>brother', 'তার ভাই একজন গায়ক।'], ['I know *her* well.', 'pr', 'আমি তাকে ভালো করে চিনি।'], ['The red umbrella is *hers*.', 'pr:poss', 'লাল ছাতাটা তার।']),
  x(4, DET, ['pr', 'det'], ['*Some* of them left early.', 'pr:indef', 'তাদের কয়েকজন তাড়াতাড়ি চলে গেল।'], ['*Some* students left early.', 'adj:number>students', 'কিছু ছাত্র তাড়াতাড়ি চলে গেল।'], ['*Many* have tried.', 'pr:indef', 'অনেকেই চেষ্টা করেছে।'], ['*Many* people have tried.', 'adj:number>people', 'অনেক লোক চেষ্টা করেছে।']),
];

const CLERK = { en: 'WBPSC Clerkship (Part I) 2023', bn: 'WBPSC Clerkship (Part I) 2023' };
/** db/pyq/wbpsc-clerkship-2023-session-*.json: same sentence, same options, same key. */
const PYQ = [
  { level: 3, exam: CLERK, concept: 'pos.identify', choices: ['n', 'adv', 'pr', 'modal'], line: ['Come and meet *me* in my office.', 'pr', 'আমার অফিসে এসে আমার সঙ্গে দেখা করো।'] },
  { level: 3, exam: CLERK, concept: 'pos.same_word_different_job', choices: ['adv', 'v', 'n', 'adj'], line: ['That is a fault that will *right* itself.', 'v', 'এটা এমন একটা ত্রুটি, যা নিজে থেকেই ঠিক হয়ে যাবে।'] },
  { level: 4, exam: CLERK, concept: 'nonfinite.gerund', choices: ['n', 'inf', 'adj', 'gerund'], line: ['The *making* of the plan is in hand.', 'n:gerund', 'পরিকল্পনাটা তৈরির কাজ চলছে।'] },
];

module.exports = { SAME, TRAPS, PYQ };
