'use strict';

/**
 * Timed reading passages (improvement plan, Batch 8 step 2). Original texts, written for this course: invented people
 * and places, and no facts of the world to learn from them. Six questions each; the answer is always in the text.
 * Ids are kept in students' records: edit in place or add new passages at the end.
 * q(concept, question, options, index of the right one, why (Bengali, quoting the line that shows it))
 */

const MAIN = 'rc.main_idea';
const SCAN = 'rc.skim_scan';
const INFER = 'rc.inference';
const WORD = 'rc.vocab_context';

const passage = (id, level, minutes, en, bn, text, questions) => ({
  id, level, minutes, title: { en, bn }, text,
  items: questions.map(([concept, question, options, answer, why], i) => ({
    id: `${id}-q${i + 1}`, type: 'mcq', difficulty: { easy: 1, medium: 2, exam: 3 }[level], concept,
    prompt: { bn: `অনুচ্ছেদ: ${en}`, en: question }, options, answer, explain: { bn: why },
  })),
});

const PASSAGES = [
  passage('R-01', 'easy', 6, 'The New Tea Stall', 'নতুন চায়ের দোকান', [
    'Haru had worked in a garment factory in the city for eleven years. When the factory closed, he returned to his village with a small amount of savings. His neighbours advised him to look for work in another city, but Haru had a different plan.',
    'He opened a tea stall beside the bus stop. For the first two weeks, hardly anyone came. Haru noticed that passengers were always in a hurry and had no time to wait for tea. So he began to keep the tea ready in a large flask five minutes before each bus arrived. He also hung a board that showed the time of the next bus.',
    'Soon the stall was crowded. People came not only for the tea but also to read the board. Today Haru employs two young men from the village. "I did not make better tea than others," he says with a smile. "I only watched what people needed."',
  ], [
    [SCAN, 'How long did Haru work in the garment factory?', ['Two weeks', 'Five years', 'Eleven years', 'Two years'], 2, 'প্রথম বাক্যেই আছে: **for eleven years**।'],
    [INFER, 'Why did few people buy tea in the first two weeks?', ['The tea was not good.', 'Passengers had no time to wait.', 'The price of the tea was too high for them.', 'There was no bus stop nearby.'], 1, 'লেখায় আছে: passengers were always in a hurry and **had no time to wait for tea**।'],
    [INFER, 'What did Haru do to solve the problem?', ['He lowered the price of tea for the bus passengers.', 'He moved the stall to the city.', 'He asked the buses to wait longer.', 'He kept the tea ready before each bus came.'], 3, 'লেখায় আছে: he began to **keep the tea ready** in a large flask five minutes before each bus arrived।'],
    [WORD, 'The word "employs" in the passage means', ['gives work to', 'lives with', 'teaches', 'looks for'], 0, 'Haru এখন দোকানের মালিক, আর দুজন যুবক তার কাছে কাজ করে। তাই employs = **কাজে রাখে** (gives work to)।'],
    [INFER, 'What does Haru think was the reason for his success?', ['His tea was better than all others.', 'His neighbours helped him with money and advice.', 'He understood what people needed.', 'He had a lot of money.'], 2, 'শেষ কথায় আছে: "I only **watched what people needed**." চা অন্যদের চেয়ে ভালো বলেই সাফল্য, এ কথা সে নিজেই মানেনি।'],
    [MAIN, 'Which is the best title for the passage?', ['The Closing of a Garment Factory', 'A Man Who Watched and Learned', 'Bus Travel in a Village', 'How to Make Good Tea'], 1, 'পুরো লেখাটা Haru-র **লক্ষ করা আর তা কাজে লাগানো** নিয়ে। কারখানা, বাস আর চা শুধু গল্পের অংশ।'],
  ]),

  passage('R-02', 'easy', 6, 'The Pond Behind the School', 'স্কুলের পিছনের পুকুর', [
    'Behind Nischintapur High School there was a pond that nobody used. People threw plastic and waste paper into it, and by summer it smelt so bad that the windows of three classrooms were kept shut.',
    'In March, a science teacher named Mrs Dey asked her students a simple question: "Whose pond is it?" Some said it belonged to the school; others said it belonged to the village. "Then both must clean it," she replied.',
    'Forty students came on the first Sunday, along with nine villagers. By the fourth Sunday, the number of villagers had grown to more than sixty. They removed the rubbish, planted trees along the bank and placed three bins near the gate. The village council agreed to pay for a fence.',
    'A year later the windows are open again. The science classes are often held under the trees, and the students keep a list of the birds that visit the pond. So far they have written down seventeen names.',
  ], [
    [SCAN, 'How many villagers came on the first Sunday?', ['Three', 'Nine', 'Forty', 'More than sixty'], 1, 'লেখায় আছে: Forty students came on the first Sunday, **along with nine villagers**। ষাটের বেশি এসেছিল চতুর্থ রবিবারে।'],
    [INFER, 'Why were the windows of three classrooms kept shut?', ['Because of the rain', 'Because of the noise outside', 'Because of the bad smell', 'Because of the birds'], 2, 'লেখায় আছে: **it smelt so bad that** the windows … were kept shut।'],
    [INFER, 'What did Mrs Dey want to show with her question?', ['The pond belonged to her.', 'The school should sell the pond.', 'Only the students of the school should clean the pond.', 'Everyone shared the duty of cleaning the pond.'], 3, 'তাঁর উত্তর ছিল: "Then **both must clean it**." মানে স্কুল আর গ্রাম, দুইয়েরই দায়িত্ব।'],
    [WORD, 'The word "bank" in the passage means', ['the land beside the water', 'a place where people keep money', 'a wall of the school', 'a kind of tree'], 0, 'গাছ লাগানো হয়েছে পুকুরের bank বরাবর। এখানে bank = **জলের পাড়**, টাকার ব্যাংক নয়।'],
    [SCAN, 'Who agreed to pay for the fence?', ['Mrs Dey', 'The students', 'The village council', 'The science department'], 2, 'লেখায় আছে: **The village council agreed to pay** for a fence।'],
    [MAIN, 'What is the passage mainly about?', ['How people worked together to save a pond', 'Different kinds of birds', 'Why science is a difficult subject for village students', 'How to build a fence'], 0, 'শুরুতে নোংরা পুকুর, শেষে পরিষ্কার পুকুর; মাঝে স্কুল আর গ্রাম **একসঙ্গে কাজ** করেছে। এটাই মূল কথা।'],
  ]),

  passage('R-03', 'easy', 7, 'A Letter That Came Late', 'দেরিতে আসা একটা চিঠি', [
    'One morning the postman gave Anima an envelope that was brown with age. The letter inside had been written by her elder brother twenty-two years earlier, when he had first gone away to work on a ship. It had been lost behind an old cupboard in the post office and was found only when the office was painted.',
    'Anima read it slowly. Her brother had written about the sea, about the food he could not eat, and about how much he missed home. At the end he had asked her for one thing: a photograph of their mother.',
    'Her brother now lived only two streets away. That evening Anima put their mother\'s photograph in a new envelope, walked to his house and handed it to him without a word. He opened it, looked at the photograph, and then at the old letter she was holding. For a moment he did not understand. Then both of them began to laugh, though their eyes were wet.',
  ], [
    [SCAN, 'When had the letter been written?', ['Two years earlier', 'Twelve years earlier', 'Twenty years earlier', 'Twenty-two years earlier'], 3, 'লেখায় আছে: written by her elder brother **twenty-two years earlier**।'],
    [SCAN, 'Where had the letter been lost?', ['In a cabin of the ship on which he worked', 'Behind a cupboard in the post office', 'In Anima\'s house', 'Two streets away'], 1, 'লেখায় আছে: It had been lost **behind an old cupboard in the post office**।'],
    [INFER, 'How was the letter found?', ['Anima searched for it in the post office.', 'Her brother remembered it.', 'The post office was being painted.', 'The postman bought the cupboard.'], 2, 'লেখায় আছে: found only **when the office was painted**।'],
    [INFER, 'What did the brother feel when he wrote the letter?', ['He missed his home.', 'He was angry with Anima.', 'He enjoyed the food on the ship.', 'He wanted to buy a camera.'], 0, 'লেখায় আছে: about **how much he missed home**। জাহাজের খাবার তো সে খেতেই পারত না।'],
    [INFER, 'Why did Anima give her brother the photograph?', ['It was his birthday.', 'He had asked for it in the old letter.', 'She did not want to keep it.', 'He was going away to work on a ship once again.'], 1, 'চিঠির শেষে ভাই চেয়েছিল **a photograph of their mother**। এত বছর পরে Anima সেই কথাটাই রাখল।'],
    [WORD, '"Their eyes were wet" suggests that they were', ['tired', 'ill', 'deeply moved', 'afraid'], 2, 'একই সঙ্গে হাসছে আর চোখে জল: ঘটনাটা তাদের **মনকে গভীরভাবে নাড়া দিয়েছে** (deeply moved)।'],
  ]),

  passage('R-04', 'medium', 7, 'The Night Shift', 'রাতের ডিউটি', [
    'Constable Rekha Mondal was on duty at a railway station when she noticed a boy of about ten sitting alone near the ticket counter. It was past eleven at night. He had no bag, and he was holding a cricket bat tightly.',
    'Rekha did not question him at once. She bought two cups of milk, sat down on the same bench and began to talk about cricket. After some time the boy told her that his name was Bapi. He had left home that afternoon because his father had refused to let him join a cricket camp. He had planned to go to Kolkata, but he had no money for a ticket.',
    'Bapi did not remember his father\'s telephone number. However, he remembered the name painted on the grocery shop below his house. Rekha found the number of the shop, and the shopkeeper, who was about to close, ran upstairs to wake Bapi\'s parents. They had been searching for him since evening.',
    'His father arrived at two in the morning. He did not scold the boy. He thanked Rekha again and again, and then asked her quietly, "Is he really good at cricket?" "I don\'t know," Rekha answered. "But he is certainly determined."',
  ], [
    [INFER, 'Why did Rekha talk about cricket first?', ['She wanted to join a cricket camp herself.', 'She wanted the boy to feel comfortable.', 'She had nothing else to do.', 'She wanted to buy the bat.'], 1, 'সে **did not question him at once**; ছেলেটার হাতে ব্যাট দেখে তার পছন্দের কথা দিয়ে শুরু করেছে, যাতে ছেলেটা সহজ হয়।'],
    [SCAN, 'Why had Bapi left home?', ['He had failed an examination.', 'He had lost his bag.', 'His father had not allowed him to join a camp.', 'His parents had gone to Kolkata without telling him.'], 2, 'লেখায় আছে: **his father had refused to let him join a cricket camp**।'],
    [SCAN, 'How did Rekha reach Bapi\'s parents?', ['Through the shop below their house', 'Through a newspaper', 'Through the clerk at the ticket counter', 'Through Bapi\'s school'], 0, 'Bapi-র মনে ছিল বাড়ির নিচের মুদির দোকানের নাম। Rekha **found the number of the shop**, আর দোকানদার বাবা-মাকে জাগান।'],
    [INFER, 'What does the father\'s question at the end suggest?', ['He is angry with Rekha.', 'He does not believe the story that the boy told.', 'He wants to sell the bat.', 'He may change his mind about cricket.'], 3, 'ছেলে সত্যিই ভালো খেলে কি না জানতে চাওয়া মানে তিনি **নতুন করে ভাবছেন**।'],
    [WORD, 'The word "determined" in the passage means', ['clever at studies and games', 'firm in what one wants', 'easily frightened', 'very tired'], 1, 'যা চায় তার জন্য ছেলেটা একা বেরিয়ে পড়েছিল। determined = **নিজের ইচ্ছায় অটল**।'],
    [MAIN, 'Which quality of Rekha does the passage show most clearly?', ['Her skill at cricket', 'Her love of travel and trains', 'Her patience and kindness', 'Her strictness'], 2, 'দুধ কিনে পাশে বসা, ধীরে কথা বলা, দোকানের নম্বর খোঁজা: সবই **ধৈর্য আর মমতার** ছবি।'],
  ]),

  passage('R-05', 'medium', 8, 'Two Ways of Reading', 'পড়ার দুই উপায়', [
    'Many students believe that reading a chapter again and again is the best way to prepare for an examination. It is certainly a comfortable way. Each time we read the same page, the words look more familiar, and we begin to feel that we know them. Unfortunately, recognising something is not the same as remembering it.',
    'Suppose you read a page five times. Another student reads it only twice, then closes the book and tries to write down everything that he can remember. His work feels harder. He makes mistakes, leaves gaps and has to open the book again to correct himself. You may feel more confident than he does. Yet when the examination comes a month later, he is likely to remember more than you.',
    'The reason is simple. In the examination hall, nobody asks us to recognise a page. We are asked to bring back what is no longer in front of our eyes. The second student has been practising exactly that, while the first has been practising only reading.',
    'This does not mean that reading is useless. We cannot recall what we have never understood. But once a page has been understood, the book should be closed more often than it is opened.',
  ], [
    [MAIN, 'What is the main idea of the passage?', ['Reading a chapter many times is the only way to do well in examinations.', 'Trying to recall is better preparation than only re-reading.', 'Examinations should be held every month.', 'Students should share their books.'], 1, 'দুই ছাত্রের তুলনা করে লেখক দেখাচ্ছেন: **মনে করে লেখার অভ্যাস** শুধু বারবার পড়ার চেয়ে ভালো।'],
    [INFER, 'Why does reading a page again and again feel comfortable?', ['The words look familiar.', 'The page becomes shorter.', 'The teacher helps us.', 'We write everything down as we read.'], 0, 'লেখায় আছে: Each time we read the same page, **the words look more familiar**।'],
    [WORD, 'The word "gaps" in the passage means', ['long answers', 'new words', 'things left out', 'pages of the book'], 2, 'ছাত্রটি সব মনে করতে পারে না, কিছু জায়গা ফাঁকা থেকে যায়। gaps = **বাদ পড়া অংশ**।'],
    [INFER, 'Which statement would the writer agree with?', ['Understanding is not necessary.', 'The harder method always fails.', 'A student who feels confident will always remember more.', 'We must understand a page before we try to recall it.'], 3, 'লেখায় আছে: **We cannot recall what we have never understood**। আগে বোঝা, তারপর মনে করা।'],
    [SCAN, 'What does the second student do after reading the page twice?', ['He reads it three more times.', 'He closes the book and writes what he remembers.', 'He goes to the examination hall.', 'He asks a friend to explain the difficult parts to him.'], 1, 'লেখায় আছে: then **closes the book and tries to write down everything that he can remember**।'],
    [INFER, 'According to the writer, what do examinations ask us to do?', ['To recognise a page that we have seen', 'To read quickly', 'To copy from a book', 'To bring back what we have learnt'], 3, 'লেখায় আছে: We are asked to **bring back what is no longer in front of our eyes**।'],
  ]),

  passage('R-06', 'medium', 8, 'The Bridge at Kalidaha', 'কালীদহের সেতু', [
    'For as long as anyone could remember, the people of Kalidaha had crossed the river by boat. In the dry months it was a pleasant journey of ten minutes. In the rains it was dangerous, and on some days the boatman refused to go at all. Children missed school, farmers lost their vegetables, and twice in one year a patient could not be taken to the hospital in time.',
    'When the bridge was finally opened, there was music and a feast. Only Nimai, the boatman, stayed at home. He had carried people across the river for thirty years, and he did not know any other work. Nobody blamed him for his silence.',
    'A few weeks later the school teacher came to see him. The bridge had made it easy for visitors to reach Kalidaha, she said, and many of them asked about the river, the birds and the old temple on the island. Who knew these better than Nimai? She offered to paint a signboard for him.',
    'Now Nimai takes visitors around the island every weekend. He earns less in the rains and more in winter. When people ask whether he is angry with the bridge, he shakes his head. "It took away my passengers," he says, "but it brought me my guests."',
  ], [
    [SCAN, 'How long did the boat journey take in the dry months?', ['Ten minutes', 'Thirty minutes', 'One hour', 'A few hours'], 0, 'লেখায় আছে: In the dry months it was a pleasant journey of **ten minutes**।'],
    [INFER, 'Why did Nimai stay at home when the bridge was opened?', ['He was ill.', 'He did not like music.', 'He was afraid of losing his living.', 'He had gone to the hospital with a patient.'], 2, 'তিরিশ বছর নৌকা চালিয়েছেন আর **did not know any other work**। সেতু হলে তাঁর রোজগার যাবে, সেই চিন্তাতেই তিনি আসেননি।'],
    [INFER, 'Which of these was NOT a problem before the bridge was built?', ['Children missed school.', 'Farmers lost their vegetables.', 'Patients could not reach the hospital in time.', 'Too many visitors came to the village.'], 3, 'প্রথম তিনটেই লেখায় সমস্যা হিসেবে আছে। দর্শনার্থী আসা শুরু হয়েছে **সেতু হওয়ার পরে**।'],
    [INFER, 'What did the teacher suggest that Nimai should do?', ['Leave the village', 'Show visitors around the island', 'Paint the bridge', 'Teach the children at the village school'], 1, 'দর্শনার্থীরা নদী, পাখি আর দ্বীপের মন্দিরের কথা জানতে চায়, আর Nimai-ই তা সবচেয়ে ভালো জানেন। তাই তিনি এখন **দর্শনার্থীদের ঘুরিয়ে দেখান**।'],
    [WORD, 'The word "blamed" in the passage is closest in meaning to', ['thanked', 'paid', 'found fault with', 'waited for'], 2, 'Nobody blamed him = কেউ তাঁর **দোষ ধরেনি** (found fault with)।'],
    [MAIN, 'What does the passage teach us?', ['A change can take something away and also open a new door.', 'Bridges are always harmful.', 'Boats are better than bridges.', 'Visitors should not go to villages that have no proper bridge.'], 0, 'শেষ কথাটাই মূল শিক্ষা: "It **took away my passengers**, but it **brought me my guests**."'],
  ]),

  passage('R-07', 'medium', 8, 'Notice from the Block Office', 'ব্লক অফিসের বিজ্ঞপ্তি', [
    'A free computer training course for unemployed young people will begin at the Block Office on Monday, 6 April. The course will continue for three months. Classes will be held four days a week, from Monday to Thursday, between 11 a.m. and 1 p.m.',
    'Applicants must be between 18 and 30 years of age and must live within the block. They must have passed the Madhyamik or an equivalent examination. Those who have already completed any computer course run by the Block Office need not apply.',
    'Forms may be collected from Room 4 of the Block Office on any working day before 20 March. The completed form must be submitted, together with one photograph and a copy of proof of address, by 5 p.m. on 25 March. Forms sent by post will not be accepted.',
    'There are forty seats. If more than forty applications are received, a short written test will be held on 29 March, and a list of the selected applicants will be put up on the notice board two days later. No travelling allowance will be paid. A certificate will be given only to those who attend at least eighty per cent of the classes.',
  ], [
    [SCAN, 'How many hours of class will there be in a week?', ['Two', 'Four', 'Six', 'Eight'], 3, 'সপ্তাহে **চার দিন**, রোজ ১১টা থেকে ১টা মানে **দু-ঘণ্টা**। ৪ × ২ = ৮ ঘণ্টা।'],
    [SCAN, 'By which date must the completed form be submitted?', ['20 March', '25 March', '29 March', '6 April'], 1, 'ফর্ম **তোলা** যাবে ২০ মার্চের আগে, আর **জমা** দিতে হবে ২৫ মার্চ বিকেল ৫টার মধ্যে। দুটো তারিখ গুলিয়ো না।'],
    [INFER, 'Who cannot apply for the course?', ['A person of 25 who has lived in the block for only one year', 'A person who has passed the Madhyamik', 'A person who has already done a computer course at the Block Office', 'A person who has no job'], 2, 'লেখায় আছে: Those who have **already completed any computer course run by the Block Office need not apply**।'],
    [INFER, 'When will a written test be held?', ['Only if there are more than forty applications', 'On the first day of the course, for everyone', 'After three months', 'In every case'], 0, 'লেখায় আছে: **If more than forty applications are received**, a short written test will be held।'],
    [SCAN, 'When will the list of selected applicants be put up if there is a test?', ['On 25 March', 'On 29 March', 'On 31 March', 'On 6 April'], 2, 'পরীক্ষা ২৯ মার্চ, তালিকা **two days later**: ২৯ + ২ = ৩১ মার্চ।'],
    [WORD, 'The word "equivalent" in the notice means', ['easier', 'equal in value', 'earlier', 'expensive'], 1, 'an equivalent examination = মাধ্যমিকের **সমান মানের** পরীক্ষা।'],
  ]),

  passage('R-08', 'exam', 9, 'The Price of a Free Thing', 'বিনামূল্যের জিনিসের দাম', [
    'We are fond of free things. A shop that offers a free cup with every packet of tea will usually sell more packets than a shop that lowers its price by the same amount. The word "free" seems to switch off the part of the mind that makes calculations. We rarely stop to ask whether we need a sixth cup.',
    'The same thing happens on our telephones. A game, a video or a news page may cost us nothing in money, and so we call it free. But we do pay for it. We pay with our attention, which we give away in small pieces, a few minutes at a time. Because the pieces are small, we hardly notice them. At the end of the day we are surprised to find that three hours have disappeared.',
    'It would be foolish to say that free things are bad. A free library has changed many lives, and a free lesson may open a door that money had kept shut. The trouble lies not in the thing but in our habit of accepting it without thinking.',
    'Perhaps we should treat free things as we treat things with a price. Before paying for a shirt, we ask whether it fits, whether we need it and whether it is worth the money. Before giving away an hour, we might ask the same questions. An hour, after all, is the one thing that no shop can sell back to us.',
  ], [
    [MAIN, 'What is the writer\'s main purpose?', ['To advertise a shop', 'To ask us to think before accepting free things', 'To prove that free things are always bad for people', 'To explain how telephones work'], 1, 'লেখক বিনামূল্যের জিনিসকে খারাপ বলছেন না; দোষটা **without thinking** নেওয়ার অভ্যাসে। তাই ভেবে নিতে বলছেন।'],
    [INFER, 'According to the passage, how do we pay for free games and videos?', ['With money', 'With cups', 'With our attention', 'With a card from the library'], 2, 'লেখায় আছে: **We pay with our attention**, which we give away in small pieces।'],
    [INFER, 'Why are we surprised at the end of the day?', ['We did not notice how much time we had spent.', 'The telephone has suddenly stopped working.', 'We have received a bill.', 'The shop has closed.'], 0, 'অল্প অল্প করে সময় যায় বলে **we hardly notice them**। তাই দিনের শেষে তিন ঘণ্টা উধাও দেখে অবাক হই।'],
    [INFER, 'Why does the writer mention a free library?', ['To show that all free things waste our time in the end', 'To ask for money for libraries', 'To compare it with a tea shop', 'To show that some free things are truly valuable'], 3, 'ওই অংশের শুরু: **It would be foolish to say that free things are bad**। তার প্রমাণ হিসেবেই লাইব্রেরির উদাহরণ।'],
    [WORD, 'The phrase "switch off" in the first paragraph means', ['sell', 'stop from working', 'make stronger', 'repair'], 1, '"free" শুনলে মনের হিসেব-করা অংশটা যেন বন্ধ হয়ে যায়। switch off = **কাজ বন্ধ করে দেওয়া**।'],
    [INFER, 'What does the last sentence suggest?', ['Shops should sell clocks.', 'An hour can be bought for the price of a shirt.', 'Time that is lost cannot be bought again.', 'An hour is too short for shopping.'], 2, 'হারানো একটা ঘণ্টা কোনো দোকান আবার আমাদের কাছে বিক্রি করতে পারে না: **হারানো সময় আর কেনা যায় না**।'],
  ]),

  passage('R-09', 'exam', 9, 'The Village That Kept Its Rain', 'যে গ্রাম বৃষ্টির জল ধরে রাখল', [
    'Every year Shaldanga received enough rain, and every year it ran short of water by February. The rain fell heavily for three months, rushed down the bare slopes and was gone. The wells were deepened twice, but the water in them continued to sink. Some families began to leave.',
    'It was an elderly farmer, Bhuban Hansda, who first said that the village did not have a shortage of rain but a shortage of patience. "The water is running because we have given it no reason to stay," he told the meeting. He proposed that small ditches should be dug across the slopes, so that the water would pause in each of them and soak into the ground. Many were doubtful. The ditches would take up land, and there would be nothing to show for the work in the first year.',
    'They were right about the first year. In the second, a few wells held water until March. By the fourth, grass had returned to the slopes, and the villagers were able to grow vegetables in winter for the first time in many years. Two of the families who had left came back.',
    'Officials from other districts now visit Shaldanga to study the ditches. Bhuban shows them round politely, but he always ends in the same way. "Do not copy only the digging," he tells them. "Copy the waiting too."',
  ], [
    [INFER, 'What was the real cause of the water shortage in Shaldanga?', ['It received very little rain.', 'The rainwater flowed away quickly.', 'Too many visitors came and used the water.', 'The wells were never deepened.'], 1, 'বৃষ্টি যথেষ্টই হত; কিন্তু তা **rushed down the bare slopes and was gone**।'],
    [INFER, 'How did the ditches help?', ['They carried the water to the river.', 'They made more land for houses.', 'They kept visitors and animals away from the new grass.', 'They held the water so that it could go into the ground.'], 3, 'লেখায় আছে: the water would **pause in each of them and soak into the ground**।'],
    [INFER, 'Why were many villagers doubtful about the plan?', ['It would use land and show no quick result.', 'They did not trust officials.', 'They wanted the officials to dig deeper wells.', 'The rain had stopped.'], 0, 'লেখায় আছে: The ditches would **take up land**, and there would be **nothing to show for the work in the first year**।'],
    [SCAN, 'When were the villagers able to grow vegetables in winter?', ['In the first year', 'In the second year', 'By the fourth year', 'Just before the ditches were dug'], 2, 'লেখায় আছে: **By the fourth**, grass had returned … and the villagers were able to grow vegetables in winter।'],
    [WORD, 'The word "proposed" in the passage means', ['refused', 'suggested', 'forgot', 'ordered'], 1, 'Bhuban সভায় নালা কাটার কথা তুলেছিলেন। proposed = **প্রস্তাব দিলেন** (suggested)।'],
    [MAIN, 'What does Bhuban mean by "Copy the waiting too"?', ['Visitors should wait for him.', 'The ditches should be dug slowly.', 'Good results need patience as well as work.', 'People should wait for more rain before digging.'], 2, 'প্রথম বছরে কিছুই পাওয়া যায়নি, ফল এসেছে ধীরে। তাই শুধু মাটি কাটা নয়, **ধৈর্যও** চাই।'],
  ]),

  passage('R-10', 'exam', 10, 'On Admitting a Mistake', 'ভুল স্বীকার করা', [
    'There is a common belief that a person in authority should never admit a mistake. If an officer or a teacher says, "I was wrong," it is feared, people will stop respecting him. So mistakes are hidden, or explained away, or quietly blamed on someone else.',
    'Yet consider what actually happens in an office where mistakes are hidden. A clerk enters a wrong figure in a file and notices it the next day. If he expects to be shouted at, he will say nothing and hope that nobody finds out. The figure is then copied into a second file, and from there into a report. What could have been corrected in one minute now takes a month, and the blame falls on people who had nothing to do with it.',
    'In an office where the head sometimes says, "That was my error; let us put it right," the same clerk will speak at once. The mistake stays small. Admitting an error, therefore, is not merely a matter of good manners. It is a practical method of keeping the work correct.',
    'Of course, there is a limit. A person who makes the same mistake every week and apologises for it every week will not be admired for his honesty. An admission is useful only when something changes after it. But a leader who can say "I was wrong" once, and is then seen to do better, seldom loses respect. More often, he is the one whom people trust when he says, "I am right."',
  ], [
    [MAIN, 'What is the central idea of the passage?', ['Leaders lose all respect when they admit even one mistake.', 'Clerks make more mistakes than officers.', 'Reports should be written only once.', 'Admitting mistakes honestly helps the work and builds trust.'], 3, 'ভুল লুকোলে কী হয় আর স্বীকার করলে কী হয়, এই তুলনা দিয়ে লেখক বলছেন: **স্বীকার করলে কাজ ঠিক থাকে, বিশ্বাসও বাড়ে**।'],
    [INFER, 'Why might a clerk hide a wrong figure?', ['He is afraid of being scolded.', 'He wants to finish early.', 'He does not know that the figure is wrong.', 'He wants to help his friend.'], 0, 'লেখায় আছে: **If he expects to be shouted at**, he will say nothing।'],
    [INFER, 'What happens when a small mistake is hidden?', ['It disappears by itself.', 'It spreads and takes much longer to correct.', 'It makes the clerk more careful with every file.', 'It is found in one minute.'], 1, 'ভুল সংখ্যাটা আরও ফাইলে আর রিপোর্টে চলে যায়: এক মিনিটের কাজ **now takes a month**।'],
    [WORD, 'The word "seldom" in the last paragraph means', ['always', 'suddenly', 'rarely', 'clearly'], 2, 'seldom = **কদাচিৎ** (rarely)। এমন নেতা সম্মান হারান না বললেই চলে।'],
    [INFER, 'According to the writer, when is an admission of no use?', ['When it is made by a leader in an office', 'When nothing changes after it', 'When it is made quickly', 'When the mistake is small'], 1, 'লেখায় আছে: An admission is useful **only when something changes after it**।'],
    [INFER, 'Why do people trust a leader who has admitted a mistake?', ['He has never been wrong.', 'He shouts at nobody.', 'He explains every mistake away without blaming himself.', 'They know that he is honest about right and wrong.'], 3, 'যে নিজের ভুল মানতে পারে, সে যখন বলে "I am right", তখন লোকে জানে সে **সত্যি কথাই বলছে**।'],
  ]),
  ...require('./reading.more')(passage, { MAIN, SCAN, INFER, WORD }),
];

const READING_ITEMS = new Map(PASSAGES.flatMap((p) => p.items).map((it) => [it.id, it]));

module.exports = { PASSAGES, READING_ITEMS };
