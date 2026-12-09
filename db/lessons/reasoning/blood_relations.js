'use strict';

// Chapter lesson: Blood Relations. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const F = '```'; // Markdown code fence for family-tree drawings

module.exports = {
  subject: 'reasoning',
  topic: 'blood_relations',
  title: t('Blood Relations', 'রক্তের সম্পর্ক'),
  emoji: '👨‍👩‍👧',
  intro: t(
    'Who is your mother\'s brother? Your maternal uncle. Blood relation questions give a few family links and ask how two people are related. If you draw a small family tree and go one step at a time, every such question becomes easy.',
    'তোমার মায়ের ভাই তোমার কে হন? মামা। রক্তের সম্পর্কের প্রশ্নে পরিবারের কয়েকটা যোগসূত্র দিয়ে জানতে চাওয়া হয়, দুজন মানুষ একে অপরের কে হন। একটা ছোট বংশতালিকা এঁকে এক ধাপ এক ধাপ করে এগোলেই এমন সব প্রশ্ন সহজ হয়ে যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Relation words: English and Bengali', 'সম্পর্কের শব্দ: ইংরেজি আর বাংলা'),
          body: t(
            r`**Paternal** = from the father's side. **Maternal** = from the mother's side.

| Relation | Meaning |
|---|---|
| Paternal grandfather / grandmother | father's father / father's mother (thakurda, thakuma) |
| Maternal grandfather / grandmother | mother's father / mother's mother (dadu, didima) |
| Paternal uncle | father's brother: elder = jetha, younger = kaka |
| Paternal aunt | father's sister (pishi); her husband = pishemoshai |
| Maternal uncle | mother's brother (mama); his wife = mami |
| Maternal aunt | mother's sister (mashi); her husband = meshomoshai |
| Nephew | brother's son (bhaipo) or sister's son (bhagne) |
| Niece | brother's daughter (bhaijhi) or sister's daughter (bhagni) |
| Cousin | child of an uncle or aunt |
| Grandson / granddaughter | son's or daughter's son / daughter (nati, natni) |
| Son-in-law / daughter-in-law | daughter's husband (jamai) / son's wife (bouma) |
| Father-in-law / mother-in-law | husband's or wife's father / mother (shoshur, shashuri) |
| Brother-in-law | sister's husband (bhagnipoti, jamaibabu) or wife's brother (shalok) or husband's brother (deor, bhashur) |
| Sister-in-law | brother's wife (boudi) or wife's sister (shalika) or husband's sister (nanad) |

English words like **uncle**, **aunt**, **cousin**, **nephew**, **brother-in-law** each cover several Bengali relations. Always find the exact path first (for example "mother's brother"), then name it.`,
            r`**Paternal** = বাবার দিক। **Maternal** = মায়ের দিক।

| ইংরেজি | মানে ও বাংলা নাম |
|---|---|
| Paternal grandfather / grandmother | বাবার বাবা / বাবার মা: ঠাকুরদা, ঠাকুমা |
| Maternal grandfather / grandmother | মায়ের বাবা / মায়ের মা: দাদু, দিদিমা |
| Paternal uncle | বাবার ভাই: বড়ো হলে জেঠা (জ্যাঠা), ছোটো হলে কাকা |
| Paternal aunt | বাবার বোন: পিসি; তাঁর স্বামী পিসেমশাই |
| Maternal uncle | মায়ের ভাই: মামা; তাঁর স্ত্রী মামি |
| Maternal aunt | মায়ের বোন: মাসি; তাঁর স্বামী মেসোমশাই |
| Nephew | ভাইয়ের ছেলে ভাইপো, বোনের ছেলে ভাগ্নে (বোনপো) |
| Niece | ভাইয়ের মেয়ে ভাইঝি, বোনের মেয়ে ভাগ্নি (বোনঝি) |
| Cousin | কাকা-জেঠা, পিসি, মামা বা মাসির ছেলেমেয়ে |
| Grandson / granddaughter | ছেলে বা মেয়ের ছেলে নাতি, মেয়ে নাতনি |
| Son-in-law / daughter-in-law | মেয়ের স্বামী জামাই / ছেলের স্ত্রী বউমা (পুত্রবধূ) |
| Father-in-law / mother-in-law | স্বামী বা স্ত্রীর বাবা শ্বশুর, মা শাশুড়ি |
| Brother-in-law | বোনের স্বামী ভগ্নিপতি (জামাইবাবু), স্ত্রীর ভাই শ্যালক (শালা), স্বামীর ভাই দেওর বা ভাসুর |
| Sister-in-law | ভাইয়ের স্ত্রী বউদি বা ভাইবউ, স্ত্রীর বোন শ্যালিকা, স্বামীর বোন ননদ |

ইংরেজির **uncle**, **aunt**, **cousin**, **nephew**, **brother-in-law**—এক-একটা শব্দে বাংলার কয়েকটা সম্পর্ক ঢুকে থাকে। যেমন uncle মানে কাকা, জেঠা, মামা, পিসেমশাই বা মেসোমশাই—যে-কোনোটা। তাই আগে আসল পথটা বের করো ("মায়ের ভাই"), তারপর ঠিক বাংলা নামটা বসাও (মামা)।`,
          ),
        },
        {
          heading: t('Drawing a family tree', 'বংশতালিকা আঁকা'),
          body: t(
            r`Use these simple marks:

- **□** = male, **○** = female (some books use + and −)
- **=** between two people = husband and wife
- a **vertical line |** = one generation down (parent to child)
- a **horizontal line ─** = brothers and sisters (same generation)

${F}
   □ Grandfather = ○ Grandmother        <- generation +2
              |
      ┌───────┴────────┐
   □ Father = ○ Mother  ○ Aunt (pishi)  <- generation +1
          |
     ┌────┴────┐
   □ Me      ○ Sister                   <- generation 0
${F}

Keep each generation on its own row. A person you do not know the gender of gets a plain letter, with no □ or ○.`,
            r`এই সহজ চিহ্নগুলো ব্যবহার করো:

- **□** = পুরুষ, **○** = মহিলা (কিছু বইয়ে + আর −)
- দুজনের মাঝে **=** = স্বামী-স্ত্রী
- **খাড়া দাগ |** = এক প্রজন্ম নিচে (বাবা-মা থেকে সন্তান)
- **শোয়ানো দাগ ─** = ভাই-বোন (একই প্রজন্ম)

${F}
   □ ঠাকুরদা = ○ ঠাকুমা           <- প্রজন্ম +2
            |
      ┌─────┴──────┐
   □ বাবা = ○ মা    ○ পিসি          <- প্রজন্ম +1
         |
     ┌───┴───┐
   □ আমি   ○ বোন                  <- প্রজন্ম 0
${F}

প্রতিটা প্রজন্ম আলাদা সারিতে রাখো। কারও লিঙ্গ জানা না থাকলে শুধু অক্ষরটা লেখো, □ বা ○ দিও না।`,
          ),
        },
        {
          heading: t('Counting generations', 'প্রজন্ম গোনা'),
          body: t(
            r`Give the starting person the score 0. Going **up** to a parent: +1. Going **down** to a child: −1. Brother, sister, husband, wife: 0.

- +2 = grandparent level, +1 = parent level (father, mother, uncle, aunt)
- 0 = own level (brother, sister, cousin, husband, wife)
- −1 = child level (son, daughter, nephew, niece), −2 = grandchild level

Example: "my mother's father's son" = +1 +1 −1 = +1, a male in the parent level on the mother's side: the mother's brother, that is, the maternal uncle (mama).`,
            r`শুরুর মানুষটাকে 0 ধরো। **ওপরে** বাবা-মায়ের দিকে গেলে +1। **নিচে** সন্তানের দিকে গেলে −1। ভাই, বোন, স্বামী, স্ত্রী হলে 0।

- +2 = ঠাকুরদা-দাদুর স্তর, +1 = বাবা-মায়ের স্তর (বাবা, মা, কাকা, মামা, পিসি, মাসি)
- 0 = নিজের স্তর (ভাই, বোন, তুতো ভাইবোন, স্বামী, স্ত্রী)
- −1 = সন্তানের স্তর (ছেলে, মেয়ে, ভাইপো, ভাগ্নে), −2 = নাতি-নাতনির স্তর

উদাহরণ: "আমার মায়ের বাবার ছেলে" = +1 +1 −1 = +1, মায়ের দিকের বাবা-মায়ের স্তরের একজন পুরুষ, অর্থাৎ মায়ের ভাই = মামা।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Rahul is the brother of Sima. Sima is the mother of Tina. How is Rahul related to Tina?', 'রাহুল সীমার ভাই। সীমা টিনার মা। রাহুল টিনার কে হয়?'),
          given: t('Rahul is Sima\'s brother (male); Sima is Tina\'s mother.', 'রাহুল সীমার ভাই (পুরুষ); সীমা টিনার মা।'),
          find: t('Rahul\'s relation to Tina.', 'টিনার সঙ্গে রাহুলের সম্পর্ক।'),
          method: t('Start from Tina, go up to her mother, then sideways to the mother\'s brother.', 'টিনা থেকে শুরু করে ওপরে তার মায়ের কাছে যাও, তারপর পাশে মায়ের ভাইয়ের কাছে।'),
          steps: [
            t('Tina → her mother Sima (one generation up).', 'টিনা → তার মা সীমা (এক প্রজন্ম ওপরে)।'),
            t('Sima → her brother Rahul (same generation as Sima). So Rahul is Tina\'s mother\'s brother.', 'সীমা → তার ভাই রাহুল (সীমার সঙ্গে একই প্রজন্ম)। তাই রাহুল টিনার মায়ের ভাই।'),
          ],
          answer: t('Maternal uncle', 'মামা'),
          why: t('A mother\'s brother is the maternal uncle; in Bengali this is mama, never kaka.', 'মায়ের ভাই মানেই মামা; কাকা হলে বাবার ভাই হত।'),
        },
        {
          question: t('Mita is the sister of Nirmal. Nirmal is the father of Om. How is Mita related to Om?', 'মিতা নির্মলের বোন। নির্মল ওমের বাবা। মিতা ওমের কে হয়?'),
          given: t('Mita is Nirmal\'s sister (female); Nirmal is Om\'s father.', 'মিতা নির্মলের বোন (মহিলা); নির্মল ওমের বাবা।'),
          find: t('Mita\'s relation to Om.', 'ওমের সঙ্গে মিতার সম্পর্ক।'),
          method: t('Go from Om up to his father, then across to the father\'s sister.', 'ওম থেকে ওপরে বাবার কাছে যাও, তারপর পাশে বাবার বোনের কাছে।'),
          steps: [
            t('Om → his father Nirmal.', 'ওম → তার বাবা নির্মল।'),
            t('Nirmal → his sister Mita. So Mita is Om\'s father\'s sister.', 'নির্মল → তার বোন মিতা। তাই মিতা ওমের বাবার বোন।'),
          ],
          answer: t('Paternal aunt (father\'s sister)', 'পিসি'),
          why: t('Father\'s sister is the paternal aunt (pishi); mother\'s sister would be mashi.', 'বাবার বোন হলেন পিসি; মায়ের বোন হলে মাসি হত।'),
        },
        {
          question: t('Pointing to a girl, Amit said, "She is the daughter of my mother\'s only sister." How is the girl related to Amit?', 'একটি মেয়েকে দেখিয়ে অমিত বলল, "ও আমার মায়ের একমাত্র বোনের মেয়ে।" মেয়েটি অমিতের কে হয়?'),
          given: t('Speaker: Amit. The girl is the daughter of Amit\'s mother\'s only sister.', 'বক্তা: অমিত। মেয়েটি অমিতের মায়ের একমাত্র বোনের মেয়ে।'),
          find: t('The girl\'s relation to Amit.', 'অমিতের সঙ্গে মেয়েটির সম্পর্ক।'),
          method: t('Start at "my" and replace the phrase piece by piece.', '"আমার" থেকে শুরু করে বাক্যটা টুকরো টুকরো করে বদলাও।'),
          steps: [
            t('My mother\'s only sister = my maternal aunt (mashi).', 'আমার মায়ের একমাত্র বোন = আমার মাসি।'),
            t('The daughter of my mashi = my cousin sister. Generation: +1 +0 −1 = 0, the same level as Amit.', 'মাসির মেয়ে = আমার মাসতুতো বোন। প্রজন্ম: +1 +0 −1 = 0, অমিতের নিজের স্তর।'),
          ],
          answer: t('Cousin (maternal aunt\'s daughter)', 'মাসতুতো বোন'),
          why: t('The child of any aunt or uncle is a cousin; here it is the mother\'s sister\'s daughter.', 'কাকা, মামা, পিসি বা মাসির সন্তান তুতো ভাইবোন; এখানে মায়ের বোনের মেয়ে, তাই মাসতুতো বোন।'),
        },
        {
          question: t('K is the son of L. M is the sister of K. How is L related to M?', 'K হল L-এর ছেলে। M হল K-এর বোন। L, M-এর কে হয়?'),
          given: t('K is L\'s son; M is K\'s sister (female). L\'s gender is not given.', 'K হল L-এর ছেলে; M হল K-এর বোন (মহিলা)। L-এর লিঙ্গ বলা নেই।'),
          find: t('L\'s relation to M.', 'M-এর সঙ্গে L-এর সম্পর্ক।'),
          method: t('Find the relation in gender-free words first (parent, child), then check if the gender is known.', 'আগে লিঙ্গ ছাড়া শব্দে সম্পর্কটা বের করো (বাবা-মা, সন্তান), তারপর দেখো লিঙ্গ জানা আছে কি না।'),
          steps: [
            t('K and M are brother and sister, so L is a parent of M too.', 'K আর M ভাই-বোন, তাই L, M-এরও বাবা বা মা।'),
            t('No sentence says whether L is male or female, so father or mother cannot be decided.', 'কোনো বাক্যেই বলা নেই L পুরুষ না মহিলা, তাই বাবা না মা, তা ঠিক করা যায় না।'),
          ],
          answer: t('Parent; father or mother cannot be determined', 'বাবা বা মা; কোনটা, তা নির্ধারণ করা যায় না'),
          why: t('"K is the son of L" tells us K is male; it says nothing about L.', '"K হল L-এর ছেলে" থেকে শুধু জানা যায় K পুরুষ; L সম্পর্কে কিছুই জানা যায় না।'),
        },
        {
          question: t('Pointing to a young man, Sumit said, "He is the son of the only son of my father\'s father." How is the young man related to Sumit?', 'এক যুবককে দেখিয়ে সুমিত বলল, "ও আমার বাবার বাবার একমাত্র ছেলের ছেলে।" যুবকটি সুমিতের কে হয়?'),
          given: t('Speaker: Sumit. The young man is the son of the only son of Sumit\'s father\'s father.', 'বক্তা: সুমিত। যুবকটি সুমিতের বাবার বাবার একমাত্র ছেলের ছেলে।'),
          find: t('The young man\'s relation to Sumit.', 'সুমিতের সঙ্গে যুবকটির সম্পর্ক।'),
          method: t('Shorten from "my": father\'s father, then his only son, then that man\'s son.', '"আমার" থেকে ছোট করো: বাবার বাবা, তারপর তাঁর একমাত্র ছেলে, তারপর তাঁর ছেলে।'),
          steps: [
            t('My father\'s father = my paternal grandfather (thakurda).', 'আমার বাবার বাবা = আমার ঠাকুরদা।'),
            t('His only son must be my own father (my father is his son, and there is only one).', 'তাঁর একমাত্র ছেলে আমার বাবাই (বাবা তাঁর ছেলে, আর ছেলে একজনই)।'),
            t('My father\'s son who is pointed at (not me) = my brother.', 'বাবার যে ছেলেকে দেখানো হচ্ছে (আমি নই) = আমার ভাই।'),
          ],
          answer: t('Brother', 'ভাই'),
          why: t('"Only son of my father\'s father" can only be my father, so his son is my brother.', '"বাবার বাবার একমাত্র ছেলে" শুধু আমার বাবাই হতে পারেন, তাই তাঁর ছেলে আমার ভাই।'),
        },
        {
          question: t('A + B means A is the mother of B; A − B means A is the brother of B; A × B means A is the wife of B; A ÷ B means A is the father of B. What does P × Q ÷ R mean?', 'A + B মানে A হল B-এর মা; A − B মানে A হল B-এর ভাই; A × B মানে A হল B-এর স্ত্রী; A ÷ B মানে A হল B-এর বাবা। P × Q ÷ R মানে কী?'),
          given: t('Four symbols with fixed meanings, and the expression P × Q ÷ R.', 'চারটে চিহ্নের নির্দিষ্ট মানে, আর রাশি P × Q ÷ R।'),
          find: t('P\'s relation to R.', 'R-এর সঙ্গে P-এর সম্পর্ক।'),
          method: t('Break the expression into pairs from left to right and turn each pair into a sentence.', 'রাশিটাকে বাঁ থেকে ডানে জোড়ায় ভাঙো, আর প্রতিটা জোড়াকে বাক্যে বদলাও।'),
          steps: [
            t('P × Q: P is the wife of Q.', 'P × Q: P হল Q-এর স্ত্রী।'),
            t('Q ÷ R: Q is the father of R.', 'Q ÷ R: Q হল R-এর বাবা।'),
            t('P is the wife of R\'s father, so P is R\'s mother.', 'P হল R-এর বাবার স্ত্রী, তাই P হল R-এর মা।'),
          ],
          answer: t('P is the mother of R', 'P হল R-এর মা'),
          why: t('In these puzzles the father\'s wife is taken as the mother.', 'এই ধরনের প্রশ্নে বাবার স্ত্রীকেই মা ধরা হয়।'),
        },
        {
          question: t('A is the father of B. B is the father of C. How is A related to C?', 'A হল B-এর বাবা। B হল C-এর বাবা। A, C-এর কে হয়?'),
          given: t('A is B\'s father; B is C\'s father. A and B are male.', 'A হল B-এর বাবা; B হল C-এর বাবা। A আর B দুজনেই পুরুষ।'),
          find: t('A\'s relation to C.', 'C-এর সঙ্গে A-এর সম্পর্ক।'),
          method: t('Count generations from C: each step up to a parent adds +1.', 'C থেকে প্রজন্ম গোনো: বাবা-মায়ের দিকে প্রতি ধাপে +1।'),
          steps: [
            t('C → B (father): +1. B → A (father): +1. Total +2, the grandparent level.', 'C → B (বাবা): +1। B → A (বাবা): +1। মোট +2, ঠাকুরদা-দাদুর স্তর।'),
            t('A is male and is C\'s father\'s father.', 'A পুরুষ এবং C-এর বাবার বাবা।'),
          ],
          answer: t('Paternal grandfather', 'ঠাকুরদা'),
          why: t('Father\'s father = paternal grandfather (thakurda); mother\'s father would be dadu.', 'বাবার বাবা = ঠাকুরদা; মায়ের বাবা হলে দাদু হত।'),
        },
        {
          question: t('Ravi is married to Gita. Mohan is Gita\'s brother. How is Mohan related to Ravi?', 'রবির সঙ্গে গীতার বিয়ে হয়েছে। মোহন গীতার ভাই। মোহন রবির কে হয়?'),
          given: t('Ravi (male) and Gita (female) are husband and wife; Mohan is Gita\'s brother.', 'রবি (পুরুষ) আর গীতা (মহিলা) স্বামী-স্ত্রী; মোহন গীতার ভাই।'),
          find: t('Mohan\'s relation to Ravi.', 'রবির সঙ্গে মোহনের সম্পর্ক।'),
          method: t('Go from Ravi to his wife, then to her brother, and name the in-law.', 'রবি থেকে তার স্ত্রীর কাছে যাও, তারপর স্ত্রীর ভাইয়ের কাছে, আর আত্মীয়তার নাম দাও।'),
          steps: [
            t('Ravi = Gita (husband and wife, same generation).', 'রবি = গীতা (স্বামী-স্ত্রী, একই প্রজন্ম)।'),
            t('Mohan is Gita\'s brother, so Mohan is Ravi\'s wife\'s brother.', 'মোহন গীতার ভাই, তাই মোহন রবির স্ত্রীর ভাই।'),
          ],
          answer: t('Brother-in-law (wife\'s brother)', 'শ্যালক (শালা)'),
          why: t('Wife\'s brother is a brother-in-law (shalok); sister\'s husband is a different brother-in-law (bhagnipoti).', 'স্ত্রীর ভাই হল শ্যালক; বোনের স্বামী আরেক রকম brother-in-law, ভগ্নিপতি।'),
        },
        {
          question: t('Arun\'s sister is Mou. Joy is Mou\'s son. How is Joy related to Arun?', 'অরুণের বোন মৌ। জয় মৌয়ের ছেলে। জয় অরুণের কে হয়?'),
          given: t('Mou is Arun\'s sister; Joy is Mou\'s son (male).', 'মৌ অরুণের বোন; জয় মৌয়ের ছেলে (পুরুষ)।'),
          find: t('Joy\'s relation to Arun.', 'অরুণের সঙ্গে জয়ের সম্পর্ক।'),
          method: t('Go from Arun sideways to his sister, then down to her son.', 'অরুণ থেকে পাশে বোনের কাছে যাও, তারপর নিচে তার ছেলের কাছে।'),
          steps: [
            t('Arun → sister Mou (0). Mou → son Joy (−1). Total −1, the child level.', 'অরুণ → বোন মৌ (0)। মৌ → ছেলে জয় (−1)। মোট −1, সন্তানের স্তর।'),
            t('Joy is Arun\'s sister\'s son.', 'জয় অরুণের বোনের ছেলে।'),
          ],
          answer: t('Nephew (sister\'s son)', 'ভাগ্নে (বোনপো)'),
          why: t('In English both a brother\'s son and a sister\'s son are "nephew"; in Bengali a sister\'s son is bhagne, a brother\'s son is bhaipo.', 'ইংরেজিতে ভাইয়ের ছেলে আর বোনের ছেলে দুজনেই nephew; বাংলায় বোনের ছেলে ভাগ্নে, ভাইয়ের ছেলে ভাইপো।'),
        },
        {
          question: t('Pointing to a lady, Raju said, "She is the wife of my father\'s younger brother." How is the lady related to Raju?', 'এক মহিলাকে দেখিয়ে রাজু বলল, "উনি আমার বাবার ছোটো ভাইয়ের স্ত্রী।" মহিলা রাজুর কে হন?'),
          given: t('Speaker: Raju. The lady is the wife of Raju\'s father\'s younger brother.', 'বক্তা: রাজু। মহিলা রাজুর বাবার ছোটো ভাইয়ের স্ত্রী।'),
          find: t('The lady\'s relation to Raju.', 'রাজুর সঙ্গে মহিলার সম্পর্ক।'),
          method: t('Replace "my father\'s younger brother" first, then add "wife".', 'আগে "আমার বাবার ছোটো ভাই" বদলাও, তারপর "স্ত্রী" যোগ করো।'),
          steps: [
            t('My father\'s younger brother = my paternal uncle (kaka).', 'আমার বাবার ছোটো ভাই = আমার কাকা।'),
            t('My kaka\'s wife = my aunt (kakima).', 'কাকার স্ত্রী = আমার কাকিমা।'),
          ],
          answer: t('Aunt (paternal uncle\'s wife)', 'কাকিমা'),
          why: t('Had it been the father\'s elder brother, the wife would be jethima; the word "younger" fixes it as kakima.', 'বাবার বড়ো ভাই হলে স্ত্রী হতেন জেঠিমা; "ছোটো" শব্দটা থাকায় উত্তর কাকিমা।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Pointing and photograph puzzles', 'দেখিয়ে বা ছবি দেখিয়ে বলা ধাঁধা'),
          body: t(
            r`"Pointing to a man, Riya said, ..." The speaker is **I / my**. Always start from the part of the sentence closest to "my" and shorten it one piece at a time:

1. "my mother's father" → my maternal grandfather (dadu)
2. "the only son of my dadu" → my maternal uncle (mama)
3. "the daughter of my mama" → my cousin (mamato bon)

Write the short form after each step. Never try to solve the whole sentence in your head at once. Also note who is speaking: is the speaker a man or a woman? That decides traps such as "my mother's only daughter".`,
            r`"একজন লোককে দেখিয়ে রিয়া বলল, ..." এখানে বক্তাই **আমি / আমার**। বাক্যের যে অংশ "আমার"-এর সবচেয়ে কাছে, সেখান থেকে শুরু করে এক টুকরো এক টুকরো করে ছোট করো:

1. "আমার মায়ের বাবা" → আমার দাদু
2. "দাদুর একমাত্র ছেলে" → আমার মামা
3. "মামার মেয়ে" → আমার মামাতো বোন

প্রতি ধাপের পরে ছোট রূপটা লিখে রাখো। পুরো বাক্য একবারে মাথায় সমাধান করতে যেও না। আর দেখো বক্তা পুরুষ না মহিলা—"আমার মায়ের একমাত্র মেয়ে" জাতীয় ফাঁদ এটার ওপরই নির্ভর করে।`,
          ),
        },
        {
          heading: t('Coded relations', 'সংকেতে সম্পর্ক'),
          body: t(
            r`Sometimes symbols stand for relations, for example: + mother, − brother, × wife, ÷ father. To decode P − Q + R:

- write the code table on the side,
- split into pairs: P − Q, then Q + R,
- turn each pair into a sentence and draw the tree,
- read the relation between the **first** and the **last** letter.

The same symbol means different things in different questions, so copy the table fresh every time.`,
            r`কখনও কখনও চিহ্ন দিয়ে সম্পর্ক বোঝানো হয়, যেমন: + মা, − ভাই, × স্ত্রী, ÷ বাবা। P − Q + R-এর মানে বের করতে:

- পাশে সংকেতের তালিকাটা লিখে নাও,
- জোড়ায় ভাঙো: P − Q, তারপর Q + R,
- প্রতিটা জোড়াকে বাক্যে বদলে বংশতালিকা আঁকো,
- **প্রথম** আর **শেষ** অক্ষরের মধ্যে সম্পর্কটা পড়ো।

একই চিহ্নের মানে আলাদা প্রশ্নে আলাদা হয়, তাই প্রতিবার নতুন করে তালিকা লেখো।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Pointing to a man in a photograph, Nikhil said, "I have no brother or sister, but that man\'s father is my father\'s son." How is the man related to Nikhil?', 'একটি ছবিতে একজন লোককে দেখিয়ে নিখিল বলল, "আমার কোনো ভাই বা বোন নেই, কিন্তু ওই লোকটির বাবা আমার বাবার ছেলে।" লোকটি নিখিলের কে হয়?'),
          steps: [
            t('Nikhil has no brother, so "my father\'s son" can only be Nikhil himself.', 'নিখিলের কোনো ভাই নেই, তাই "আমার বাবার ছেলে" নিখিল নিজেই।'),
            t('So the man\'s father is Nikhil.', 'অর্থাৎ ছবির লোকটির বাবা হল নিখিল।'),
            t('The man is Nikhil\'s son.', 'তাই লোকটি নিখিলের ছেলে।'),
          ],
          answer: t('Son', 'ছেলে'),
        },
        {
          question: t('Pointing to a boy, Rina said, "His mother is the only daughter of my mother." How is the boy related to Rina?', 'একটি ছেলেকে দেখিয়ে রিনা বলল, "ওর মা আমার মায়ের একমাত্র মেয়ে।" ছেলেটি রিনার কে হয়?'),
          steps: [
            t('Rina is a woman and a daughter of her mother. Her mother has only one daughter, so that daughter is Rina herself.', 'রিনা নিজে মহিলা, আর তার মায়ের মেয়ে। মায়ের মেয়ে একজনই, তাই সেই মেয়ে রিনা নিজেই।'),
            t('So the boy\'s mother is Rina.', 'অর্থাৎ ছেলেটির মা রিনা।'),
            t('The boy is Rina\'s son. (If a man had said the same sentence, the boy would be his nephew, bhagne.)', 'ছেলেটি রিনার ছেলে। (একই কথা কোনো পুরুষ বললে ছেলেটি হত তার ভাগ্নে।)'),
          ],
          answer: t('Son', 'ছেলে'),
        },
        {
          question: t('P + Q means P is the father of Q; P − Q means P is the sister of Q; P × Q means P is the wife of Q; P ÷ Q means P is the son of Q. In M × N + O − K, how is M related to K?', 'P + Q মানে P হল Q-এর বাবা; P − Q মানে P হল Q-এর বোন; P × Q মানে P হল Q-এর স্ত্রী; P ÷ Q মানে P হল Q-এর ছেলে। M × N + O − K-তে M, K-এর কে হয়?'),
          steps: [
            t('M × N: M is the wife of N. N + O: N is the father of O.', 'M × N: M হল N-এর স্ত্রী। N + O: N হল O-এর বাবা।'),
            t('O − K: O is the sister of K, so N is K\'s father too.', 'O − K: O হল K-এর বোন, তাই N, K-এরও বাবা।'),
            t('M is the wife of K\'s father, so M is K\'s mother. (K\'s own gender is unknown, but it is not asked.)', 'M হল K-এর বাবার স্ত্রী, তাই M হল K-এর মা। (K ছেলে না মেয়ে জানা নেই, কিন্তু সেটা জানতে চাওয়া হয়নি।)'),
          ],
          answer: t('Mother', 'মা'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Family puzzles with many people', 'অনেক জনের পরিবারের ধাঁধা'),
          body: t(
            r`A puzzle may give six people and six sentences. Do not read everything and then think. Instead:

1. Pick the sentence with the most information first (for example "R is the father of T and grandfather of U").
2. Draw that, then add one sentence at a time.
3. Put each generation in its own row and mark □ / ○ only when a word fixes the gender.
4. Use the counting clues: "two married couples" means you must find exactly two = signs.

${F}
        □ R = ○ S                 <- +2 (for U)
            |
      ┌─────┴──────┐
   □ T = ○ P     ○ Q              <- +1
       |
     □ U                          <- 0
${F}`,
            r`একটা ধাঁধায় ছ'জন মানুষ আর ছ'টা বাক্য থাকতে পারে। সব পড়ে তারপর ভাবতে বসবে না। বরং:

1. যে বাক্যে সবচেয়ে বেশি তথ্য আছে, সেটা আগে নাও (যেমন "R হল T-এর বাবা এবং U-এর ঠাকুরদা")।
2. সেটা আঁকো, তারপর একটা করে বাক্য যোগ করো।
3. প্রতিটা প্রজন্ম আলাদা সারিতে রাখো, আর কোনো শব্দ লিঙ্গ নিশ্চিত করলে তবেই □ / ○ দাও।
4. গোনার সূত্র কাজে লাগাও: "দুটি বিবাহিত দম্পতি" মানে ঠিক দুটো = চিহ্ন খুঁজে পেতে হবে।

${F}
        □ R = ○ S                 <- +2 (U-এর থেকে)
            |
      ┌─────┴──────┐
   □ T = ○ P     ○ Q              <- +1
       |
     □ U                          <- 0
${F}`,
          ),
        },
        {
          heading: t('When the answer cannot be determined', 'যখন উত্তর নির্ধারণ করা যায় না'),
          body: t(
            r`A sentence like "X is the brother of Y" tells the gender of **X only**. Y may be a brother or a sister.

Before you pick son / daughter, brother / sister, father / mother, ask: "Which sentence told me this person's gender?" If no sentence did, the honest answer is **"cannot be determined"**, or a gender-free word such as child, parent, grandchild.

Also, the side of the family matters. "Grandfather" alone does not say paternal (thakurda) or maternal (dadu). Use only what the tree proves.`,
            r`"X হল Y-এর ভাই" জাতীয় বাক্য **শুধু X-এর** লিঙ্গ বলে। Y ভাইও হতে পারে, বোনও হতে পারে।

ছেলে / মেয়ে, ভাই / বোন, বাবা / মা বাছার আগে নিজেকে জিজ্ঞেস করো: "কোন বাক্যটা এই মানুষটার লিঙ্গ বলেছে?" কোনো বাক্য না বললে সৎ উত্তর হল **"নির্ধারণ করা যায় না"**, অথবা লিঙ্গ-নিরপেক্ষ শব্দ: সন্তান, বাবা-মা, নাতি-নাতনি।

পরিবারের দিকটাও জরুরি। শুধু "grandfather" বললে বোঝা যায় না ঠাকুরদা না দাদু। বংশতালিকা যা প্রমাণ করে, শুধু সেটুকুই নাও।`,
          ),
        },
      ],
      examples: [
        {
          question: t('A family has six members P, Q, R, S, T and U, with two married couples. R is the father of T and the grandfather of U. S is the wife of R. P is the wife of T. Q is the sister of T. U is the son of P. (a) How is Q related to U? (b) How is S related to P?', 'একটি পরিবারে ছ\'জন সদস্য P, Q, R, S, T ও U; দুটি বিবাহিত দম্পতি। R হল T-এর বাবা এবং U-এর ঠাকুরদা। S হল R-এর স্ত্রী। P হল T-এর স্ত্রী। Q হল T-এর বোন। U হল P-এর ছেলে। (a) Q, U-এর কে হয়? (b) S, P-এর কে হয়?'),
          steps: [
            t('Couples: R = S and T = P (exactly two). R is the father of T and Q (Q is T\'s sister).', 'দম্পতি: R = S এবং T = P (ঠিক দুটো)। R হল T আর Q-এর বাবা (Q, T-এর বোন)।'),
            t('U is P\'s son and R\'s grandchild. P is T\'s wife, so U is the son of T and P.', 'U হল P-এর ছেলে এবং R-এর নাতি। P হল T-এর স্ত্রী, তাই U হল T আর P-এর ছেলে।'),
            t('(a) Q is the sister of U\'s father T, so Q is U\'s paternal aunt (pishi).', '(a) Q হল U-এর বাবা T-এর বোন, তাই Q হল U-এর পিসি।'),
            t('(b) S is the mother of T (wife of T\'s father), and P is T\'s wife, so S is P\'s husband\'s mother.', '(b) S হল T-এর মা (T-এর বাবার স্ত্রী), আর P হল T-এর স্ত্রী, তাই S হল P-এর স্বামীর মা।'),
          ],
          answer: t('(a) Paternal aunt (father\'s sister); (b) mother-in-law', '(a) পিসি; (b) শাশুড়ি'),
        },
        {
          question: t('Pointing to a girl, Kunal said, "She is the daughter of the only son of my mother\'s father." How is the girl related to Kunal?', 'একটি মেয়েকে দেখিয়ে কুণাল বলল, "ও আমার মায়ের বাবার একমাত্র ছেলের মেয়ে।" মেয়েটি কুণালের কে হয়?'),
          steps: [
            t('My mother\'s father = my maternal grandfather (dadu). Score +2.', 'আমার মায়ের বাবা = আমার দাদু। স্কোর +2।'),
            t('Dadu\'s only son = my mother\'s brother = my mama (not my father, who is dadu\'s son-in-law). Score +1.', 'দাদুর একমাত্র ছেলে = মায়ের ভাই = আমার মামা (বাবা নন, বাবা দাদুর জামাই)। স্কোর +1।'),
            t('Mama\'s daughter: score 0, the same generation as Kunal.', 'মামার মেয়ে: স্কোর 0, কুণালের নিজের প্রজন্ম।'),
          ],
          answer: t('Cousin (maternal uncle\'s daughter)', 'মামাতো বোন'),
        },
        {
          question: t('X is the brother of Y. Y is a child of Z. Z is the son of W. (a) How is Y related to W? (b) How is X related to W?', 'X হল Y-এর ভাই। Y হল Z-এর সন্তান। Z হল W-এর ছেলে। (a) Y, W-এর কে হয়? (b) X, W-এর কে হয়?'),
          steps: [
            t('Tree: W at the top, Z (male) below, and X and Y side by side below Z.', 'বংশতালিকা: সবার ওপরে W, তার নিচে Z (পুরুষ), আর Z-এর নিচে X ও Y পাশাপাশি।'),
            t('Y → Z (+1) → W (+1): Y is W\'s grandchild, through W\'s son.', 'Y → Z (+1) → W (+1): Y হল W-এর ছেলের সন্তান, অর্থাৎ নাতি বা নাতনি।'),
            t('(a) Y\'s gender is never given ("X is the brother of Y" fixes only X), so grandson or granddaughter cannot be determined.', '(a) Y-এর লিঙ্গ কোথাও বলা নেই ("X হল Y-এর ভাই" শুধু X-এর লিঙ্গ বলে), তাই নাতি না নাতনি, তা নির্ধারণ করা যায় না।'),
            t('(b) X is male and also Z\'s child, so X is W\'s grandson.', '(b) X পুরুষ এবং সে-ও Z-এর সন্তান, তাই X হল W-এর নাতি।'),
          ],
          answer: t('(a) Grandchild; grandson or granddaughter cannot be determined; (b) grandson', '(a) নাতি বা নাতনি, কোনটা তা নির্ধারণ করা যায় না; (b) নাতি'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A step-by-step plan for blood relation questions', 'রক্তের সম্পর্কের প্রশ্নের ধাপে ধাপে কৌশল'),
    sections: [
      { heading: t('1. Find the two people and the starting point', '১. দুজন মানুষ আর শুরুর বিন্দু ঠিক করো'), body: t('In "How is A related to B?", B is the reference person: the answer is what A is to B. In a pointing puzzle, start from the speaker ("my") and the part of the sentence nearest to "my". In a chain of statements, start from the last person mentioned and work backwards.', '"A, B-এর কে হয়?" প্রশ্নে B হল ভিত্তি: উত্তর হবে B-এর চোখে A কে। দেখিয়ে বলা ধাঁধায় বক্তা ("আমার") আর বাক্যের যে অংশ "আমার"-এর সবচেয়ে কাছে, সেখান থেকে শুরু করো। পরপর বাক্যের শিকলে শেষে বলা মানুষটি থেকে শুরু করে পেছনে চলো।') },
      { heading: t('2. Draw the tree', '২. বংশতালিকা আঁকো'), body: t('One sentence at a time. Parents above, children below (vertical line), brothers and sisters side by side (horizontal line), husband and wife joined by =.', 'একবারে একটা বাক্য। বাবা-মা ওপরে, সন্তান নিচে (খাড়া দাগ), ভাই-বোন পাশাপাশি (শোয়ানো দাগ), স্বামী-স্ত্রীর মাঝে =।') },
      { heading: t('3. Mark gender only when it is told', '৩. লিঙ্গ বলা থাকলে তবেই চিহ্ন দাও'), body: t('Brother, father, son, husband, uncle mean □ male; sister, mother, daughter, wife, aunt mean ○ female. Words like child, parent, sibling, spouse, and names, tell nothing. A sentence fixes the gender of its first person, not of the second.', 'ভাই, বাবা, ছেলে, স্বামী, কাকা মানে □ পুরুষ; বোন, মা, মেয়ে, স্ত্রী, মাসি মানে ○ মহিলা। সন্তান, অভিভাবক, ভাইবোন, দম্পতি জাতীয় শব্দ বা নাম থেকে লিঙ্গ জানা যায় না। একটা বাক্য তার প্রথম মানুষের লিঙ্গ বলে, দ্বিতীয়জনের নয়।') },
      { heading: t('4. Count the generations', '৪. প্রজন্ম গোনো'), body: t('Walk from the reference person to the other person: +1 for each step up, −1 for each step down, 0 for sideways. +2 grandparent, +1 parent / uncle / aunt, 0 sibling / cousin / spouse, −1 child / nephew / niece, −2 grandchild.', 'ভিত্তি-মানুষ থেকে অন্যজনের কাছে হাঁটো: ওপরে প্রতি ধাপে +1, নিচে −1, পাশে 0। +2 ঠাকুরদা-দাদু, +1 বাবা-মা / কাকা-মামা / পিসি-মাসি, 0 ভাইবোন / তুতো ভাইবোন / স্বামী-স্ত্রী, −1 সন্তান / ভাইপো-ভাগ্নে, −2 নাতি-নাতনি।') },
      { heading: t('5. Name the relation exactly', '৫. সম্পর্কের নাম ঠিকঠাক বলো'), body: t('Say the path in words first ("mother\'s brother"), then the name (maternal uncle, mama). Check the side: father\'s side is paternal, mother\'s side is maternal.', 'আগে পথটা কথায় বলো ("মায়ের ভাই"), তারপর নাম (মামা)। দিকটা দেখো: বাবার দিক মানে কাকা, জেঠা, পিসি, ঠাকুরদা; মায়ের দিক মানে মামা, মাসি, দাদু, দিদিমা।') },
      { heading: t('6. Check against the options', '৬. বিকল্পের সঙ্গে মিলিয়ে দেখো'), body: t('If two options differ only by gender and the tree does not fix it, choose "cannot be determined". Ignore extra people who are not on the path between the two asked.', 'দুটো বিকল্পের তফাত যদি শুধু লিঙ্গে হয় আর বংশতালিকা তা নিশ্চিত না করে, তবে "নির্ধারণ করা যায় না" বেছে নাও। যে মানুষেরা প্রশ্নের দুজনের পথের মধ্যে নেই, তাদের তথ্য বাদ দাও।') },
    ],
  },
  practice: {
    question: t('Pointing to a woman, Ajay said, "She is the daughter of the only son of my father\'s father." How is the woman related to Ajay?', 'এক মহিলাকে দেখিয়ে অজয় বলল, "উনি আমার বাবার বাবার একমাত্র ছেলের মেয়ে।" মহিলা অজয়ের কে হন?'),
    steps: [
      t('My father\'s father = my thakurda; his only son = my father.', 'আমার বাবার বাবা = ঠাকুরদা; তাঁর একমাত্র ছেলে = আমার বাবা।'),
      t('My father\'s daughter = my sister.', 'বাবার মেয়ে = আমার বোন।'),
    ],
    answer: t('Sister', 'বোন'),
  },
  rules: [
    {
      label: t('Father\'s side and mother\'s side', 'বাবার দিক আর মায়ের দিক'),
      explain: t('Father\'s brother = paternal uncle (jetha if elder, kaka if younger); father\'s sister = paternal aunt (pishi). Mother\'s brother = maternal uncle (mama); mother\'s sister = maternal aunt (mashi).', 'বাবার ভাই = জেঠা (বড়ো) বা কাকা (ছোটো); বাবার বোন = পিসি। মায়ের ভাই = মামা; মায়ের বোন = মাসি।'),
    },
    {
      label: t('Generation score', 'প্রজন্মের স্কোর'),
      latex: r`\text{up} = +1,\quad \text{down} = -1,\quad \text{sideways} = 0`,
      explain: t('Add the steps from the reference person: +2 grandparent, +1 parent level, 0 own level, −1 child level, −2 grandchild.', 'ভিত্তি-মানুষ থেকে ধাপগুলো যোগ করো: +2 ঠাকুরদা-দাদু, +1 বাবা-মায়ের স্তর, 0 নিজের স্তর, −1 সন্তানের স্তর, −2 নাতি-নাতনি।'),
    },
    {
      label: t('In-laws come through a marriage', 'বিয়ের সূত্রে আত্মীয়'),
      explain: t('Wife\'s or husband\'s parent = father-in-law / mother-in-law (shoshur, shashuri). Son\'s wife = daughter-in-law (bouma); daughter\'s husband = son-in-law (jamai). Sister\'s husband = bhagnipoti; wife\'s brother = shalok.', 'স্ত্রী বা স্বামীর বাবা-মা = শ্বশুর, শাশুড়ি। ছেলের স্ত্রী = বউমা; মেয়ের স্বামী = জামাই। বোনের স্বামী = ভগ্নিপতি; স্ত্রীর ভাই = শ্যালক।'),
    },
    {
      label: t('Children of brothers and sisters', 'ভাই-বোনের সন্তান'),
      explain: t('Brother\'s son / daughter = nephew / niece (bhaipo, bhaijhi). Sister\'s son / daughter = nephew / niece (bhagne, bhagni). Children of an uncle or aunt = cousins.', 'ভাইয়ের ছেলে / মেয়ে = ভাইপো / ভাইঝি। বোনের ছেলে / মেয়ে = ভাগ্নে (বোনপো) / ভাগ্নি (বোনঝি)। কাকা, মামা, পিসি, মাসির সন্তান = তুতো ভাইবোন।'),
    },
    {
      label: t('Gender comes only from words', 'লিঙ্গ আসে শুধু শব্দ থেকে'),
      explain: t('"A is the brother of B" fixes A as male; B stays unknown. If the answer needs an unknown gender, it cannot be determined.', '"A হল B-এর ভাই" বললে A পুরুষ নিশ্চিত; B অজানা থাকে। উত্তরে অজানা লিঙ্গ লাগলে তা নির্ধারণ করা যায় না।'),
    },
  ],
  tips: [
    t('Gender trap: never guess a gender from a name or from the other person\'s word. "P is the sister of Q" does not make Q a girl.', 'লিঙ্গের ফাঁদ: নাম দেখে বা অন্যজনের শব্দ দেখে লিঙ্গ আন্দাজ করবে না। "P হল Q-এর বোন" বললে Q মেয়ে হয়ে যায় না।'),
    t('"My father\'s only son" said by a man is the speaker himself. "My mother\'s only daughter" said by a woman is the speaker herself; said by a man, it is his sister.', 'কোনো ছেলে "আমার বাবার একমাত্র ছেলে" বললে সেটা সে নিজেই। কোনো মেয়ে "আমার মায়ের একমাত্র মেয়ে" বললে সেটা সে নিজেই; ছেলে বললে সেটা তার বোন।'),
    t('"Only son of my paternal grandfather" = my father, but "only son of my maternal grandfather" = my mama. Check whose father the grandfather is.', '"ঠাকুরদার একমাত্র ছেলে" = বাবা, কিন্তু "দাদুর (মায়ের বাবার) একমাত্র ছেলে" = মামা। দাদু কার বাবা, সেটা দেখে নাও।'),
    t('"Uncle" in an English option can mean kaka, jetha, mama, pishemoshai or meshomoshai. Pick the Bengali word from the path, not from the English word.', 'ইংরেজি বিকল্পে "Uncle" মানে কাকা, জেঠা, মামা, পিসেমশাই বা মেসোমশাই হতে পারে। ইংরেজি শব্দ দেখে নয়, পথ দেখে বাংলা নামটা বাছো।'),
    t('Read the question direction carefully: "How is A related to B?" asks what A is to B. Many wrong options are the reverse relation (son instead of father).', 'প্রশ্নের দিকটা খেয়াল করো: "A, B-এর কে হয়?" মানে B-এর কাছে A কে। অনেক ভুল বিকল্প আসলে উল্টো সম্পর্ক (বাবার জায়গায় ছেলে)।'),
    t('Extra people in a puzzle are often there only to confuse you. Follow just the path between the two people asked.', 'ধাঁধায় বাড়তি মানুষ প্রায়ই শুধু গুলিয়ে দিতে থাকে। কেবল প্রশ্নের দুজনের মধ্যের পথটা ধরো।'),
  ],
};
