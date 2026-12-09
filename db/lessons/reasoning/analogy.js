'use strict';

// Chapter lesson: Analogy (and its twin skill, classification / odd one out). Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'analogy',
  title: t('Analogy', 'সাদৃশ্য (অ্যানালজি)'),
  emoji: '🔗',
  intro: t(
    'A bird lives in a nest; a bee lives in a hive. An analogy question shows you one pair of things that are linked in some way and asks you to finish a second pair that is linked in exactly the same way. The pairs can be words, numbers or groups of letters.',
    'পাখি থাকে বাসায়, মৌমাছি থাকে মৌচাকে। সাদৃশ্যের প্রশ্নে একটা জোড়া দেওয়া থাকে, যাদের মধ্যে একটা সম্পর্ক আছে; ঠিক সেই একই সম্পর্ক দিয়ে দ্বিতীয় জোড়াটা পূরণ করতে হয়। জোড়াগুলো শব্দ, সংখ্যা বা অক্ষরের গুচ্ছ হতে পারে।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('What does A : B :: C : ? mean?', 'A : B :: C : ? মানে কী?'),
          body: t(
            r`Read it like this: "**A is to B, as C is to ?**"

- The single colon ( : ) means "is related to".
- The double colon ( :: ) means "in the same way as".

So **Cow : Calf :: Dog : ?** says: "a cow is related to a calf in the same way as a dog is related to ___". A calf is the young one of a cow, so the answer is the young one of a dog: **Puppy**.

Your whole job: find **how A is linked to B**, then find what is linked to C **in the same way, in the same order**.`,
            r`এভাবে পড়ো: "**A-র সঙ্গে B-র যে সম্পর্ক, C-র সঙ্গে ? -এর সেই সম্পর্ক**"।

- একটা কোলন ( : ) মানে "এর সঙ্গে সম্পর্কিত"।
- দুটো কোলন ( :: ) মানে "ঠিক একইভাবে"।

তাই **Cow (গরু) : Calf (বাছুর) :: Dog (কুকুর) : ?** বলছে: গরুর সঙ্গে বাছুরের যে সম্পর্ক, কুকুরের সঙ্গে ___-এর সেই সম্পর্ক। বাছুর হল গরুর বাচ্চা, তাই উত্তর কুকুরের বাচ্চা: **Puppy (কুকুরছানা)**।

তোমার কাজ শুধু এটুকু: **A আর B কীভাবে জোড়া** তা খুঁজে বের করো, তারপর **একই সম্পর্কে, একই ক্রমে** C-র সঙ্গে কোনটা জোড়া তা বের করো।`,
          ),
        },
        {
          heading: t('Make a sentence that links the pair', 'জোড়াটাকে জুড়ে একটা বাক্য বানাও'),
          body: t(
            r`The easiest trick: turn the first pair into a short, clear sentence.

- Carpenter : Saw → "A carpenter **works with** a saw." (worker : tool)
- Poet : Poem → "A poet **makes** a poem." (worker : product)
- Lion : Roar → "The **sound** a lion makes is a roar." (animal : sound)
- Petal : Flower → "A petal **is a part of** a flower." (part : whole)

Now put C into the **same sentence** and fill the blank. If your sentence is vague ("they are connected"), more than one option will fit. Make it exact.

Numbers and letters work the same way: the "sentence" becomes a rule, like "B is the square of A" or "every letter moves 1 step forward".`,
            r`সবচেয়ে সহজ কৌশল: প্রথম জোড়াকে একটা ছোটো, স্পষ্ট বাক্যে বদলে ফেলো।

- Carpenter (ছুতোর) : Saw (করাত) → "ছুতোর করাত **দিয়ে কাজ করে**।" (কর্মী : যন্ত্র)
- Poet (কবি) : Poem (কবিতা) → "কবি কবিতা **তৈরি করেন**।" (কর্মী : তৈরি জিনিস)
- Lion (সিংহ) : Roar (গর্জন) → "সিংহের **ডাক** হল গর্জন।" (প্রাণী : ডাক)
- Petal (পাপড়ি) : Flower (ফুল) → "পাপড়ি ফুলের **একটা অংশ**।" (অংশ : সমগ্র)

এবার C-কে **একই বাক্যে** বসিয়ে ফাঁকা জায়গাটা ভরো। বাক্যটা ঢিলেঢালা হলে ("এরা সম্পর্কিত") একাধিক বিকল্প মিলে যাবে। তাই বাক্যটা নির্দিষ্ট করো।

সংখ্যা আর অক্ষরেও একই ব্যাপার: সেখানে "বাক্য" হয়ে যায় একটা নিয়ম, যেমন "B হল A-র বর্গ" বা "প্রতিটা অক্ষর 1 ঘর এগিয়েছে"।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Horse : Stable :: Bee : ?\n(a) Nest (b) Hive (c) Den (d) Burrow', 'Horse (ঘোড়া) : Stable (আস্তাবল) :: Bee (মৌমাছি) : ?\n(a) Nest (পাখির বাসা) (b) Hive (মৌচাক) (c) Den (গুহা) (d) Burrow (গর্ত)'),
          given: t('The pair Horse : Stable and the word Bee.', 'জোড়া Horse : Stable এবং শব্দ Bee।'),
          find: t('The home of a bee.', 'মৌমাছির বাসস্থান।'),
          method: t('Sentence: "A horse lives in a stable." Put "bee" in place of "horse".', 'বাক্য: "ঘোড়া আস্তাবলে থাকে।" ঘোড়ার জায়গায় মৌমাছি বসাও।'),
          steps: [
            t('Relation: animal : the place where it lives.', 'সম্পর্ক: প্রাণী : যেখানে সে থাকে।'),
            t('A bee lives in a hive. A nest is for birds, a den for lions, a burrow for rabbits.', 'মৌমাছি থাকে মৌচাকে। Nest পাখির, Den সিংহের, Burrow খরগোশের বাসা।'),
          ],
          answer: t('(b) Hive', '(b) Hive (মৌচাক)'),
          why: t('Only "hive" completes "a bee lives in a ___"; the other options are homes of other animals.', 'শুধু Hive দিয়েই "মৌমাছি থাকে ___-এ" বাক্যটা ঠিক হয়; বাকিগুলো অন্য প্রাণীর বাসা।'),
        },
        {
          question: t('Carpenter : Saw :: Tailor : ?\n(a) Cloth (b) Needle (c) Shop (d) Shirt', 'Carpenter (ছুতোর) : Saw (করাত) :: Tailor (দর্জি) : ?\n(a) Cloth (কাপড়) (b) Needle (সুঁচ) (c) Shop (দোকান) (d) Shirt (জামা)'),
          given: t('The pair Carpenter : Saw and the word Tailor.', 'জোড়া Carpenter : Saw এবং শব্দ Tailor।'),
          find: t('The tool a tailor works with.', 'দর্জি যে যন্ত্র দিয়ে কাজ করেন।'),
          method: t('Sentence: "A carpenter works with a saw." Ask: a tailor works with a ___?', 'বাক্য: "ছুতোর করাত দিয়ে কাজ করে।" প্রশ্ন করো: দর্জি কী দিয়ে কাজ করেন?'),
          steps: [
            t('Relation: worker : tool.', 'সম্পর্ক: কর্মী : যন্ত্র।'),
            t('Cloth is his raw material, shirt is his product, shop is his workplace. Only the needle is a tool.', 'Cloth হল কাঁচামাল, Shirt তৈরি জিনিস, Shop কাজের জায়গা। একমাত্র Needle হল যন্ত্র।'),
          ],
          answer: t('(b) Needle', '(b) Needle (সুঁচ)'),
          why: t('All four options are linked to a tailor, but only the needle is linked in the same way (a tool).', 'চারটে বিকল্পই দর্জির সঙ্গে জড়িত, কিন্তু একই ধরনের সম্পর্ক (যন্ত্র) শুধু সুঁচের।'),
        },
        {
          question: t('Poet : Poem :: Potter : ?\n(a) Clay (b) Wheel (c) Pot (d) Kiln', 'Poet (কবি) : Poem (কবিতা) :: Potter (কুমোর) : ?\n(a) Clay (মাটি) (b) Wheel (চাকা) (c) Pot (হাঁড়ি) (d) Kiln (পোড়ানোর চুল্লি)'),
          given: t('The pair Poet : Poem and the word Potter.', 'জোড়া Poet : Poem এবং শব্দ Potter।'),
          find: t('What a potter makes.', 'কুমোর কী তৈরি করেন।'),
          method: t('Sentence: "A poet makes a poem." So: a potter makes a ___.', 'বাক্য: "কবি কবিতা তৈরি করেন।" তাহলে কুমোর তৈরি করেন ___।'),
          steps: [
            t('Relation: worker : product (the thing he makes).', 'সম্পর্ক: কর্মী : তৈরি জিনিস।'),
            t('Clay is the raw material, the wheel is a tool, the kiln is an oven. The pot is what he makes.', 'মাটি কাঁচামাল, চাকা যন্ত্র, Kiln হল চুল্লি। কুমোর তৈরি করেন হাঁড়ি।'),
          ],
          answer: t('(c) Pot', '(c) Pot (হাঁড়ি)'),
          why: t('A poem is the finished product of a poet; a pot is the finished product of a potter.', 'কবিতা কবির তৈরি জিনিস; হাঁড়ি কুমোরের তৈরি জিনিস।'),
        },
        {
          question: t('Cow : Calf :: Dog : ?\n(a) Kitten (b) Puppy (c) Cub (d) Kennel', 'Cow (গরু) : Calf (বাছুর) :: Dog (কুকুর) : ?\n(a) Kitten (বিড়ালছানা) (b) Puppy (কুকুরছানা) (c) Cub (সিংহ/বাঘের বাচ্চা) (d) Kennel (কুকুরের ঘর)'),
          given: t('The pair Cow : Calf and the word Dog.', 'জোড়া Cow : Calf এবং শব্দ Dog।'),
          find: t('The young one of a dog.', 'কুকুরের বাচ্চা।'),
          method: t('Sentence: "The young one of a cow is a calf." Ask the same for a dog.', 'বাক্য: "গরুর বাচ্চাকে বলে বাছুর।" কুকুরের জন্য একই প্রশ্ন করো।'),
          steps: [
            t('Relation: animal : its young one.', 'সম্পর্ক: প্রাণী : তার বাচ্চা।'),
            t('A young dog is a puppy. Kitten is a young cat, cub a young lion; kennel is a dog\'s home (wrong relation).', 'কুকুরের বাচ্চা Puppy। Kitten বিড়ালের, Cub সিংহের বাচ্চা; Kennel কুকুরের ঘর (অন্য সম্পর্ক)।'),
          ],
          answer: t('(b) Puppy', '(b) Puppy (কুকুরছানা)'),
          why: t('Kennel is also linked to a dog, but it is a home, not a young one.', 'Kennel-ও কুকুরের সঙ্গে জড়িত, কিন্তু সেটা ঘর, বাচ্চা নয়।'),
        },
        {
          question: t('Lion : Roar :: Elephant : ?\n(a) Bray (b) Trumpet (c) Neigh (d) Bleat', 'Lion (সিংহ) : Roar (গর্জন) :: Elephant (হাতি) : ?\n(a) Bray (b) Trumpet (c) Neigh (d) Bleat'),
          given: t('The pair Lion : Roar and the word Elephant.', 'জোড়া Lion : Roar এবং শব্দ Elephant।'),
          find: t('The sound an elephant makes.', 'হাতির ডাকের নাম।'),
          method: t('Sentence: "A lion roars." So an elephant ___.', 'বাক্য: "সিংহ গর্জন করে।" তাহলে হাতি কী করে?'),
          steps: [
            t('Relation: animal : its sound.', 'সম্পর্ক: প্রাণী : তার ডাক।'),
            t('An elephant trumpets. A donkey brays, a horse neighs, a sheep or goat bleats.', 'হাতির ডাককে বলে Trumpet (বৃংহণ)। গাধা Bray করে, ঘোড়া Neigh (চিঁহি), ভেড়া বা ছাগল Bleat (ভ্যা)।'),
          ],
          answer: t('(b) Trumpet', '(b) Trumpet (হাতির ডাক)'),
          why: t('Each option is a real animal sound, but only "trumpet" belongs to the elephant.', 'প্রতিটা বিকল্পই কোনো না কোনো প্রাণীর ডাক, কিন্তু হাতির ডাক শুধু Trumpet।'),
        },
        {
          question: t('Petal : Flower :: Page : ?\n(a) Book (b) Pen (c) Paper (d) Library', 'Petal (পাপড়ি) : Flower (ফুল) :: Page (পাতা) : ?\n(a) Book (বই) (b) Pen (কলম) (c) Paper (কাগজ) (d) Library (গ্রন্থাগার)'),
          given: t('The pair Petal : Flower and the word Page.', 'জোড়া Petal : Flower এবং শব্দ Page।'),
          find: t('The whole thing of which a page is a part.', 'পাতা যে জিনিসের অংশ।'),
          method: t('Sentence: "A petal is a part of a flower." So a page is a part of a ___.', 'বাক্য: "পাপড়ি ফুলের অংশ।" তাহলে পাতা কীসের অংশ?'),
          steps: [
            t('Relation: part : whole.', 'সম্পর্ক: অংশ : সমগ্র।'),
            t('A page is a part of a book. Paper is what a page is made of, not the whole it belongs to.', 'পাতা বইয়ের অংশ। কাগজ হল পাতার উপাদান, পাতা যার অংশ সেটা নয়।'),
          ],
          answer: t('(a) Book', '(a) Book (বই)'),
          why: t('Many pages together make a book, just as many petals are parts of a flower.', 'অনেক পাতা মিলে বই হয়, যেমন পাপড়ি ফুলের অংশ।'),
        },
        {
          question: t('Thermometer : Temperature :: Barometer : ?\n(a) Humidity (b) Atmospheric pressure (c) Wind speed (d) Rainfall', 'Thermometer (থার্মোমিটার) : Temperature (তাপমাত্রা) :: Barometer (ব্যারোমিটার) : ?\n(a) Humidity (আর্দ্রতা) (b) Atmospheric pressure (বায়ুচাপ) (c) Wind speed (বাতাসের গতি) (d) Rainfall (বৃষ্টিপাত)'),
          given: t('The pair Thermometer : Temperature and the word Barometer.', 'জোড়া Thermometer : Temperature এবং শব্দ Barometer।'),
          find: t('What a barometer measures.', 'ব্যারোমিটার কী মাপে।'),
          method: t('Sentence: "A thermometer measures temperature." So a barometer measures ___.', 'বাক্য: "থার্মোমিটার তাপমাত্রা মাপে।" তাহলে ব্যারোমিটার মাপে ___।'),
          steps: [
            t('Relation: instrument : what it measures.', 'সম্পর্ক: যন্ত্র : যা মাপে।'),
            t('A barometer measures atmospheric (air) pressure. Humidity: hygrometer; wind speed: anemometer; rainfall: rain gauge.', 'ব্যারোমিটার বায়ুচাপ মাপে। আর্দ্রতা মাপে Hygrometer, বাতাসের গতি Anemometer, বৃষ্টিপাত Rain gauge।'),
          ],
          answer: t('(b) Atmospheric pressure', '(b) Atmospheric pressure (বায়ুচাপ)'),
          why: t('All options are weather quantities; only air pressure is measured by a barometer.', 'সবকটাই আবহাওয়ার মাপ, কিন্তু ব্যারোমিটার মাপে শুধু বায়ুচাপ।'),
        },
        {
          question: t('India : Rupee :: Japan : ?\n(a) Yen (b) Yuan (c) Won (d) Tokyo', 'India (ভারত) : Rupee (টাকা/রুপি) :: Japan (জাপান) : ?\n(a) Yen (b) Yuan (c) Won (d) Tokyo'),
          given: t('The pair India : Rupee and the word Japan.', 'জোড়া India : Rupee এবং শব্দ Japan।'),
          find: t('The currency of Japan.', 'জাপানের মুদ্রা।'),
          method: t('Sentence: "The currency of India is the rupee." Ask the same for Japan.', 'বাক্য: "ভারতের মুদ্রা রুপি।" জাপানের জন্য একই প্রশ্ন করো।'),
          steps: [
            t('Relation: country : currency.', 'সম্পর্ক: দেশ : মুদ্রা।'),
            t('Japan uses the yen. Yuan is China\'s currency, won is South Korea\'s, and Tokyo is Japan\'s capital (a different relation).', 'জাপানের মুদ্রা ইয়েন। ইউয়ান চিনের, ওন দক্ষিণ কোরিয়ার মুদ্রা; Tokyo জাপানের রাজধানী (অন্য সম্পর্ক)।'),
          ],
          answer: t('(a) Yen', '(a) Yen (ইয়েন)'),
          why: t('Tokyo is linked to Japan too, but as a capital, not as money.', 'Tokyo-ও জাপানের সঙ্গে জড়িত, কিন্তু রাজধানী হিসেবে, মুদ্রা হিসেবে নয়।'),
        },
        {
          question: t('Happy : Sad :: Rich : ?\n(a) Wealthy (b) Poor (c) Money (d) Kind', 'Happy (সুখী) : Sad (দুঃখী) :: Rich (ধনী) : ?\n(a) Wealthy (ধনী) (b) Poor (গরিব) (c) Money (টাকা) (d) Kind (দয়ালু)'),
          given: t('The pair Happy : Sad and the word Rich.', 'জোড়া Happy : Sad এবং শব্দ Rich।'),
          find: t('The opposite of rich.', 'Rich-এর বিপরীত শব্দ।'),
          method: t('Sentence: "Sad is the opposite of happy." So the opposite of rich is ___.', 'বাক্য: "Sad হল Happy-র উল্টো।" তাহলে Rich-এর উল্টো কী?'),
          steps: [
            t('Relation: word : its opposite (antonym).', 'সম্পর্ক: শব্দ : তার বিপরীত শব্দ।'),
            t('The opposite of rich is poor. Wealthy means the same as rich (synonym), which is the trap.', 'Rich-এর বিপরীত Poor। Wealthy মানে Rich-এর মতোই (সমার্থক), এটাই ফাঁদ।'),
          ],
          answer: t('(b) Poor', '(b) Poor (গরিব)'),
          why: t('The first pair is an opposite pair, so the answer must also be an opposite, not a word with the same meaning.', 'প্রথম জোড়া বিপরীত শব্দের জোড়া, তাই উত্তরও বিপরীত শব্দ হবে, সমার্থক নয়।'),
        },
        {
          question: t('Tennis : Court :: Boxing : ?\n(a) Ring (b) Pitch (c) Rink (d) Glove', 'Tennis (টেনিস) : Court (কোর্ট) :: Boxing (বক্সিং) : ?\n(a) Ring (রিং) (b) Pitch (পিচ) (c) Rink (রিঙ্ক) (d) Glove (দস্তানা)'),
          given: t('The pair Tennis : Court and the word Boxing.', 'জোড়া Tennis : Court এবং শব্দ Boxing।'),
          find: t('The place where boxing is played.', 'বক্সিং যেখানে খেলা হয়।'),
          method: t('Sentence: "Tennis is played on a court." So boxing is played in a ___.', 'বাক্য: "টেনিস খেলা হয় কোর্টে।" তাহলে বক্সিং খেলা হয় ___-এ।'),
          steps: [
            t('Relation: game : place of play.', 'সম্পর্ক: খেলা : খেলার জায়গা।'),
            t('Boxing is fought in a ring. A pitch is for cricket, a rink for skating; a glove is equipment, not a place.', 'বক্সিং হয় রিং-এ। Pitch ক্রিকেটের, Rink স্কেটিংয়ের জায়গা; Glove সরঞ্জাম, জায়গা নয়।'),
          ],
          answer: t('(a) Ring', '(a) Ring (রিং)'),
          why: t('The sentence asks for a place, and only the ring is the place for boxing.', 'বাক্যে জায়গা চাওয়া হয়েছে, আর বক্সিংয়ের জায়গা শুধু রিং।'),
        },
        {
          question: t('7 : 49 :: 9 : ?\n(a) 18 (b) 72 (c) 81 (d) 90', '7 : 49 :: 9 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 18 (b) 72 (c) 81 (d) 90'),
          given: t('The number pair 7 : 49 and the number 9.', 'সংখ্যার জোড়া 7 : 49 এবং সংখ্যা 9।'),
          find: t('The number made from 9 by the same rule.', 'একই নিয়মে 9 থেকে যে সংখ্যা হয়।'),
          method: t('Test the common rules on 7 : 49 first (×2, square, cube ...).', 'প্রথমে 7 : 49-এ চেনা নিয়মগুলো পরখ করো (×2, বর্গ, ঘন ...)।'),
          steps: [
            t(r`$7 \times 7 = 49$, so the rule is "square of the number".`, r`$7 \times 7 = 49$, তাই নিয়ম হল "সংখ্যার বর্গ"।`),
            t(r`$9 \times 9 = 81$.`, r`তাই $9 \times 9 = 81$।`),
          ],
          answer: t('(c) 81', 'উত্তর: (c) 81'),
          why: t('18 is 9 × 2 and 72 is 9 × 8; they do not follow "square". Only 81 = 9² does.', '18 হল 9 × 2, 72 হল 9 × 8; এরা "বর্গ" নিয়ম মানে না। শুধু 81 = 9² মানে।'),
        },
        {
          question: t('CAT : DBU :: DOG : ?\n(a) EPH (b) CNF (c) DPH (d) EPI', 'CAT : DBU :: DOG : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) EPH (b) CNF (c) DPH (d) EPI'),
          given: t('The letter pair CAT : DBU and the word DOG.', 'অক্ষরের জোড়া CAT : DBU এবং শব্দ DOG।'),
          find: t('DOG changed by the same letter rule.', 'একই নিয়মে বদলানো DOG।'),
          method: t('Compare each letter of CAT with the letter below it in DBU.', 'CAT-এর প্রতিটা অক্ষরকে DBU-র মিলিয়ে থাকা অক্ষরের সঙ্গে তুলনা করো।'),
          steps: [
            t('C → D, A → B, T → U: every letter moves 1 step forward (+1).', 'C → D, A → B, T → U: প্রতিটা অক্ষর 1 ঘর এগিয়েছে (+1)।'),
            t('D + 1 = E, O + 1 = P, G + 1 = H.', 'তাই D + 1 = E, O + 1 = P, G + 1 = H।'),
          ],
          answer: t('(a) EPH', 'উত্তর: (a) EPH'),
          why: t('CNF moves backward, DPH keeps D unchanged and EPI moves G by 2; only EPH moves every letter by +1.', 'CNF পিছিয়েছে, DPH-এ D বদলায়নি, EPI-তে G দু\'ঘর সরেছে; শুধু EPH-এ সব অক্ষর +1 সরেছে।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('More word relations', 'আরও কিছু শব্দ-সম্পর্ক'),
          body: t(
            r`- **Synonym** (same meaning): Brave : Courageous, Big : Large.
- **Cause : effect**: Rain : Flood, Exercise : Fitness, Virus : Disease.
- **Worker : raw material**: Potter : Clay, Carpenter : Wood, Tailor : Cloth.
- **Country : capital**: India : New Delhi, Bangladesh : Dhaka, Nepal : Kathmandu, Bhutan : Thimphu, Australia : Canberra.
- **Member : group**: Soldier : Army, Tree : Forest, Fish : School (shoal), Cow : Herd.

A word can sit in many relations. "Tailor" goes with needle (tool), cloth (raw material), shirt (product) and shop (workplace). That is why the **exact** sentence matters.`,
            r`- **সমার্থক** (একই মানে): Brave (সাহসী) : Courageous (সাহসী), Big (বড়ো) : Large (বড়ো)।
- **কারণ : ফল**: Rain (বৃষ্টি) : Flood (বন্যা), Exercise (ব্যায়াম) : Fitness (সুস্থতা), Virus (ভাইরাস) : Disease (রোগ)।
- **কর্মী : কাঁচামাল**: Potter (কুমোর) : Clay (মাটি), Carpenter (ছুতোর) : Wood (কাঠ), Tailor (দর্জি) : Cloth (কাপড়)।
- **দেশ : রাজধানী**: ভারত : নতুন দিল্লি, বাংলাদেশ : ঢাকা, নেপাল : কাঠমান্ডু, ভুটান : থিম্পু, অস্ট্রেলিয়া : ক্যানবেরা।
- **সদস্য : দল**: Soldier (সৈনিক) : Army (সেনাবাহিনী), Tree (গাছ) : Forest (বন), Cow (গরু) : Herd (পাল)।

একটা শব্দ অনেক রকম সম্পর্কে থাকতে পারে। দর্জির সঙ্গে সুঁচ (যন্ত্র), কাপড় (কাঁচামাল), জামা (তৈরি জিনিস), দোকান (কাজের জায়গা) সবই জড়িত। তাই **নির্দিষ্ট** বাক্যটাই আসল।`,
          ),
        },
        {
          heading: t('Number analogies: the usual rules', 'সংখ্যার সাদৃশ্য: চেনা নিয়মগুলো'),
          body: t(
            r`Test these on the first pair, in this order:

1. **Multiply** by a fixed number: $13 : 39$ ($\times 3$).
2. **Square**: $n^2$ ($9 : 81$). **Cube**: $n^3$ ($4 : 64$).
3. **Square or cube plus/minus 1**: $n^2 + 1$ ($11 : 122$), $n^3 + 1$ ($3 : 28$), $n^3 - 1$ ($5 : 124$).
4. **n × (n + 1)**: $6 : 42$.
5. **Digit sum**: add the digits, $473 : 14$ because $4 + 7 + 3 = 14$.

Learn squares from $1$ to $30$ and cubes from $1$ to $15$ by heart. When two rules both fit the first pair, the **options** decide: only one option will follow a rule that fits.`,
            r`প্রথম জোড়ায় এই ক্রমে নিয়মগুলো পরখ করো:

1. একটা নির্দিষ্ট সংখ্যা দিয়ে **গুণ**: $13 : 39$ ($\times 3$)।
2. **বর্গ**: $n^2$ ($9 : 81$)। **ঘন**: $n^3$ ($4 : 64$)।
3. **বর্গ বা ঘনের সঙ্গে ±1**: $n^2 + 1$ ($11 : 122$), $n^3 + 1$ ($3 : 28$), $n^3 - 1$ ($5 : 124$)।
4. **n × (n + 1)**: $6 : 42$।
5. **অঙ্কের যোগফল**: $473 : 14$, কারণ $4 + 7 + 3 = 14$।

$1$ থেকে $30$-এর বর্গ আর $1$ থেকে $15$-এর ঘন মুখস্থ রাখো। প্রথম জোড়ায় দুটো নিয়ম মিলে গেলে **বিকল্পগুলো** দেখে ঠিক করো: মাত্র একটা বিকল্পই মেলা নিয়ম মানবে।`,
          ),
        },
        {
          heading: t('Letter analogies: positions, shifts and opposites', 'অক্ষরের সাদৃশ্য: স্থান, সরণ আর বিপরীত'),
          body: t(
            r`Give every letter its position: A = 1, B = 2, ..., Z = 26. Remember **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25.

- **Fixed shift**: every letter moves the same number of steps (+1, +2, −1 ...).
- **Growing shift**: letters move +1, +2, +3 in turn.
- **Opposite letters**: A ↔ Z, B ↔ Y, C ↔ X ... The two positions always add to $27$, so opposite $= 27 -$ position. Handy pairs: **AZ BY CX DW EV FU GT HS IR JQ KP LO MN**.
- **Reverse order**: the same letters written backwards (WORD : DROW).
- **Letter pairs**: two-letter groups, each moved by the same step (AC : FH is +5).

Always check letter by letter; one letter that does not fit means you have the wrong rule.`,
            r`প্রতিটা অক্ষরকে তার স্থান-সংখ্যা দাও: A = 1, B = 2, ..., Z = 26। মনে রাখো **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25।

- **নির্দিষ্ট সরণ**: প্রতিটা অক্ষর একই সংখ্যক ঘর সরে (+1, +2, −1 ...)।
- **বাড়তে থাকা সরণ**: অক্ষরগুলো পরপর +1, +2, +3 সরে।
- **বিপরীত অক্ষর**: A ↔ Z, B ↔ Y, C ↔ X ... দুটো স্থান-সংখ্যার যোগফল সবসময় $27$, তাই বিপরীত $= 27 -$ স্থান। কাজের জোড়া: **AZ BY CX DW EV FU GT HS IR JQ KP LO MN**।
- **উল্টো ক্রম**: একই অক্ষর পিছন থেকে লেখা (WORD : DROW)।
- **অক্ষর-জোড়া**: দু-অক্ষরের গুচ্ছ, প্রতিটা একই ঘর সরে (AC : FH হল +5)।

সবসময় অক্ষর ধরে ধরে মেলাও; একটা অক্ষরও না মিললে বুঝবে নিয়মটা ভুল।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Brave : Courageous :: Quick : ?\n(a) Slow (b) Fast (c) Late (d) Lazy', 'Brave (সাহসী) : Courageous (সাহসী) :: Quick (দ্রুত) : ?\n(a) Slow (ধীর) (b) Fast (দ্রুত) (c) Late (দেরি) (d) Lazy (অলস)'),
          steps: [
            t('Brave and courageous mean the same thing: synonyms.', 'Brave আর Courageous-এর মানে একই: সমার্থক শব্দ।'),
            t('The word with the same meaning as quick is fast. Slow is its opposite (the trap).', 'Quick-এর সমার্থক Fast। Slow হল বিপরীত শব্দ (ফাঁদ)।'),
          ],
          answer: t('(b) Fast', '(b) Fast (দ্রুত)'),
        },
        {
          question: t('Exercise : Fitness :: Study : ?\n(a) Book (b) School (c) Knowledge (d) Teacher', 'Exercise (ব্যায়াম) : Fitness (সুস্থতা) :: Study (পড়াশোনা) : ?\n(a) Book (বই) (b) School (স্কুল) (c) Knowledge (জ্ঞান) (d) Teacher (শিক্ষক)'),
          steps: [
            t('Sentence: "Exercise leads to fitness" (cause : effect).', 'বাক্য: "ব্যায়ামের ফলে সুস্থতা আসে" (কারণ : ফল)।'),
            t('Study leads to knowledge. Book, school and teacher are linked to study but are not its result.', 'পড়াশোনার ফলে আসে জ্ঞান। বই, স্কুল, শিক্ষক পড়াশোনার সঙ্গে জড়িত, কিন্তু তার ফল নয়।'),
          ],
          answer: t('(c) Knowledge', '(c) Knowledge (জ্ঞান)'),
        },
        {
          question: t('Bangladesh : Dhaka :: Nepal : ?\n(a) Thimphu (b) Kathmandu (c) Rupee (d) Pokhara', 'Bangladesh (বাংলাদেশ) : Dhaka (ঢাকা) :: Nepal (নেপাল) : ?\n(a) Thimphu (থিম্পু) (b) Kathmandu (কাঠমান্ডু) (c) Rupee (রুপি) (d) Pokhara (পোখরা)'),
          steps: [
            t('Relation: country : capital city.', 'সম্পর্ক: দেশ : রাজধানী।'),
            t('The capital of Nepal is Kathmandu. Thimphu is Bhutan\'s capital, rupee is a currency, Pokhara is just another Nepali city.', 'নেপালের রাজধানী কাঠমান্ডু। থিম্পু ভুটানের রাজধানী, রুপি মুদ্রা, পোখরা নেপালের আরেকটা শহর মাত্র।'),
          ],
          answer: t('(b) Kathmandu', '(b) Kathmandu (কাঠমান্ডু)'),
        },
        {
          question: t('3 : 28 :: 5 : ?\n(a) 125 (b) 126 (c) 124 (d) 150', '3 : 28 :: 5 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 125 (b) 126 (c) 124 (d) 150'),
          steps: [
            t(r`$3^3 = 27$ and $27 + 1 = 28$, so the rule is $n^3 + 1$.`, r`$3^3 = 27$ আর $27 + 1 = 28$, তাই নিয়ম $n^3 + 1$।`),
            t(r`$5^3 = 125$, then $125 + 1 = 126$. (125 is the trap: the $+1$ was forgotten.)`, r`$5^3 = 125$, তারপর $125 + 1 = 126$। (125 হল ফাঁদ: $+1$ যোগ করতে ভুলে গেলে আসে।)`),
          ],
          answer: t('(b) 126', 'উত্তর: (b) 126'),
        },
        {
          question: t('11 : 122 :: 13 : ?\n(a) 169 (b) 168 (c) 170 (d) 144', '11 : 122 :: 13 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 169 (b) 168 (c) 170 (d) 144'),
          steps: [
            t(r`$11^2 = 121$ and $121 + 1 = 122$: rule $n^2 + 1$.`, r`$11^2 = 121$ আর $121 + 1 = 122$: নিয়ম $n^2 + 1$।`),
            t(r`$13^2 = 169$, so $169 + 1 = 170$.`, r`$13^2 = 169$, তাই $169 + 1 = 170$।`),
          ],
          answer: t('(c) 170', 'উত্তর: (c) 170'),
        },
        {
          question: t('13 : 39 :: 17 : ?\n(a) 34 (b) 45 (c) 51 (d) 68', '13 : 39 :: 17 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 34 (b) 45 (c) 51 (d) 68'),
          steps: [
            t(r`$13 \times 3 = 39$: the rule is "multiply by 3".`, r`$13 \times 3 = 39$: নিয়ম হল "3 দিয়ে গুণ"।`),
            t(r`$17 \times 3 = 51$. (34 is $\times 2$ and 68 is $\times 4$.)`, r`$17 \times 3 = 51$। (34 হল $\times 2$, 68 হল $\times 4$।)`),
          ],
          answer: t('(c) 51', 'উত্তর: (c) 51'),
        },
        {
          question: t('473 : 14 :: 526 : ?\n(a) 11 (b) 12 (c) 13 (d) 30', '473 : 14 :: 526 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 11 (b) 12 (c) 13 (d) 30'),
          steps: [
            t(r`$4 + 7 + 3 = 14$: the second number is the sum of the digits.`, r`$4 + 7 + 3 = 14$: দ্বিতীয় সংখ্যাটা অঙ্কগুলোর যোগফল।`),
            t(r`$5 + 2 + 6 = 13$.`, r`তাই $5 + 2 + 6 = 13$।`),
          ],
          answer: t('(c) 13', 'উত্তর: (c) 13'),
        },
        {
          question: t('MILK : OKNM :: SALT : ?\n(a) TBMU (b) UCNV (c) UCMV (d) QYJR', 'MILK : OKNM :: SALT : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) TBMU (b) UCNV (c) UCMV (d) QYJR'),
          steps: [
            t('M(13) → O(15), I(9) → K(11), L(12) → N(14), K(11) → M(13): every letter +2.', 'M(13) → O(15), I(9) → K(11), L(12) → N(14), K(11) → M(13): প্রতিটা অক্ষর +2।'),
            t('S → U, A → C, L → N, T → V. (TBMU is +1, QYJR is −2.)', 'S → U, A → C, L → N, T → V। (TBMU হল +1, QYJR হল −2।)'),
          ],
          answer: t('(b) UCNV', 'উত্তর: (b) UCNV'),
        },
        {
          question: t('BAG : YZT :: CUP : ?\n(a) DVQ (b) XFK (c) PUC (d) XGK', 'BAG : YZT :: CUP : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) DVQ (b) XFK (c) PUC (d) XGK'),
          steps: [
            t('B(2) + Y(25) = 27, A(1) + Z(26) = 27, G(7) + T(20) = 27: each letter is replaced by its opposite.', 'B(2) + Y(25) = 27, A(1) + Z(26) = 27, G(7) + T(20) = 27: প্রতিটা অক্ষর তার বিপরীত অক্ষর দিয়ে বদলেছে।'),
            t('C(3) → X(24), U(21) → F(6), P(16) → K(11).', 'তাই C(3) → X(24), U(21) → F(6), P(16) → K(11)।'),
          ],
          answer: t('(b) XFK', 'উত্তর: (b) XFK'),
        },
        {
          question: t('PEN : QGQ :: CAT : ?\n(a) DBU (b) DCW (c) DCV (d) ECW', 'PEN : QGQ :: CAT : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) DBU (b) DCW (c) DCV (d) ECW'),
          steps: [
            t('P → Q is +1, E → G is +2, N → Q is +3: the steps grow 1, 2, 3.', 'P → Q হল +1, E → G হল +2, N → Q হল +3: সরণ বাড়ছে 1, 2, 3।'),
            t('C + 1 = D, A + 2 = C, T + 3 = W.', 'তাই C + 1 = D, A + 2 = C, T + 3 = W।'),
          ],
          answer: t('(b) DCW', 'উত্তর: (b) DCW'),
        },
        {
          question: t('WORD : DROW :: LAMP : ?\n(a) PMAL (b) MBNQ (c) OZNK (d) PAML', 'WORD : DROW :: LAMP : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) PMAL (b) MBNQ (c) OZNK (d) PAML'),
          steps: [
            t('DROW has the same letters as WORD, written from the end: reverse order.', 'DROW-এ WORD-এর অক্ষরগুলোই আছে, শেষ থেকে লেখা: উল্টো ক্রম।'),
            t('LAMP written backwards is PMAL. (PAML swaps only the outer letters.)', 'LAMP উল্টো করে লিখলে PMAL। (PAML-এ শুধু দু\'পাশের অক্ষর অদলবদল হয়েছে।)'),
          ],
          answer: t('(a) PMAL', 'উত্তর: (a) PMAL'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Choose the pair with the same relation', 'একই সম্পর্কের জোড়া বেছে নাও'),
          body: t(
            r`Sometimes one pair is given and every option is a pair: "Which pair is related in the same way as **Doctor : Hospital**?"

1. Make the sentence: "A doctor **works in** a hospital."
2. Test every option with the **same sentence and the same order**: first word does the action, second word receives it.
3. **Order matters.** Writer : Pen is "a writer uses a pen". Pen : Writer would be "a pen is used by a writer". If the question is Writer : Pen, then Painter : Brush is right but Brush : Painter is wrong.`,
            r`কখনও একটা জোড়া দেওয়া থাকে আর প্রতিটা বিকল্পও একটা জোড়া: "কোন জোড়ার সম্পর্ক **Doctor (ডাক্তার) : Hospital (হাসপাতাল)**-এর মতো?"

1. বাক্য বানাও: "ডাক্তার হাসপাতালে **কাজ করেন**।"
2. প্রতিটা বিকল্প **একই বাক্যে, একই ক্রমে** পরখ করো: প্রথম শব্দটা কাজ করে, দ্বিতীয়টার ওপর কাজ হয়।
3. **ক্রম খুব জরুরি।** Writer : Pen মানে "লেখক কলম ব্যবহার করেন"। Pen : Writer মানে "কলম লেখক ব্যবহার করেন"। প্রশ্ন Writer : Pen হলে Painter : Brush ঠিক, কিন্তু Brush : Painter ভুল।`,
          ),
        },
        {
          heading: t('Classification: find the odd one out', 'শ্রেণিবিভাগ: বেমানানটা খুঁজে বের করো'),
          body: t(
            r`Odd-one-out questions use the **same skill**. Instead of one pair, you get four or five items. Most of them share one rule; one does not.

- Words: Mango, Apple, **Potato**, Banana (three are fruits, potato is a vegetable).
- Numbers: 16, 25, 36, **48**, 64 (all others are perfect squares).
- Letters: BD, FH, JL, **MP**, RT (all others have a gap of 2).

Method: find a rule that fits **all but one**. If you find a rule that fits only two, it is too narrow; keep looking. In exams, odd-one-out items are sometimes printed under "series", so expect them anywhere in the reasoning paper.`,
            r`বেমানান খোঁজার প্রশ্নেও **একই দক্ষতা** লাগে। এখানে একটা জোড়ার বদলে চার-পাঁচটা জিনিস দেওয়া থাকে। বেশিরভাগই একটা নিয়ম মানে; একটা মানে না।

- শব্দ: Mango (আম), Apple (আপেল), **Potato (আলু)**, Banana (কলা): তিনটে ফল, আলু সবজি।
- সংখ্যা: 16, 25, 36, **48**, 64: বাকি সবকটাই পূর্ণবর্গ।
- অক্ষর: BD, FH, JL, **MP**, RT: বাকি সবগুলোয় ফাঁক 2।

পদ্ধতি: এমন নিয়ম খোঁজো যেটা **একটা বাদে সবাই** মানে। নিয়মটা মাত্র দুটোতে খাটলে সেটা খুব সরু; আরও খোঁজো। পরীক্ষায় অনেক সময় বেমানানের প্রশ্ন "series" শিরোনামের নীচেও থাকে, তাই পুরো রিজনিং অংশেই এমন প্রশ্ন আশা করো।`,
          ),
        },
        {
          heading: t('When two rules seem to fit', 'যখন দুটো নিয়মই মিলে যায়'),
          body: t(
            r`$6 : 42$ fits both "$\times 7$" and "$n \times (n + 1)$". What then?

- Look for a **second given pair**. In $5 : 30 :: 6 : 42 :: 8 : ?$, only $n(n + 1)$ works for both pairs ($5 \times 6$, $6 \times 7$).
- Otherwise, try each rule on the options. Only one option will match a rule that fits.
- For words, make the sentence **more exact** ("works with" vs "works in" vs "makes").

Some questions have three terms, like **Tiger : Wolf : Carnivorous**: two examples, then their group (both are meat-eaters). Keep the same positions when you pick the answer: example, example, group.`,
            r`$6 : 42$-এ "$\times 7$" আর "$n \times (n + 1)$" দুটোই খাটে। তাহলে কী করবে?

- **দ্বিতীয় কোনো জোড়া** দেওয়া আছে কিনা দেখো। $5 : 30 :: 6 : 42 :: 8 : ?$-এ দুটো জোড়াতেই শুধু $n(n + 1)$ খাটে ($5 \times 6$, $6 \times 7$)।
- না থাকলে প্রতিটা নিয়ম বিকল্পগুলোতে বসিয়ে দেখো। মাত্র একটা বিকল্পই কোনো মেলা নিয়ম মানবে।
- শব্দের বেলায় বাক্যটা **আরও নির্দিষ্ট** করো ("দিয়ে কাজ করে", "যেখানে কাজ করে", "যা তৈরি করে")।

কিছু প্রশ্নে তিনটে পদ থাকে, যেমন **Tiger (বাঘ) : Wolf (নেকড়ে) : Carnivorous (মাংসাশী)**: দুটো উদাহরণ, তারপর তাদের দল (দুজনেই মাংস খায়)। উত্তর বাছার সময় একই ক্রম রাখো: উদাহরণ, উদাহরণ, দল।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Which pair has the same relation as Doctor : Hospital?\n(a) Teacher : Student (b) Farmer : Field (c) Pen : Pencil (d) Judge : Law', 'কোন জোড়ার সম্পর্ক Doctor (ডাক্তার) : Hospital (হাসপাতাল)-এর মতো?\n(a) Teacher : Student (শিক্ষক : ছাত্র) (b) Farmer : Field (কৃষক : খেত) (c) Pen : Pencil (কলম : পেনসিল) (d) Judge : Law (বিচারক : আইন)'),
          steps: [
            t('Sentence: "A doctor works in a hospital" (worker : workplace).', 'বাক্য: "ডাক্তার হাসপাতালে কাজ করেন" (কর্মী : কাজের জায়গা)।'),
            t('A teacher teaches a student (not a place). Pen and pencil are two similar things. A judge applies the law, but the law is not a place.', 'শিক্ষক ছাত্রকে পড়ান (জায়গা নয়)। কলম আর পেনসিল একই ধরনের দুটো জিনিস। বিচারক আইন প্রয়োগ করেন, কিন্তু আইন কোনো জায়গা নয়।'),
            t('A farmer works in a field: same sentence, same order.', 'কৃষক খেতে কাজ করেন: একই বাক্য, একই ক্রম।'),
          ],
          answer: t('(b) Farmer : Field', '(b) Farmer : Field (কৃষক : খেত)'),
        },
        {
          question: t('Which pair has the same relation as Writer : Pen?\n(a) Brush : Painter (b) Painter : Brush (c) Painter : Picture (d) Pen : Ink', 'কোন জোড়ার সম্পর্ক Writer (লেখক) : Pen (কলম)-এর মতো?\n(a) Brush : Painter (b) Painter : Brush (c) Painter : Picture (d) Pen : Ink'),
          steps: [
            t('Sentence: "A writer uses a pen" (worker first, tool second).', 'বাক্য: "লেখক কলম ব্যবহার করেন" (আগে কর্মী, পরে যন্ত্র)।'),
            t('Brush : Painter has the right words but the wrong order. Painter : Picture is worker : product. Pen : Ink is a tool and what it holds.', 'Brush : Painter-এ শব্দ ঠিক, কিন্তু ক্রম উল্টো। Painter : Picture হল কর্মী : তৈরি জিনিস। Pen : Ink হল যন্ত্র আর তার ভেতরের জিনিস।'),
            t('Painter : Brush keeps worker : tool in the same order.', 'Painter : Brush-এ কর্মী : যন্ত্র একই ক্রমে আছে।'),
          ],
          answer: t('(b) Painter : Brush', '(b) Painter : Brush (চিত্রকর : তুলি)'),
        },
        {
          question: t('Find the odd one out: Barometer, Thermometer, Hygrometer, Microscope', 'বেমানানটি খুঁজে বের করো: Barometer, Thermometer, Hygrometer, Microscope'),
          steps: [
            t('Barometer measures air pressure, thermometer measures temperature, hygrometer measures humidity.', 'Barometer বায়ুচাপ মাপে, Thermometer তাপমাত্রা মাপে, Hygrometer বাতাসের আর্দ্রতা মাপে।'),
            t('A microscope does not measure anything; it makes tiny things look bigger.', 'Microscope (অণুবীক্ষণ যন্ত্র) কিছু মাপে না; ছোটো জিনিসকে বড়ো করে দেখায়।'),
          ],
          answer: t('Microscope', 'Microscope (অণুবীক্ষণ যন্ত্র)'),
        },
        {
          question: t('Find the odd one out: 16, 25, 36, 48, 64', 'বেমানান সংখ্যাটি খুঁজে বের করো: 16, 25, 36, 48, 64'),
          steps: [
            t(r`$16 = 4^2$, $25 = 5^2$, $36 = 6^2$, $64 = 8^2$: all perfect squares.`, r`$16 = 4^2$, $25 = 5^2$, $36 = 6^2$, $64 = 8^2$: সবকটাই পূর্ণবর্গ।`),
            t(r`$48$ lies between $6^2 = 36$ and $7^2 = 49$, so it is not a perfect square.`, r`$48$ আছে $6^2 = 36$ আর $7^2 = 49$-এর মাঝে, তাই এটা পূর্ণবর্গ নয়।`),
          ],
          answer: t('48', 'বেমানান সংখ্যা 48'),
        },
        {
          question: t('Find the odd one out: BD, FH, JL, MP, RT', 'বেমানান জোড়াটি খুঁজে বের করো: BD, FH, JL, MP, RT'),
          steps: [
            t('B(2)–D(4), F(6)–H(8), J(10)–L(12), R(18)–T(20): the second letter is 2 steps after the first.', 'B(2)–D(4), F(6)–H(8), J(10)–L(12), R(18)–T(20): দ্বিতীয় অক্ষর প্রথমটার 2 ঘর পরে।'),
            t('M(13)–P(16) has a gap of 3, so it breaks the rule.', 'M(13)–P(16)-এ ফাঁক 3, তাই এটা নিয়ম ভাঙে।'),
          ],
          answer: t('MP', 'বেমানান জোড়া MP'),
        },
        {
          question: t('5 : 30 :: 6 : 42 :: 8 : ?\n(a) 56 (b) 64 (c) 72 (d) 80', '5 : 30 :: 6 : 42 :: 8 : ? প্রশ্নচিহ্নের জায়গায় কী বসবে?\n(a) 56 (b) 64 (c) 72 (d) 80'),
          steps: [
            t(r`"$\times 6$" fits $5 : 30$ but gives $36$ for $6$, not $42$. "$\times 7$" fits $6 : 42$ but not $5 : 30$.`, r`"$\times 6$" নিয়ম $5 : 30$-এ খাটে, কিন্তু $6$ থেকে দেয় $36$, $42$ নয়। "$\times 7$" খাটে $6 : 42$-এ, কিন্তু $5 : 30$-এ নয়।`),
            t(r`$5 \times 6 = 30$ and $6 \times 7 = 42$: the rule $n \times (n + 1)$ fits both pairs.`, r`$5 \times 6 = 30$ আর $6 \times 7 = 42$: $n \times (n + 1)$ নিয়মটা দুটো জোড়াতেই খাটে।`),
            t(r`$8 \times 9 = 72$. (56 is the "$\times 7$" trap.)`, r`$8 \times 9 = 72$। (56 হল "$\times 7$"-এর ফাঁদ।)`),
          ],
          answer: t('(c) 72', 'উত্তর: (c) 72'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('Step-by-step method for any analogy', 'যেকোনো সাদৃশ্যের ধাপে ধাপে পদ্ধতি'),
    sections: [
      { heading: t('1. See what kind of pair it is', '১. জোড়াটা কোন ধরনের দেখো'), body: t('Words, numbers or letters? For words think of meanings; for numbers test squares, cubes and multiples; for letters write the position numbers.', 'শব্দ, সংখ্যা না অক্ষর? শব্দ হলে মানে ভাবো; সংখ্যা হলে বর্গ, ঘন, গুণিতক পরখ করো; অক্ষর হলে স্থান-সংখ্যা লেখো।') },
      { heading: t('2. Make a sentence linking A and B', '২. A আর B-কে জুড়ে একটা বাক্য বানাও'), body: t('Say it in a short, exact sentence: "A works with B", "A is the young one of B", "B is the square of A". Avoid "A is related to B"; that fits everything.', 'ছোটো, নির্দিষ্ট বাক্যে বলো: "A, B দিয়ে কাজ করে", "B হল A-র বাচ্চা", "B হল A-র বর্গ"। "A আর B সম্পর্কিত" বলবে না; ওটা সবকিছুতেই খাটে।') },
      { heading: t('3. Apply the same sentence to C', '৩. একই বাক্য C-তে বসাও'), body: t('Put C exactly where A was and fill the blank. Keep the order: if A is the worker and B the tool, then C is the worker and the answer is the tool.', 'A যেখানে ছিল ঠিক সেখানে C বসিয়ে ফাঁকা জায়গাটা ভরো। ক্রম ঠিক রাখো: A কর্মী আর B যন্ত্র হলে, C কর্মী আর উত্তর হবে যন্ত্র।') },
      { heading: t('4. Check that only one option fits', '৪. দেখো মাত্র একটা বিকল্পই মেলে কিনা'), body: t('Test all four options, not just the first one that looks right. Wrong options are usually linked to C in a different way (a home instead of a young one, a capital instead of a currency).', 'প্রথম ঠিক-দেখতে বিকল্পেই থেমো না, চারটেই পরখ করো। ভুল বিকল্পগুলো সাধারণত C-র সঙ্গে অন্যভাবে জড়িত (বাচ্চার বদলে ঘর, মুদ্রার বদলে রাজধানী)।') },
      { heading: t('5. If two options fit, sharpen the rule', '৫. দুটো বিকল্প মিললে নিয়মটা ধারালো করো'), body: t('Make the sentence more exact, or use a second given pair. For numbers, try the next rule in the list until only one option survives.', 'বাক্যটা আরও নির্দিষ্ট করো, বা দেওয়া দ্বিতীয় জোড়া কাজে লাগাও। সংখ্যার বেলায় তালিকার পরের নিয়মটা পরখ করো, যতক্ষণ না একটাই বিকল্প টিকে থাকে।') },
      { heading: t('6. Odd one out: same idea, reversed', '৬. বেমানান: একই ভাবনা, উল্টো দিক থেকে'), body: t('Find the rule that all items but one share. The one that breaks it is the answer.', 'এমন নিয়ম খোঁজো যা একটা বাদে সবাই মানে। যেটা মানে না, সেটাই উত্তর।') },
    ],
  },
  practice: {
    question: t('Potter : Clay :: Carpenter : ?\n(a) Saw (b) Wood (c) Chair (d) Workshop', 'Potter (কুমোর) : Clay (মাটি) :: Carpenter (ছুতোর) : ?\n(a) Saw (করাত) (b) Wood (কাঠ) (c) Chair (চেয়ার) (d) Workshop (কারখানা)'),
    steps: [
      t('Sentence: "A potter works on clay to make things" (worker : raw material).', 'বাক্য: "কুমোর মাটি দিয়ে জিনিস বানান" (কর্মী : কাঁচামাল)।'),
      t('A carpenter makes things from wood. Saw is a tool, chair is a product, workshop is a place.', 'ছুতোর কাঠ দিয়ে জিনিস বানান। করাত যন্ত্র, চেয়ার তৈরি জিনিস, কারখানা জায়গা।'),
    ],
    answer: t('(b) Wood', '(b) Wood (কাঠ)'),
  },
  rules: [
    {
      label: t('Common word relations', 'শব্দ-সম্পর্কের চেনা ধরন'),
      explain: t(
        'Worker : tool (Carpenter : Saw, Surgeon : Scalpel). Worker : product (Poet : Poem, Cobbler : Shoes). Worker : raw material (Potter : Clay). Worker : workplace (Doctor : Hospital, Judge : Court). Part : whole (Petal : Flower). Cause : effect (Rain : Flood). Synonym (Big : Large). Antonym (Hot : Cold). Member : group (Soldier : Army).',
        'কর্মী : যন্ত্র (Carpenter : Saw, Surgeon : Scalpel)। কর্মী : তৈরি জিনিস (Poet : Poem, Cobbler (মুচি) : Shoes)। কর্মী : কাঁচামাল (Potter : Clay)। কর্মী : কাজের জায়গা (Doctor : Hospital, Judge : Court)। অংশ : সমগ্র (Petal : Flower)। কারণ : ফল (Rain : Flood)। সমার্থক (Big : Large)। বিপরীত (Hot : Cold)। সদস্য : দল (Soldier : Army)।',
      ),
    },
    {
      label: t('Animals: young ones, sounds, homes', 'প্রাণী: বাচ্চা, ডাক, বাসা'),
      explain: t(
        'Young: Cow–Calf, Dog–Puppy, Cat–Kitten, Horse–Foal, Sheep–Lamb, Goat–Kid, Lion–Cub, Hen–Chick, Duck–Duckling, Deer–Fawn, Frog–Tadpole, Kangaroo–Joey. Sounds: Lion–Roar, Dog–Bark, Horse–Neigh, Donkey–Bray, Elephant–Trumpet, Sheep–Bleat, Snake–Hiss, Frog–Croak, Owl–Hoot, Duck–Quack, Crow–Caw, Bee–Buzz. Homes: Bird–Nest, Bee–Hive, Lion–Den, Horse–Stable, Dog–Kennel, Pig–Sty, Hen–Coop, Rabbit–Burrow, Spider–Web.',
        'বাচ্চা: Cow (গরু)–Calf, Dog (কুকুর)–Puppy, Cat (বিড়াল)–Kitten, Horse (ঘোড়া)–Foal, Sheep (ভেড়া)–Lamb, Goat (ছাগল)–Kid, Lion (সিংহ)–Cub, Hen (মুরগি)–Chick, Duck (হাঁস)–Duckling, Deer (হরিণ)–Fawn, Frog (ব্যাঙ)–Tadpole (ব্যাঙাচি), Kangaroo–Joey। ডাক: Lion–Roar (গর্জন), Dog–Bark (ঘেউ), Horse–Neigh (চিঁহি), Donkey (গাধা)–Bray, Elephant (হাতি)–Trumpet, Sheep–Bleat (ভ্যা), Snake (সাপ)–Hiss (হিসহিস), Frog–Croak (ঘ্যাঙর ঘ্যাং), Owl (পেঁচা)–Hoot, Duck–Quack (প্যাঁক), Crow (কাক)–Caw (কা কা), Bee (মৌমাছি)–Buzz (গুনগুন)। বাসা: Bird–Nest (বাসা), Bee–Hive (মৌচাক), Lion–Den (গুহা), Horse–Stable (আস্তাবল), Dog–Kennel, Pig (শুয়োর)–Sty, Hen–Coop (মুরগির খাঁচা), Rabbit (খরগোশ)–Burrow (গর্ত), Spider (মাকড়সা)–Web (জাল)।',
      ),
    },
    {
      label: t('Instruments, countries and games', 'যন্ত্র, দেশ আর খেলা'),
      explain: t(
        'Instrument : measures: Thermometer–Temperature, Barometer–Air pressure, Hygrometer–Humidity, Anemometer–Wind speed, Seismograph–Earthquakes, Odometer–Distance, Ammeter–Electric current, Lactometer–Purity of milk. Country : currency: India–Rupee, Bangladesh–Taka, Japan–Yen, China–Yuan, USA–Dollar, UK–Pound, Russia–Rouble, Bhutan–Ngultrum. Game : place: Tennis–Court, Boxing–Ring, Cricket–Pitch, Golf–Course, Skating–Rink, Swimming–Pool, Athletics–Track.',
        'যন্ত্র : যা মাপে: Thermometer–তাপমাত্রা, Barometer–বায়ুচাপ, Hygrometer–আর্দ্রতা, Anemometer–বাতাসের গতি, Seismograph–ভূমিকম্প, Odometer–অতিক্রান্ত দূরত্ব, Ammeter–বিদ্যুৎপ্রবাহ, Lactometer–দুধের বিশুদ্ধতা। দেশ : মুদ্রা: ভারত–রুপি, বাংলাদেশ–টাকা, জাপান–ইয়েন, চিন–ইউয়ান, আমেরিকা–ডলার, ব্রিটেন–পাউন্ড, রাশিয়া–রুবল, ভুটান–ঙুলট্রাম। খেলা : জায়গা: টেনিস–কোর্ট, বক্সিং–রিং, ক্রিকেট–পিচ, গলফ–কোর্স, স্কেটিং–রিঙ্ক, সাঁতার–পুল, অ্যাথলেটিক্স–ট্র্যাক।',
      ),
    },
    {
      label: t('Number rules to test', 'যে সংখ্যা-নিয়মগুলো পরখ করবে'),
      latex: r`n \times k,\quad n^2,\quad n^3,\quad n^2 \pm 1,\quad n^3 \pm 1,\quad n(n+1),\quad \text{digit sum}`,
      explain: t('Try them on the first pair, then apply the one that fits to the third number. Let the options settle a tie.', 'প্রথম জোড়ায় এগুলো পরখ করো, যেটা মেলে সেটাই তৃতীয় সংখ্যায় বসাও। দুটো মিললে বিকল্প দেখে ঠিক করো।'),
    },
    {
      label: t('Letter positions and opposites', 'অক্ষরের স্থান আর বিপরীত'),
      latex: r`\text{A}=1,\ \text{E}=5,\ \text{J}=10,\ \text{O}=15,\ \text{T}=20,\ \text{Y}=25;\qquad \text{opposite} = 27 - \text{position}`,
      explain: t('EJOTY gives quick positions. A letter and its opposite (A–Z, B–Y, M–N) always add up to 27.', 'EJOTY দিয়ে তাড়াতাড়ি স্থান বের হয়। একটা অক্ষর আর তার বিপরীতের (A–Z, B–Y, M–N) যোগফল সবসময় 27।'),
    },
  ],
  tips: [
    t('Never stop at "they are related". Name the exact relation in a sentence before looking at the options.', '"এরা সম্পর্কিত" বলে থেমে যেও না। বিকল্প দেখার আগেই নির্দিষ্ট সম্পর্কটা একটা বাক্যে বলো।'),
    t('Keep the order. Writer : Pen matches Painter : Brush, not Brush : Painter.', 'ক্রম ঠিক রাখো। Writer : Pen মেলে Painter : Brush-এর সঙ্গে, Brush : Painter-এর সঙ্গে নয়।'),
    t('Wrong options are usually real words linked to C in another way: a home instead of a young one, a capital instead of a currency, a synonym instead of an antonym.', 'ভুল বিকল্পগুলো সাধারণত C-র সঙ্গে অন্যভাবে জড়িত সত্যিকারের শব্দ: বাচ্চার বদলে ঘর, মুদ্রার বদলে রাজধানী, বিপরীতের বদলে সমার্থক।'),
    t('In number analogies, n² and n² + 1 differ by just 1. Recheck the first pair before choosing, because the trap option is often off by exactly 1.', 'সংখ্যার সাদৃশ্যে n² আর n² + 1-এর তফাত মাত্র 1। বাছার আগে প্রথম জোড়াটা আবার মেলাও, কারণ ফাঁদের বিকল্প প্রায়ই ঠিক 1 কম বা বেশি।'),
    t('In letter analogies, check every letter. A rule that fits two letters but not the third is the wrong rule.', 'অক্ষরের সাদৃশ্যে প্রতিটা অক্ষর মেলাও। দুটো অক্ষরে খাটে কিন্তু তৃতীয়টায় খাটে না, এমন নিয়ম ভুল।'),
  ],
};
