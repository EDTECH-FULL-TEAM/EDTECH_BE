'use strict';

/**
 * Practice papers for WBPSC Miscellaneous Main (shape in papers.js). Higher Secondary level.
 * All places, people and events are invented; all texts are original.
 */

const p = (bn, en, keys, type = null) => ({ bn, en, keys, w: type });
const s = (bn, accept, concept, hint_bn) => ({ bn, accept, concept, hint_bn });
const word = (bn, en, accept, concept, why_bn) => ({ type: 'word', bn, en, accept, concept, why_bn });
const fix = (bn, en, accept, concept, why_bn) => ({ type: 'fix', bn, en, accept, concept, why_bn });
const use = (key, bn, accept, concept, why_bn) => ({ type: 'sentence', bn, en: `Write a sentence using "${key.split('/')[0]}".`, key, accept, concept, why_bn });

const NOTE = '২০১৮ ও ২০১৯ সালের পরীক্ষার প্রশ্নপত্র দেখে এই পেপারের ধরন ও নম্বর ঠিক করা হয়েছে। এগুলো বদলাতে পারে, তাই সর্বশেষ বিজ্ঞপ্তি দেখে নিও।';

const PAPERS = [
  // ================================================================================================ paper 1
  {
    id: 'X-M1', exam: 'misc', minutes: 90, marks: 150,
    title: { en: 'Miscellaneous Main: practice paper 1', bn: 'Miscellaneous Main: অনুশীলন পেপার ১' },
    note_bn: NOTE,
    sections: [
      { marks: 40, minutes: 25, tasks: [{
        id: 'X-M1-1', kind: 'newspaper',
        title: { en: 'A District Youth Festival', bn: 'জেলা যুব উৎসব' },
        topic: { en: 'Youth festival', bn: 'যুব উৎসব' },
        minutes: 25, words: { min: 150, max: 200 },
        situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। নবীনপুরে তিন দিনের জেলা যুব উৎসব হয়ে গেল। নিচের বিন্দুগুলো থেকে ২২ ডিসেম্বরের কাগজের জন্য প্রতিবেদন লেখো।',
        reporter: { place: 'Nabinpur', date: '22 December' },
        points: [
          p('তিন দিনের জেলা যুব উৎসব শেষ হল', 'three-day District Youth Festival ended', [['youth'], ['festival', 'fest', 'utsav']], 'what'),
          p('নবীনপুর টাউন হল ময়দানে', 'at Nabinpur Town Hall ground', [['town hall', 'townhall'], ['ground*', 'maidan', 'field']], 'where'),
          p('১৯ থেকে ২১ ডিসেম্বর', 'from 19 to 21 December', [['december'], ['19', '19th', 'nineteenth']], 'when'),
          p('জেলাশাসক প্রদীপ জ্বালিয়ে উদ্বোধন করেন', 'District Magistrate opened it by lighting a lamp', [['district magistrate', 'dm'], ['lamp', 'diya', 'pradip', 'pradeep']], 'who'),
          p('প্রায় ৬০০ জন তরুণ-তরুণী অংশ নেয়', 'about 600 young men and women took part', [['600', 'six hundred'], ['took part', 'take part', 'taken part', 'participat*', 'joined', 'competed']], 'who'),
          p('গান, নাচ, আবৃত্তি, বিতর্ক আর ছবি আঁকার প্রতিযোগিতা', 'contests in song, dance, recitation, debate and drawing', [['song*', 'singing', 'music'], ['danc*'], ['recit*'], ['debat*'], ['draw*', 'paint*', 'art']], 'what'),
          p('স্থানীয় কারিগরদের হস্তশিল্পের স্টল', 'handicraft stalls by local artisans', [['stall*'], ['handicraft*', 'hand made', 'handmade', 'craft*', 'handiwork']], 'what'),
          p('বিজয়ীরা রাজ্য যুব উৎসবে যোগ দেবে', 'winners will take part in the State Youth Festival', [['winner*', 'those who won', 'successful'], ['state']], 'who'),
          p('শেষ দিনে মহকুমাশাসক পুরস্কার দেন', 'Sub-Divisional Officer gave prizes on the last day', [['sub divisional officer', 'subdivisional officer', 'sdo', 'sub divisional magistrate'], ['prize*', 'award*', 'trophy', 'trophies']], 'who'),
          p('উদ্দেশ্য: তরুণদের প্রতিভা খুঁজে বের করা ও উৎসাহ দেওয়া', 'aim: to find and encourage young talent', [['talent*', 'ability', 'abilities', 'gift*', 'skill*'], ['encourag*', 'find*', 'discover*', 'promot*', 'inspir*', 'nurtur*', 'search*', 'identif*', 'bring out']], 'why'),
        ],
        model: `Youth Festival Draws Six Hundred Participants
By a Staff Correspondent

Nabinpur, 22 December: The three-day District Youth Festival, held at Nabinpur Town Hall ground from 19 to 21 December, ended yesterday.

The District Magistrate opened the festival by lighting a lamp on the first morning. About 600 young men and women from different blocks of the district took part in it.

They competed in song, dance, recitation, debate and drawing. The debate on the use of mobile phones by students drew a large audience. Local artisans also set up handicraft stalls, where visitors bought mats, baskets and clay toys.

On the last day, the Sub-Divisional Officer gave prizes to the successful competitors. The winners will now take part in the State Youth Festival.

According to the organisers, the aim of the festival was to discover young talent in villages and small towns and to encourage it. Many participants said that they had never performed before such a large gathering. They hoped that the festival would be held again next year.`,
        notes_bn: [
          'শিরোনাম ছোট ও স্পষ্ট, শেষে full stop নেই।',
          'প্রথম অনুচ্ছেদেই কী, কোথায়, কবে বলা হয়েছে।',
          'উৎসবের ঘটনাগুলো ক্রম মেনে সাজানো: উদ্বোধন, প্রতিযোগিতা, পুরস্কার।',
          'নিজের মত না দিয়ে According to the organisers আর participants said দিয়ে অন্যের কথা জানানো হয়েছে।',
        ],
      }] },
      { marks: 40, minutes: 24, tasks: [{
        id: 'X-M1-2', kind: 'precis',
        title: { en: 'The Dignity of Labour', bn: 'শ্রমের মর্যাদা' },
        topic: { en: 'Dignity of labour', bn: 'শ্রমের মর্যাদা' },
        minutes: 24,
        situation_bn: 'নিচের অনুচ্ছেদটি শ্রম নিয়ে। এটি পড়ে একটি শিরোনাম দাও এবং প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে সারসংক্ষেপ লেখো।',
        source: `Many people in our society respect a man who sits at a desk but look down upon a man who works with his hands. A clerk is greeted politely, while a sweeper, a porter or a cobbler is hardly noticed. This attitude is unfair as well as harmful. Every kind of honest work is useful, and no society can run without physical labour. If the farmer stops ploughing, we shall have no food. If the sweeper stays away for a week, our streets will become unbearable and diseases will spread. The comfort that educated people enjoy rests on the toil of those whom they often ignore.

The habit of despising manual work also harms the person who has it. A young man who is ashamed to use his hands may remain idle for years, waiting for an office job, although he could earn a decent living as a carpenter, a mechanic or a gardener. He becomes a burden on his family and loses confidence in himself. Physical work, on the other hand, keeps the body fit and teaches patience and self-reliance.

The change must begin at home and at school. Children should be asked to clean their own rooms, water plants and help in the kitchen. Schools should give practical work the same importance as lessons from books. Above all, elders should set an example, because children copy what they see more readily than what they are told. A nation makes progress only when its people believe that no honest work is mean and that idleness alone is shameful.`,
        points: [
          { bn: 'হাতের কাজকে ছোট করে দেখা অন্যায় ও ক্ষতিকর', en: 'looking down on manual work is unfair and harmful', keys: [['manual', 'physical', 'hand', 'hands', 'labour*'], ['unfair', 'unjust', 'wrong', 'harm*', 'damag*']] },
          { bn: 'প্রতিটি সৎ কাজই দরকারি; শ্রম ছাড়া সমাজ চলে না', en: 'all honest work is useful; society depends on labour', keys: [['honest', 'every', 'all', 'each'], ['useful', 'necessary', 'essential', 'needed', 'important', 'depend*', 'without', 'valuable']] },
          { bn: 'এই মনোভাব তরুণদের অলস ও পরনির্ভর করে তোলে', en: 'this attitude keeps young people idle and dependent', keys: [['idle*', 'jobless', 'unemploy*', 'burden', 'dependen*']] },
          { bn: 'বাড়ি ও স্কুলে পরিবর্তন শুরু করতে হবে, বড়দের উদাহরণ হতে হবে', en: 'change must begin at home and school, with elders as examples', keys: [['home*', 'family', 'parent*'], ['school*', 'teacher*']] },
        ],
        model: {
          title: 'Respect for Honest Labour',
          text: 'It is unjust and damaging to honour desk jobs while neglecting manual workers. All honest occupations are essential, since society depends heavily on physical labour. Contempt for such work also hurts those who feel it: they may stay unemployed and dependent, losing self-confidence, instead of earning through practical skills. Working with the hands builds health, patience and self-reliance. Therefore, homes and schools should train children in practical tasks, and elders must lead by example. National progress requires respect for every honest job and shame only for idleness.',
        },
        notes_bn: [
          'clerk, sweeper, cobbler, carpenter ইত্যাদি উদাহরণ বাদ দিয়ে মূল কথা রাখা হয়েছে।',
          'নিজের ভাষায় লেখা: look down upon-এর বদলে neglecting, despising-এর বদলে contempt।',
          'তিনটি অনুচ্ছেদ মিলিয়ে একটি অনুচ্ছেদ করা হয়েছে, ক্রম ঠিক রেখে।',
          'শিরোনামে পুরো অনুচ্ছেদের মূল ভাব ধরা পড়েছে।',
        ],
      }] },
      { marks: 20, minutes: 12, tasks: [{
        id: 'X-M1-3', kind: 'passage',
        title: { en: 'The Life of a Weaver', bn: 'এক তাঁতির জীবন' },
        topic: { en: 'Rural life', bn: 'গ্রামের জীবন' },
        sentences: [
          s('হরেন বসাক আমাদের গ্রামের একজন বৃদ্ধ তাঁতি।', [
            'Haren Basak is an old weaver of our village.',
            'Haren Basak is an elderly weaver in our village.',
            'Haren Basak is an old weaver in our village.',
            'Haren Basak, an old weaver, lives in our village.',
            'In our village there is an old weaver called Haren Basak.',
            'Haren Basak is an aged weaver of our village.',
          ], 'be.present_main', 'একজন বৃদ্ধ তাঁতি — an old weaver।'),
          s('তিনি চল্লিশ বছরেরও বেশি সময় ধরে শাড়ি বুনছেন।', [
            'He has been weaving saris for more than forty years.',
            'He has been weaving sarees for more than forty years.',
            'He has been weaving saris for over forty years.',
            'For more than forty years, he has been weaving saris.',
            'He has been making saris on the loom for over forty years.',
            'He has woven saris for more than forty years.',
          ], 'tense.present_perfect_continuous', 'ধরে বুনছেন — has been weaving … for।'),
          s('তিনি ভোরবেলা কাজ শুরু করেন এবং অন্ধকার না হওয়া পর্যন্ত তাঁতে বসে থাকেন।', [
            'He starts work at dawn and sits at his loom until it gets dark.',
            'He begins work at dawn and sits at the loom until dark.',
            'He starts working at dawn and stays at his loom until it is dark.',
            'He begins his work early in the morning and sits at the loom till it gets dark.',
            'He starts his work at daybreak and remains at the loom until nightfall.',
            'Starting work at dawn, he sits at his loom until it grows dark.',
          ], 'tense.present_simple.third_person_s', 'starts, sits — he-র পরে s।'),
          s('সুতো রং করা আর শুকোনোর কাজে তাঁর স্ত্রী তাঁকে সাহায্য করেন।', [
            'His wife helps him to dye and dry the yarn.',
            'His wife helps him dye and dry the yarn.',
            'His wife helps him in dyeing and drying the yarn.',
            'His wife helps him with dyeing and drying the yarn.',
            'He is helped by his wife in dyeing and drying the thread.',
            'His wife helps him to dye the threads and dry them.',
          ], 'nonfinite.verb_patterns', 'সাহায্য করেন — helps him (to) dye।'),
          s('একটি ভালো শাড়ি বুনতে তাঁর প্রায় চার দিন লাগে।', [
            'It takes him about four days to weave a good sari.',
            'It takes him nearly four days to weave a fine sari.',
            'It takes him around four days to weave a good saree.',
            'He takes about four days to weave a good sari.',
            'Weaving a good sari takes him about four days.',
            'He needs about four days to weave a good sari.',
          ], 'it.adj_to', 'লাগে — It takes him … to …'),
          s('কিন্তু তিনি যে দাম পান, তা তাঁর পরিশ্রমের তুলনায় খুবই কম।', [
            'But the price that he gets is very low compared with his hard work.',
            'But the price he receives is very low in comparison with his labour.',
            'But he gets a very low price compared to the hard work he does.',
            'But the price he gets is far too low for his hard work.',
            'However, the price paid to him is very small compared with his labour.',
            'But what he is paid is very little in comparison with his toil.',
          ], 'complex.relative_clause', 'যে দাম পান — the price that he gets।'),
          s('তাঁর ছেলেরা এই পেশায় আসতে চায় না।', [
            'His sons do not want to take up this occupation.',
            'His sons do not want to join this profession.',
            'His sons do not wish to enter this trade.',
            'His sons are unwilling to take up this work.',
            'His sons have no wish to follow this profession.',
            'His sons do not want to come into this line of work.',
          ], 'nonfinite.infinitive', 'আসতে চায় না — do not want to …'),
          s('তবু হরেনবাবু বিশ্বাস করেন যে হাতে বোনা কাপড়ের কদর একদিন ফিরে আসবে।', [
            'Still, Haren Babu believes that hand-woven cloth will be valued again one day.',
            'Yet Haren Babu believes that one day people will value handloom cloth again.',
            'Still, Haren Babu believes that the demand for hand-woven cloth will return one day.',
            'Even so, Haren Babu is confident that handloom cloth will one day regain its value.',
            'Nevertheless, Haren Babu believes that the respect for hand-woven cloth will come back some day.',
            'But Haren Babu still believes that hand-woven fabric will be appreciated again one day.',
          ], 'complex.noun_clause', 'বিশ্বাস করেন যে — believes that … will …'),
        ],
      }] },
      { marks: 20, minutes: 12, tasks: [{
        id: 'X-M1-4', kind: 'passage',
        title: { en: 'Honesty in Public Work', bn: 'সরকারি কাজে সততা' },
        topic: { en: 'Public service', bn: 'জনসেবা' },
        sentences: [
          s('সরকারি কাজে সততা সবচেয়ে বড় গুণ।', [
            'Honesty is the greatest quality in public work.',
            'In public work, honesty is the greatest virtue.',
            'Honesty is the most important quality in public service.',
            'The greatest quality in public work is honesty.',
            'In government work, honesty is the most important virtue.',
            'No quality is greater than honesty in public work.',
          ], 'degree.forms', 'সবচেয়ে বড় — the greatest।'),
          s('একজন সরকারি কর্মচারীকে প্রতিদিন বহু সাধারণ মানুষের সঙ্গে কাজ করতে হয়।', [
            'A government employee has to deal with many ordinary people every day.',
            'A government employee has to work with many common people every day.',
            'Every day, a public servant has to deal with a large number of ordinary people.',
            'A government servant must deal with many common people daily.',
            'A public employee has to attend to many ordinary people each day.',
            'Every day a government worker has to deal with a lot of ordinary people.',
          ], 'have.have_to', 'করতে হয় — has to।'),
          s('তাঁদের অনেকেই অফিসের নিয়মকানুন জানেন না।', [
            'Many of them do not know the rules of the office.',
            'Many of them do not know office rules.',
            'Many of them are not aware of the rules and regulations of the office.',
            'Many of them are ignorant of office rules.',
            'Many among them do not know the office procedures.',
            'A lot of them do not know the rules and regulations of an office.',
          ], 'neg.do_support', 'জানেন না — do not know।'),
          s('একজন সৎ কর্মচারী ধৈর্য ধরে তাঁদের পথ দেখান।', [
            'An honest employee guides them patiently.',
            'An honest employee patiently guides them.',
            'An honest worker shows them the way with patience.',
            'An honest official patiently shows them what to do.',
            'An honest employee guides them with patience.',
            'With patience, an honest employee shows them the way.',
          ], 'adv.forming_ly', 'ধৈর্য ধরে — patiently।'),
          s('তিনি কোনো কাজের জন্য উপহার বা টাকা নেন না।', [
            'He does not take gifts or money for any work.',
            'He does not accept any gift or money for any work.',
            'He accepts neither gifts nor money for any work.',
            'For no work does he take any gift or money.',
            'He never takes a gift or money for doing any work.',
            'He does not take any present or money for any task.',
          ], 'neg.no_not_never', 'নেন না — does not take।'),
          s('তিনি কোনো ফাইল অকারণে ফেলে রাখেন না।', [
            'He does not keep any file pending without any reason.',
            'He does not delay any file without a good cause.',
            'He never holds up a file unnecessarily.',
            'He does not leave any file lying without a reason.',
            'He does not keep any file waiting for no reason.',
            'No file is kept pending by him without any reason.',
          ], 'tense.present_simple.negative', 'ফেলে রাখেন না — does not keep … pending।'),
          s('তিনি ধনী ও গরিব সবার সঙ্গে সমান ভদ্র ব্যবহার করেন।', [
            'He behaves with the same politeness towards the rich and the poor.',
            'He is equally polite to the rich and the poor.',
            'He treats the rich and the poor with equal courtesy.',
            'He is as polite to the poor as to the rich.',
            'Rich or poor, everyone gets the same polite behaviour from him.',
            'He shows equal politeness to both the rich and the poor.',
          ], 'degree.structures', 'সবার সঙ্গে সমান ভদ্র — equally polite to …'),
          s('এমন কর্মচারীর জন্যই সরকারের উপর মানুষের আস্থা বাড়ে।', [
            "It is because of such employees that people's trust in the government grows.",
            "Because of such employees, people's faith in the government increases.",
            "Such employees increase people's confidence in the government.",
            "People's trust in the government grows because of such employees.",
            'It is due to such employees that people gain more trust in the government.',
            'Thanks to such employees, people have greater faith in the government.',
          ], 'prep.noun', 'আস্থা — trust / faith in।'),
          s('তাই আমাদের প্রত্যেকের উচিত সততার সঙ্গে নিজের দায়িত্ব পালন করা।', [
            'So each of us should perform our duty honestly.',
            'Therefore, every one of us should do our duty honestly.',
            'So each of us should carry out his or her duty with honesty.',
            'Therefore, all of us should perform our duties with honesty.',
            'Hence, each one of us ought to discharge our duty honestly.',
            'So we should all carry out our duties honestly.',
          ], 'modal.should_ought', 'উচিত — should / ought to।'),
        ],
      }] },
      { marks: 30, minutes: 17, tasks: [{
        id: 'X-M1-5', kind: 'usage',
        title: { en: 'Grammar and Usage', bn: 'ব্যাকরণ ও প্রয়োগ' },
        items: [
          word('শূন্যস্থান পূরণ করো: নতুন নিয়মটি সব কর্মচারীর উপর প্রভাব ফেলবে।', 'The new rule will ___ all employees. (affect / effect)', ['affect'], 'confuse.lookalike', 'affect হল verb, মানে প্রভাব ফেলা; effect সাধারণত noun। যেমন: Smoking affects health.'),
          word('শূন্যস্থান পূরণ করো: সে অঙ্কে দুর্বল।', 'She is weak ___ Mathematics.', ['in', 'at'], 'prep.adjective', 'কোনো বিষয়ে দুর্বল বোঝাতে weak in বা weak at বসে। যেমন: He is weak in English.'),
          word('শূন্যস্থান পূরণ করো: দুই ভাই সম্পত্তি নিজেদের মধ্যে ভাগ করে নিল।', 'The two brothers divided the property ___ themselves. (between / among)', ['between'], 'prep.between_among_beside', 'দুজনের মধ্যে হলে between, তিন বা তার বেশি জনের মধ্যে সাধারণত among।'),
          word('শূন্যস্থান পূরণ করো: প্রধান শিক্ষক আমাকে ভালো পরামর্শ দিলেন।', 'The headmaster gave me good ___. (advice / advise)', ['advice'], 'confuse.lookalike', 'advice হল noun (পরামর্শ), advise হল verb (পরামর্শ দেওয়া)। যেমন: I advise you to take my advice.'),
          fix('ভুল ঠিক করো: ছেলেদের প্রত্যেকে একটি করে কলম পেয়েছে।', 'Each of the boys have got a pen.', ['Each of the boys has got a pen.', 'Each of the boys has received a pen.', 'Each of the boys got a pen.', 'Every one of the boys has got a pen.', 'Each boy has got a pen.'], 'sva.indefinite_collective', 'Each of-এর পরে noun বহুবচন হলেও verb একবচন: Each of them has.'),
          fix('ভুল ঠিক করো: আমি ২০১৫ সাল থেকে এখানে বাস করছি।', 'I am living here since 2015.', ['I have been living here since 2015.', 'I have lived here since 2015.', 'Since 2015, I have been living here.', 'I have been residing here since 2015.'], 'tense.since_for', 'অতীতে শুরু হয়ে এখনও চলছে এমন কাজে since-এর সঙ্গে have been + -ing হয়।'),
          fix('ভুল ঠিক করো: তিনি আমাকে অনেক তথ্য দিলেন।', 'He gave me many informations.', ['He gave me a lot of information.', 'He gave me much information.', 'He gave me plenty of information.', 'He gave me lots of information.', 'He gave me many pieces of information.'], 'number.uncountable', 'information গোনা যায় না, তাই এর বহুবচন হয় না: a lot of information।'),
          fix('ভুল ঠিক করো: ট্রেন আসার আগেই আমরা স্টেশনে পৌঁছে গিয়েছিলাম।', 'We had reached to the station before the train arrived.', ['We had reached the station before the train arrived.', 'We had arrived at the station before the train arrived.', 'We had reached the station before the train came.', 'We reached the station before the train arrived.'], 'prep.no_preposition', 'reach-এর পরে to বসে না: reach the station।'),
          fix('ভুল ঠিক করো: সে গান গাইতে, নাচতে আর ছবি আঁকতে ভালোবাসে।', 'She likes singing, dancing and to paint.', ['She likes singing, dancing and painting.', 'She likes to sing, dance and paint.', 'She likes to sing, to dance and to paint.'], 'errors.conjunction_parallel', 'and দিয়ে যোগ করা অংশগুলো একই ধরনের হতে হয়: singing, dancing, painting।'),
          use('look after/looks after/looked after/looking after', 'look after মানে দেখাশোনা করা।', ['She looks after her old parents.', 'Who will look after the garden when we are away?', 'He looked after his younger brother.'], 'phrasal.daily', 'look after একসঙ্গে একটি অর্থ দেয়; object পরে বসে: look after him।'),
          use('put off/puts off/putting off/put it off/puts it off/putting it off', 'put off মানে পিছিয়ে দেওয়া, স্থগিত করা।', ['The meeting was put off because of heavy rain.', 'Do not put off your work till tomorrow.', 'They have put off the examination.'], 'phrasal.separable', 'put off = postpone। object মাঝখানেও বসে: put it off।'),
          use('in spite of', 'in spite of মানে সত্ত্বেও।', ['In spite of the rain, we went to the office.', 'He passed the examination in spite of many difficulties.', 'In spite of being ill, she attended the class.'], 'conj.vs_preposition', 'in spite of-এর পরে noun বা -ing বসে, পুরো clause নয়: in spite of the rain।'),
          word('বিপরীত শব্দ লেখো।', "Give one word opposite in meaning to 'ancient': ___", ['modern', 'new', 'recent', 'contemporary', 'present-day'], 'ant.basics', 'ancient মানে প্রাচীন; তার বিপরীত modern বা new। যেমন: ancient history, modern history।'),
          word('সমার্থক শব্দ লেখো।', "Give one word similar in meaning to 'brave': ___", ['courageous', 'bold', 'fearless', 'valiant', 'daring', 'heroic', 'gallant', 'plucky', 'valorous', 'intrepid', 'dauntless'], 'syn.basics', 'brave মানে সাহসী: a brave soldier = a courageous soldier।'),
          word('বিপরীত শব্দ লেখো।', "Give one word opposite in meaning to 'victory': ___", ['defeat', 'loss'], 'ant.basics', 'victory মানে জয়; তার বিপরীত defeat (পরাজয়)।'),
        ],
      }] },
    ],
  },
  // ================================================================================================ paper 2
  {
    id: 'X-M2', exam: 'misc', minutes: 90, marks: 150,
    title: { en: 'Miscellaneous Main: practice paper 2', bn: 'Miscellaneous Main: অনুশীলন পেপার ২' },
    note_bn: NOTE,
    sections: [
      { marks: 40, minutes: 25, tasks: [{
        id: 'X-M2-1', kind: 'official',
        title: { en: 'Inspection of a Relief Camp', bn: 'ত্রাণ শিবির পরিদর্শন' },
        topic: { en: 'Flood relief', bn: 'বন্যা ত্রাণ' },
        minutes: 25, words: { min: 150, max: 200 },
        situation_bn: 'ধরে নাও তুমি ত্রাণ বিভাগের Inspector, তোমার নাম S. Roy। প্রবল বৃষ্টির পরে কদমতলা হাই স্কুলে একটা ত্রাণ শিবির খোলা হয়েছে। সেটি পরিদর্শন করে জেলাশাসককে প্রতিবেদন দাও।',
        reporter: { to: 'The District Magistrate', from: 'Inspector, Relief Department', date: '8 August 2026' },
        points: [
          p('কদমতলা হাই স্কুলের ত্রাণ শিবির পরিদর্শন', 'inspected the relief camp at Kadamtala High School', [['relief'], ['camp']], 'what'),
          p('কদমতলা হাই স্কুলে', 'at Kadamtala High School', [['kadamtala'], ['school']], 'where'),
          p('৭ আগস্ট পরিদর্শন', 'visited on 7 August', [['7 august', '7th august', 'august 7', 'august 7th', '7th of august', 'yesterday']], 'when'),
          p('প্রবল বৃষ্টিতে ঘরবাড়ি ডুবে গেছে', 'houses flooded after heavy rain', [['rain*'], ['flood*', 'submerg*', 'under water', 'waterlogg*', 'water logg*', 'inundat*', 'damag*', 'collaps*']], 'why'),
          p('২৪০ জন আশ্রয় নিয়েছেন, তাঁদের মধ্যে ৭০ জন শিশু', '240 people sheltered, including 70 children', [['240', 'two hundred and forty', 'two hundred forty'], ['70', 'seventy'], ['child*', 'kids']], 'who'),
          p('দিনে দু\'বার রান্না করা খাবার দেওয়া হচ্ছে', 'cooked food served twice a day', [['food', 'meal*'], ['twice', 'two times', '2 times', 'two meals']], 'how'),
          p('পানীয় জলের অভাব আছে', 'shortage of drinking water', [['drinking water', 'water to drink', 'potable water', 'safe water', 'pure water'], ['short*', 'lack*', 'scarc*', 'not enough', 'insufficient', 'inadequate', 'crisis']]),
          p('শৌচাগার মাত্র চারটি, যথেষ্ট নয়', 'only four toilets, not enough', [['toilet*', 'latrine*', 'lavator*'], ['four', '4']]),
          p('একটি মেডিক্যাল দল রোজ আসছে; কয়েকটি শিশুর জ্বর', 'medical team visits daily; some children have fever', [['medical', 'health', 'doctor*'], ['fever*']]),
          p('প্রস্তাব: জলের ট্যাঙ্কার, অস্থায়ী শৌচাগার ও ত্রিপল পাঠানো হোক', 'suggestion: send water tankers, temporary toilets and tarpaulins', [['tanker*', 'water tank*'], ['temporary', 'portable', 'makeshift', 'more toilets', 'additional toilets'], ['tarpaulin*', 'tarpolin*', 'tarpoline*', 'tripal', 'plastic sheet*']]),
        ],
        model: `To
The District Magistrate

Date: 8 August 2026

Subject: Report on the relief camp at Kadamtala High School

Sir,
As directed, I inspected the relief camp at Kadamtala High School on 7 August and beg to report as follows.

The camp was opened after heavy rain had flooded many houses in the area. At present, 240 people, including 70 children, have taken shelter there. They are being given cooked food twice a day.

However, there is a shortage of drinking water. There are only four toilets, which are not enough for so many people. A medical team is visiting the camp every day. Some children have fever, and they are receiving medicine from the team.

I suggest that water tankers, temporary toilets and tarpaulins be sent to the camp at once. These steps may prevent the spread of disease and reduce the suffering of the families.

Submitted for your kind information and necessary action.

Yours faithfully,
S. Roy
Inspector, Relief Department`,
        notes_bn: [
          'To, Date, Subject, Sir, Yours faithfully সহ দাপ্তরিক ধাঁচ পুরো আছে।',
          'প্রথম বাক্যেই কোথায়, কবে পরিদর্শন করা হয়েছে তা বলা হয়েছে।',
          'আগে কী ব্যবস্থা আছে, তারপর অভাব, শেষে প্রস্তাব: এই ক্রম পড়তে সহজ।',
          'প্রস্তাবে I suggest that … be sent গঠনটি ব্যবহার করা হয়েছে।',
        ],
      }] },
      { marks: 40, minutes: 24, tasks: [{
        id: 'X-M2-2', kind: 'precis',
        title: { en: 'Travel as Education', bn: 'ভ্রমণের মধ্য দিয়ে শিক্ষা' },
        topic: { en: 'Travel and education', bn: 'ভ্রমণ ও শিক্ষা' },
        minutes: 24,
        situation_bn: 'নিচের অনুচ্ছেদটি ভ্রমণ নিয়ে। এটি পড়ে একটি শিরোনাম দাও এবং প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে সারসংক্ষেপ লেখো।',
        source: `Books teach us a great deal, but they cannot teach us everything. A boy may read many pages about the sea and still have no real idea of its size or its roar until he stands on the shore. Travel turns words into experience. When a student visits an old fort, a museum or a large dam, the facts of history and science come alive before his eyes, and he remembers them far longer than anything he has merely memorised.

Travel also teaches us about people. In a new place we meet men and women who speak differently, eat different food and follow different customs. At first their ways may seem strange. Slowly we learn that they share the same joys and worries as we do. In this way narrow ideas and foolish prejudices begin to disappear, and we become more tolerant.

Besides, a journey trains us to manage our own affairs. The traveller has to catch trains, count his money, ask the way and face sudden difficulties. A missed bus or a crowded inn may annoy him, but it also teaches him patience and presence of mind.

It is true that long journeys are costly, and many families cannot afford them. Yet education through travel need not mean going far. A visit to a nearby village, a river bank, a post office or a factory can also teach much, if we keep our eyes open and ask questions. What matters is not the distance we cover but the attention we give. Schools should therefore arrange short, inexpensive tours for their students every year.`,
        points: [
          { bn: 'বই সব শেখাতে পারে না; ভ্রমণ পড়া জিনিসকে বাস্তব করে তোলে', en: 'travel makes book knowledge real and lasting', keys: [['book*', 'read*', 'textbook*'], ['experience*', 'real', 'alive', 'living', 'first hand', 'practical', 'direct']] },
          { bn: 'নানা মানুষের সঙ্গে মিশে সংকীর্ণতা কাটে, সহনশীলতা বাড়ে', en: 'meeting different people removes prejudice and builds tolerance', keys: [['tolera*', 'prejudice*', 'narrow*', 'broad*', 'open minded', 'understanding', 'respect*']] },
          { bn: 'ভ্রমণ আত্মনির্ভরতা, ধৈর্য আর উপস্থিত বুদ্ধি শেখায়', en: 'travel teaches self-reliance, patience and presence of mind', keys: [['patien*', 'self relian*', 'independen*', 'presence of mind', 'own affairs', 'manage', 'confiden*']] },
          { bn: 'দূরে না গিয়েও মন দিয়ে দেখলে শেখা যায়; স্কুলের অল্প খরচের ভ্রমণের ব্যবস্থা করা উচিত', en: 'short, cheap trips also teach, so schools should arrange them', keys: [['short', 'nearby', 'local', 'cheap*', 'inexpensive', 'low cost'], ['school*']] },
        ],
        model: {
          title: 'Learning Through Travel',
          text: 'Book learning is incomplete without travel, which gives students direct experience and makes knowledge easier to remember. Contact with people of other cultures reveals our common humanity, removes prejudice and builds tolerance. Journeys also develop self-reliance, patience and quick thinking, because travellers must handle money, arrangements and unexpected problems themselves. Although distant tours are expensive, careful observation during local visits can be equally useful. Hence, schools ought to organise brief, low-cost excursions annually, since alertness matters more than distance.',
        },
        notes_bn: [
          'sea, fort, museum, dam, post office ইত্যাদি উদাহরণ বাদ দেওয়া হয়েছে।',
          'প্রতিটি অনুচ্ছেদের মূল কথা এক-দুই বাক্যে ধরা হয়েছে।',
          'নিজের ভাষা: tolerant-এর কথা builds tolerance, inexpensive tours-এর জায়গায় low-cost excursions।',
          'নিজের কোনো মত যোগ করা হয়নি।',
        ],
      }] },
      { marks: 20, minutes: 12, tasks: [{
        id: 'X-M2-3', kind: 'passage',
        title: { en: 'A River and Its Boatmen', bn: 'একটি নদী ও তার মাঝিরা' },
        topic: { en: 'Rural life', bn: 'গ্রামের জীবন' },
        sentences: [
          s('আমাদের গ্রামের পাশ দিয়ে একটি চওড়া নদী বয়ে গেছে।', [
            'A wide river flows past our village.',
            'A broad river flows by our village.',
            'A wide river flows beside our village.',
            'There is a broad river flowing past our village.',
            'Past our village flows a wide river.',
            'A broad river runs by the side of our village.',
          ], 'tense.present_simple.use', 'বয়ে গেছে (স্থায়ী কথা) — flows।'),
          s('বহু পরিবার জীবিকার জন্য এই নদীর উপর নির্ভর করে।', [
            'Many families depend on this river for their livelihood.',
            'Many families depend upon this river for a living.',
            'Many families rely on this river for their livelihood.',
            'A large number of families depend on this river to earn their living.',
            'This river provides a livelihood to many families.',
            'For their livelihood, many families depend on this river.',
          ], 'prep.verb', 'নির্ভর করে — depend on।'),
          s('মাঝিরা সকাল থেকে সন্ধ্যা পর্যন্ত মানুষ ও মালপত্র পারাপার করে।', [
            'The boatmen ferry people and goods across the river from morning till evening.',
            'The boatmen carry people and goods across from morning to evening.',
            'From morning till evening, the boatmen take people and goods across the river.',
            'The boatmen take passengers and goods across the river from morning until evening.',
            'From morning to evening, people and goods are ferried across by the boatmen.',
            'The boatmen ferry passengers and their goods from dawn till dusk.',
          ], 'prep.movement', 'পারাপার করে — ferry / carry across।'),
          s('বর্ষাকালে নদী ফুলে ওঠে এবং স্রোত খুব তীব্র হয়।', [
            'In the rainy season, the river swells and the current becomes very strong.',
            'During the rains, the river rises and the current grows very strong.',
            'In the monsoon, the river swells and its current becomes very swift.',
            'The river swells in the rainy season, and the current gets very strong.',
            'During the rainy season, the water rises and the river flows very fast.',
            'In the rainy season, the river is in spate and the current is very strong.',
          ], 'compound.coordinators', 'ফুলে ওঠে — swells; স্রোত — current।'),
          s('তখন নৌকা চালাতে অনেক দক্ষতা আর সাহস লাগে।', [
            'Rowing a boat then needs a lot of skill and courage.',
            'It takes great skill and courage to row a boat at that time.',
            'At that time, it needs much skill and courage to row a boat.',
            'A lot of skill and courage is needed to row a boat then.',
            'Then it requires great skill and bravery to steer a boat.',
            'Plying a boat at that time calls for much skill and courage.',
          ], 'it.adj_to', 'লাগে — it takes / needs …'),
          s('কাছেই একটি সেতু তৈরি হচ্ছে।', [
            'A bridge is being built nearby.',
            'A bridge is being constructed nearby.',
            'A bridge is being made nearby.',
            'Nearby, a bridge is being built.',
            'They are building a bridge nearby.',
            'A bridge is under construction close by.',
          ], 'voice.tenses', 'তৈরি হচ্ছে — is being built।'),
          s('সেতুটি চালু হলে যাতায়াত সহজ হবে।', [
            'When the bridge opens, travelling will become easier.',
            'When the bridge is opened, it will be easier to travel.',
            'Travel will be easier when the bridge opens.',
            'Once the bridge is open, going from place to place will be easy.',
            'When the bridge is opened to the public, communication will become easy.',
            'Once the bridge opens, travelling will be much easier.',
          ], 'tense.no_will_after_if', 'When-এর clause-এ will বসে না: When the bridge opens।'),
          s('কিন্তু মাঝিরা চিন্তিত, কারণ তাঁদের অনেকেই অন্য কোনো কাজ জানেন না।', [
            'But the boatmen are worried because many of them do not know any other work.',
            'But the boatmen are anxious, as many of them do not know any other work.',
            'However, the boatmen are worried since many of them know no other work.',
            'But the boatmen are worried, for many of them have no other skill.',
            'Yet the boatmen are anxious because a lot of them do not know any other job.',
            'As many of them know no other trade, the boatmen are worried.',
          ], 'complex.adverb_clause', 'কারণ — because / as / since।'),
        ],
      }] },
      { marks: 20, minutes: 12, tasks: [{
        id: 'X-M2-4', kind: 'passage',
        title: { en: "Women's Self-Help Groups", bn: 'মহিলাদের স্বনির্ভর গোষ্ঠী' },
        topic: { en: 'Self-help groups', bn: 'স্বনির্ভর গোষ্ঠী' },
        sentences: [
          s('স্বনির্ভর গোষ্ঠী গ্রামের অনেক মহিলার জীবন বদলে দিয়েছে।', [
            'Self-help groups have changed the lives of many village women.',
            'Self-help groups have changed the lives of many women in villages.',
            'The lives of many village women have been changed by self-help groups.',
            'Self-help groups have transformed the lives of many rural women.',
            'Self-help groups have brought a change in the lives of many women in the villages.',
            'Many women in villages have had their lives changed by self-help groups.',
          ], 'tense.present_perfect.use', 'বদলে দিয়েছে — have changed।'),
          s('সাধারণত দশ থেকে কুড়ি জন মহিলা মিলে একটি গোষ্ঠী তৈরি করেন।', [
            'Usually, ten to twenty women together form a group.',
            'Generally, ten to twenty women join together to form a group.',
            'A group is usually formed by ten to twenty women.',
            'Usually, between ten and twenty women come together to make a group.',
            'As a rule, a group is made up of ten to twenty women.',
            'Normally, ten to twenty women form one group together.',
          ], 'adv.frequency', 'সাধারণত — usually / generally।'),
          s('তাঁরা প্রতি মাসে অল্প অল্প টাকা জমান।', [
            'They save a small amount of money every month.',
            'They save a little money every month.',
            'Every month, they save a small sum of money.',
            'Each month they put aside a small amount of money.',
            'They deposit a small sum every month.',
            'A small amount of money is saved by them every month.',
          ], 'tense.present_simple.positive', 'জমান — save।'),
          s('দরকার হলে কোনো সদস্য সেই জমা টাকা থেকে ঋণ নিতে পারেন।', [
            'If necessary, a member can take a loan from these savings.',
            'When in need, a member can borrow from the savings.',
            'A member may take a loan from that saved money if she needs it.',
            'If a member needs money, she can borrow from the group savings.',
            'In times of need, any member can get a loan out of that money.',
            'A member can borrow money from the savings whenever it is needed.',
          ], 'modal.ability', 'নিতে পারেন — can take / borrow।'),
          s('এর ফলে তাঁদের আর মহাজনের কাছে যেতে হয় না।', [
            'As a result, they no longer have to go to a moneylender.',
            'As a result, they do not have to go to moneylenders any more.',
            'Therefore, they no longer need to go to the moneylender.',
            'Because of this, they need not go to a moneylender any longer.',
            'So they do not have to turn to moneylenders any more.',
            'Consequently, they no longer have to approach a moneylender.',
          ], 'have.have_to', 'যেতে হয় না — do not have to go।'),
          s('অনেক গোষ্ঠী আচার, মশলা বা ব্যাগ তৈরি করে বিক্রি করে।', [
            'Many groups make and sell pickles, spices or bags.',
            'Many groups make pickles, spices or bags and sell them.',
            'Many groups prepare pickles, spices or bags for sale.',
            'Many of the groups produce pickles, spices or bags and sell them.',
            'Pickles, spices or bags are made and sold by many groups.',
            'Many groups earn money by making and selling pickles, spices or bags.',
          ], 'join.conjunctions', 'তৈরি করে বিক্রি করে — make and sell।'),
          s('নিজেরা রোজগার করায় মহিলাদের আত্মবিশ্বাস বেড়েছে।', [
            'Earning their own money has increased the confidence of the women.',
            "The women's self-confidence has grown because they earn on their own.",
            'As they earn money themselves, the women have become more confident.',
            'The women have gained self-confidence by earning their own income.',
            'Since the women now earn for themselves, their self-confidence has increased.',
            'Having their own income has made the women more confident.',
          ], 'nonfinite.gerund', 'রোজগার করায় — earning / because they earn।'),
          s('এখন পরিবারের সিদ্ধান্তেও তাঁদের মতামতের গুরুত্ব দেওয়া হয়।', [
            'Now their opinions are also valued in family decisions.',
            'Their views are now given importance in family decisions too.',
            'Now importance is also given to their opinion in the decisions of the family.',
            'Now their families also value their opinions while taking decisions.',
            'Today their opinion also matters in family decisions.',
            'Their opinions now carry weight in family decisions as well.',
          ], 'voice.basics', 'গুরুত্ব দেওয়া হয় — are valued / are given importance।'),
        ],
      }] },
      { marks: 30, minutes: 17, tasks: [{
        id: 'X-M2-5', kind: 'usage',
        title: { en: 'Grammar and Usage', bn: 'ব্যাকরণ ও প্রয়োগ' },
        items: [
          word('শূন্যস্থান পূরণ করো: সমতা আমাদের সংবিধানের একটি মৌলিক নীতি।', 'Equality is a basic ___ of our Constitution. (principle / principal)', ['principle'], 'confuse.homophones', 'principle মানে নীতি; principal মানে অধ্যক্ষ বা প্রধান। যেমন: The principal is a man of principle.'),
          word('শূন্যস্থান পূরণ করো: তিনি চায়ের চেয়ে কফি বেশি পছন্দ করেন।', 'He prefers coffee ___ tea.', ['to'], 'prep.confusing_pairs', 'prefer-এর পরে than নয়, to বসে: I prefer milk to tea.'),
          word('শূন্যস্থান পূরণ করো: লোকটির বিরুদ্ধে চুরির অভিযোগ আনা হয়েছে।', 'The man has been accused ___ theft.', ['of'], 'prep.verb', 'accused-এর পরে of বসে: accused of theft; কিন্তু charged with theft।'),
          word('শূন্যস্থান পূরণ করো: অনুগ্রহ করে গ্রন্থাগারে চুপ থাকুন।', 'Please keep ___ in the library. (quiet / quite)', ['quiet'], 'confuse.lookalike', 'quiet মানে শান্ত, চুপচাপ; quite মানে বেশ বা পুরোপুরি। যেমন: The room is quite quiet.'),
          fix('ভুল ঠিক করো: আমি কাল তার সঙ্গে দেখা করেছিলাম।', 'I have met him yesterday.', ['I met him yesterday.', 'Yesterday I met him.', 'I saw him yesterday.', 'I did meet him yesterday.'], 'tense.present_perfect_vs_past', 'yesterday-র মতো নির্দিষ্ট অতীত সময় থাকলে simple past হয়।'),
          fix('ভুল ঠিক করো: রমা বা তার বোনেরা এ কাজ করেছে।', 'Either Rama or her sisters has done this work.', ['Either Rama or her sisters have done this work.', 'Either her sisters or Rama has done this work.', 'Rama or her sisters have done this work.', 'Either Rama or her sisters did this work.'], 'sva2.linked_subjects', 'either … or থাকলে verb কাছের subject অনুযায়ী হয়: her sisters have।'),
          fix('ভুল ঠিক করো: তিনি আমাকে জিজ্ঞেস করলেন আমি কোথায় থাকি।', 'He asked me where did I live.', ['He asked me where I lived.', 'He asked me where I live.', 'He asked me where I was living.', 'He asked where I lived.'], 'narr.questions', 'indirect question-এ did বসে না; subject আগে, verb পরে: where I lived।'),
          fix('ভুল ঠিক করো: সে এত দুর্বল যে হাঁটতে পারে না।', 'He is too weak that he cannot walk.', ['He is so weak that he cannot walk.', 'He is too weak to walk.', 'He is so weak that he is unable to walk.', 'He is very weak and cannot walk.'], 'transform.too_degree', 'so … that … cannot অথবা too … to; দুটো মিশিয়ে ফেলা যায় না।'),
          fix('ভুল ঠিক করো: কলকাতা বাংলার অন্য যে কোনো শহরের চেয়ে বড়।', 'Kolkata is bigger than any city in Bengal.', ['Kolkata is bigger than any other city in Bengal.', 'Kolkata is larger than any other city in Bengal.', 'Kolkata is bigger than all other cities in Bengal.', 'Kolkata is bigger than all the other cities in Bengal.', 'Kolkata is the biggest city in Bengal.', 'No other city in Bengal is as big as Kolkata.'], 'degree.errors', 'নিজেকে বাদ দিতে than any other বলতে হয়, কারণ Kolkata-ও Bengal-এর শহর।'),
          use('carry out/carries out/carried out/carrying out', 'carry out মানে (কাজ বা আদেশ) পালন করা, সম্পন্ন করা।', ['The police carried out the order.', 'We must carry out our duties honestly.', 'The team is carrying out a survey in the village.'], 'phrasal.work_people', 'carry out = perform বা execute: carry out an order।'),
          use('give up/gives up/gave up/given up/giving up', 'give up মানে ছেড়ে দেওয়া।', ['He has given up smoking.', 'Never give up hope.', 'She gave up her job last year.'], 'phrasal.daily', 'give up-এর পরে noun বা -ing বসে: give up smoking।'),
          use('on behalf of', 'on behalf of মানে কারও পক্ষ থেকে।', ['I thank you on behalf of the school.', 'He signed the letter on behalf of his father.', 'On behalf of the villagers, he met the officer.'], 'usage.collocations', 'কেউ অন্যের হয়ে কিছু করলে on behalf of বসে: on behalf of the staff।'),
          word('সমার্থক শব্দ লেখো।', "Give one word similar in meaning to 'begin': ___", ['start', 'commence', 'initiate', 'open'], 'syn.basics', 'begin মানে শুরু করা: The meeting will begin = The meeting will start।'),
          word('বিপরীত শব্দ লেখো।', "Give one word opposite in meaning to 'scarcity': ___", ['abundance', 'plenty', 'surplus', 'sufficiency', 'excess', 'profusion', 'plentifulness'], 'ant.basics', 'scarcity মানে অভাব; তার বিপরীত abundance বা plenty (প্রাচুর্য)।'),
          word('বিপরীত শব্দ লেখো।', "Give one word opposite in meaning to 'permit': ___", ['forbid', 'prohibit', 'ban', 'disallow', 'refuse', 'prevent', 'bar'], 'ant.basics', 'permit মানে অনুমতি দেওয়া; তার বিপরীত forbid বা prohibit (নিষেধ করা)।'),
        ],
      }] },
    ],
  },
];

module.exports = { PAPERS };
