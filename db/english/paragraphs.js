'use strict';

/**
 * Paragraph translation practice for the Sentence Builder (/english/write): a Bengali paragraph the student reads
 * first, then translates sentence by sentence. Checked WITHOUT AI (services/english/paragraph.service.js): the answer
 * is matched against `accept`, and a wrong answer is explained by comparing it with the nearest accepted answer and by
 * the offline rules checker. All paragraphs are original.
 *
 * Paragraph: { id: 'P-E01' | 'P-M01' | 'P-H01', level: easy | medium | hard, title{en,bn}, topic{en,bn},
 *   words: [{ bn, en }] (word help, shown while reading), sentences: [{ bn, accept: [English…], hint_bn, concept }] }
 * `accept[0]` is the model answer; the others are other correct ways. `concept` must be in concepts.js.
 * Check: node --test test/englishParagraphs.test.js
 */

const s = (bn, accept, concept, hint_bn) => ({ bn, accept, concept, hint_bn });
const w = (bn, en) => ({ bn, en });

const PARAGRAPHS = [
  // ============================================================================================ EASY (present / past simple)
  {
    id: 'P-E01', level: 'easy',
    title: { en: 'My Family', bn: 'আমার পরিবার' }, topic: { en: 'Family', bn: 'পরিবার' },
    words: [w('পরিবার', 'family'), w('কৃষক', 'farmer'), w('গৃহিণী', 'homemaker'), w('ভালোবাসা', 'love')],
    sentences: [
      s('আমার পরিবারে পাঁচজন সদস্য আছে।', ['There are five members in my family.', 'My family has five members.', 'There are five people in my family.'], 'there.is_are', '"আছে" সংখ্যা বোঝালে There are … বা has।'),
      s('আমার বাবা একজন কৃষক।', ['My father is a farmer.'], 'article.a_an_sound', 'পেশার আগে a / an বসে।'),
      s('আমার মা একজন গৃহিণী।', ['My mother is a homemaker.', 'My mother is a housewife.'], 'article.a_an_sound', 'পেশার আগে a।'),
      s('আমার দাদা কলেজে পড়ে।', ['My elder brother studies in college.', 'My elder brother studies at college.', 'My brother studies in college.', 'My elder brother studies in a college.'], 'tense.present_simple.third_person_s', 'কর্তা একজন (he) — studies।'),
      s('আমরা সবাই একে অপরকে ভালোবাসি।', ['We all love one another.', 'We all love each other.', 'All of us love each other.', 'All of us love one another.'], 'tense.present_simple.positive', 'We-এর সঙ্গে love (-s নয়)।'),
    ],
  },
  {
    id: 'P-E02', level: 'easy',
    title: { en: 'My Village', bn: 'আমার গ্রাম' }, topic: { en: 'Village', bn: 'গ্রাম' },
    words: [w('নদী', 'river'), w('তীর', 'bank'), w('ধানখেত', 'paddy field'), w('শান্ত', 'peaceful')],
    sentences: [
      s('আমার গ্রামের নাম সোনাপুর।', ['The name of my village is Sonapur.', 'My village is called Sonapur.', "My village's name is Sonapur."], 'noun.possessive', '"গ্রামের নাম" — the name of my village।'),
      s('গ্রামটা একটা নদীর তীরে।', ['The village is on the bank of a river.', 'The village stands on the bank of a river.', 'The village lies on the bank of a river.'], 'prep.place_basic', 'নদীর তীরে — on the bank of a river।'),
      s('গ্রামের চারপাশে সবুজ ধানখেত।', ['There are green paddy fields around the village.', 'Green paddy fields surround the village.', 'The village is surrounded by green paddy fields.'], 'there.is_are', 'বাংলায় ক্রিয়া নেই — ইংরেজিতে There are লাগে।'),
      s('এখানকার মানুষ খুব সহজ-সরল।', ['The people here are very simple.', 'People here are very simple.', 'The people here are very simple and honest.'], 'be.present_main', 'people বহুবচন — are।'),
      s('আমি আমার গ্রামকে খুব ভালোবাসি।', ['I love my village very much.', 'I love my village a lot.', 'I really love my village.'], 'svo.order', 'I + love + my village + very much — very much শেষে।'),
    ],
  },
  {
    id: 'P-E03', level: 'easy',
    title: { en: 'My Daily Routine', bn: 'আমার দৈনন্দিন রুটিন' }, topic: { en: 'Daily life', bn: 'দৈনন্দিন জীবন' },
    words: [w('ঘুম থেকে ওঠা', 'get up / wake up'), w('হাঁটা', 'walk'), w('জলখাবার', 'breakfast'), w('ঘুমোতে যাওয়া', 'go to bed')],
    sentences: [
      s('আমি রোজ ভোর ছটায় ঘুম থেকে উঠি।', ['I get up at six every morning.', 'I wake up at six every morning.', 'I get up at six o\'clock every morning.', 'I wake up at 6 every morning.', 'Every morning I get up at six.'], 'prep.time_in_on_at', 'ঘড়ির সময়ের আগে at।'),
      s('তারপর আমি আধ ঘণ্টা হাঁটি।', ['Then I walk for half an hour.', 'Then I go for a walk for half an hour.', 'After that, I walk for half an hour.'], 'article.a_an_sound', 'half an hour — hour-এর আগে an।'),
      s('আটটায় আমি জলখাবার খাই।', ['I have breakfast at eight.', 'I eat breakfast at eight.', 'At eight I have breakfast.', 'I have my breakfast at eight.'], 'article.zero_basic', 'breakfast / lunch-এর আগে সাধারণত a / the লাগে না।'),
      s('দশটায় আমি অফিসে যাই।', ['I go to the office at ten.', 'I go to office at ten.', 'At ten I go to the office.', 'I leave for the office at ten.'], 'prep.to_from_with_by', 'যাওয়া — go to।'),
      s('রাত এগারোটায় আমি ঘুমোতে যাই।', ['I go to bed at eleven at night.', 'I go to bed at 11 at night.', 'I go to sleep at eleven at night.', 'At eleven at night I go to bed.'], 'prep.time_in_on_at', 'go to bed — the লাগে না।'),
    ],
  },
  {
    id: 'P-E04', level: 'easy',
    title: { en: 'A Visit to the Market', bn: 'বাজারে যাওয়া' }, topic: { en: 'Shopping', bn: 'কেনাকাটা' },
    words: [w('বাজার', 'market'), w('সবজি', 'vegetables'), w('দাম', 'price'), w('দরদাম করা', 'bargain')],
    sentences: [
      s('গতকাল আমি মায়ের সঙ্গে বাজারে গিয়েছিলাম।', ['Yesterday I went to the market with my mother.', 'I went to the market with my mother yesterday.'], 'tense.past_simple.positive', 'yesterday — অতীত; go-এর V2 went।'),
      s('আমরা কিছু সবজি আর মাছ কিনলাম।', ['We bought some vegetables and fish.', 'We bought some vegetables and some fish.', 'We bought vegetables and fish.'], 'tense.past_simple.positive', 'buy-এর V2 bought।'),
      s('সবজির দাম খুব বেশি ছিল।', ['The prices of vegetables were very high.', 'Vegetables were very expensive.', 'The vegetables were very expensive.', 'The price of vegetables was very high.'], 'be.past_main', 'দাম বেশি — price is high (expensive নয়)।'),
      s('মা দোকানদারের সঙ্গে দরদাম করলেন।', ['My mother bargained with the shopkeeper.', 'Mother bargained with the shopkeeper.', 'My mother haggled with the shopkeeper.'], 'prep.to_from_with_by', 'দরদাম করা — bargain with someone।'),
      s('আমরা দুপুরের আগে বাড়ি ফিরলাম।', ['We came back home before noon.', 'We returned home before noon.', 'We came home before noon.', 'We got back home before noon.'], 'prep.no_preposition', 'home-এর আগে to বসে না।'),
    ],
  },
  {
    id: 'P-E05', level: 'easy',
    title: { en: 'Our School', bn: 'আমাদের স্কুল' }, topic: { en: 'School', bn: 'স্কুল' },
    words: [w('পুরোনো', 'old'), w('খেলার মাঠ', 'playground'), w('গ্রন্থাগার', 'library'), w('শিক্ষক', 'teacher')],
    sentences: [
      s('আমাদের স্কুলটা খুব পুরোনো।', ['Our school is very old.'], 'be.present_main', 'বাংলায় "হয়" নেই, ইংরেজিতে is লাগে।'),
      s('স্কুলের সামনে একটা বড় খেলার মাঠ আছে।', ['There is a big playground in front of the school.', 'There is a large playground in front of the school.', 'In front of the school, there is a big playground.'], 'there.is_are', 'একটা জিনিস আছে — There is a …।'),
      s('আমাদের একটা ভালো গ্রন্থাগারও আছে।', ['We also have a good library.', 'We have a good library too.', 'There is also a good library.'], 'have.possession', 'আমাদের … আছে — We have।'),
      s('শিক্ষকরা খুব যত্ন করে পড়ান।', ['The teachers teach with great care.', 'The teachers teach very carefully.', 'Our teachers teach very carefully.', 'Our teachers teach with great care.'], 'adv.forming_ly', 'কীভাবে পড়ান — carefully (adverb)।'),
      s('আমি আমার স্কুল নিয়ে গর্বিত।', ['I am proud of my school.'], 'prep.adjective', 'গর্বিত — proud of।'),
    ],
  },
  {
    id: 'P-E06', level: 'easy',
    title: { en: 'A Rainy Day', bn: 'একটা বৃষ্টির দিন' }, topic: { en: 'Weather', bn: 'আবহাওয়া' },
    words: [w('মেঘ', 'cloud'), w('মুষলধারে', 'heavily'), w('জল জমা', 'waterlogged'), w('খিচুড়ি', 'khichuri')],
    sentences: [
      s('সকাল থেকেই আকাশ মেঘে ঢাকা ছিল।', ['The sky was covered with clouds from the morning.', 'The sky had been cloudy since morning.', 'The sky was cloudy from the morning.', 'The sky was overcast from the morning.'], 'be.past_v3', 'ঢাকা ছিল — was covered with।'),
      s('দুপুরে মুষলধারে বৃষ্টি শুরু হলো।', ['In the afternoon it started raining heavily.', 'It began to rain heavily in the afternoon.', 'In the afternoon it began to rain heavily.', 'At noon it started to rain heavily.', 'It started raining heavily in the afternoon.'], 'it.empty_subject', 'বৃষ্টি হলো — It rained / It started raining।'),
      s('রাস্তায় জল জমে গেল।', ['The roads were waterlogged.', 'Water collected on the roads.', 'The streets were flooded.', 'The roads got waterlogged.'], 'be.past_v3', 'রাস্তায় জল জমা — waterlogged।'),
      s('আমরা কেউ বাইরে বেরোলাম না।', ['None of us went out.', 'Nobody among us went out.', 'We did not go out.'], 'neg.do_support', 'না-বাচক অতীত — did not go বা None of us went।'),
      s('মা আমাদের জন্য খিচুড়ি রান্না করলেন।', ['Mother cooked khichuri for us.', 'My mother cooked khichuri for us.', 'My mother made khichuri for us.', 'Mother made khichuri for us.'], 'tense.past_simple.positive', 'cooked — অতীত।'),
    ],
  },
  {
    id: 'P-E07', level: 'easy',
    title: { en: 'My Best Friend', bn: 'আমার প্রিয় বন্ধু' }, topic: { en: 'Friends', bn: 'বন্ধু' },
    words: [w('প্রিয় বন্ধু', 'best friend'), w('পাশের বাড়ি', 'next door'), w('মেধাবী', 'brilliant'), w('সাহায্য করা', 'help')],
    sentences: [
      s('রাহুল আমার সবচেয়ে প্রিয় বন্ধু।', ['Rahul is my best friend.', 'Rahul is my closest friend.'], 'degree.irregular', 'সবচেয়ে প্রিয় বন্ধু — best friend।'),
      s('সে আমাদের পাশের বাড়িতে থাকে।', ['He lives next door to us.', 'He lives in the house next to ours.', 'He lives next door.'], 'tense.present_simple.third_person_s', 'কর্তা He, তাই lives।'),
      s('সে পড়াশোনায় খুব ভালো।', ['He is very good at studies.', 'He is very good in studies.', 'He is very good at his studies.'], 'prep.adjective', 'কোনো কিছুতে ভালো — good at।'),
      s('সে সবসময় আমাকে অঙ্কে সাহায্য করে।', ['He always helps me with maths.', 'He always helps me with mathematics.', 'He always helps me in maths.', 'He always helps me with math.'], 'adv.frequency', 'always — verb-এর আগে; helps।'),
      s('আমরা রোজ বিকেলে একসঙ্গে খেলি।', ['We play together every afternoon.', 'We play together every evening.', 'Every afternoon we play together.'], 'adv.manner_place_time', 'every afternoon — শেষে বা শুরুতে।'),
    ],
  },
  {
    id: 'P-E08', level: 'easy',
    title: { en: 'Durga Puja', bn: 'দুর্গাপুজো' }, topic: { en: 'Festival', bn: 'উৎসব' },
    words: [w('সবচেয়ে বড় উৎসব', 'biggest festival'), w('প্যান্ডেল', 'pandal'), w('নতুন জামা', 'new clothes'), w('ঠাকুর দেখা', 'pandal hopping')],
    sentences: [
      s('দুর্গাপুজো বাঙালিদের সবচেয়ে বড় উৎসব।', ['Durga Puja is the biggest festival of the Bengalis.', 'Durga Puja is the biggest festival of Bengalis.', "Durga Puja is the Bengalis' biggest festival."], 'degree.forms', 'সবচেয়ে বড় — the biggest।'),
      s('পুজো হয় শরৎকালে।', ['The puja is held in autumn.', 'The puja takes place in autumn.', 'It is celebrated in autumn.', 'Durga Puja is held in autumn.'], 'prep.time_in_on_at', 'ঋতুর আগে in।'),
      s('এই সময় সবাই নতুন জামা পরে।', ['At this time everyone wears new clothes.', 'Everyone wears new clothes at this time.', 'During this time everyone wears new clothes.'], 'sva.indefinite_collective', 'everyone — একবচন: wears।'),
      s('রাস্তায় রাস্তায় সুন্দর প্যান্ডেল তৈরি হয়।', ['Beautiful pandals are built on every street.', 'Beautiful pandals are set up in every street.', 'Beautiful pandals are made on every road.'], 'voice.basics', 'তৈরি হয় — are built (কর্মবাচ্য)।'),
      s('আমরা রাত জেগে ঠাকুর দেখি।', ['We stay up at night to visit the pandals.', 'We stay awake at night to see the pandals.', 'We stay up all night visiting pandals.', 'We stay up late at night to see the idols.'], 'nonfinite.infinitive', 'উদ্দেশ্য — to visit / to see।'),
    ],
  },

  // ============================================================================================ MEDIUM (mixed tenses, perfect, passive)
  {
    id: 'P-M01', level: 'medium',
    title: { en: 'A Train Journey', bn: 'একটা ট্রেন যাত্রা' }, topic: { en: 'Travel', bn: 'ভ্রমণ' },
    words: [w('যাত্রা', 'journey'), w('ভিড়', 'crowded'), w('জানলার ধারে', 'by the window'), w('দৃশ্য', 'scenery')],
    sentences: [
      s('গত মাসে আমি ট্রেনে করে দার্জিলিং গিয়েছিলাম।', ['Last month I went to Darjeeling by train.', 'I went to Darjeeling by train last month.', 'Last month, I travelled to Darjeeling by train.'], 'prep.to_from_with_by', 'যানবাহনে করে — by train (a / the ছাড়া)।'),
      s('ট্রেনটা হাওড়া থেকে রাত দশটায় ছেড়েছিল।', ['The train left Howrah at ten at night.', 'The train left Howrah at 10 p.m.', 'The train left from Howrah at ten at night.', 'The train departed from Howrah at ten at night.'], 'tense.past_simple.positive', 'leave-এর V2 left।'),
      s('কামরাটা খুব ভিড় ছিল।', ['The compartment was very crowded.', 'The coach was very crowded.'], 'be.past_main', 'ছিল — was।'),
      s('আমি জানলার ধারে বসে বাইরের দৃশ্য দেখছিলাম।', ['I was sitting by the window and watching the scenery outside.', 'Sitting by the window, I was watching the scenery outside.', 'I sat by the window and watched the scenery outside.', 'I was sitting by the window, watching the scenery outside.'], 'tense.past_continuous', 'দেখছিলাম — was watching।'),
      s('এমন সুন্দর যাত্রা আমি আগে কখনো করিনি।', ['I had never made such a beautiful journey before.', 'I had never had such a beautiful journey before.', 'I had never enjoyed such a beautiful journey before.', 'I have never made such a beautiful journey before.'], 'tense.past_perfect', 'আগে কখনো করিনি — had never …।'),
    ],
  },
  {
    id: 'P-M02', level: 'medium',
    title: { en: 'The Mobile Phone', bn: 'মোবাইল ফোন' }, topic: { en: 'Technology', bn: 'প্রযুক্তি' },
    words: [w('অপরিহার্য', 'essential'), w('যোগাযোগ', 'communication'), w('অপব্যবহার', 'misuse'), w('আসক্তি', 'addiction')],
    sentences: [
      s('আজকাল মোবাইল ফোন আমাদের জীবনের অপরিহার্য অংশ হয়ে উঠেছে।', ['Nowadays the mobile phone has become an essential part of our lives.', 'Nowadays mobile phones have become an essential part of our lives.', 'Today the mobile phone has become an essential part of our life.'], 'tense.present_perfect.use', 'হয়ে উঠেছে — has become।'),
      s('এর সাহায্যে আমরা মুহূর্তে যে কারও সঙ্গে কথা বলতে পারি।', ['With its help we can talk to anyone in a moment.', 'With its help we can talk to anyone instantly.', 'With it we can talk to anyone in an instant.', 'With its help, we can speak to anyone in a moment.'], 'modal.ability', 'পারি — can + V1।'),
      s('ছাত্রছাত্রীরা অনলাইনে পড়াশোনাও করতে পারে।', ['Students can also study online.', 'Students can study online too.', 'Students can also learn online.'], 'modal.ability', 'can-এর পরে V1 (studies নয়)।'),
      s('কিন্তু এর অপব্যবহারও বাড়ছে।', ['But its misuse is also increasing.', 'But its misuse is also growing.', 'However, its misuse is also increasing.', 'But its misuse is increasing too.'], 'tense.present_continuous.form', 'বাড়ছে — is increasing।'),
      s('অনেক কিশোর-কিশোরী মোবাইলে আসক্ত হয়ে পড়ছে।', ['Many teenagers are becoming addicted to mobile phones.', 'Many teenagers are getting addicted to mobile phones.', 'Many young people are becoming addicted to their phones.', 'Many teenagers are becoming addicted to mobiles.'], 'prep.adjective', 'আসক্ত — addicted to।'),
    ],
  },
  {
    id: 'P-M03', level: 'medium',
    title: { en: 'The Sundarbans', bn: 'সুন্দরবন' }, topic: { en: 'Nature', bn: 'প্রকৃতি' },
    words: [w('বৃহত্তম', 'largest'), w('ম্যানগ্রোভ বন', 'mangrove forest'), w('বিখ্যাত', 'famous'), w('বিপন্ন', 'endangered')],
    sentences: [
      s('সুন্দরবন পৃথিবীর বৃহত্তম ম্যানগ্রোভ বন।', ['The Sundarbans is the largest mangrove forest in the world.', "The Sundarbans is the world's largest mangrove forest.", 'The Sundarbans are the largest mangrove forest in the world.'], 'degree.forms', 'বৃহত্তম — the largest … in the world।'),
      s('এটা রয়্যাল বেঙ্গল টাইগারের জন্য বিখ্যাত।', ['It is famous for the Royal Bengal Tiger.', 'It is famous for the Royal Bengal Tigers.', 'It is well known for the Royal Bengal Tiger.'], 'prep.adjective', 'কিছুর জন্য বিখ্যাত — famous for।'),
      s('এখানে অনেক নদী আর খাঁড়ি আছে।', ['There are many rivers and creeks here.', 'Here there are many rivers and creeks.', 'It has many rivers and creeks.'], 'there.is_are', 'বহুবচন — There are।'),
      s('বন কেটে ফেলায় বাঘের সংখ্যা কমে যাচ্ছে।', ['The number of tigers is falling because the forest is being cut down.', 'The number of tigers is decreasing because of deforestation.', 'Because of the cutting of trees, the number of tigers is going down.', 'The number of tigers is decreasing because the forest is being cut.'], 'sva.basic', 'The number of … is (একবচন)।'),
      s('এই বনকে রক্ষা করা আমাদের কর্তব্য।', ['It is our duty to protect this forest.', 'It is our duty to save this forest.', 'Protecting this forest is our duty.'], 'it.adj_to', 'আমাদের কর্তব্য — It is our duty to + V1।'),
    ],
  },
  {
    id: 'P-M04', level: 'medium',
    title: { en: 'A Visit to the Hospital', bn: 'হাসপাতালে একদিন' }, topic: { en: 'Health', bn: 'স্বাস্থ্য' },
    words: [w('জ্বর', 'fever'), w('ভর্তি করা', 'admit'), w('পরীক্ষা করা', 'examine'), w('সেরে ওঠা', 'recover')],
    sentences: [
      s('গত সপ্তাহে আমার ভাইয়ের খুব জ্বর হয়েছিল।', ['Last week my brother had a high fever.', 'My brother had a high fever last week.', 'Last week my brother had a very high fever.'], 'have.possession', 'জ্বর হওয়া — have a fever।'),
      s('আমরা তাকে জেলা হাসপাতালে নিয়ে গেলাম।', ['We took him to the district hospital.'], 'pronoun.subject_object', 'তাকে — him (কর্ম)।'),
      s('ডাক্তার তাকে ভালো করে পরীক্ষা করলেন।', ['The doctor examined him carefully.', 'The doctor examined him thoroughly.', 'The doctor checked him carefully.', 'The doctor examined him properly.'], 'adv.forming_ly', 'ভালো করে — carefully।'),
      s('তাকে তিন দিন হাসপাতালে ভর্তি থাকতে হয়েছিল।', ['He had to stay in hospital for three days.', 'He had to stay in the hospital for three days.', 'He had to remain in hospital for three days.'], 'have.have_to', 'থাকতে হয়েছিল — had to stay।'),
      s('এখন সে পুরোপুরি সেরে উঠেছে।', ['Now he has fully recovered.', 'He has now fully recovered.', 'Now he has recovered completely.', 'Now he has completely recovered.'], 'tense.present_perfect.form', 'সেরে উঠেছে — has recovered।'),
    ],
  },
  {
    id: 'P-M05', level: 'medium',
    title: { en: 'The Ganga', bn: 'গঙ্গা' }, topic: { en: 'Rivers', bn: 'নদী' },
    words: [w('উৎপত্তি', 'originate / rise'), w('প্রবাহিত হওয়া', 'flow'), w('পবিত্র', 'holy'), w('দূষিত', 'polluted')],
    sentences: [
      s('গঙ্গা ভারতের দীর্ঘতম নদী।', ['The Ganga is the longest river in India.', "The Ganga is India's longest river.", 'The Ganges is the longest river in India.'], 'article.proper_nouns', 'নদীর নামের আগে the।'),
      s('এটা হিমালয় থেকে উৎপন্ন হয়েছে।', ['It rises in the Himalayas.', 'It originates in the Himalayas.', 'It originates from the Himalayas.', 'It has its source in the Himalayas.'], 'article.proper_nouns', 'পর্বতমালার আগে the।'),
      s('এটা পশ্চিমবঙ্গের মধ্য দিয়ে বয়ে গেছে।', ['It flows through West Bengal.', 'It passes through West Bengal.', 'It runs through West Bengal.'], 'prep.movement', 'মধ্য দিয়ে — through।'),
      s('হিন্দুরা গঙ্গাকে পবিত্র মনে করে।', ['Hindus consider the Ganga holy.', 'Hindus consider the Ganga sacred.', 'Hindus regard the Ganga as holy.', 'Hindus regard the Ganga as sacred.'], 'svo.order', 'consider + কর্ম + বিশেষণ।'),
      s('দুঃখের বিষয়, নদীটা আজ ভীষণ দূষিত।', ['Sadly, the river is badly polluted today.', 'Unfortunately, the river is badly polluted today.', 'Sadly, the river is very polluted today.', 'Unfortunately, the river is heavily polluted today.'], 'adv.degree_too_enough', 'দুঃখের বিষয় — Sadly / Unfortunately।'),
    ],
  },
  {
    id: 'P-M06', level: 'medium',
    title: { en: 'A Cricket Match', bn: 'একটা ক্রিকেট ম্যাচ' }, topic: { en: 'Sports', bn: 'খেলা' },
    words: [w('প্রতিযোগিতা', 'competition / tournament'), w('রান', 'run'), w('জেতা', 'win'), w('দর্শক', 'spectators')],
    sentences: [
      s('গত রবিবার আমাদের স্কুল আর পাশের স্কুলের মধ্যে একটা ক্রিকেট ম্যাচ হয়েছিল।', ['Last Sunday a cricket match was played between our school and the neighbouring school.', 'Last Sunday there was a cricket match between our school and the neighbouring school.', 'A cricket match was played between our school and the school next door last Sunday.'], 'prep.between_among_beside', 'দুটো দলের মধ্যে — between।'),
      s('প্রথমে আমরা ব্যাট করলাম।', ['We batted first.', 'First we batted.', 'We batted first in the match.'], 'tense.past_simple.positive', 'bat-এর V2 batted।'),
      s('আমরা কুড়ি ওভারে একশো পঞ্চাশ রান করেছিলাম।', ['We scored 150 runs in 20 overs.', 'We made 150 runs in 20 overs.', 'We scored one hundred and fifty runs in twenty overs.'], 'tense.past_simple.positive', 'রান করা — score runs।'),
      s('মাঠে অনেক দর্শক উপস্থিত ছিল।', ['Many spectators were present at the ground.', 'There were many spectators at the ground.', 'A lot of spectators were present at the ground.'], 'be.past_main', 'বহুবচন — were।'),
      s('শেষ পর্যন্ত আমরা দশ রানে জিতলাম।', ['In the end we won by ten runs.', 'Finally we won by ten runs.', 'At last we won the match by ten runs.', 'In the end, we won the match by 10 runs.'], 'prep.by_with_about', 'রানে জেতা — win by।'),
    ],
  },
  {
    id: 'P-M07', level: 'medium',
    title: { en: 'Saving Water', bn: 'জল বাঁচাও' }, topic: { en: 'Environment', bn: 'পরিবেশ' },
    words: [w('অপচয়', 'waste'), w('ভূগর্ভস্থ জল', 'groundwater'), w('বৃষ্টির জল ধরে রাখা', 'rainwater harvesting'), w('কল', 'tap')],
    sentences: [
      s('জল ছাড়া আমরা বাঁচতে পারি না।', ['We cannot live without water.', 'We cannot survive without water.'], 'modal.ability', 'পারি না — cannot + V1।'),
      s('তবু আমরা প্রতিদিন অনেক জল অপচয় করি।', ['Yet we waste a lot of water every day.', 'Still, we waste a lot of water every day.', 'Yet we waste much water every day.', 'Still we waste a lot of water daily.'], 'noun.countable_uncountable', 'water অগণনীয় — a lot of water।'),
      s('অনেক জায়গায় ভূগর্ভস্থ জলের স্তর নেমে যাচ্ছে।', ['In many places the groundwater level is falling.', 'The groundwater level is going down in many places.', 'In many places the level of groundwater is falling.'], 'tense.present_continuous.form', 'নেমে যাচ্ছে — is falling।'),
      s('কল খোলা রেখে দাঁত মাজা উচিত নয়।', ['We should not brush our teeth with the tap running.', 'We should not keep the tap open while brushing our teeth.', 'One should not leave the tap running while brushing.', 'We should not leave the tap open while brushing our teeth.'], 'modal.should', 'উচিত নয় — should not।'),
      s('বৃষ্টির জল ধরে রাখলে জলের অভাব অনেকটা কমবে।', ['If we harvest rainwater, the shortage of water will reduce a lot.', 'Rainwater harvesting can greatly reduce the water shortage.', 'If we store rainwater, the water shortage will be reduced a lot.', 'If we save rainwater, the shortage of water will decrease greatly.'], 'cond.first', 'শর্ত — If + present, … will + V1।'),
    ],
  },
  {
    id: 'P-M08', level: 'medium',
    title: { en: 'A Bank Visit', bn: 'ব্যাংকে একদিন' }, topic: { en: 'Banking', bn: 'ব্যাংক' },
    words: [w('অ্যাকাউন্ট খোলা', 'open an account'), w('ফর্ম পূরণ করা', 'fill in a form'), w('লাইনে দাঁড়ানো', 'stand in a queue'), w('নথি', 'documents')],
    sentences: [
      s('গতকাল আমি একটা সেভিংস অ্যাকাউন্ট খুলতে ব্যাংকে গিয়েছিলাম।', ['Yesterday I went to the bank to open a savings account.', 'I went to the bank yesterday to open a savings account.'], 'nonfinite.infinitive', 'উদ্দেশ্য — to open।'),
      s('ব্যাংকে খুব ভিড় ছিল।', ['The bank was very crowded.', 'There was a big crowd in the bank.', 'There was a huge crowd at the bank.'], 'be.past_main', 'ছিল — was।'),
      s('আমাকে প্রায় এক ঘণ্টা লাইনে দাঁড়াতে হলো।', ['I had to stand in the queue for about an hour.', 'I had to stand in a queue for nearly an hour.', 'I had to wait in the queue for about an hour.', 'I had to stand in line for about an hour.'], 'have.have_to', 'দাঁড়াতে হলো — had to stand; an hour।'),
      s('একজন কর্মী আমাকে ফর্মটা পূরণ করতে সাহায্য করলেন।', ['An employee helped me fill in the form.', 'An employee helped me to fill in the form.', 'A staff member helped me fill in the form.', 'An employee helped me fill up the form.', 'An employee helped me fill out the form.'], 'article.a_an_sound', 'employee স্বরধ্বনিতে শুরু — an।'),
      s('আমার পরিচয়পত্র আর ছবি জমা দিতে হয়েছিল।', ['I had to submit my identity card and photographs.', 'I had to submit my ID card and photos.', 'I had to submit my identity proof and photographs.', 'My identity card and photographs had to be submitted.'], 'have.have_to', 'জমা দিতে হয়েছিল — had to submit।'),
    ],
  },

  // ============================================================================================ HARD (complex sentences, passive, perfect, conditionals)
  {
    id: 'P-H01', level: 'hard',
    title: { en: 'Cyclone in the Coastal Areas', bn: 'উপকূলে ঘূর্ণিঝড়' }, topic: { en: 'Disaster', bn: 'দুর্যোগ' },
    words: [w('ঘূর্ণিঝড়', 'cyclone'), w('উপকূল', 'coast'), w('আশ্রয় শিবির', 'relief camp / shelter'), w('ক্ষয়ক্ষতি', 'damage'), w('ত্রাণ', 'relief')],
    sentences: [
      s('গত মে মাসে একটা ভয়ংকর ঘূর্ণিঝড় রাজ্যের উপকূলে আছড়ে পড়েছিল।', ['Last May a severe cyclone hit the coast of the state.', 'In May last year a terrible cyclone struck the coast of the state.', 'Last May, a terrible cyclone hit the coastal areas of the state.'], 'tense.past_simple.positive', 'আছড়ে পড়া — hit / strike।'),
      s('ঝড় আসার আগেই হাজার হাজার মানুষকে নিরাপদ জায়গায় সরিয়ে নেওয়া হয়েছিল।', ['Thousands of people had been moved to safe places before the storm arrived.', 'Before the storm came, thousands of people had been shifted to safe places.', 'Thousands of people were moved to safe places before the storm arrived.', 'Thousands of people had been evacuated to safe places before the cyclone arrived.'], 'voice.tenses', 'আগেই সরানো হয়েছিল — had been moved।'),
      s('তা সত্ত্বেও বহু ঘরবাড়ি আর খেতের ব্যাপক ক্ষতি হয়।', ['In spite of this, many houses and fields were badly damaged.', 'Even so, many houses and fields suffered heavy damage.', 'Despite this, many houses and crops were badly damaged.', 'In spite of that, many houses and fields were severely damaged.'], 'conj.vs_preposition', 'তা সত্ত্বেও — In spite of / Despite + noun।'),
      s('সরকার ক্ষতিগ্রস্তদের জন্য খাবার, জল আর ওষুধ পাঠিয়েছিল।', ['The government sent food, water and medicines for the affected people.', 'The government sent food, water and medicine to the affected people.', 'The government sent food, water and medicines to those affected.'], 'tense.past_simple.positive', 'ক্ষতিগ্রস্তরা — the affected people।'),
      s('আগাম সতর্কতা না থাকলে ক্ষতি আরও অনেক বেশি হতো।', ['Had there been no early warning, the damage would have been much greater.', 'Without the early warning, the damage would have been much greater.', 'If there had been no early warning, the damage would have been much greater.', 'If there had not been an early warning, the loss would have been much greater.'], 'cond.bengali', 'না থাকলে … হতো — If + had + V3, would have + V3।'),
    ],
  },
  {
    id: 'P-H02', level: 'hard',
    title: { en: 'Digital Services in Villages', bn: 'গ্রামে ডিজিটাল পরিষেবা' }, topic: { en: 'Governance', bn: 'প্রশাসন' },
    words: [w('পরিষেবা', 'service'), w('শংসাপত্র', 'certificate'), w('আবেদন করা', 'apply'), w('দালাল', 'middleman / tout'), w('স্বচ্ছতা', 'transparency')],
    sentences: [
      s('কয়েক বছর আগেও একটা শংসাপত্রের জন্য মানুষকে বারবার অফিসে যেতে হতো।', ['Even a few years ago people had to go to the office again and again for a certificate.', 'A few years ago, people had to visit the office repeatedly for a certificate.', 'Even a few years ago, people had to go to offices again and again to get a certificate.'], 'have.have_to', 'যেতে হতো — had to go।'),
      s('এখন বেশিরভাগ পরিষেবার জন্য অনলাইনে আবেদন করা যায়।', ['Now one can apply online for most services.', 'Now most services can be applied for online.', 'Now people can apply online for most services.', 'Today one can apply online for most services.'], 'voice.modals', 'করা যায় — can apply / can be applied for।'),
      s('এতে সময় আর খরচ দুটোই বাঁচে।', ['This saves both time and money.', 'It saves both time and money.', 'This saves time as well as money.'], 'conj.correlative', 'দুটোই — both … and।'),
      s('দালালদের দৌরাত্ম্যও অনেকটা কমেছে।', ['The influence of middlemen has also decreased a great deal.', 'The harassment by touts has also come down a lot.', 'The role of middlemen has also reduced considerably.', 'The influence of middlemen has also reduced to a great extent.'], 'tense.present_perfect.use', 'কমেছে — has decreased।'),
      s('তবে যাঁরা কম্পিউটার ব্যবহার করতে জানেন না, তাঁদের সাহায্য দরকার।', ['However, those who do not know how to use a computer need help.', 'However, people who cannot use computers need help.', 'But those who do not know how to use computers need help.', 'However, those who cannot use a computer need help.'], 'pronoun.relative_basic', 'যাঁরা … তাঁদের — those who …।'),
    ],
  },
  {
    id: 'P-H03', level: 'hard',
    title: { en: 'Road Safety', bn: 'পথ নিরাপত্তা' }, topic: { en: 'Safety', bn: 'নিরাপত্তা' },
    words: [w('দুর্ঘটনা', 'accident'), w('হেলমেট', 'helmet'), w('নিয়ম মানা', 'obey / follow the rules'), w('বেপরোয়া', 'reckless'), w('জরিমানা', 'fine')],
    sentences: [
      s('প্রতি বছর পথ দুর্ঘটনায় হাজার হাজার মানুষ প্রাণ হারান।', ['Every year thousands of people lose their lives in road accidents.', 'Thousands of people lose their lives in road accidents every year.', 'Every year thousands of people die in road accidents.'], 'pronoun.possessive', 'প্রাণ হারান — lose their lives।'),
      s('এর প্রধান কারণ বেপরোয়া গাড়ি চালানো।', ['The main cause of this is reckless driving.', 'Its main cause is reckless driving.', 'The main reason for this is reckless driving.'], 'nonfinite.gerund', 'গাড়ি চালানো — driving (gerund)।'),
      s('অনেকে হেলমেট না পরেই বাইক চালান।', ['Many people ride bikes without wearing helmets.', 'Many people ride motorcycles without wearing a helmet.', 'Many people ride bikes without helmets.', 'Many ride bikes without wearing helmets.'], 'nonfinite.gerund', 'না পরেই — without + -ing।'),
      s('ট্রাফিক নিয়ম মানলে বহু দুর্ঘটনা এড়ানো যেত।', ['Many accidents could be avoided if traffic rules were followed.', 'If people obeyed traffic rules, many accidents could be avoided.', 'Many accidents could have been avoided if traffic rules had been followed.', 'If traffic rules were obeyed, many accidents could be avoided.'], 'voice.modals', 'এড়ানো যেত — could be avoided।'),
      s('নিয়ম ভাঙলে জরিমানা হওয়া উচিত।', ['Those who break the rules should be fined.', 'People who break the rules should be fined.', 'Anyone who breaks the rules should be fined.', 'Rule-breakers should be fined.'], 'voice.modals', 'জরিমানা হওয়া উচিত — should be fined।'),
    ],
  },
  {
    id: 'P-H04', level: 'hard',
    title: { en: 'The Tea Gardens of North Bengal', bn: 'উত্তরবঙ্গের চা বাগান' }, topic: { en: 'Economy', bn: 'অর্থনীতি' },
    words: [w('চা বাগান', 'tea garden'), w('শ্রমিক', 'worker / labourer'), w('মজুরি', 'wages'), w('রপ্তানি', 'export'), w('পাতা তোলা', 'pluck leaves')],
    sentences: [
      s('দার্জিলিংয়ের চা সারা পৃথিবীতে বিখ্যাত।', ['Darjeeling tea is famous all over the world.', 'Darjeeling tea is famous throughout the world.', 'Darjeeling tea is world-famous.', 'Darjeeling tea is famous across the world.'], 'prep.adjective', 'সারা পৃথিবীতে — all over the world।'),
      s('এই বাগানগুলোতে লক্ষ লক্ষ শ্রমিক কাজ করেন।', ['Lakhs of workers work in these gardens.', 'Lakhs of labourers work in these gardens.', 'Hundreds of thousands of workers work in these gardens.'], 'sva.basic', 'বহুবচন কর্তা — work (-s নয়)।'),
      s('বেশিরভাগ পাতা তোলার কাজ মহিলারা করেন।', ['Most of the leaf plucking is done by women.', 'Women do most of the plucking of leaves.', 'Most of the tea leaves are plucked by women.', 'Women pluck most of the tea leaves.'], 'voice.basics', 'কর্মবাচ্য — is done by women।'),
      s('তাঁদের মজুরি এখনও খুব কম।', ['Their wages are still very low.', 'Their wages are still very poor.', 'They are still paid very low wages.'], 'noun.countable_uncountable', 'wages বহুবচন — are; কম মজুরি — low wages।'),
      s('চা রপ্তানি করে দেশ প্রচুর বৈদেশিক মুদ্রা আয় করে।', ['By exporting tea, the country earns a lot of foreign exchange.', 'The country earns a lot of foreign exchange by exporting tea.', 'The country earns huge foreign exchange from tea exports.', 'By exporting tea the country earns a great deal of foreign exchange.'], 'nonfinite.gerund', 'রপ্তানি করে — by exporting।'),
    ],
  },
  {
    id: 'P-H05', level: 'hard',
    title: { en: 'An Honest Rickshaw Puller', bn: 'এক সৎ রিকশাচালক' }, topic: { en: 'Values', bn: 'মূল্যবোধ' },
    words: [w('সৎ', 'honest'), w('ফেলে যাওয়া', 'leave behind'), w('মানিব্যাগ', 'wallet / purse'), w('ফেরত দেওয়া', 'return'), w('পুরস্কার', 'reward')],
    sentences: [
      s('একদিন এক যাত্রী রিকশায় তাঁর মানিব্যাগ ফেলে গিয়েছিলেন।', ['One day a passenger left his wallet in the rickshaw.', 'One day a passenger had left his purse in the rickshaw.', 'One day a passenger left behind his wallet in the rickshaw.', 'One day a passenger left her wallet in the rickshaw.'], 'tense.past_simple.positive', 'ফেলে যাওয়া — leave (V2 left)।'),
      s('তাতে অনেক টাকা আর কিছু জরুরি কাগজ ছিল।', ['It contained a lot of money and some important papers.', 'There was a lot of money and some important papers in it.', 'It had a lot of money and some important documents in it.'], 'noun.countable_uncountable', 'money অগণনীয় — a lot of money।'),
      s('রিকশাচালক সেটা নিয়ে সোজা থানায় গেলেন।', ['The rickshaw puller took it straight to the police station.', 'The rickshaw puller went straight to the police station with it.', 'The rickshaw puller took it directly to the police station.'], 'prep.movement', 'নিয়ে যাওয়া — take something to।'),
      s('পুলিশ মালিককে খুঁজে বের করে মানিব্যাগটা ফেরত দিল।', ['The police traced the owner and returned the wallet to him.', 'The police found the owner and returned the wallet.', 'The police traced the owner and handed the wallet back to him.', 'The police found out the owner and gave the wallet back to him.'], 'sva.plural_looking', 'police বহুবচন ধরা হয়।'),
      s('মালিক খুশি হয়ে তাঁকে পুরস্কার দিতে চাইলেও তিনি তা নেননি।', ['Though the owner wanted to reward him, he refused to take it.', 'Although the happy owner wanted to give him a reward, he did not accept it.', 'The owner was pleased and wanted to reward him, but he did not accept it.', 'Although the owner wanted to give him a reward, he refused it.'], 'conj.subordinating', '"চাইলেও" — Though / Although।'),
    ],
  },
  {
    id: 'P-H06', level: 'hard',
    title: { en: 'Kolkata Book Fair', bn: 'কলকাতা বইমেলা' }, topic: { en: 'Culture', bn: 'সংস্কৃতি' },
    words: [w('বইমেলা', 'book fair'), w('প্রকাশক', 'publisher'), w('স্টল', 'stall'), w('আকর্ষণ', 'attraction'), w('পাঠক', 'reader')],
    sentences: [
      s('কলকাতা বইমেলা পৃথিবীর অন্যতম বড় বইমেলা।', ['The Kolkata Book Fair is one of the largest book fairs in the world.', "The Kolkata Book Fair is one of the world's biggest book fairs.", 'The Kolkata Book Fair is one of the biggest book fairs in the world.'], 'degree.structures', 'অন্যতম — one of the + superlative + বহুবচন।'),
      s('প্রতি বছর শীতকালে এটা আয়োজিত হয়।', ['It is organised every year in winter.', 'It is held every year in winter.', 'Every winter it is organised.', 'It is held every winter.'], 'voice.basics', 'আয়োজিত হয় — is organised / is held।'),
      s('দেশ-বিদেশের বহু প্রকাশক এখানে স্টল দেন।', ['Many publishers from India and abroad set up stalls here.', 'Many publishers from home and abroad put up stalls here.', 'Many Indian and foreign publishers set up stalls here.'], 'sva.basic', 'বহুবচন — set up / put up।'),
      s('লক্ষ লক্ষ পাঠক মেলায় ভিড় করেন।', ['Lakhs of readers crowd the fair.', 'Lakhs of readers throng the fair.', 'Lakhs of readers visit the fair.', 'Millions of readers visit the fair.'], 'svo.verb', 'ভিড় করা — crowd / throng।'),
      s('যাঁরা বই ভালোবাসেন, তাঁদের কাছে এটা এক উৎসব।', ['For those who love books, it is a festival.', 'For book lovers, it is a festival.', 'To those who love books, it is a festival.', 'For people who love books, it is a festival.'], 'pronoun.relative_basic', 'যাঁরা … তাঁদের কাছে — For those who …।'),
    ],
  },
  {
    id: 'P-H07', level: 'hard',
    title: { en: 'A Farmer\'s Struggle', bn: 'এক কৃষকের লড়াই' }, topic: { en: 'Agriculture', bn: 'কৃষি' },
    words: [w('ফসল', 'crop'), w('খরা', 'drought'), w('ঋণ', 'loan'), w('সেচ', 'irrigation'), w('শস্যবিমা', 'crop insurance')],
    sentences: [
      s('হরিপদ সারা জীবন চাষ করে সংসার চালিয়েছেন।', ['Haripada has supported his family by farming all his life.', 'Haripada has run his family by farming all his life.', 'All his life, Haripada has supported his family by farming.'], 'tense.present_perfect.use', 'সারা জীবন … চালিয়েছেন — has supported।'),
      s('গত বছর খরার জন্য তাঁর ফসল নষ্ট হয়ে যায়।', ['Last year his crops were destroyed because of drought.', 'Last year his crops failed because of drought.', 'Last year the drought destroyed his crops.', 'Last year his crops were ruined due to drought.'], 'voice.tenses', 'নষ্ট হয়ে যায় (অতীত) — were destroyed।'),
      s('তিনি ব্যাংক থেকে ঋণ নিতে বাধ্য হন।', ['He was forced to take a loan from the bank.', 'He had to take a loan from the bank.', 'He was compelled to take a loan from a bank.'], 'voice.special', 'বাধ্য হন — was forced to।'),
      s('যদি তাঁর জমিতে সেচের ব্যবস্থা থাকত, তাহলে এমন হতো না।', ['If his land had had irrigation, this would not have happened.', 'If there had been irrigation on his land, this would not have happened.', 'Had his land been irrigated, this would not have happened.', 'If his land had been irrigated, this would not have happened.'], 'cond.bengali', 'অতীতের কল্পনা — If + had + V3 …, would not have + V3।'),
      s('এ বছর তিনি শস্যবিমা করিয়েছেন।', ['This year he has insured his crops.', 'This year he has taken crop insurance.', 'This year he has got his crops insured.'], 'have.causative', 'করিয়েছেন — has got … insured / has insured।'),
    ],
  },
  {
    id: 'P-H08', level: 'hard',
    title: { en: 'Plastic Pollution', bn: 'প্লাস্টিক দূষণ' }, topic: { en: 'Environment', bn: 'পরিবেশ' },
    words: [w('পচে না', 'does not decompose'), w('নর্দমা', 'drain'), w('নিষিদ্ধ', 'banned'), w('বিকল্প', 'alternative'), w('সচেতনতা', 'awareness')],
    sentences: [
      s('প্লাস্টিক শত শত বছরেও পচে না।', ['Plastic does not decompose even in hundreds of years.', 'Plastic does not rot even after hundreds of years.', 'Plastic takes hundreds of years to decompose.'], 'neg.do_support', 'না-বাচক — does not + V1।'),
      s('প্লাস্টিকের ব্যাগে নর্দমা আটকে গিয়ে শহরে জল জমে।', ['Plastic bags block the drains, and the city gets waterlogged.', 'Drains get blocked by plastic bags, and water collects in the city.', 'When plastic bags block the drains, the city gets waterlogged.', 'Plastic bags choke the drains, causing waterlogging in the city.'], 'voice.basics', 'আটকে গিয়ে — block / get blocked।'),
      s('অনেক রাজ্যে পাতলা প্লাস্টিক ব্যাগ নিষিদ্ধ করা হয়েছে।', ['Thin plastic bags have been banned in many states.', 'Many states have banned thin plastic bags.', 'In many states thin plastic bags have been banned.'], 'voice.tenses', 'নিষিদ্ধ করা হয়েছে — have been banned।'),
      s('আমাদের উচিত কাপড় বা পাটের ব্যাগ ব্যবহার করা।', ['We should use cloth or jute bags.', 'We ought to use cloth or jute bags.', 'We should use bags made of cloth or jute.'], 'modal.should', 'উচিত — should + V1।'),
      s('আইনের চেয়েও বেশি দরকার মানুষের সচেতনতা।', ["People's awareness is needed even more than laws.", 'Public awareness is needed even more than laws.', 'What we need more than laws is public awareness.', "More than laws, people's awareness is needed."], 'degree.structures', 'চেয়েও বেশি — more than।'),
    ],
  },
  // ── Exam style: formal Bengali → English passages, like the translation part of WBCS / Clerkship / Police SI papers (original passages) ──
  {
    id: 'P-X01', level: 'exam',
    title: { en: 'The Panchayat System', bn: 'পঞ্চায়েত ব্যবস্থা' }, topic: { en: 'Polity', bn: 'রাষ্ট্রব্যবস্থা' },
    words: [w('পঞ্চায়েত', 'panchayat'), w('স্বায়ত্তশাসন', 'self-government'), w('স্তর', 'tier'), w('প্রতিনিধি', 'representative'), w('সংরক্ষিত', 'reserved'), w('সক্রিয়ভাবে', 'actively')],
    sentences: [
      s('পঞ্চায়েত হল গ্রামীণ স্বায়ত্তশাসনের মূল ভিত্তি।', ['The panchayat is the main foundation of rural self-government.', 'The panchayat is the basic foundation of rural self-government.', 'The panchayat is the backbone of rural self-government.'], 'article.zero_basic', 'হল — is; নির্দিষ্ট প্রতিষ্ঠান বলে the panchayat।'),
      s('পশ্চিমবঙ্গে পঞ্চায়েতের তিনটি স্তর রয়েছে।', ['There are three tiers of the panchayat in West Bengal.', 'The panchayat has three tiers in West Bengal.', 'In West Bengal, the panchayat has three tiers.', 'In West Bengal there are three tiers of the panchayat.'], 'there.is_are', 'রয়েছে — there are (বহুবচন)।'),
      s('প্রতি পাঁচ বছর অন্তর গ্রামবাসীরা তাদের প্রতিনিধি নির্বাচন করেন।', ['The villagers elect their representatives every five years.', 'Every five years the villagers elect their representatives.', 'Villagers elect their representatives every five years.'], 'tense.present_simple.use', 'নিয়মিত ঘটনা — present simple; প্রতি পাঁচ বছর অন্তর — every five years।'),
      s('মহিলাদের জন্য অর্ধেক আসন সংরক্ষিত রাখা হয়েছে।', ['Half of the seats have been reserved for women.', 'Half the seats have been reserved for women.', 'Half of the seats are reserved for women.'], 'voice.tenses', 'রাখা হয়েছে — have been reserved (passive)।'),
      s('গ্রামের রাস্তা, পানীয় জল ও স্বাস্থ্যের দায়িত্ব পঞ্চায়েতের উপর ন্যস্ত।', ['The panchayat is responsible for village roads, drinking water and health.', 'The responsibility for village roads, drinking water and health lies with the panchayat.', 'The panchayat is in charge of village roads, drinking water and health.'], 'prep.adjective', 'দায়িত্ব — responsible for / in charge of।'),
      s('জনগণ সক্রিয়ভাবে অংশ না নিলে এই ব্যবস্থা সফল হতে পারে না।', ['This system cannot succeed unless people take part actively.', 'This system cannot succeed if people do not take part actively.', 'This system cannot succeed unless the people participate actively.', 'Unless people take part actively, this system cannot succeed.'], 'cond.unless', 'না নিলে — unless / if ... not; unless-এর পরে not বসে না।'),
    ],
  },
  {
    id: 'P-X02', level: 'exam',
    title: { en: 'Disaster Management', bn: 'বিপর্যয় মোকাবিলা' }, topic: { en: 'Administration', bn: 'প্রশাসন' },
    words: [w('ঘূর্ণিঝড়', 'cyclone'), w('উপকূলবর্তী', 'coastal'), w('আশ্রয়কেন্দ্র', 'shelter'), w('সতর্কবার্তা', 'warning'), w('ত্রাণ', 'relief'), w('প্রাণহানি', 'loss of life')],
    sentences: [
      s('প্রতি বছর পশ্চিমবঙ্গের উপকূলবর্তী অঞ্চলে ঘূর্ণিঝড় আঘাত হানে।', ['Every year cyclones hit the coastal areas of West Bengal.', 'Cyclones hit the coastal areas of West Bengal every year.', 'Every year cyclones strike the coastal regions of West Bengal.', 'Cyclones strike the coastal regions of West Bengal every year.'], 'tense.present_simple.use', 'প্রতি বছর — present simple; বহুবচন subject বলে hit (s নেই)।'),
      s('আবহাওয়া দফতর আগে থেকেই সতর্কবার্তা জারি করে।', ['The Meteorological Department issues warnings in advance.', 'The weather office issues warnings in advance.', 'The Meteorological Department issues a warning beforehand.', 'The weather department issues warnings in advance.'], 'tense.present_simple.third_person_s', 'দফতর একবচন — issues (s যোগ)।'),
      s('ঝড় আসার আগেই হাজার হাজার মানুষকে আশ্রয়কেন্দ্রে সরিয়ে নেওয়া হয়েছিল।', ['Thousands of people had been shifted to shelters before the storm arrived.', 'Thousands of people had been moved to shelters before the storm came.', 'Before the storm arrived, thousands of people had been shifted to shelters.', 'Thousands of people were moved to shelters before the storm arrived.'], 'tense.past_perfect', 'আগে ঘটা কাজ — had been + V3 (passive past perfect)।'),
      s('ফলে প্রাণহানির সংখ্যা অনেক কমানো সম্ভব হয়েছে।', ['As a result, it has been possible to reduce the loss of life greatly.', 'As a result, the loss of life has been reduced greatly.', 'As a result, the number of deaths has been greatly reduced.', 'As a result, it has been possible to greatly reduce the loss of life.'], 'it.adj_to', 'সম্ভব হয়েছে — it has been possible to + V1।'),
      s('সরকার ক্ষতিগ্রস্ত পরিবারগুলিকে ত্রাণ ও আর্থিক সাহায্য দিয়েছে।', ['The government has given relief and financial help to the affected families.', 'The government has provided relief and financial assistance to the affected families.', 'The government has given the affected families relief and financial help.', 'The government has provided the affected families with relief and financial assistance.'], 'tense.present_perfect.form', 'দিয়েছে — has given (present perfect)।'),
    ],
  },
  {
    id: 'P-X03', level: 'exam',
    title: { en: 'Women Empowerment', bn: 'নারীর ক্ষমতায়ন' }, topic: { en: 'Society', bn: 'সমাজ' },
    words: [w('ক্ষমতায়ন', 'empowerment'), w('স্বনির্ভর', 'self-reliant'), w('স্বনির্ভর গোষ্ঠী', 'self-help group'), w('ঋণ', 'loan'), w('সিদ্ধান্ত', 'decision')],
    sentences: [
      s('নারীর ক্ষমতায়ন ছাড়া একটি দেশের প্রকৃত উন্নতি সম্ভব নয়।', ['Real progress of a country is not possible without women empowerment.', 'Without the empowerment of women, a country cannot truly progress.', 'The real progress of a country is not possible without the empowerment of women.', 'Without women empowerment, real progress of a country is not possible.'], 'prep.to_from_with_by', 'ছাড়া — without।'),
      s('গ্রামের বহু মহিলা স্বনির্ভর গোষ্ঠীতে যোগ দিয়েছেন।', ['Many women in villages have joined self-help groups.', 'Many village women have joined self-help groups.', 'Many women of the villages have joined self-help groups.'], 'tense.present_perfect.form', 'যোগ দিয়েছেন — have joined; join-এর পরে to লাগে না।'),
      s('তারা ব্যাংক থেকে ঋণ নিয়ে ছোট ব্যবসা শুরু করেছেন।', ['They have taken loans from banks and started small businesses.', 'They have started small businesses with loans from banks.', 'Taking loans from banks, they have started small businesses.', 'They have taken loans from the bank and started small businesses.'], 'nonfinite.participle', 'নিয়ে ... করেছেন — taken ... and started, বা Taking ... দিয়ে শুরু।'),
      s('এর ফলে তারা আর্থিকভাবে স্বনির্ভর হয়ে উঠছেন।', ['As a result, they are becoming financially self-reliant.', 'As a result, they are becoming economically self-reliant.', 'As a result, they are becoming financially independent.'], 'tense.present_continuous.use', 'হয়ে উঠছেন — চলমান পরিবর্তন: are becoming।'),
      s('পরিবারের সিদ্ধান্ত নেওয়ার ক্ষেত্রেও এখন তাদের মতামতকে গুরুত্ব দেওয়া হয়।', ['Their opinion is now given importance in family decisions too.', 'Their opinions are now valued in family decisions as well.', 'Now their opinion is given importance in family decision-making too.', 'Their views are now given importance in family decisions too.'], 'voice.basics', 'গুরুত্ব দেওয়া হয় — is given importance (passive present)।'),
    ],
  },
  {
    id: 'P-X04', level: 'exam',
    title: { en: 'Rabindranath Tagore', bn: 'রবীন্দ্রনাথ ঠাকুর' }, topic: { en: 'History & culture', bn: 'ইতিহাস ও সংস্কৃতি' },
    words: [w('জন্মগ্রহণ করেন', 'was born'), w('প্রতিষ্ঠা করেন', 'founded'), w('পুরস্কার', 'prize'), w('সম্মান', 'honour'), w('জাতীয় সংগীত', 'national anthem')],
    sentences: [
      s('রবীন্দ্রনাথ ঠাকুর ১৮৬১ সালে কলকাতার জোড়াসাঁকোয় জন্মগ্রহণ করেন।', ['Rabindranath Tagore was born at Jorasanko in Kolkata in 1861.', 'Rabindranath Tagore was born in 1861 at Jorasanko in Kolkata.', 'Rabindranath Tagore was born in Jorasanko, Kolkata, in 1861.', 'Rabindranath Tagore was born in 1861 in Jorasanko, Kolkata.'], 'be.past_v3', 'জন্মগ্রহণ করেন — was born (সবসময় passive)।'),
      s('তিনি ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার লাভ করেন।', ['He won the Nobel Prize in Literature in 1913.', 'In 1913 he won the Nobel Prize in Literature.', 'He received the Nobel Prize for Literature in 1913.', 'He was awarded the Nobel Prize in Literature in 1913.'], 'prep.time_in_on_at', 'সাল — in 1913; অতীত — won / received।'),
      s('তিনিই ছিলেন প্রথম এশীয় যিনি এই সম্মান পান।', ['He was the first Asian to receive this honour.', 'He was the first Asian who received this honour.', 'He was the first Asian to get this honour.', 'He was the first Asian to win this honour.'], 'nonfinite.infinitive', 'the first ... এর পরে to + V1 সবচেয়ে ভালো।'),
      s('তিনি শান্তিনিকেতনে বিশ্বভারতী বিশ্ববিদ্যালয় প্রতিষ্ঠা করেন।', ['He founded Visva-Bharati University at Santiniketan.', 'He established Visva-Bharati University at Santiniketan.', 'He founded the Visva-Bharati University at Santiniketan.', 'He founded Visva-Bharati University in Santiniketan.'], 'tense.past_simple.positive', 'প্রতিষ্ঠা করেন — founded / established (past simple)।'),
      s('ভারত ও বাংলাদেশ দুই দেশের জাতীয় সংগীতই তাঁর রচনা।', ['The national anthems of both India and Bangladesh were written by him.', 'He wrote the national anthems of both India and Bangladesh.', 'Both India and Bangladesh have national anthems written by him.', 'The national anthems of India and Bangladesh were both written by him.'], 'conj.correlative', 'দুই দেশেরই — both ... and।'),
    ],
  },
  {
    id: 'P-X05', level: 'exam',
    title: { en: 'Road Safety', bn: 'পথ নিরাপত্তা' }, topic: { en: 'Police & public', bn: 'পুলিশ ও জনগণ' },
    words: [w('দুর্ঘটনা', 'accident'), w('হেলমেট', 'helmet'), w('ট্রাফিক আইন', 'traffic rules'), w('বেপরোয়া', 'reckless'), w('জরিমানা', 'fine'), w('সচেতন', 'aware')],
    sentences: [
      s('দেশে প্রতিদিন পথ দুর্ঘটনায় বহু মানুষের মৃত্যু হয়।', ['Many people die in road accidents in the country every day.', 'Every day many people die in road accidents in the country.', 'Many people are killed in road accidents in the country every day.', 'Every day many people are killed in road accidents in our country.'], 'tense.present_simple.use', 'প্রতিদিন — present simple; মৃত্যু হয় — die / are killed।'),
      s('এর প্রধান কারণ হল বেপরোয়া গাড়ি চালানো।', ['The main cause of this is reckless driving.', 'The main reason for this is reckless driving.', 'Its main cause is reckless driving.', 'The chief cause of this is reckless driving.'], 'nonfinite.gerund', 'গাড়ি চালানো — driving (gerund, noun হিসেবে)।'),
      s('অনেকে হেলমেট না পরে মোটরবাইক চালান।', ['Many people ride motorbikes without wearing helmets.', 'Many people ride motorbikes without wearing a helmet.', 'Many ride motorbikes without wearing helmets.', 'Many people ride motorcycles without wearing helmets.'], 'nonfinite.gerund', 'না পরে — without + V-ing।'),
      s('ট্রাফিক আইন ভাঙলে কঠোর জরিমানা করা হবে।', ['Those who break traffic rules will be fined heavily.', 'Breaking traffic rules will lead to heavy fines.', 'Anyone who breaks traffic rules will be heavily fined.', 'Anyone breaking traffic rules will be fined heavily.'], 'voice.tenses', 'করা হবে — will be fined (future passive)।'),
      s('সবাই সচেতন হলে দুর্ঘটনার সংখ্যা অনেক কমবে।', ['If everyone is aware, the number of accidents will fall greatly.', 'If everyone becomes aware, the number of accidents will come down a lot.', 'If everyone becomes aware, the number of accidents will decrease greatly.', 'If all of us are aware, there will be far fewer accidents.'], 'tense.no_will_after_if', 'if-অংশে will নয় — If everyone is / becomes ...।'),
    ],
  },
  {
    id: 'P-X06', level: 'exam',
    title: { en: 'Digital India', bn: 'ডিজিটাল ভারত' }, topic: { en: 'Science & technology', bn: 'বিজ্ঞান ও প্রযুক্তি' },
    words: [w('অনলাইনে', 'online'), w('পরিষেবা', 'service'), w('প্রত্যন্ত', 'remote'), w('প্রতারণা', 'fraud'), w('গোপন নম্বর', 'PIN'), w('বিদ্যুতের বিল', 'electricity bill')],
    sentences: [
      s('বর্তমানে অধিকাংশ সরকারি পরিষেবা অনলাইনে পাওয়া যায়।', ['At present most government services are available online.', 'Nowadays most government services are available online.', 'Most government services are now available online.', 'At present, most government services can be obtained online.'], 'prep.adjective', 'পাওয়া যায় — are available।'),
      s('মানুষ ঘরে বসেই বিদ্যুতের বিল দিতে পারেন।', ['People can pay their electricity bills from home.', 'People can pay electricity bills sitting at home.', 'People can pay their electricity bills while sitting at home.', 'People can pay electricity bills from their homes.'], 'modal.ability', 'দিতে পারেন — can + V1।'),
      s('তবে প্রত্যন্ত গ্রামে এখনও ইন্টারনেট পরিষেবা দুর্বল।', ['However, internet service is still weak in remote villages.', 'However, the internet service is still poor in remote villages.', 'But internet service is still weak in remote villages.', 'However, in remote villages the internet service is still weak.'], 'adv.manner_place_time', 'এখনও — still, be-এর পরে বসে।'),
      s('সাইবার প্রতারণার ঘটনাও দিন দিন বাড়ছে।', ['Cases of cyber fraud are also increasing day by day.', 'Incidents of cyber fraud are also rising day by day.', 'Cyber fraud cases are also increasing day by day.', 'Cases of cyber fraud are also on the rise day by day.'], 'tense.present_continuous.use', 'বাড়ছে — are increasing; দিন দিন — day by day।'),
      s('কাউকে কখনও আপনার ব্যাংকের গোপন নম্বর বলবেন না।', ['Never tell anyone your bank PIN.', 'Never tell your secret bank number to anyone.', 'Never share your bank PIN with anyone.', 'Do not ever tell anyone your bank PIN.'], 'voice.imperative', 'আদেশ/উপদেশ — Never + V1 দিয়ে শুরু।'),
    ],
  },
  {
    id: 'P-X07', level: 'exam',
    title: { en: 'The Sundarbans', bn: 'সুন্দরবন' }, topic: { en: 'Geography & environment', bn: 'ভূগোল ও পরিবেশ' },
    words: [w('ম্যানগ্রোভ', 'mangrove'), w('বদ্বীপ', 'delta'), w('বিপন্ন', 'endangered'), w('জলস্তর', 'sea level'), w('কর্তব্য', 'duty'), w('রক্ষা করা', 'protect')],
    sentences: [
      s('সুন্দরবন পৃথিবীর বৃহত্তম ম্যানগ্রোভ অরণ্য।', ['The Sundarbans is the largest mangrove forest in the world.', "The Sundarbans is the world's largest mangrove forest.", 'The Sundarbans are the largest mangrove forest in the world.'], 'degree.forms', 'বৃহত্তম — the largest (superlative, the লাগে)।'),
      s('এটি গঙ্গা ও ব্রহ্মপুত্রের বদ্বীপ অঞ্চলে অবস্থিত।', ['It is situated in the delta of the Ganga and the Brahmaputra.', 'It is located in the delta region of the Ganges and the Brahmaputra.', 'It lies in the delta of the Ganga and the Brahmaputra.', 'It is situated in the delta region of the Ganga and the Brahmaputra.'], 'article.proper_nouns', 'নদীর নামের আগে the — the Ganga, the Brahmaputra।'),
      s('বিপন্ন রয়েল বেঙ্গল টাইগার এখানে বাস করে।', ['The endangered Royal Bengal Tiger lives here.', 'Endangered Royal Bengal Tigers live here.', 'The endangered Royal Bengal Tiger is found here.'], 'tense.present_simple.third_person_s', 'The tiger একবচন — lives।'),
      s('সমুদ্রের জলস্তর বাড়ার ফলে বহু দ্বীপ ডুবে যাচ্ছে।', ['Many islands are going under water because of the rising sea level.', 'Due to the rise in sea level, many islands are sinking.', 'Many islands are sinking because of the rising sea level.', 'As the sea level is rising, many islands are going under water.'], 'conj.vs_preposition', 'ফলে — because of / due to + noun; because / as + clause।'),
      s('এই অরণ্যকে রক্ষা করা আমাদের সকলের কর্তব্য।', ['It is the duty of all of us to protect this forest.', 'It is our duty to protect this forest.', 'Protecting this forest is the duty of all of us.', 'It is the duty of us all to protect this forest.'], 'it.adj_to', 'It is ... to + V1, বা gerund (Protecting) দিয়ে শুরু।'),
    ],
  },
  {
    id: 'P-X08', level: 'exam',
    title: { en: 'A Theft Complaint', bn: 'চুরির অভিযোগ' }, topic: { en: 'Police report', bn: 'পুলিশ রিপোর্ট' },
    words: [w('অভিযোগ দায়ের করা', 'lodge a complaint'), w('থানা', 'police station'), w('তালা', 'lock'), w('গয়না', 'jewellery'), w('আলমারি', 'almirah'), w('তদন্ত', 'investigation')],
    sentences: [
      s('গতকাল রাতে রামপুর গ্রামের একটি বাড়িতে চুরি হয়েছে।', ['A theft took place in a house in Rampur village last night.', 'Last night a theft took place in a house in Rampur village.', 'A house in Rampur village was burgled last night.', 'Last night a house in Rampur village was burgled.'], 'tense.present_perfect_vs_past', 'গতকাল রাতে — অতীতের নির্দিষ্ট সময়, তাই past simple (took place), has happened নয়।'),
      s('বাড়ির মালিক তখন পরিবার নিয়ে আত্মীয়ের বাড়িতে ছিলেন।', ["The owner of the house was then at a relative's house with his family.", "At that time the owner was at a relative's house with his family.", "The house owner was at a relative's house with his family at that time.", "The owner of the house was at a relative's house with his family at that time."], 'be.past_main', 'ছিলেন — was (একবচন past)।'),
      s('চোরেরা দরজার তালা ভেঙে ঘরে ঢুকেছিল।', ['The thieves had entered the house by breaking the lock of the door.', 'The thieves broke the lock of the door and entered the house.', 'The thieves entered the house by breaking the door lock.', 'Breaking the lock of the door, the thieves entered the house.'], 'prep.by_with_about', 'ভেঙে — by + V-ing (উপায়), বা broke ... and entered।'),
      s('আলমারি থেকে নগদ টাকা ও সোনার গয়না চুরি গেছে।', ['Cash and gold jewellery have been stolen from the almirah.', 'Cash and gold jewellery were stolen from the almirah.', 'Cash and gold ornaments were stolen from the cupboard.', 'Cash and gold jewellery have been stolen from the cupboard.'], 'voice.tenses', 'চুরি গেছে — were / have been stolen (passive)।'),
      s('থানায় অভিযোগ দায়ের করার পর পুলিশ তদন্ত শুরু করেছে।', ['After a complaint was lodged at the police station, the police started an investigation.', 'After a complaint was filed at the police station, the police have started an investigation.', 'The police have started an investigation after a complaint was lodged at the police station.', 'After the complaint was lodged at the police station, the police began an investigation.'], 'sva.plural_looking', 'police সবসময় বহুবচন — the police have / started।'),
    ],
  },
  {
    id: 'P-X09', level: 'exam',
    title: { en: 'Education for All', bn: 'সবার জন্য শিক্ষা' }, topic: { en: 'Education', bn: 'শিক্ষা' },
    words: [w('শিক্ষার অধিকার আইন', 'Right to Education Act'), w('কার্যকর হওয়া', 'come into force'), w('বাধ্যতামূলক', 'compulsory'), w('মিড-ডে মিল', 'mid-day meal'), w('দারিদ্র্য', 'poverty'), w('লক্ষ্য', 'goal')],
    sentences: [
      s('শিক্ষার অধিকার আইন ২০১০ সালে কার্যকর হয়।', ['The Right to Education Act came into force in 2010.', 'The Right to Education Act came into effect in 2010.', 'In 2010 the Right to Education Act came into force.', 'The Right to Education Act was implemented in 2010.'], 'prep.time_in_on_at', 'সাল — in 2010; কার্যকর হয় (অতীত) — came into force।'),
      s('এই আইন অনুযায়ী ছয় থেকে চোদ্দো বছরের শিশুদের শিক্ষা বিনামূল্যে ও বাধ্যতামূলক।', ['According to this Act, education is free and compulsory for children from six to fourteen years.', 'Under this Act, education is free and compulsory for children aged six to fourteen.', 'According to this Act, education is free and compulsory for children between six and fourteen years of age.', 'Under this law, education is free and compulsory for children from six to fourteen years of age.'], 'noun.countable_uncountable', 'education uncountable — a বসে না; is।'),
      s('মিড-ডে মিল চালু হওয়ার পর স্কুলে ছাত্রছাত্রীর সংখ্যা বেড়েছে।', ['The number of students in schools has increased since the mid-day meal was introduced.', 'After the introduction of the mid-day meal, the number of students in schools has increased.', 'Since the mid-day meal was introduced, the number of students in schools has gone up.', 'The number of students in schools has increased after the mid-day meal was introduced.'], 'sva.indefinite_collective', 'The number of ... — একবচন: has increased।'),
      s('তবুও দারিদ্র্যের কারণে অনেক শিশু মাঝপথে পড়া ছেড়ে দেয়।', ['Still, many children drop out of school midway because of poverty.', 'Yet many children leave their studies midway due to poverty.', 'Even so, many children give up their studies midway because of poverty.', 'Still, many children leave school midway because of poverty.'], 'conj.vs_preposition', 'কারণে + noun — because of / due to।'),
      s('প্রত্যেক শিশুকে বিদ্যালয়ে ফিরিয়ে আনাই আমাদের প্রধান লক্ষ্য হওয়া উচিত।', ['Bringing every child back to school should be our main goal.', 'Our main aim should be to bring every child back to school.', 'Our main goal should be to bring every child back to school.', 'Bringing every child back to school should be our main aim.'], 'modal.should', 'হওয়া উচিত — should be।'),
    ],
  },
  {
    id: 'P-X10', level: 'exam',
    title: { en: 'Water Crisis', bn: 'জলসংকট' }, topic: { en: 'Environment', bn: 'পরিবেশ' },
    words: [w('ভূগর্ভস্থ জল', 'groundwater'), w('দশক', 'decade'), w('অপচয় করা', 'waste'), w('বৃষ্টির জল', 'rainwater'), w('সংরক্ষণ করা', 'conserve'), w('প্রজন্ম', 'generation')],
    sentences: [
      s('গত কয়েক দশকে ভূগর্ভস্থ জলের স্তর দ্রুত নেমে গেছে।', ['The groundwater level has fallen rapidly in the last few decades.', 'In the last few decades, the groundwater level has gone down rapidly.', 'The water table has dropped rapidly over the last few decades.', 'Over the last few decades, the groundwater level has fallen rapidly.'], 'tense.present_perfect.adverbs', 'গত কয়েক দশকে — in/over the last ... → present perfect (has fallen)।'),
      s('রাজ্যের বহু জেলায় পানীয় জলে আর্সেনিক পাওয়া গেছে।', ['Arsenic has been found in drinking water in many districts of the state.', 'Arsenic has been found in the drinking water of many districts of the state.', 'In many districts of the state, arsenic has been found in drinking water.'], 'voice.tenses', 'পাওয়া গেছে — has been found (passive)।'),
      s('আমরা প্রতিদিন অকারণে প্রচুর জল অপচয় করি।', ['We waste a lot of water unnecessarily every day.', 'Every day we waste a lot of water needlessly.', 'We waste plenty of water unnecessarily every day.', 'Every day we waste a lot of water unnecessarily.'], 'noun.countable_uncountable', 'water uncountable — a lot of / much, many নয়।'),
      s('বৃষ্টির জল ধরে রাখলে এই সংকট অনেকটা কমানো যায়।', ['This crisis can be reduced to a great extent if rainwater is stored.', 'If we store rainwater, this crisis can be reduced a lot.', 'By harvesting rainwater, we can reduce this crisis to a large extent.', 'If rainwater is harvested, this crisis can be reduced to a great extent.'], 'voice.modals', 'কমানো যায় — can be reduced (modal passive)।'),
      s('জল সংরক্ষণ না করলে ভবিষ্যৎ প্রজন্মকে চরম মূল্য দিতে হবে।', ['If we do not conserve water, future generations will have to pay a heavy price.', 'Unless we conserve water, future generations will have to pay a heavy price.', 'If water is not conserved, future generations will have to pay a heavy price.', 'If we fail to conserve water, future generations will have to pay a terrible price.'], 'have.have_to', 'দিতে হবে — will have to + V1।'),
    ],
  },
  {
    id: 'P-X11', level: 'exam',
    title: { en: 'Swami Vivekananda', bn: 'স্বামী বিবেকানন্দ' }, topic: { en: 'History & culture', bn: 'ইতিহাস ও সংস্কৃতি' },
    words: [w('বক্তৃতা', 'speech'), w('ধর্মমহাসভা', 'Parliament of Religions'), w('মুগ্ধ', 'impressed'), w('যুবসমাজ', 'youth'), w('আত্মবিশ্বাসী', 'self-confident'), w('পালিত হয়', 'is observed')],
    sentences: [
      s('স্বামী বিবেকানন্দের প্রকৃত নাম ছিল নরেন্দ্রনাথ দত্ত।', ["Swami Vivekananda's real name was Narendranath Datta.", 'The real name of Swami Vivekananda was Narendranath Datta.', "Swami Vivekananda's original name was Narendranath Datta."], 'noun.possessive', "বিবেকানন্দের — Vivekananda's / of Swami Vivekananda।"),
      s('১৮৯৩ সালে শিকাগোর ধর্মমহাসভায় তিনি এক বিখ্যাত বক্তৃতা দেন।', ['In 1893 he delivered a famous speech at the Parliament of Religions in Chicago.', 'He gave a famous speech at the Parliament of Religions in Chicago in 1893.', 'In 1893 he gave a famous speech at the Parliament of Religions in Chicago.', 'He delivered a famous speech at the Chicago Parliament of Religions in 1893.'], 'tense.past_simple.positive', 'দেন (অতীত ঘটনা) — delivered / gave।'),
      s('তাঁর বক্তৃতা শুনে সারা বিশ্ব মুগ্ধ হয়েছিল।', ['The whole world was impressed by his speech.', 'Hearing his speech, the whole world was charmed.', 'The whole world was fascinated by his speech.', 'The entire world was impressed by his speech.'], 'prep.by_with_about', 'মুগ্ধ হয়েছিল — was impressed by।'),
      s('তিনি যুবসমাজকে আত্মবিশ্বাসী হতে শিখিয়েছিলেন।', ['He taught the youth to be self-confident.', 'He taught young people to be self-confident.', 'He taught the youth to be confident in themselves.', 'He had taught the youth to be self-confident.'], 'nonfinite.verb_patterns', 'শিখিয়েছিলেন — teach + কাউকে + to + V1।'),
      s('তাঁর জন্মদিন ১২ জানুয়ারি জাতীয় যুব দিবস হিসেবে পালিত হয়।', ['His birthday, 12 January, is observed as National Youth Day.', 'His birthday on 12 January is celebrated as National Youth Day.', 'His birthday, 12th January, is celebrated as National Youth Day.', 'His birthday on 12 January is observed as National Youth Day.'], 'voice.basics', 'পালিত হয় — is observed / is celebrated (passive)।'),
    ],
  },
  {
    id: 'P-X12', level: 'exam',
    title: { en: 'A Health Camp Report', bn: 'স্বাস্থ্য শিবিরের প্রতিবেদন' }, topic: { en: 'Report writing', bn: 'প্রতিবেদন লেখা' },
    words: [w('স্বাস্থ্য শিবির', 'health camp'), w('আয়োজন করা', 'organise'), w('বিনামূল্যে', 'free of cost'), w('চিকিৎসক', 'doctor'), w('রক্তদান', 'blood donation'), w('উদ্যোগ', 'initiative')],
    sentences: [
      s('গত রবিবার স্থানীয় ক্লাবের উদ্যোগে একটি স্বাস্থ্য শিবিরের আয়োজন করা হয়েছিল।', ['Last Sunday a health camp was organised by the local club.', 'A health camp was organised by the local club last Sunday.', 'Last Sunday the local club organised a health camp.', 'The local club organised a health camp last Sunday.'], 'voice.tenses', 'আয়োজন করা হয়েছিল — was organised; গত রবিবার — past simple।'),
      s('জেলা হাসপাতালের পাঁচজন চিকিৎসক রোগীদের পরীক্ষা করেন।', ['Five doctors from the district hospital examined the patients.', 'Five doctors of the district hospital examined the patients.', 'The patients were examined by five doctors from the district hospital.', 'Five doctors from the district hospital checked the patients.'], 'tense.past_simple.positive', 'অতীত ঘটনার বিবরণ — examined (past simple)।'),
      s('প্রায় তিনশো জন মানুষ বিনামূল্যে চিকিৎসা ও ওষুধ পান।', ['About three hundred people received free treatment and medicines.', 'Nearly three hundred people got free treatment and medicines.', 'About three hundred people received treatment and medicines free of cost.', 'Around three hundred people received free treatment and medicine.'], 'noun.countable_uncountable', 'treatment uncountable; medicines গোনা যায়।'),
      s('শিবিরে রক্তদানেরও ব্যবস্থা ছিল।', ['There was also an arrangement for blood donation at the camp.', 'There was also a blood donation arrangement at the camp.', 'Blood donation was also arranged at the camp.', 'There was also a provision for blood donation at the camp.'], 'there.is_are', 'ব্যবস্থা ছিল — there was (একবচন)।'),
      s('এলাকার মানুষ এই উদ্যোগের ভূয়সী প্রশংসা করেছেন।', ['The people of the area have highly praised this initiative.', 'The local people have praised this initiative highly.', 'People of the locality have highly praised this effort.', 'The local people have greatly praised this initiative.'], 'tense.present_perfect.form', 'প্রশংসা করেছেন — have praised; praise-এর পরে for/about লাগে না।'),
    ],
  },
];

module.exports = { PARAGRAPHS };
