'use strict';

/** Clerkship Part II (English) practice papers. Shape: see papers.js. All texts are original. */

const p = (bn, en, keys, type = null) => ({ bn, en, keys, w: type });
const s = (bn, accept, concept, hint_bn) => ({ bn, accept, concept, hint_bn });
const idea = (bn, en, keys) => ({ bn, en, keys });

const NOTE_BN = 'Part II-তে English আর বাংলা মিলিয়ে সময় এক ঘণ্টা, তাই এখানে English অংশের জন্য ৩০ মিনিট ধরা হয়েছে। নম্বরের ভাগ ২০১৯ সালের প্রশ্নপত্র অনুযায়ী দেওয়া; এটা বদলাতে পারে, তাই সর্বশেষ বিজ্ঞপ্তি দেখে নিও।';

const PAPERS = [
  // ================================================================================================ X-C1
  {
    id: 'X-C1', exam: 'clerkship',
    title: { en: 'Clerkship Part II: practice paper 1', bn: 'Clerkship Part II: অনুশীলন পেপার ১' },
    minutes: 30, marks: 50,
    note_bn: NOTE_BN,
    sections: [
      {
        marks: 15, minutes: 10,
        tasks: [{
          id: 'X-C1-1', kind: 'newspaper',
          title: { en: 'A New Skill Training Centre', bn: 'একটি নতুন দক্ষতা প্রশিক্ষণ কেন্দ্র' },
          topic: { en: 'Opening of a skill training centre', bn: 'দক্ষতা প্রশিক্ষণ কেন্দ্রের উদ্বোধন' },
          minutes: 10, words: { min: 90, max: 130 },
          situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। শিমুলপুরে একটা নতুন দক্ষতা প্রশিক্ষণ কেন্দ্র খোলা হয়েছে। নিচের বিন্দুগুলো থেকে ৫ মার্চের কাগজের জন্য প্রতিবেদন লেখো।',
          reporter: { place: 'Shimulpur', date: '5 March' },
          points: [
            p('একটা নতুন দক্ষতা প্রশিক্ষণ কেন্দ্র খোলা হল', 'a new skill training centre opened', [['skill*', 'training', 'vocational'], ['centre', 'center', 'institute'], ['open*', 'inaugurat*', 'inagurat*', 'start*', 'launch*', 'began', 'set up']], 'what'),
            p('শিমুলপুর বাসস্ট্যান্ডের কাছে', 'near Shimulpur bus stand', [['shimulpur'], ['bus stand', 'busstand', 'bus stop', 'bus terminus', 'bus station']], 'where'),
            p('৪ মার্চ', 'on 4 March', [['4 march', '4th march', 'march 4', 'march 4th', '4th of march', 'yesterday']], 'when'),
            p('ব্লক উন্নয়ন আধিকারিক (Block Development Officer) উদ্বোধন করেন', 'the Block Development Officer inaugurated it', [['block development officer', 'bdo', 'b d o'], ['open*', 'inaugurat*', 'inagurat*', 'launch*', 'start*']], 'who'),
            p('তিনটি কোর্স: সেলাই, কম্পিউটার আর মোবাইল ফোন সারাই', 'three courses: tailoring, computer and mobile phone repairing', [['tailor*', 'sewing', 'stitching'], ['computer*'], ['mobile*', 'cell phone*', 'phone*'], ['repair*', 'servicing', 'mending']], 'what'),
            p('প্রথম ব্যাচে ৬০ জন ভর্তি হয়েছেন, তাঁদের মধ্যে ২৫ জন মহিলা', '60 students in the first batch, including 25 women', [['60', 'sixty'], ['25', 'twenty five'], ['women', 'woman', 'female*', 'ladies', 'girls']], 'who'),
            p('প্রতিটি কোর্স ছয় মাসের, কোনো ফি লাগবে না', 'each course six months long; no fee', [['six month*', '6 month*', 'six-month*', '6-month*', 'half a year'], ['free', 'no fee*', 'without fee*', 'without any fee*', 'no charge*', 'without any charge*', 'not have to pay', 'need not pay', 'no money']], 'how'),
            p('উদ্দেশ্য: এলাকার যুবক-যুবতীদের কাজ পেতে সাহায্য করা', 'aim: to help the young people of the area to get jobs', [['young*', 'youth*'], ['job*', 'work', 'employ*', 'earn*']], 'why'),
            p('কেন্দ্রের অধ্যক্ষ বলেন, পরের বছর আরও দুটি কোর্স যোগ করা হবে', 'the Principal said two more courses would be added next year', [['principal', 'head of the centre', 'head of the center', 'head of the institute'], ['two more', '2 more', 'two new', '2 new', 'two other', 'another two'], ['next year', 'coming year', 'following year']], 'who'),
          ],
          model: `New Skill Training Centre Opens at Shimulpur
By a Staff Correspondent

Shimulpur, 5 March: A new skill training centre was opened near Shimulpur bus stand on 4 March. The Block Development Officer inaugurated it.

The centre will offer three courses in tailoring, computer work and mobile phone repairing. As many as 60 students, including 25 women, have joined the first batch.

Each course will run for six months, and no fee will be charged. The aim of the centre is to help the young people of the area to get jobs.

The Principal of the centre said that two more courses would be added next year.`,
          notes_bn: [
            'শিরোনাম ছোট আর বর্তমান কালে (Opens), শেষে full stop নেই।',
            'প্রথম অনুচ্ছেদেই কী, কোথায়, কবে আর কে উদ্বোধন করলেন বলা হয়েছে।',
            'ভবিষ্যতের কথায় will, আর said-এর পরে would বসেছে।',
            'নিজের মত নেই, শুধু দেওয়া তথ্য গুছিয়ে লেখা।',
          ],
        }],
      },
      {
        marks: 15, minutes: 9,
        tasks: [{
          id: 'X-C1-2', kind: 'precis',
          title: { en: 'Helping Our Neighbours', bn: 'প্রতিবেশীকে সাহায্য করা' },
          topic: { en: 'Good neighbours', bn: 'ভালো প্রতিবেশী' },
          minutes: 9,
          situation_bn: 'নিচের অনুচ্ছেদটি প্রতিবেশী সম্পর্কে। এটি পড়ে মূল অংশের প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে নিজের ভাষায় précis লেখো এবং একটি শিরোনাম দাও।',
          source: `Our neighbours are the people who live closest to us, so they can reach us first when we are in trouble. When someone falls ill at midnight, or a fire breaks out in a kitchen, it is the family next door that comes running. For this reason we should keep good relations with those around us.

Good relations do not grow by themselves. We have to help others before we expect help from them. We may fetch medicine for an old man, look after a child while the mother is at the market, or lend a ladder for a day. These are small acts and cost very little, yet people remember them for a long time.

We should also avoid giving trouble. Loud noise, rubbish thrown near another door and needless gossip can easily spoil a friendship. A good neighbour is helpful in times of need and also careful in daily behaviour. Where neighbours trust one another, life becomes safer and happier for everybody.`,
          points: [
            idea('প্রতিবেশীরা কাছে থাকেন বলে বিপদে সবার আগে পৌঁছন', 'neighbours live near, so they help first in trouble', [['neighbo*', 'next door'], ['trouble', 'danger', 'need', 'difficult*', 'emergency', 'emergencies', 'crisis']]),
            idea('আগে নিজে সাহায্য করতে হবে, ছোট কাজেই সম্পর্ক গড়ে ওঠে', 'we should help others first, even through small acts', [['help*', 'assist*', 'support*'], ['small', 'little', 'simple']]),
            idea('প্রতিবেশীর অসুবিধা করা চলবে না', 'we should not disturb them', [['trouble', 'disturb*', 'noise', 'annoy*', 'bother*', 'harm*', 'inconvenien*', 'gossip', 'problem*']]),
            idea('পরস্পরের ওপর বিশ্বাস থাকলে জীবন নিরাপদ ও সুখের হয়', 'mutual trust makes life safe and happy', [['safe*', 'secur*'], ['happ*', 'pleasant', 'joyful', 'peaceful']]),
          ],
          model: {
            title: 'The Value of Good Neighbours',
            text: 'Neighbours are the first to assist us in any emergency because they live nearby. To build friendly ties with them, we should offer help willingly, even in little matters, before asking for anything. We must also never disturb them through careless conduct. Where there is mutual trust, everyone enjoys a secure and pleasant life.',
          },
          notes_bn: [
            'ওষুধ আনা, মই ধার দেওয়ার মতো উদাহরণ বাদ গেছে, শুধু মূল কথা আছে।',
            'মাঝরাতে অসুখ আর রান্নাঘরে আগুনের কথা একটি শব্দে ধরা হয়েছে: emergency।',
            'নিজের ভাষায় লেখা, মূল অংশের বাক্য তুলে দেওয়া হয়নি।',
            'শিরোনাম ছোট, আর পুরো অনুচ্ছেদের বিষয়টা বোঝায়।',
          ],
        }],
      },
      {
        marks: 20, minutes: 11,
        tasks: [{
          id: 'X-C1-3', kind: 'passage',
          title: { en: 'A Day at the Post Office', bn: 'ডাকঘরে একটি দিন' },
          topic: { en: 'Daily life', bn: 'দৈনন্দিন জীবন' },
          sentences: [
            s('গত সোমবার আমি আমার বাবার সঙ্গে ডাকঘরে গিয়েছিলাম।', [
              'Last Monday I went to the post office with my father.',
              'I went to the post office with my father last Monday.',
              'Last Monday, I visited the post office with my father.',
              'On Monday last, I went to the post office with my father.',
              'My father and I went to the post office last Monday.',
              'I accompanied my father to the post office last Monday.',
            ], 'tense.past_simple.positive', 'গত সোমবার — last Monday, তাই past tense: went।'),
            s('আমরা যখন পৌঁছলাম, তখন কাউন্টারের সামনে লম্বা লাইন ছিল।', [
              'When we arrived, there was a long queue in front of the counter.',
              'There was a long queue in front of the counter when we arrived.',
              'When we reached there, there was a long queue before the counter.',
              'When we got there, there was a long line in front of the counter.',
              'On our arrival, there was a long queue at the counter.',
              'We found a long queue in front of the counter when we reached there.',
            ], 'there.is_are', 'লাইন ছিল — there was a long queue।'),
            s('আমার বাবা দিল্লিতে আমার কাকাকে একটি পার্সেল পাঠাতে চেয়েছিলেন।', [
              'My father wanted to send a parcel to my uncle in Delhi.',
              'My father wanted to send my uncle in Delhi a parcel.',
              'My father wished to send a parcel to my uncle in Delhi.',
              'My father wanted to post a parcel to my uncle in Delhi.',
              'My father wished to send my uncle in Delhi a parcel.',
              'My father intended to send a parcel to my uncle in Delhi.',
            ], 'nonfinite.infinitive', 'পাঠাতে চেয়েছিলেন — wanted to send।'),
            s('একজন কর্মী পার্সেলটি ওজন করলেন এবং খরচ জানালেন।', [
              'An employee weighed the parcel and told us the charge.',
              'A worker weighed the parcel and told us the cost.',
              'A member of the staff weighed the parcel and told us the charge.',
              'An employee weighed the parcel and informed us of the charge.',
              'A clerk weighed the parcel and told us how much it would cost.',
              'The parcel was weighed by an employee, who told us the charge.',
              'One of the staff weighed the parcel and stated the cost.',
            ], 'join.conjunctions', 'দুটি কাজ and দিয়ে জোড়ো: weighed … and told …'),
            s('আমি দেখলাম, অনেকে সেখানে টাকা জমা রাখতে এসেছেন।', [
              'I saw that many people had come there to deposit money.',
              'I noticed that many people had come there to deposit money.',
              'I saw that many had come there to deposit money.',
              'I found that a lot of people had come there to deposit money.',
              'I saw many people who had come there to deposit money.',
              'I noticed that a number of people had come there to deposit their money.',
            ], 'complex.noun_clause', 'দেখলাম যে … — I saw that …; আগেই এসেছেন — had come।'),
            s('সেখানে একজন বৃদ্ধা নিজের ফর্ম পূরণ করতে পারছিলেন না।', [
              'An old woman there could not fill in her form.',
              'There, an old woman could not fill up her form.',
              'An old lady there was unable to fill in her form.',
              'An elderly woman there was not able to fill in her form.',
              'An old woman there was unable to fill out her form.',
              'There was an old woman who could not fill in her form.',
            ], 'modal.ability', 'পারছিলেন না — could not / was unable to।'),
            s('আমি খুশি হয়ে তাঁকে সাহায্য করলাম।', [
              'I gladly helped her.',
              'I helped her gladly.',
              'I was happy to help her.',
              'I was glad to help her.',
              'I happily helped her.',
              'I helped her with pleasure.',
              'I felt happy to help her.',
            ], 'adv.manner_place_time', 'খুশি হয়ে — gladly; তাঁকে (মহিলা) — her।'),
            s('কাজ শেষ হলে আমরা দুপুরের আগেই বাড়ি ফিরলাম।', [
              'After our work was over, we returned home before noon.',
              'When the work was finished, we came back home before noon.',
              'We returned home before noon after finishing our work.',
              'Having finished our work, we returned home before noon.',
              'When our work was done, we went back home before noon.',
              'We came home before noon when our work was over.',
            ], 'complex.adverb_clause', 'বাড়ি ফিরলাম — returned home (home-এর আগে to বসে না)।'),
          ],
        }],
      },
    ],
  },
  // ================================================================================================ X-C2
  {
    id: 'X-C2', exam: 'clerkship',
    title: { en: 'Clerkship Part II: practice paper 2', bn: 'Clerkship Part II: অনুশীলন পেপার ২' },
    minutes: 30, marks: 50,
    note_bn: NOTE_BN,
    sections: [
      {
        marks: 15, minutes: 10,
        tasks: [{
          id: 'X-C2-1', kind: 'official',
          title: { en: 'Damage Caused by a Power Failure', bn: 'বিদ্যুৎ বিভ্রাটে ক্ষতি' },
          topic: { en: 'Damage to office computers', bn: 'অফিসের কম্পিউটারের ক্ষতি' },
          minutes: 10, words: { min: 90, max: 130 },
          situation_bn: 'ধরে নাও তুমি পলাশডাঙা ব্লক অফিসের একজন ক্লার্ক, তোমার নাম S. Mondal। বিদ্যুৎ বিভ্রাটে অফিসের কম্পিউটার নষ্ট হয়েছে। নিচের বিন্দুগুলো থেকে Head of Office-কে প্রতিবেদন লেখো।',
          reporter: { to: 'The Head of Office, Palashdanga Block Office', from: 'Clerk, Palashdanga Block Office', date: '10 June 2026' },
          points: [
            p('বিদ্যুৎ বিভ্রাটে অফিসের কম্পিউটার নষ্ট হয়েছে', 'a power failure damaged office computers', [['power', 'electric*', 'current', 'voltage'], ['computer*'], ['damag*', 'harm*', 'spoil*', 'spoilt', 'out of order', 'destroy*']], 'what'),
            p('আমাদের অফিসের রেকর্ড রুমে', 'in the record room of our office', [['record room', 'records room', 'record section']], 'where'),
            p('৯ জুন দুপুর প্রায় ২টোয়', 'on 9 June at about 2 p.m.', [['9 june', '9th june', 'june 9', 'june 9th', '9th of june', 'yesterday'], ['2', 'two', '2pm']], 'when'),
            p('বিদ্যুৎ হঠাৎ চলে যায়, কয়েক মিনিট পরে খুব বেশি ভোল্টেজ নিয়ে ফিরে আসে', 'power went off suddenly and came back after a few minutes with very high voltage', [['sudden*', 'all of a sudden'], ['high voltage', 'higher voltage', 'very high', 'excess voltage', 'excessive voltage', 'voltage surge', 'high volt*']], 'how'),
            p('তিনটি কম্পিউটার আর একটি প্রিন্টার নষ্ট হয়', 'three computers and a printer damaged', [['three', '3'], ['printer']], 'what'),
            p('যে ফাইলগুলো save করা হয়নি, তার কয়েকটি হারিয়ে গেছে', 'some unsaved files were lost', [['file*', 'data', 'work', 'document*'], ['lost', 'lose', 'loss', 'deleted', 'erased', 'gone']]),
            p('কেউ আহত হননি', 'no one was hurt', [['no one', 'nobody', 'none', 'no person', 'no staff', 'not anyone', 'no injur*', 'no casualt*']]),
            p('একজন ইলেকট্রিশিয়ান পরীক্ষা করে বলেছেন, UPS পুরোনো আর অকেজো ছিল', 'an electrician examined and said the UPS was old and not working', [['electrician'], ['ups'], ['old']], 'why'),
            p('বিদ্যুৎ দপ্তরকে টেলিফোনে জানানো হয়েছে', 'the Electricity Department informed by telephone', [['electricity department', 'electric department', 'electricity office', 'electric office', 'power department', 'electricity board'], ['inform*', 'told', 'call*', 'phoned', 'telephoned', 'notified', 'report*']]),
            p('প্রস্তাব: কম্পিউটারগুলো তাড়াতাড়ি সারানো হোক আর নতুন UPS কেনা হোক', 'suggestion: repair the computers quickly and buy a new UPS', [['repair*'], ['new ups', 'new u p s'], ['buy*', 'bought', 'purchas*', 'provid*', 'install*', 'replac*', 'arrang*', 'suppl*']]),
          ],
          model: `To
The Head of Office, Palashdanga Block Office

Date: 10 June 2026

Subject: Power failure and damaged computers

Sir,
I report that a power failure damaged some computers in the record room of our office at about 2 p.m. on 9 June.

The power went off suddenly and returned after a few minutes with very high voltage. As a result, three computers and a printer were damaged. Some files which had not been saved were lost. No one was hurt.

An electrician examined the system and said that the UPS was old and out of order. The Electricity Department has been informed by telephone.

I request that the computers be repaired quickly and a new UPS be bought.

Yours faithfully,
S. Mondal
Clerk, Palashdanga Block Office`,
          notes_bn: [
            'To, Date, Subject, Sir, Yours faithfully — দাপ্তরিক ধাঁচ পুরো আছে।',
            'প্রথম বাক্যেই কী ঘটেছে, কোথায় আর কবে বলা হয়েছে।',
            'আগে থেকে save না করার কথায় had not been saved (past perfect) বসেছে।',
            'শেষে স্পষ্ট প্রস্তাব: I request that … be repaired।',
          ],
        }],
      },
      {
        marks: 15, minutes: 9,
        tasks: [{
          id: 'X-C2-2', kind: 'precis',
          title: { en: 'Good Handwriting and Neat Work', bn: 'সুন্দর হাতের লেখা ও পরিচ্ছন্ন কাজ' },
          topic: { en: 'Handwriting', bn: 'হাতের লেখা' },
          minutes: 9,
          situation_bn: 'নিচের অনুচ্ছেদটি হাতের লেখা সম্পর্কে। এটি পড়ে মূল অংশের প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে নিজের ভাষায় précis লেখো এবং একটি শিরোনাম দাও।',
          source: `Even in the age of computers, good handwriting has not lost its value. We still write answers in examinations, fill in forms, keep registers and leave short notes for others. When the writing is clear, the reader understands it quickly and makes fewer mistakes. When it is careless, a figure may be read wrongly, a name may be misspelt and much time may be wasted.

Neat work also tells something about the person who has done it. A clean page with proper margins, straight lines and few corrections suggests patience and care. An examiner who reads hundreds of scripts naturally feels pleased when he finds such a page.

Good handwriting is not only a gift from birth. Most people can improve it by regular practice. They should write slowly at first, give each letter its correct shape and leave equal space between words. Speed will come gradually. A few minutes of practice every day can bring a great change within some months.`,
          points: [
            idea('কম্পিউটারের যুগেও হাতের লেখার দাম আছে', 'handwriting is still important in the computer age', [['handwriting', 'hand writing', 'writing'], ['computer*', 'still', 'today', 'modern', 'nowadays']]),
            idea('স্পষ্ট লেখায় ভুল কম হয়, সময় বাঁচে', 'clear writing prevents mistakes and saves time', [['clear*', 'legible', 'readable'], ['mistake*', 'error*', 'confusion', 'time', 'quick*', 'easil*', 'understand*', 'understood']]),
            idea('পরিচ্ছন্ন কাজে যত্ন আর ধৈর্যের পরিচয় মেলে', 'neat work shows care and patience', [['neat*', 'clean*', 'tidy'], ['care', 'careful*', 'patien*']]),
            idea('নিয়মিত অভ্যাসে হাতের লেখা ভালো করা যায়', 'handwriting can be improved by regular practice', [['improv*', 'better', 'develop*'], ['practi*']]),
          ],
          model: {
            title: 'The Value of Neat Handwriting',
            text: 'Good handwriting remains important despite the use of computers. Clear writing is easy to understand, prevents errors and saves time. Neat work also reflects the writer’s care and patience, which naturally pleases examiners. People can generally improve their handwriting through daily practice, beginning slowly with properly shaped letters and suitable spacing.',
          },
          notes_bn: [
            'form, register, note — এসব উদাহরণ বাদ দেওয়া হয়েছে।',
            'তিনটি অনুচ্ছেদের মূল কথা ক্রম মেনে একটি অনুচ্ছেদে এসেছে।',
            '"প্রায় সবাই পারে" ভাবটা generally দিয়ে রাখা হয়েছে, বাড়িয়ে বলা হয়নি।',
            'শিরোনাম ছোট, আর শেষে full stop নেই।',
          ],
        }],
      },
      {
        marks: 20, minutes: 11,
        tasks: [{
          id: 'X-C2-3', kind: 'passage',
          title: { en: 'My Grandmother Learns to Read', bn: 'আমার ঠাকুমা পড়তে শিখলেন' },
          topic: { en: 'Education', bn: 'শিক্ষা' },
          sentences: [
            s('আমার ঠাকুমা ছোটবেলায় স্কুলে যেতে পারেননি।', [
              'My grandmother could not go to school in her childhood.',
              'My grandmother could not attend school when she was a child.',
              'In her childhood, my grandmother could not go to school.',
              'My grandmother was unable to go to school as a child.',
              'My grandmother was not able to attend school in her childhood.',
              'As a child, my grandmother could not go to school.',
            ], 'modal.ability', 'যেতে পারেননি — could not go।'),
            s('ষাট বছর বয়সে তিনি পড়তে শেখার সিদ্ধান্ত নিলেন।', [
              'At the age of sixty, she decided to learn to read.',
              'She decided to learn to read at the age of sixty.',
              'At sixty, she decided to learn how to read.',
              'When she was sixty, she decided to learn to read.',
              'At the age of sixty, she made up her mind to learn to read.',
              'At the age of 60, she decided to learn to read.',
            ], 'nonfinite.infinitive', 'সিদ্ধান্ত নিলেন — decided to …'),
            s('প্রথমে আমাদের কয়েকজন প্রতিবেশী তাঁকে নিয়ে হাসাহাসি করতেন।', [
              'At first, some of our neighbours used to laugh at her.',
              'At first, a few of our neighbours used to laugh at her.',
              'In the beginning, some of our neighbours laughed at her.',
              'Some of our neighbours would laugh at her at first.',
              'At first, a few of our neighbours made fun of her.',
              'In the beginning, some of our neighbours used to make fun of her.',
            ], 'tense.used_to', 'আগে বারবার হত — used to laugh; laugh at her।'),
            s('কিন্তু তিনি তাঁদের কথায় কান দেননি।', [
              'But she did not pay any attention to their words.',
              'But she paid no attention to what they said.',
              'However, she did not listen to them.',
              'But she took no notice of their words.',
              'But she paid no heed to their remarks.',
              'But she did not care about what they said.',
              'But she ignored their words.',
            ], 'phrasal.daily', 'কান না দেওয়া — pay no attention to / take no notice of।'),
            s('প্রতিদিন সন্ধ্যায় আমার ছোট বোন তাঁকে অক্ষর শেখাত।', [
              'Every evening my younger sister taught her the letters.',
              'My younger sister taught her the letters every evening.',
              'Every evening, my younger sister used to teach her the alphabet.',
              'My younger sister used to teach her the letters every evening.',
              'Each evening my younger sister would teach her letters.',
              'My younger sister taught the letters to her every evening.',
            ], 'pattern.svoo', 'কাকে (her) আর কী (the letters) — teach her the letters।'),
            s('ছয় মাসের মধ্যে তিনি সহজ বই পড়তে পারলেন।', [
              'Within six months, she was able to read simple books.',
              'Within six months, she could read easy books.',
              'She was able to read simple books within six months.',
              'She could read easy books within six months.',
              'In six months, she managed to read simple books.',
              'Within six months, she became able to read easy books.',
            ], 'modal.ability', 'ছয় মাসের মধ্যে — within six months।'),
            s('এখন তিনি রোজ সকালে খবরের কাগজ পড়েন।', [
              'Now she reads the newspaper every morning.',
              'She now reads the newspaper every morning.',
              'Now she reads a newspaper every morning.',
              'Every morning she now reads the newspaper.',
              'These days, she reads the newspaper each morning.',
              'Now, she reads the newspaper daily in the morning.',
            ], 'tense.present_simple.third_person_s', 'রোজকার অভ্যাস — she reads।'),
            s('তাঁর কাছ থেকে আমি শিখেছি যে নতুন কিছু শেখার কোনো বয়স নেই।', [
              'I have learnt from her that there is no age limit for learning something new.',
              'From her, I have learnt that there is no age limit for learning something new.',
              'She has taught me that there is no age limit for learning something new.',
              'I have learned from her that it is never too late to learn something new.',
              'From her I have learnt that one is never too old to learn something new.',
              'I have learnt from her that there is no fixed age for learning something new.',
            ], 'complex.noun_clause', 'শিখেছি যে … — I have learnt that …'),
          ],
        }],
      },
    ],
  },
];

module.exports = { PAPERS };
