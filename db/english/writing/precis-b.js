'use strict';

/** Stage 7 précis tasks W7-07..W7-12: original passages of about 185 to 280 words. */

const p = (bn, en, keys) => ({ bn, en, keys });

const TASKS = [
  {
    id: 'W7-07',
    stage: 7,
    kind: 'precis',
    title: { en: 'Mobile phones and attention', bn: 'মোবাইল ফোন আর মনোযোগ' },
    topic: { en: 'Technology and study', bn: 'প্রযুক্তি আর পড়াশোনা' },
    minutes: 18,
    situation_bn: 'মোবাইল ফোন আর মনোযোগ নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `The mobile phone is a very useful tool, but it can also steal our attention. A student sits down to study with the phone beside the book. After a few minutes a message arrives. He reads it, replies to it and then looks at a short video. When he returns to the lesson, he has forgotten where he was.

Such breaks may seem small, yet they add up. An hour of study with many interruptions often gives less result than half an hour of quiet work. The mind cannot do two serious things well at the same time. Even a silent phone may disturb us, because we keep wondering whether someone has called or written.

We need not throw our phones away. A few simple habits can help. We can keep the phone in another room while we study. We can turn off the alerts that are not necessary. We can also fix a certain time for reading messages. In this way the phone remains our servant and does not become our master. When we control it, our attention stays with our work.`,
    points: [
      p('মোবাইল কাজের জিনিস, কিন্তু মনোযোগ কেড়ে নিতে পারে।', 'The phone is useful but can take away attention', [['phone', 'phones', 'mobile', 'mobiles'], ['attention', 'concentration', 'concentrate', 'focus', 'distract', 'distracts', 'distraction', 'disturb', 'disturbs']]),
      p('বারবার বাধা পড়লে পড়ার ফল কমে যায়।', 'Repeated breaks lower the result of study', [['interruption', 'interruptions', 'interrupt', 'interrupts', 'interrupted', 'breaks', 'break', 'disturbance', 'disturbances', 'distraction', 'distractions'], ['study', 'studies', 'studying', 'learning', 'work', 'lesson']]),
      p('ফোন চুপ থাকলেও মন সেদিকে যেতে পারে।', 'Even a silent phone can disturb', [['silent', 'quiet phone', 'not ringing', 'without ringing', 'without sound', 'no sound']]),
      p('কয়েকটা সহজ অভ্যাস: ফোন দূরে রাখা, alert বন্ধ করা, বার্তা পড়ার সময় ঠিক করা।', 'Simple habits: keep it away, stop alerts, fix a time', [['habit', 'habits', 'another room', 'away', 'alerts', 'alert', 'notifications', 'fixed time', 'set time']]),
      p('ফোনকে আমাদের নিয়ন্ত্রণে রাখতে হবে।', 'We must control the phone', [['control', 'controls', 'controlled', 'controlling', 'servant', 'master', 'discipline']]),
    ],
    model: {
      title: 'Keeping the Phone Under Control',
      text: 'Though helpful, the mobile phone can easily distract a student. Repeated interruptions break concentration and reduce what is learnt, because serious tasks cannot be done together. A silent phone may also occupy the mind. We need not give up phones. By keeping them away during study, stopping needless alerts and checking messages at set hours, we can control them and remain focused.',
    },
    notes_bn: [
      'message আর video-র ঘটনাটা উদাহরণ, তাই model-এ সেটা রাখা হয়নি।',
      'তিনটে অভ্যাস তিনটে আলাদা বাক্যে না লিখে এক বাক্যে গুছিয়ে দেওয়া হয়েছে।',
      '"serious tasks cannot be done together" — মূল যুক্তিটা নিজের শব্দে বলা হয়েছে।',
      'লেখকের সমাধান ফোন ফেলে দেওয়া নয়, নিয়ন্ত্রণ করা — এই কথাটা ঠিক রাখা হয়েছে।',
    ],
  },
  {
    id: 'W7-08',
    stage: 7,
    kind: 'precis',
    title: { en: 'Clean drinking water', bn: 'পরিষ্কার পানীয় জল' },
    topic: { en: 'Health', bn: 'স্বাস্থ্য' },
    minutes: 19,
    situation_bn: 'পানীয় জল নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `Water is necessary for life, but not every kind of water is safe to drink. Water may look clear and still carry germs that cause diseases such as cholera, typhoid and diarrhoea. Young children and old people suffer the most from these illnesses. When a family member falls ill, money is spent on medicine and working days are lost. Thus, unsafe water harms both health and income.

Germs often enter water through dirty surroundings. A pond that is used for washing clothes and bathing cattle is not fit for drinking. A tube well standing beside a dirty drain may also become unsafe. Even clean water can be spoiled at home if it is kept in an open pot or taken out with unwashed hands.

We can prevent much of this trouble. Drinking water should be taken from a tested source. Boiling kills most germs, but it does not remove harmful substances such as arsenic. Therefore, water sources should be examined from time to time. At home, the container should be covered and cleaned regularly. Safe water is not only the duty of the government. Every family and every village must take care of it. Care today can prevent suffering tomorrow.`,
    points: [
      p('পরিষ্কার দেখালেও জলে রোগজীবাণু থাকতে পারে।', 'Clear water may carry germs and cause disease', [['germ', 'germs', 'bacteria', 'disease', 'diseases', 'illness', 'illnesses']]),
      p('অসুস্থতায় স্বাস্থ্য আর আয় দুটোরই ক্ষতি হয়।', 'Unsafe water harms health and income', [['health', 'illness', 'illnesses', 'sick', 'disease', 'diseases'], ['income', 'money', 'earnings', 'earning', 'expense', 'expenses', 'cost', 'costs', 'working days', 'economic', 'financial']]),
      p('নোংরা পরিবেশ আর অসাবধানে রাখার কারণে জল দূষিত হয়।', 'Dirty surroundings and careless storage pollute water', [['dirty', 'dirt', 'filthy', 'filth', 'unclean', 'careless', 'carelessly', 'carelessness', 'pollute', 'polluted', 'pollution', 'contaminate', 'contaminated', 'contamination']]),
      p('ফোটালে জীবাণু মরে, কিন্তু arsenic যায় না; তাই জলের উৎস পরীক্ষা করা দরকার।', 'Boiling does not remove arsenic, so test sources', [['test', 'tested', 'testing', 'tests', 'examine', 'examined', 'examining', 'examination', 'check', 'checked', 'checking']]),
      p('নিরাপদ জলের দায়িত্ব সরকারের সঙ্গে পরিবার আর গ্রামেরও।', 'Government, families and villages share the duty', [['family', 'families', 'village', 'villages', 'community', 'everyone', 'everybody', 'people']]),
    ],
    model: {
      title: 'Safe Water, Healthy Families',
      text: 'Even clear water may contain disease-causing germs, and the resulting illness damages both health and earnings, especially affecting the young and the aged. Water is polluted by filthy surroundings and careless storage at home. To remain safe, people should use tested sources and keep vessels clean and covered. Boiling destroys most germs but not arsenic, so regular testing is essential. Families, villages and the government must share this responsibility.',
    },
    notes_bn: [
      'রোগের নামের তালিকা আর পুকুর, tube well-এর উদাহরণ বাদ দিয়ে সাধারণ কথাটা রাখা হয়েছে।',
      'arsenic-এর কথাটা উদাহরণ হলেও দরকারি শর্ত: ফোটানো সব বিপদ দূর করে না — তাই এটা রাখা হয়েছে।',
      '"filthy surroundings and careless storage" — দুটো কারণ কয়েকটা শব্দে।',
      'শেষে দায়িত্ব কার, সেটা এক বাক্যে বলা হয়েছে।',
    ],
  },
  {
    id: 'W7-09',
    stage: 7,
    kind: 'precis',
    title: { en: 'The value of small farmers’ markets', bn: 'ছোট চাষিদের বাজারের মূল্য' },
    topic: { en: 'Village economy', bn: 'গ্রামীণ অর্থনীতি' },
    minutes: 21,
    situation_bn: 'ছোট চাষিদের বাজার নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `In many villages and small towns, farmers bring their vegetables, fruit and fish to a local market once or twice a week. Such a market may look crowded and untidy, but it serves a great purpose. Here the grower can sell directly to the buyer. When there is no middleman, the farmer keeps a larger share of the price, and the buyer often pays less.

The food sold in these markets is usually fresh. A basket of spinach cut in the morning may reach a kitchen by noon. It has not travelled a long distance or remained in a store for many days. Because less transport and packing are needed, less fuel is used and less waste is created.

These markets also help people other than farmers. A tea seller, a van puller and a woman who sells home-made pickles all earn something on market day. Neighbours meet one another, exchange news and learn about prices and new seeds.

However, small markets face serious difficulties. Many have no roof, clean water, toilet or proper drain. In the rainy season the ground becomes muddy and goods are spoiled. Some buyers prefer large shops. If local bodies provide basic facilities and people buy from nearby growers, these markets can continue to support village life. They feed our homes and our local economy.`,
    points: [
      p('চাষি সরাসরি ক্রেতাকে বিক্রি করে, তাই দুজনেরই লাভ।', 'Direct sale benefits farmer and buyer', [['direct', 'directly', 'middleman', 'middlemen']]),
      p('খাবার টাটকা থাকে।', 'Food is fresh', [['fresh', 'freshness', 'freshly']]),
      p('পরিবহন কম লাগে, তাই জ্বালানি আর বর্জ্য কম।', 'Less transport means less fuel and waste', [['fuel', 'waste', 'wastage', 'transport', 'transportation', 'environment', 'pollution', 'packing']]),
      p('অন্য অনেকেও আয় করে, আর মানুষের মধ্যে যোগাযোগ হয়।', 'Others earn and neighbours meet', [['earn', 'earns', 'earning', 'earnings', 'income', 'livelihood', 'livelihoods', 'work', 'jobs', 'employment'], ['others', 'other', 'sellers', 'traders', 'vendors', 'workers', 'many people', 'neighbours', 'social', 'community', 'meet']]),
      p('পরিষেবার অভাব আর বড় দোকান বাজারের সমস্যা।', 'Lack of facilities and large shops cause difficulty', [['facility', 'facilities', 'amenities', 'roof', 'drain', 'drains', 'drainage', 'toilet', 'toilets', 'poor conditions', 'infrastructure']]),
      p('পরিষেবা দিলে আর স্থানীয় চাষির থেকে কিনলে বাজার টিকবে।', 'Facilities and local buying will keep the markets going', [['local', 'nearby'], ['buy', 'buying', 'bought', 'purchase', 'purchasing', 'support', 'supporting', 'provide', 'providing', 'help']]),
    ],
    model: {
      title: 'Why Local Markets Matter',
      text: 'Local farmers’ markets benefit growers and customers by allowing direct sales without middlemen. Their produce is generally fresh and needs little transport or packing, which reduces fuel use and waste. They also provide income to other small traders and bring people together. Yet poor facilities and competition from big shops threaten them. They can survive if local authorities improve basic amenities and residents purchase goods from nearby farmers.',
    },
    notes_bn: [
      'পালং শাক, চা-বিক্রেতা, ভ্যানচালকের উদাহরণ বাদ; "other small traders" বলে সবাইকে ধরা হয়েছে।',
      'মাথার ছাদ, জল, শৌচাগার, নর্দমা — এত নামের বদলে "poor facilities" লেখা হয়েছে।',
      '"However"-এর পরের সমস্যা আর সমাধান বাদ দেওয়া হয়নি।',
      'ভাবগুলো মূল লেখার ক্রমেই সাজানো।',
    ],
  },
  {
    id: 'W7-10',
    stage: 7,
    kind: 'precis',
    title: { en: 'Learning from failure', bn: 'ব্যর্থতা থেকে শেখা' },
    topic: { en: 'Character and effort', bn: 'চরিত্র আর চেষ্টা' },
    minutes: 22,
    situation_bn: 'ব্যর্থতা নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `Nobody likes to fail. When we do not pass an examination, we feel sad and ashamed. Some people then decide that they are not clever enough and stop trying. This is the real defeat. A single failure does not prove that a person is worthless. It only shows that a particular attempt, made in a particular way, has not succeeded.

Failure can teach us what success often hides. A successful student may not ask why the answers were right. A student who has done badly, however, has a good reason to look carefully at the paper. Perhaps some chapters were left unread, perhaps the time was not divided properly, or perhaps the questions were read in a hurry. Once the cause is known, it can be corrected. A young woman who failed a typing test noticed that she made many mistakes. She practised for accuracy and passed later.

To learn from failure, we must be honest with ourselves. It is easy to blame bad luck, a strict examiner or a noisy hall. Such excuses may comfort us, but they change nothing. We should also accept help from teachers and friends who can see our weak points. Families, too, have a duty. Harsh words can destroy a young person's confidence, while patient support can give the strength to try again. Failure is painful, but it can become the first step towards improvement.`,
    points: [
      p('একবার ব্যর্থ হলেই মানুষ অযোগ্য নয়; হাল ছাড়াই আসল হার।', 'One failure does not make a person unfit; giving up is the real defeat', [['fail', 'fails', 'failing', 'failure', 'failures'], ['worthless', 'incapable', 'useless', 'end', 'final', 'give up', 'giving up', 'stop trying', 'quit', 'quitting', 'defeat', 'try again']]),
      p('ব্যর্থতার কারণ খুঁজে বের করলে তা শোধরানো যায়।', 'Finding the cause allows correction', [['cause', 'causes', 'reason', 'reasons', 'mistake', 'mistakes', 'errors', 'weakness', 'weaknesses', 'faults'], ['correct', 'corrected', 'correcting', 'improve', 'improved', 'improvement', 'remove', 'removed', 'mend', 'overcome']]),
      p('অজুহাত না দিয়ে নিজের কাছে সৎ থাকতে হবে।', 'Be honest instead of making excuses', [['honest', 'honesty', 'honestly', 'excuse', 'excuses', 'blame', 'blaming', 'frank', 'truthful']]),
      p('শিক্ষক আর বন্ধুর সাহায্য নেওয়া দরকার।', 'Accept help from teachers and friends', [['teacher', 'teachers', 'friend', 'friends', 'others', 'guidance', 'advice'], ['help', 'helps', 'guidance', 'advice', 'accept', 'support']]),
      p('পরিবারের ধৈর্যের সমর্থন আবার চেষ্টা করার শক্তি দেয়।', 'Family support restores confidence', [['family', 'families', 'parents'], ['support', 'supporting', 'patience', 'patient', 'encourage', 'encouragement', 'encouraging', 'confidence', 'help']]),
    ],
    model: {
      title: 'Failure as a Teacher',
      text: 'Failure hurts, but it does not show that a person is useless; the true defeat lies in giving up. An unsuccessful attempt urges us to search for its causes and correct them, something that success seldom makes us do. To learn in this way, we must honestly admit our faults instead of offering excuses, and welcome guidance from teachers and friends. Patient family support, rather than harsh criticism, restores a young person’s confidence to try again. Thus failure can lead to improvement.',
    },
    notes_bn: [
      'typing test-এর গল্পটা উদাহরণ, তাই পুরোটা বাদ।',
      'পড়া বাকি থাকা, সময় ভাগ না করা — সম্ভাব্য কারণের তালিকাটাও বাদ; "causes" শব্দটাই যথেষ্ট।',
      '"Nobody likes to fail" আর শেষের "Failure is painful" একই কথা — একবার "Failure hurts" লেখা হয়েছে।',
      'শিরোনামে পুরো লেখার ভাবটা ধরা আছে: ব্যর্থতা শিক্ষা দেয়।',
    ],
  },
  {
    id: 'W7-11',
    stage: 7,
    kind: 'precis',
    title: { en: 'Public libraries in the digital age', bn: 'ডিজিটাল যুগে সাধারণ গ্রন্থাগার' },
    topic: { en: 'Education and society', bn: 'শিক্ষা আর সমাজ' },
    minutes: 24,
    situation_bn: 'ডিজিটাল যুগে গ্রন্থাগারের ভূমিকা নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `Some people say that public libraries are no longer needed. A mobile phone, they argue, can bring thousands of books and endless information to anyone in a few seconds. The argument seems reasonable, but it forgets several facts.

First, not everyone has a good phone, a steady internet connection or money for data. A library offers its members books, newspapers and sometimes computers at little or no cost. For a poor student who cannot buy costly guide books, this service may decide whether study continues or stops.

Secondly, all information on the internet is not reliable. False reports and careless answers spread quickly, and a new learner may not know which page to trust. A trained librarian can guide readers to suitable books and dependable sources. Thirdly, a library gives a quiet place for study. Many homes are small and noisy. In a reading room, a young person preparing for an examination can sit for hours without disturbance.

Libraries, however, cannot remain as they were fifty years ago. They should add digital materials, keep convenient hours, buy new books and remove the dust from their shelves. They may also arrange reading groups for children and classes that teach elderly people to use computers. Governments should provide money and staff, while local people should visit and support these places. The digital age has not made the library useless. It has given the library a wider task: to help every citizen find knowledge, understand it and use it wisely.`,
    points: [
      p('অনেকে ভাবে ফোনের যুগে গ্রন্থাগার আর দরকার নেই, কিন্তু তা ঠিক নয়।', 'Libraries are still needed in the digital age', [['library', 'libraries'], ['needed', 'necessary', 'useful', 'important', 'relevant', 'essential', 'valuable', 'need', 'matter', 'matters', 'useless', 'outdated', 'unnecessary']]),
      p('গরিব পাঠক কম খরচে বা বিনা খরচে বই পায়।', 'Free or cheap access for the poor', [['poor', 'free', 'cheap', 'cheaply', 'little cost', 'no cost', 'low cost', 'afford', 'needy']]),
      p('internet-এর সব তথ্য ভরসার নয়; librarian সঠিক উৎস দেখান।', 'Librarians guide readers to reliable sources', [['librarian', 'librarians', 'staff'], ['reliable', 'trustworthy', 'trusted', 'trust', 'dependable', 'correct', 'genuine', 'authentic', 'guide', 'guides', 'guidance', 'false']]),
      p('পড়ার জন্য শান্ত জায়গা দেয়।', 'A quiet place to study', [['quiet', 'peaceful', 'calm', 'silent', 'undisturbed']]),
      p('গ্রন্থাগারকে আধুনিক হতে হবে।', 'Libraries must modernise', [['digital', 'modern', 'modernise', 'modernised', 'modernize', 'change', 'changes', 'update', 'updated', 'adapt', 'improve', 'new books']]),
      p('সরকার আর স্থানীয় মানুষের সমর্থন দরকার।', 'Government and public support', [['government', 'governments', 'authorities', 'state'], ['support', 'supported', 'supporting', 'money', 'funds', 'funding', 'fund', 'help']]),
    ],
    model: {
      title: 'Libraries Still Matter',
      text: 'Despite easy access to information through phones, public libraries remain necessary. They supply reading material free or cheaply to those who cannot afford books or internet facilities. Their librarians direct learners to trustworthy sources amid widespread false information, and their reading rooms offer a quiet atmosphere for study. However, libraries must modernise by providing digital resources, new books, suitable timings and community programmes. With government funds and public support, they can help all citizens gain and wisely use knowledge.',
    },
    notes_bn: [
      'শুরুর বিরোধী মত আর তার উত্তর এক কথায় "Despite easy access to information" হয়েছে।',
      '"First, Secondly, Thirdly" তুলে তিনটে কারণ দুটো বাক্যে জোড়া হয়েছে।',
      'শিশুদের পাঠচক্র আর বয়স্কদের computer class উদাহরণ; "community programmes" বলে ধরা হয়েছে।',
      'ধুলো ঝাড়ার মতো খুঁটিনাটি বাদ; আধুনিক হওয়ার মূল ভাবটা রাখা হয়েছে।',
    ],
  },
  {
    id: 'W7-12',
    stage: 7,
    kind: 'precis',
    title: { en: 'Discipline and freedom', bn: 'শৃঙ্খলা আর স্বাধীনতা' },
    topic: { en: 'Values and society', bn: 'মূল্যবোধ আর সমাজ' },
    minutes: 25,
    situation_bn: 'স্বাধীনতা আর শৃঙ্খলার সম্পর্ক নিয়ে লেখা অনুচ্ছেদটা পড়ো, তারপর একটা শিরোনাম দিয়ে প্রায় এক-তৃতীয়াংশ দৈর্ঘ্যে তার précis লেখো।',
    source: `Many young people think that discipline and freedom are enemies. To them, freedom means doing whatever one likes, at any hour and in any manner, while discipline means rules that tie the hands. This view is natural, but it is mistaken. In fact, the two depend on each other.

Consider a busy road. If every driver moved as he pleased and ignored the signals, nobody would be free to travel. Accidents would be frequent. Traffic rules limit each driver a little, but they allow all of them to reach their places safely. The same is true of a classroom or a family. When one person claims unlimited freedom to shout, others lose their freedom to study, work or rest. My right to act ends where it begins to harm another person.

Discipline is also necessary for personal freedom. A person who cannot control his habits is not really free. On the other hand, a person who practises music every day slowly gains the freedom to play any tune with ease. Regular effort gives us abilities, and abilities widen our choices.

Yet discipline should not be confused with blind obedience. Rules made only to frighten people, or to protect the power of a few, do not build character. Good rules have clear reasons, apply equally to all and can be changed when they cause injustice. Citizens may question them peacefully. The best discipline is that which grows from within, when a person follows what is right even though nobody is watching. Such self-control does not destroy freedom. It protects it, both for ourselves and for those around us.`,
    points: [
      p('শৃঙ্খলা আর স্বাধীনতা শত্রু নয়, একে অন্যের উপর নির্ভর করে।', 'Discipline and freedom depend on each other', [['discipline', 'rules', 'self-control'], ['freedom', 'free', 'liberty']]),
      p('নিয়ম সকলের স্বাধীনতা রক্ষা করে; একজনের স্বাধীনতা অন্যের ক্ষতি করতে পারে না।', 'Rules protect everyone; freedom must not harm others', [['others', 'another', 'everyone', 'everybody', 'all', 'society'], ['harm', 'harming', 'rights', 'protect', 'protects', 'safeguard', 'safeguards', 'safe', 'limit', 'limits', 'secure']]),
      p('নিজেকে নিয়ন্ত্রণ করলে দক্ষতা বাড়ে আর বেছে নেওয়ার সুযোগ বাড়ে।', 'Self-control builds ability and choice', [['habit', 'habits', 'practice', 'effort', 'self-control', 'control'], ['ability', 'abilities', 'skill', 'skills', 'choice', 'choices', 'opportunities', 'capacity']]),
      p('শৃঙ্খলা মানে অন্ধ আনুগত্য নয়; ভালো নিয়ম ন্যায্য আর সকলের জন্য সমান।', 'Not blind obedience; rules must be fair', [['blind', 'blindly', 'fair', 'just', 'reasonable', 'equal', 'equally', 'unjust', 'injustice', 'question', 'questioned']]),
      p('সেরা শৃঙ্খলা ভিতর থেকে আসে, আর তা স্বাধীনতাকে রক্ষা করে।', 'The best discipline comes from within and protects freedom', [['within', 'inner', 'self-discipline', 'self-control', 'self-discipline', 'voluntary', 'voluntarily', 'willingly', 'own accord', 'responsible', 'responsibility']]),
    ],
    model: {
      title: 'Discipline, the Guardian of Freedom',
      text: 'Freedom and discipline are not opposed but dependent on each other. Rules that restrain individuals slightly protect the safety and rights of all, for nobody’s liberty permits harm to others. Self-control also makes a person truly free, since good habits and steady practice develop skills and increase choices. Discipline, however, does not mean blind obedience: rules must be reasonable, equal for everyone and open to peaceful questioning. The finest discipline comes willingly from within, even when nobody is watching, and safeguards the liberty of ourselves and those around us.',
    },
    notes_bn: [
      'রাস্তার যানবাহন আর গান অভ্যাসের উদাহরণ; model-এ শুধু তাদের থেকে পাওয়া ভাবটা আছে।',
      '"My right" দিয়ে লেখা বাক্যটা "nobody’s liberty permits harm to others" হয়েছে — précis-এ first person থাকে না।',
      '"Yet"-এর পরের সতর্কতা (অন্ধ আনুগত্য নয়) বাদ দিলে লেখকের মত অর্ধেক থেকে যায়।',
      'শিরোনাম মূল সম্পর্কটা বলে: শৃঙ্খলা স্বাধীনতাকে রক্ষা করে।',
    ],
  },
];

module.exports = { TASKS };
