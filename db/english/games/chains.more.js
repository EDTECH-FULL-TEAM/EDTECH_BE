'use strict';

/** More chains for "One sentence, many changes" (same format as chains.js). Add at the end only: ids come from the position. */

const step = (concept, bn, accept, why) => ({ concept, bn, accept, why });
const chain = (level, after, bn, start, steps) => ({ level, after, bn, start, steps });

module.exports = [
  chain(1, 'L3-06', 'আমার ভাই ফুটবল খেলে।', 'My brother plays football.', [
    step('tense.present_simple.negative', 'না-বাচক (negative) করো।', ['My brother does not play football.'], 'does not-এর পরে V1: plays থেকে play।'),
    step('q.yesno_do', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Does my brother play football?'], 'Does + কর্তা + V1 + …?'),
    step('tense.present_simple.wh', 'এবার What দিয়ে প্রশ্ন করো।', ['What does my brother play?'], 'What + does + কর্তা + V1; football-ই উত্তর, তাই বাদ।'),
    step('tense.past_simple.did_v1', 'এবার প্রশ্নটা অতীতে নাও।', ['What did my brother play?'], 'অতীতে does-এর জায়গায় did, verb থাকে V1।'),
  ]),
  chain(1, 'L3-06', 'শিশুটি কাঁদছে।', 'The baby is crying.', [
    step('tense.past_continuous', 'অতীতে নাও: কাঁদছিল।', ['The baby was crying.'], 'অতীত, আর কর্তা একজন, তাই is থেকে was।'),
    step('wh.basic_order', 'এবার Why দিয়ে প্রশ্ন করো, অতীতেই।', ['Why was the baby crying?'], 'Why + was + কর্তা + verb-ing।'),
    step('tense.present_continuous.form', 'এবার প্রশ্নটা বর্তমানে আনো।', ['Why is the baby crying?'], 'এখন চলছে, তাই was থেকে is।'),
    step('sva.basic', 'এবার the baby-র জায়গায় the babies বসাও।', ['Why are the babies crying?'], 'বহুবচনে are।'),
  ]),
  chain(1, 'L3-09', 'আমার একটা সাইকেল আছে।', 'I have a bicycle.', [
    step('aux.have_forms', 'I-এর জায়গায় She বসাও।', ['She has a bicycle.'], 'She-এর সঙ্গে has।'),
    step('tense.present_simple.negative', 'এবার না-বাচক করো।', ['She does not have a bicycle.', 'She has no bicycle.', 'She does not have any bicycle.'], 'does not-এর পরে V1: has থেকে have।'),
    step('tense.past_simple.did_v1', 'এবার অতীতে নাও, না-বাচকই থাকবে।', ['She did not have a bicycle.', 'She had no bicycle.', 'She did not have any bicycle.'], 'অতীতে did not + have।'),
    step('aux.have_forms', 'এবার হ্যাঁ-বাচক করো, অতীতেই।', ['She had a bicycle.'], 'have-এর V2 had।'),
  ]),
  chain(1, 'L3-13', 'টেবিলে একটা বই আছে।', 'There is a book on the table.', [
    step('there.is_are', 'a book-এর জায়গায় two books বসাও।', ['There are two books on the table.'], 'দুটো বই, তাই There are।'),
    step('q.yesno_aux', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Are there two books on the table?'], 'are there-এর আগে চলে আসে।'),
    step('tense.past_simple.use', 'এবার প্রশ্নটা অতীতে নাও।', ['Were there two books on the table?'], 'are থেকে were।'),
    step('there.is_are', 'এবার প্রশ্ন থেকে সাধারণ হ্যাঁ-বাচক বাক্য করো, অতীতেই।', ['There were two books on the table.'], 'সাধারণ বাক্যে There আগে, were পরে।'),
  ]),
  chain(1, 'L3-11', 'তুমি সাঁতার কাটতে পারো।', 'You can swim.', [
    step('neg.not_position', 'না-বাচক করো।', ['You cannot swim.', 'You can not swim.'], 'can-এর পরে not; সাধারণত এক শব্দে লেখা হয়: cannot।'),
    step('q.yesno_aux', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Can you swim?'], 'can কর্তার আগে আসে।'),
    step('modal.ability', 'এবার could দিয়ে অতীতের ক্ষমতা জিজ্ঞেস করো: তুমি কি সাঁতার কাটতে পারতে?', ['Could you swim?'], 'can-এর অতীত could।'),
    step('modal.ability', 'এবার you-এর জায়গায় she বসিয়ে সাধারণ হ্যাঁ-বাচক বাক্য করো, অতীতেই।', ['She could swim.'], 'could সবার সঙ্গে একই থাকে, পরে V1।'),
  ]),
  chain(1, 'L3-06', 'তারা দুপুর থেকে কাজ করছে।', 'They have been working since noon.', [
    step('tense.present_perfect_continuous', 'They-এর জায়গায় He বসাও।', ['He has been working since noon.'], 'He-এর সঙ্গে has been।'),
    step('tense.since_for', 'এবার "দুপুর থেকে"-র জায়গায় "দুই ঘণ্টা ধরে" বসাও।', ['He has been working for two hours.', 'He has been working for 2 hours.', 'He has been working for the last two hours.', 'He has been working for the past two hours.'], 'শুরুর সময় থাকলে since, কতক্ষণ বোঝাতে for।'),
    step('q.yesno_aux', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Has he been working for two hours?', 'Has he been working for 2 hours?'], 'has কর্তার আগে আসে, been থেকে যায়।'),
    step('wh.how_phrases', 'এবার How long দিয়ে প্রশ্ন করো।', ['How long has he been working?'], 'How long + has + কর্তা + been + verb-ing; for two hours-ই উত্তর, তাই বাদ।'),
  ]),
  chain(1, 'L3-06', 'আমরা বাসে করে স্কুলে যাই।', 'We go to school by bus.', [
    step('tense.present_simple.third_person_s', 'We-এর জায়গায় He বসাও।', ['He goes to school by bus.'], 'He একজন, তাই goes।'),
    step('tense.present_simple.wh', 'এবার How দিয়ে প্রশ্ন করো।', ['How does he go to school?'], 'How + does + কর্তা + V1; by bus-ই উত্তর, তাই বাদ।'),
    step('tense.past_simple.did_v1', 'এবার প্রশ্নটা অতীতে নাও।', ['How did he go to school?'], 'does থেকে did, verb থাকে V1।'),
    step('tense.future_simple', 'এবার প্রশ্নটা will দিয়ে ভবিষ্যতে নাও।', ['How will he go to school?'], 'How + will + কর্তা + V1।'),
  ]),

  chain(2, 'L4-01', 'ছেলেটি একটি চিঠি লিখেছিল।', 'The boy wrote a letter.', [
    step('voice.basics', 'Passive voice করো।', ['A letter was written by the boy.'], 'past indefinite-এর passive: was + V3 (written)।'),
    step('voice.tenses', 'এবার passive রেখেই ভবিষ্যতে নাও (will)।', ['A letter will be written by the boy.'], 'ভবিষ্যতের passive: will be + V3।'),
    step('voice.questions', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Will a letter be written by the boy?'], 'will সামনে আসে, be written একসঙ্গে থাকে।'),
    step('voice.questions', 'এবার active voice করো, প্রশ্নই থাকবে।', ['Will the boy write a letter?'], 'Will + কর্তা + V1।'),
  ]),
  chain(2, 'L4-01', 'সারা পৃথিবীতে মানুষ ইংরেজি বলে।', 'People speak English all over the world.', [
    step('voice.basics', 'Passive voice করো।', ['English is spoken all over the world.', 'English is spoken by people all over the world.', 'English is spoken all over the world by people.'], 'is + V3 (spoken); by people না লিখলেও চলে।'),
    step('voice.questions', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Is English spoken all over the world?', 'Is English spoken by people all over the world?', 'Is English spoken all over the world by people?'], 'is কর্তার আগে আসে।'),
    step('voice.questions', 'এবার Where দিয়ে প্রশ্ন করো।', ['Where is English spoken?'], 'Where + is + কর্তা + V3; জায়গাটাই উত্তর, তাই বাদ।'),
    step('voice.tenses', 'এবার প্রশ্নটা অতীতে নাও।', ['Where was English spoken?'], 'is থেকে was, V3 একই থাকে।'),
  ]),
  chain(2, 'L4-01', 'ডাক্তার রোগীকে পরীক্ষা করবেন।', 'The doctor will examine the patient.', [
    step('voice.tenses', 'Passive voice করো।', ['The patient will be examined by the doctor.'], 'ভবিষ্যতের passive: will be + V3 (examined)।'),
    step('voice.tenses', 'এবার passive রেখেই present perfect করো।', ['The patient has been examined by the doctor.'], 'present perfect-এর passive: has been + V3।'),
    step('neg.not_position', 'এবার না-বাচক করো।', ['The patient has not been examined by the doctor.', 'The patient has not been examined by the doctor yet.', 'The patient has not yet been examined by the doctor.', 'The patient has not been examined yet by the doctor.'], 'not বসে has-এর পরে, been-এর আগে।'),
    step('voice.basics', 'এবার active voice করো।', ['The doctor has not examined the patient.', 'The doctor has not examined the patient yet.', 'The doctor has not yet examined the patient.'], 'active-এ been বাদ যায়: has not + V3।'),
  ]),
  chain(2, 'L4-01', 'শিক্ষক আমাদের ইংরেজি পড়ান।', 'The teacher teaches us English.', [
    step('voice.special', 'Passive voice করো। We দিয়ে শুরু করো।', ['We are taught English by the teacher.'], 'us কর্তা হলে We; are + V3 (taught)।'),
    step('voice.tenses', 'এবার অতীতে নাও।', ['We were taught English by the teacher.'], 'are থেকে were।'),
    step('voice.questions', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Were we taught English by the teacher?'], 'were কর্তার আগে আসে।'),
    step('voice.questions', 'এবার active voice করো, প্রশ্নই থাকবে।', ['Did the teacher teach us English?'], 'Did + কর্তা + V1: teach।'),
  ]),
  chain(2, 'L4-04', 'এই রাস্তাটা ওই রাস্তার চেয়ে চওড়া।', 'This road is wider than that road.', [
    step('degree.interchange', 'Positive degree-তে লেখো, মানে একই থাকবে। That road দিয়ে শুরু করো।', ['That road is not as wide as this road.', 'That road is not so wide as this road.', 'That road is not as wide as this one.', 'That road is not so wide as this one.', 'That road is not as wide as this.', 'That road is not so wide as this.'], 'not as + মূল রূপ + as।'),
    step('degree.structures', 'এবার narrow শব্দটা দিয়ে comparative-এ একই কথা লেখো। That road দিয়েই শুরু।', ['That road is narrower than this road.', 'That road is narrower than this one.', 'That road is narrower than this.'], 'wide-এর উল্টো narrow; তুলনায় narrower than।'),
    step('q.yesno_aux', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Is that road narrower than this road?', 'Is that road narrower than this one?', 'Is that road narrower than this?'], 'is কর্তার আগে আসে।'),
  ]),
  chain(2, 'L4-04', 'কলকাতা পশ্চিমবঙ্গের সবচেয়ে বড় শহর।', 'Kolkata is the largest city in West Bengal.', [
    step('degree.interchange', 'Comparative degree-তে লেখো, মানে একই থাকবে। Kolkata দিয়ে শুরু করো।', ['Kolkata is larger than any other city in West Bengal.', 'Kolkata is larger than every other city in West Bengal.', 'Kolkata is larger than all other cities in West Bengal.', 'Kolkata is larger than all the other cities in West Bengal.', 'Kolkata is bigger than any other city in West Bengal.', 'Kolkata is bigger than every other city in West Bengal.', 'Kolkata is bigger than all other cities in West Bengal.', 'Kolkata is bigger than all the other cities in West Bengal.'], 'than any other + একবচন।'),
    step('degree.interchange', 'এবার positive degree-তে লেখো। No other city দিয়ে শুরু করো।', ['No other city in West Bengal is as large as Kolkata.', 'No other city in West Bengal is so large as Kolkata.', 'No other city in West Bengal is as big as Kolkata.', 'No other city in West Bengal is so big as Kolkata.'], 'No other … as + মূল রূপ + as।'),
    step('degree.structures', 'এবার অন্য একটা কথা বলো: কলকাতা ভারতের অন্যতম বড় শহর। (one of ব্যবহার করো)', ['Kolkata is one of the largest cities in India.', 'Kolkata is one of the biggest cities in India.', 'Kolkata is one of India\'s largest cities.', 'Kolkata is one of India\'s biggest cities.'], 'one of the + superlative + বহুবচন: cities।'),
  ]),

  chain(3, 'L4-02', 'রিতা বলল, "আমি আমার কাজ শেষ করেছি।"', 'Rita said, "I have finished my work."', [
    step('narr.backshift', 'Indirect speech করো।', ['Rita said that she had finished her work.'], 'have থেকে had, I থেকে she, my থেকে her।'),
    step('narr.basics', 'এবার said-এর জায়গায় told her mother বসাও।', ['Rita told her mother that she had finished her work.'], 'told-এর পরে সরাসরি মানুষটা, to বসে না।'),
    step('narr.pronouns_time', 'এবার that-এর পরের কথাটা বদলাও: রিতা মাকে বলেছিল যে সে পরের দিন কলকাতায় যাবে।', ['Rita told her mother that she would go to Kolkata the next day.', 'Rita told her mother that she would go to Kolkata the following day.'], 'will থেকে would, tomorrow থেকে the next day।'),
    step('narr.pronouns_time', 'এবার direct speech করো।', ['Rita said to her mother, "I will go to Kolkata tomorrow."', 'Rita told her mother, "I will go to Kolkata tomorrow."', 'Rita said to her mother, "I shall go to Kolkata tomorrow."', 'Rita told her mother, "I shall go to Kolkata tomorrow."'], 'would থেকে will, the next day থেকে tomorrow, she থেকে I।'),
  ]),
  chain(3, 'L4-02', 'পুলিশকর্মী লোকটিকে বললেন, "তোমার নাম কী?"', 'The policeman said to the man, "What is your name?"', [
    step('narr.questions', 'Indirect speech করো।', ['The policeman asked the man what his name was.'], 'WH প্রশ্নে if বসে না; কর্তা (his name) আগে, was পরে।'),
    step('narr.questions', 'এবার প্রশ্নটা বদলাও: "Where do you live?" Indirect speech-এ পুরো বাক্য লেখো।', ['The policeman asked the man where he lived.'], 'do বাদ যায়, live থেকে lived।'),
    step('narr.questions', 'এবার প্রশ্ন: "Have you seen the thief?" Indirect speech-এ পুরো বাক্য লেখো।', ['The policeman asked the man if he had seen the thief.', 'The policeman asked the man whether he had seen the thief.'], 'হ্যাঁ/না প্রশ্নে if / whether; have থেকে had।'),
    step('narr.commands', 'এবার তিনি বললেন "Wait here." Indirect speech-এ পুরো বাক্য লেখো।', ['The policeman told the man to wait there.', 'The policeman asked the man to wait there.', 'The policeman ordered the man to wait there.', 'The policeman instructed the man to wait there.'], 'আদেশে told / asked + মানুষ + to + V1; here থেকে there।'),
  ]),
  chain(3, 'L4-03', 'সে এত দুর্বল যে হাঁটতে পারে না।', 'He is too weak to walk.', [
    step('transform.too_degree', 'so … that দিয়ে লেখো।', ['He is so weak that he cannot walk.', 'He is so weak that he can not walk.', 'He is so weak that he is not able to walk.', 'He is so weak that he is unable to walk.'], 'too … to মানে so … that … cannot।'),
    step('tense.past_simple.use', 'এবার অতীতে নাও।', ['He was so weak that he could not walk.', 'He was so weak that he was not able to walk.', 'He was so weak that he was unable to walk.'], 'is থেকে was, cannot থেকে could not।'),
    step('transform.too_degree', 'এবার too … to দিয়ে লেখো, অতীতেই।', ['He was too weak to walk.'], 'too + adjective + to + V1; not লাগে না।'),
  ]),
  chain(3, 'L4-08', 'সে পরিশ্রম করেছিল, তাই পাশ করেছিল।', 'He worked hard, so he passed.', [
    step('transform.scc', 'because দিয়ে complex sentence করো।', ['He passed because he worked hard.', 'Because he worked hard, he passed.', 'He passed because he had worked hard.', 'Because he had worked hard, he passed.'], 'because বসে কারণের আগে; so বাদ যায়।'),
    step('transform.scc', 'এবার because of আর his hard work দিয়ে simple sentence করো।', ['He passed because of his hard work.', 'Because of his hard work, he passed.'], 'because of-এর পরে noun বসে, পুরো বাক্য নয়।'),
    step('cond2.third', 'এবার উল্টোটা কল্পনা করো: পরিশ্রম না করলে সে পাশ করত না। If he দিয়ে শুরু করো।', ['If he had not worked hard, he would not have passed.'], 'অতীতের কল্পনা: If + had not + V3, তারপর would not have + V3।'),
  ]),
  chain(3, 'L4-08', 'বৃষ্টি হলে আমরা বাড়িতে থাকব।', 'If it rains, we will stay at home.', [
    step('cond2.second', 'কল্পনা বোঝাও (second conditional): এখন বৃষ্টি হলে আমরা বাড়িতে থাকতাম।', ['If it rained, we would stay at home.', 'We would stay at home if it rained.'], 'If + V2, তারপর would + V1।'),
    step('cond2.third', 'এবার অতীতের কল্পনা (third conditional): বৃষ্টি হলে আমরা বাড়িতে থাকতাম, কিন্তু হয়নি।', ['If it had rained, we would have stayed at home.', 'We would have stayed at home if it had rained.'], 'If + had + V3, তারপর would have + V3।'),
    step('cond.unless', 'এবার নতুন কথা: বৃষ্টি না হলে আমরা খেলব। Unless ব্যবহার করো।', ['Unless it rains, we will play.', 'We will play unless it rains.', 'Unless it rains, we shall play.', 'We shall play unless it rains.'], 'Unless নিজেই না-বাচক, তাই does not বসে না।'),
  ]),
  chain(3, 'L4-07', 'আমি একজন লোককে দেখলাম। সে ফল বিক্রি করছিল।', 'I saw a man. He was selling fruit.', [
    step('clause.adjective', 'who দিয়ে দুটো বাক্য জুড়ে একটা করো।', ['I saw a man who was selling fruit.'], 'He-এর জায়গায় who; who বসে man-এর ঠিক পরে।'),
    step('nonfinite.participle', 'এবার who was বাদ দিয়ে ছোট করো।', ['I saw a man selling fruit.'], 'who was গেলে selling একাই লোকটার কথা বলে।'),
    step('q.yesno_do', 'এবার I-এর জায়গায় you বসিয়ে হ্যাঁ/না প্রশ্ন করো।', ['Did you see a man selling fruit?'], 'Did + কর্তা + V1: saw থেকে see।'),
  ]),
  chain(3, 'L4-09', 'সে একজন নার্স।', 'She is a nurse.', [
    step('tag.basic', 'শেষে question tag বসাও।', ['She is a nurse, isn\'t she?', 'She is a nurse, is she not?'], 'হ্যাঁ-বাচক বাক্যে না-বাচক tag: isn\'t she?'),
    step('tag.basic', 'এবার বাক্য আর tag দুটোই অতীতে নাও।', ['She was a nurse, wasn\'t she?', 'She was a nurse, was she not?'], 'is থেকে was, isn\'t থেকে wasn\'t।'),
    step('tag.basic', 'এবার বাক্যটা না-বাচক করো, tag-ও বদলাও।', ['She was not a nurse, was she?'], 'না-বাচক বাক্যে হ্যাঁ-বাচক tag: was she?'),
    step('tag.basic', 'এবার She-এর জায়গায় They বসাও।', ['They were not nurses, were they?'], 'বহুবচনে were, nurses; tag-এ were they?'),
  ]),
];
