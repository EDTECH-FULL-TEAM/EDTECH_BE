'use strict';

/**
 * Writing stages 1 and 2: short sentences (stage 1) and joining two sentences (stage 2). Checked WITHOUT AI: the
 * student's answer is matched against `accept`; `accept[0]` is the model answer. All content is original.
 */

const w = (bn, en) => ({ bn, en });
const p = (bn, accept, concept, hint_bn) => ({ bn, hint_bn, concept, accept });
const j = (en, bn, connector, accept, concept, hint_bn) => ({ en, bn, connector, hint_bn, concept, accept });

/** Expands "{A|The} shop" into every variant, so that no correct wording is left out. An empty choice is allowed. */
const expand = (t) => {
  const m = t.match(/\{([^{}]*)\}/);
  if (!m) return [t];
  return m[1].split('|').flatMap((c) => expand(t.slice(0, m.index) + c + t.slice(m.index + m[0].length)));
};
const v = (...templates) => [...new Set(templates.flatMap(expand).map((t) => {
  const x = t.replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim();
  return x.charAt(0).toUpperCase() + x.slice(1);
}))];

const SENTENCE_TASKS = [
  // ====================================================================================== Stage 1: short sentences
  {
    id: 'W1-01', stage: 1, title: { en: 'A Fire in a Shop', bn: 'দোকানে আগুন' }, topic: { en: 'Fire', bn: 'অগ্নিকাণ্ড' }, minutes: 5,
    situation_bn: 'কাল বাজারের একটা দোকানে আগুন লেগেছিল। তুমি সেটা দেখেছ। ছোট ছোট বাক্যে ঘটনাটা ইংরেজিতে লেখো।',
    words: [w('দোকান', 'shop'), w('পুরোনো', 'old'), w('আগুন লাগা', 'catch fire'), w('লোকেরা', 'people'), w('আনা', 'bring (brought)'), w('দমকল', 'fire brigade'), w('তাড়াতাড়ি', 'quickly')],
    pattern_bn: 'কর্তা (কে) + ক্রিয়া (কী করল) + বাকি কথা। "ছিল" হলে was / were। যেমন: ঘরটা ছোট ছিল — The room was small.',
    prompts: [
      p('দোকানটা খুব পুরোনো ছিল।', v('The shop was very old.', 'The shop was {really|extremely} old.', 'That shop was very old.', 'It was a very old shop.'), 'be.past_main', '"ছিল" — was।'),
      p('দোকানে আগুন লেগেছিল।', v('The shop {caught|had caught} fire.', 'The shop was on fire.', 'There was a fire {in|at} {the|a} shop.', '{A fire|Fire} {broke out|had broken out|started} {in|at} {the|a} shop.'), 'tense.past_simple.positive', 'আগুন লাগা — catch fire; অতীতে caught।'),
      p('লোকেরা জল আনল।', v('{|The |Some |Local |The local }people {brought|fetched} {|some }water.', '{|The |Some |Local |The local }people {brought|fetched} the water.'), 'verb.irregular_forms', 'bring-এর অতীত brought।'),
      p('দমকল তাড়াতাড়ি এল।', v('{The|A} fire brigade {came|arrived} {quickly|fast|soon}.', '{The|A} fire brigade quickly {came|arrived}.', '{Quickly|Soon}, the fire brigade {came|arrived}.', '{The fire engine|A fire engine|The firemen|Firemen|The fire fighters|Firefighters|The firefighters} {came|arrived} {quickly|fast|soon}.', '{The|A} fire brigade {came|arrived} very {quickly|fast|soon}.'), 'pattern.sv_adverb', 'কীভাবে এল — quickly, ক্রিয়ার পরে।'),
    ],
  },
  {
    id: 'W1-02', stage: 1, title: { en: 'A Lost Bag', bn: 'হারানো ব্যাগ' }, topic: { en: 'Lost and found', bn: 'হারানো জিনিস' }, minutes: 5,
    situation_bn: 'বাস স্ট্যান্ডে গিয়ে তোমার ব্যাগ হারিয়ে গেল। একজন পুলিশ তোমাকে সাহায্য করলেন। ঘটনাটা ইংরেজিতে লেখো।',
    words: [w('ব্যাগ', 'bag'), w('লাল', 'red'), w('বাস স্ট্যান্ড', 'bus stand'), w('হারানো', 'lose (lost)'), w('পুলিশ (একজন)', 'policeman'), w('সাহায্য করা', 'help')],
    pattern_bn: 'কর্তা + ক্রিয়া + কর্ম। অতীতের কথা, তাই ক্রিয়ার অতীত রূপ। যেমন: আমি একটা কলম কিনলাম — I bought a pen.',
    prompts: [
      p('আমার ব্যাগটা লাল ছিল।', v('My bag was red.', 'My bag was red {in colour|in color}.', 'The colour of my bag was red.', 'The color of my bag was red.', 'My bag was a red one.', 'Mine was a red bag.'), 'be.past_main', '"ছিল" — was।'),
      p('আমি বাস স্ট্যান্ডে গিয়েছিলাম।', v('I {went|had gone} to {the|a} {bus stand|bus stop|bus station}.'), 'prep.to_from_with_by', 'কোথাও যাওয়া — go to; go-এর অতীত went।'),
      p('আমি ব্যাগটা হারিয়ে ফেললাম।', v('I lost {the|my} bag.', 'I {have|had} lost {the|my} bag.'), 'svo.order', 'কর্তা + lost + কর্ম।'),
      p('একজন পুলিশ আমাকে সাহায্য করলেন।', v('{A|One} {policeman|police officer|police constable|constable|policewoman} helped me.', 'A cop helped me.'), 'article.a_an_sound', '"একজন" — a; পুলিশ লোকটি policeman।'),
    ],
  },
  {
    id: 'W1-03', stage: 1, title: { en: 'A School Programme', bn: 'স্কুলের অনুষ্ঠান' }, topic: { en: 'School', bn: 'স্কুল' }, minutes: 5,
    situation_bn: 'আজ স্কুলে একটা অনুষ্ঠান। সবাই আনন্দে আছে। কয়েকটা ছোট বাক্যে সেটা ইংরেজিতে লেখো।',
    words: [w('ছাত্ররা', 'students'), w('খুশি', 'happy'), w('প্রধান শিক্ষক', 'headmaster'), w('দয়ালু', 'kind'), w('গান গাওয়া', 'sing (sang) a song'), w('হাততালি দেওয়া', 'clap (clapped)')],
    pattern_bn: 'এখনকার কথা: কর্তা + am / is / are + শব্দ। আগের কথা: কর্তা + ক্রিয়ার অতীত রূপ। যেমন: আমি ক্লান্ত — I am tired.',
    prompts: [
      p('ছাত্ররা খুব খুশি।', v('{The |}students are {very|really|so|extremely} {happy|glad}.', '{The |}pupils are very happy.'), 'be.present_main', 'ছাত্ররা অনেকজন — are।'),
      p('প্রধান শিক্ষক একজন দয়ালু মানুষ।', v('{The|Our} {headmaster|head master|head teacher|headteacher|principal} is a {kind|kind-hearted} {man|person}.', '{The|Our} headmistress is a {kind|kind-hearted} {woman|lady|person}.', 'The {headmaster|head master|principal} is a kind human being.'), 'article.a_an_sound', '"একজন" — a।'),
      p('মেয়েরা একটা গান গাইল।', v('{The |}girls sang {a|one} song.'), 'svo.order', 'কর্তা + sang + a song।'),
      p('আমরা হাততালি দিলাম।', v('We clapped.', 'We clapped {our hands|loudly|for them}.', 'We gave them {a round of applause|a big hand}.', 'We applauded{| them}.'), 'pattern.sv', 'হাততালি দেওয়া — clap; অতীতে clapped।'),
    ],
  },
  {
    id: 'W1-04', stage: 1, title: { en: 'Rain and a Flooded Road', bn: 'বৃষ্টি আর জলে ডোবা রাস্তা' }, topic: { en: 'Rain', bn: 'বৃষ্টি' }, minutes: 5,
    situation_bn: 'কাল খুব বৃষ্টি হয়ে রাস্তায় জল জমে গিয়েছিল। ঘটনাটা ইংরেজিতে লেখো।',
    words: [w('বৃষ্টি হওয়া', 'rain'), w('খুব জোরে', 'heavily'), w('রাস্তা', 'road'), w('জলে ভর্তি', 'full of water'), w('থেমে যাওয়া', 'stop (stopped)'), w('হেঁটে যাওয়া', 'walk')],
    pattern_bn: 'বৃষ্টি, গরম, ঠান্ডার কথায় কর্তা It। যেমন: আজ খুব গরম — It is very hot today.',
    prompts: [
      p('কাল খুব বৃষ্টি হয়েছিল।', v('It rained {heavily|a lot|very heavily|very much|hard} yesterday.', 'Yesterday{|,} it rained {heavily|a lot|very heavily|very much|hard}.', 'There was {heavy|very heavy|a lot of} rain yesterday.', 'Yesterday there was {heavy|very heavy|a lot of} rain.', 'It was raining {heavily|very heavily|hard} yesterday.', 'It was a very rainy day yesterday.', 'Yesterday was a very rainy day.'), 'it.empty_subject', 'It + rained + কতটা + yesterday।'),
      p('রাস্তাটা জলে ভর্তি ছিল।', v('The {road|street} was full of water.', 'The {road|street} was {filled with water|flooded|waterlogged|water-logged|under water|underwater}.', 'The {road|street} was filled up with water.'), 'be.past_main', '"ছিল" — was; ভর্তি — full of।'),
      p('বাসগুলো থেমে গেল।', v('{The |}buses stopped.', '{The |}buses {stopped running|came to a stop|came to a halt|halted}.', 'All the buses stopped.'), 'pattern.sv', 'stop-এর অতীত stopped।'),
      p('আমরা হেঁটে বাড়ি গেলাম।', v('We walked {|back }home.', 'We went {|back }home {on foot|walking}.', 'We walked {|back }to our {home|house}.', 'We went to our {home|house} on foot.', 'We returned home {on foot|walking}.', 'On foot{|,} we went home.'), 'prep.no_preposition', 'home-এর আগে to বসে না।'),
    ],
  },

  // ====================================================================================== Stage 2: joining two sentences
  {
    id: 'W2-01', stage: 2, title: { en: 'Join with and, but, so', bn: 'and, but, so দিয়ে জোড়া' }, topic: { en: 'Joining sentences', bn: 'বাক্য জোড়া' }, minutes: 7,
    situation_bn: 'রিপোর্টে ছোট ছোট বাক্য পরপর লিখলে কাটা কাটা লাগে। দুটো করে বাক্য জুড়ে একটা করো।',
    words: [w('ঘটনাস্থল', 'spot'), w('তদন্ত', 'inquiry'), w('চেষ্টা করা', 'try'), w('পিছলে যাওয়া', 'skid'), w('আহত', 'injured'), w('নিরাপদ', 'safe')],
    pattern_bn: 'and = এবং, but = কিন্তু, so = তাই। যেমন: I was tired. I slept. — I was tired, so I slept.',
    prompts: [
      j('The police reached the spot. They began an inquiry.', 'পুলিশ ঘটনাস্থলে পৌঁছাল এবং তদন্ত শুরু করল।', 'and', v('The police reached the spot and {|they }{began|started} {an|the} {inquiry|enquiry|investigation}.', 'The police {arrived at|came to} the spot and {|they }{began|started} an {inquiry|enquiry|investigation}.', 'Police reached the spot and {|they }{began|started} an {inquiry|enquiry}.', 'The police reached the spot and {|they }{began|started} {investigating|to investigate|the investigation|their investigation}.', '{The police|Police} arrived at the spot and {began|started} {investigating|the investigation}.'), 'conj.coordinating', 'একই কর্তা হলে দ্বিতীয় They বাদ দেওয়া যায়।'),
      j('The shopkeeper tried to stop the fire. He could not do it.', 'দোকানদার আগুন থামানোর চেষ্টা করলেন, কিন্তু পারলেন না।', 'but', v('The shopkeeper tried to stop the fire{|,} but {he |}{could not|couldn\'t}{| do it| do so}.', 'The shopkeeper tried to stop the fire{|,} but {he |}{could not stop it|couldn\'t stop it|failed|was not able to|was unable to|was not able to do it|was unable to do so}.'), 'conj.coordinating', '"কিন্তু" — but।'),
      j('The road was wet. The bus skidded.', 'রাস্তা ভেজা ছিল, তাই বাসটা পিছলে গেল।', 'so', v('The road was wet{|,} {so|and so|and} the bus skidded.', 'The road was wet{|;} {therefore|hence}{|,} the bus skidded.'), 'conj.coordinating', 'কারণটা আগে, তারপর so + ফল।'),
      j('Two men were injured. They were taken to hospital.', 'দুজন লোক আহত হলেন এবং তাঁদের হাসপাতালে নিয়ে যাওয়া হল।', 'and', v('Two men were injured and {|they were |were }taken to {|the |a }hospital.', '{2|Two} {men|people|persons} were injured and {|they were |were }{taken|sent|rushed} to {|the |a }hospital.'), 'join.conjunctions', 'and দিয়ে জোড়ো; They were আবার না লিখলেও চলে।'),
      j('The bag was old. The money inside was safe.', 'ব্যাগটা পুরোনো ছিল, কিন্তু ভিতরের টাকা নিরাপদ ছিল।', 'but', v('The bag was old{|,} but the money {inside|in it|inside it|inside the bag} was safe.', 'The bag was old{|,} {yet|but still} the money {inside|inside it} was safe.'), 'conj.coordinating', 'দুটো উল্টো ধরনের কথা — but।'),
    ],
  },
  {
    id: 'W2-02', stage: 2, title: { en: 'Join with because, although, when', bn: 'because, although, when দিয়ে জোড়া' }, topic: { en: 'Reason and time', bn: 'কারণ ও সময়' }, minutes: 8,
    situation_bn: 'কেন হল, তবুও কী হল, কখন হল — রিপোর্টে এই কথাগুলো লাগে। দুটো করে বাক্য জুড়ে একটা করো।',
    words: [w('জ্বর', 'fever'), w('ঘণ্টা বাজা', 'bell rings (rang)'), w('বন্ধ', 'closed'), w('জলে ডোবা', 'flooded'), w('গরিব', 'poor'), w('সৎ', 'honest')],
    pattern_bn: 'because = কারণ, although = যদিও (এর সঙ্গে but বসে না), when = যখন। যেমন: Although he was ill, he came.',
    prompts: [
      j('I could not go to school. I had a fever.', 'আমার জ্বর ছিল বলে আমি স্কুলে যেতে পারিনি।', 'because', v('I {could not|couldn\'t} go to {|the }school {because|as|since} I {had|was having} {a |}fever.', '{Because|As|Since} I {had|was having} {a |}fever{|,} I {could not|couldn\'t} go to {|the }school.', 'I had {a |}fever{|,} so I {could not|couldn\'t} go to {|the }school.', 'I {could not|couldn\'t} go to {|the }school {because|as|since} I was suffering from {|a }fever.'), 'conj.subordinating', 'because-এর পরে কারণটা।'),
      j('It was raining. He went to the office.', 'যদিও বৃষ্টি হচ্ছিল, সে অফিসে গেল।', 'although', v('{Although|Though|Even though} it was raining{|,} he {|still }went to {the |}office.', 'He went to {the |}office {although|though|even though} it was raining.'), 'complex.adverb_clause', 'although লিখলে আর but লিখবে না।'),
      j('The bell rang. The children ran out.', 'যখন ঘণ্টা বাজল, বাচ্চারা দৌড়ে বেরিয়ে গেল।', 'when', v('When the bell rang{|,} {the |}children ran out{|side}.', '{The c|C}hildren ran out{|side} when the bell rang.', '{As soon as|As} the bell rang{|,} the children ran out{|side}.', 'The children ran out{|side} as soon as the bell rang.'), 'tense.when_while', 'When + প্রথম ঘটনা, তারপর কী হল।'),
      j('The school was closed. The road was flooded.', 'রাস্তা জলে ডুবে ছিল বলে স্কুল বন্ধ ছিল।', 'because', v('The school was closed {because|as|since} the road was flooded.', '{Because|As|Since} the road was flooded{|,} the school was closed.', 'The road was flooded{|,} so the school was closed.'), 'conj.subordinating', 'কোনটা কারণ, আগে ভাবো।'),
      j('He is poor. He is honest.', 'যদিও সে গরিব, তবুও সে সৎ।', 'although', v('{Although|Though|Even though} he is poor{|,} he is {|still }honest.', 'He is honest {although|though|even though} he is poor.', 'He is {|still }honest {although|though|even though} he is poor.', 'Poor {though|as} he is{|,} he is honest.'), 'complex.adverb_clause', '"তবুও"-র জন্য but লাগে না।'),
    ],
  },
  {
    id: 'W2-03', stage: 2, title: { en: 'Join with who, which', bn: 'who, which দিয়ে জোড়া' }, topic: { en: 'Describing people and things', bn: 'মানুষ ও জিনিসের বর্ণনা' }, minutes: 8,
    situation_bn: 'কোন লোক, কোন জিনিস — সেটা এক বাক্যেই বলা যায়। দুটো করে বাক্য জুড়ে একটা করো।',
    words: [w('বিক্রি করা', 'sell'), w('হারানো', 'lose (lost)'), w('পুরস্কার', 'prize'), w('পার হওয়া', 'cross'), w('গভীর', 'deep'), w('নার্স', 'nurse')],
    pattern_bn: 'মানুষের জন্য who, জিনিসের জন্য which; যার কথা, ঠিক তার পরেই বসাও। যেমন: I know a girl who sings well.',
    prompts: [
      j('I saw a man. He was selling fish.', 'আমি একজন লোককে দেখলাম যে মাছ বিক্রি করছিল।', 'who', v('I saw a man {who|that} was selling fish.', 'I saw a man selling fish.', 'I saw a man who was selling some fish.', 'I saw a man selling some fish.'), 'join.who_which', 'He-র জায়গায় who।'),
      j('This is the bag. I lost it yesterday.', 'এটাই সেই ব্যাগ যেটা আমি কাল হারিয়েছিলাম।', 'which', v('This is the bag {which|that|} I {lost|had lost} yesterday.', 'This is the very bag {which|that|} I {lost|had lost} yesterday.'), 'complex.relative_clause', 'it-এর জায়গায় which; it আর লিখবে না।'),
      j('The boy is my brother. He won the prize.', 'যে ছেলেটি পুরস্কার জিতেছে, সে আমার ভাই।', 'who', v('The boy {who|that} {won|has won|had won} the prize is my brother.'), 'join.who_which', 'who-অংশটা The boy-এর ঠিক পরে।'),
      j('We crossed a river. It was very deep.', 'আমরা একটা নদী পার হলাম যেটা খুব গভীর ছিল।', 'which', v('We crossed a river {which|that} was very deep.', 'The river {which |that |}we crossed was very deep.', 'We crossed a very deep river.'), 'complex.relative_clause', 'It-এর জায়গায় which।'),
      j('A nurse helped us. She was very kind.', 'যে নার্স আমাদের সাহায্য করেছিলেন, তিনি খুব দয়ালু ছিলেন।', 'who', v('The nurse {who|that} helped us was very kind.', 'A nurse{|,} who was very kind{|,} helped us.', 'A nurse who helped us was very kind.', 'The nurse {who|that} had helped us was very kind.'), 'join.who_which', 'মানুষ, তাই who।'),
    ],
  },
  {
    id: 'W2-04', stage: 2, title: { en: 'Choose the joining word', bn: 'নিজে জোড়ার শব্দ বাছো' }, topic: { en: 'Mixed joining', bn: 'মিশ্র বাক্য জোড়া' }, minutes: 8,
    situation_bn: 'এবার কোন শব্দ দিয়ে জুড়বে তা তুমি ঠিক করো। বাংলা বাক্যটা দেখে after, while, so that বা as-এর মতো শব্দ বেছে নাও।',
    words: [w('পরে', 'after'), w('যখন (চলার সময়ে)', 'while'), w('যাতে', 'so that'), w('যেহেতু', 'as'), w('টর্চ', 'torch'), w('পালিয়ে যাওয়া', 'run away')],
    pattern_bn: 'after = পরে, while = চলতে থাকার সময়ে, so that = যাতে, as = যেহেতু। যেমন: He waited while I ate.',
    prompts: [
      j('He finished his work. He went home.', 'কাজ শেষ করার পর সে বাড়ি গেল।', null, v('After {he finished|he had finished|finishing} {his|the} work{|,} he went home.', 'He went home after {he finished|he had finished|finishing} {his|the} work.', 'Having finished {his|the} work{|,} he went home.', 'When he {had finished|finished} his work{|,} he went home.', 'He finished his work and {then |}went home.'), 'tense.past_perfect_connectors', 'আগে কী হল, পরে কী হল — after।'),
      j('I was walking to school. I saw an accident.', 'স্কুলে হেঁটে যাওয়ার সময় আমি একটা দুর্ঘটনা দেখলাম।', null, v('{While|When|As} I was walking to {|the }school{|,} I saw an accident.', 'I saw an accident {while|when|as} I was walking to {|the }school.', '{While|When} walking to {|the }school{|,} I saw an accident.', 'I saw an accident {while|when} walking to {|the }school.'), 'tense.when_while', 'চলতে থাকা কাজের আগে while।'),
      j('She got up early. She wanted to catch the first bus.', 'প্রথম বাসটা ধরার জন্য সে ভোরে উঠল।', null, v('She got up early {so that|so} she {could|might} catch the first bus.', 'She got up early {to|in order to|so as to} catch the first bus.', 'She got up early {because|as|since} she wanted to catch the first bus.', '{Because|As|Since} she wanted to catch the first bus{|,} she got up early.', 'She wanted to catch the first bus{|,} so she got up early.', 'To catch the first bus{|,} she got up early.'), 'complex.adverb_clause', 'উদ্দেশ্য বোঝাতে so that … could।'),
      j('It was dark. We took a torch.', 'অন্ধকার ছিল বলে আমরা একটা টর্চ নিলাম।', null, v('{As|Because|Since} it was dark{|,} we took a torch{| with us}.', 'We took a torch{| with us} {as|because|since} it was dark.', 'It was dark{|,} {so|and so} we took a torch{| with us}.'), 'conj.subordinating', 'কারণ বোঝাতে as / because।'),
      j('The police arrived. The thief had already run away.', 'পুলিশ আসার আগেই চোর পালিয়ে গিয়েছিল।', null, v('The thief had {already |}run away {before|when|by the time} the police arrived.', '{Before|When|By the time} the police arrived{|,} the thief had {already |}{run away|fled|escaped}.', 'The thief had {already |}{fled|escaped} {before|when|by the time} the police arrived.', 'The thief {ran away|fled|escaped} before the police {arrived|came}.', 'Before the police {arrived|came}{|,} the thief {ran away|fled|escaped}.'), 'tense.past_perfect_connectors', 'আগের ঘটনায় had run away থাকবে।'),
    ],
  },
];

module.exports = { SENTENCE_TASKS };
