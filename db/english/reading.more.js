'use strict';

/**
 * More timed reading passages, R-11 onwards (the shape is explained in reading.js). Original texts with invented people and
 * places. Add new ones at the end: ids are kept in students' records.
 */

module.exports = (passage, { MAIN, SCAN, INFER, WORD }) => [
  // ------------------------------------------------------------------------------------------------ easy
  passage('R-11', 'easy', 5, 'The Red Umbrella', 'লাল ছাতা', [
    'It was raining when Mita came out of the school. She had no umbrella, so she stood under a tree. An old woman was selling peanuts there. She had a big red umbrella.',
    '"Take my umbrella," the old woman said. "I live near here. You can return it tomorrow."',
    'Mita thanked her and went home. The next day she came back with the umbrella, but the old woman was not there. Mita waited for an hour. She came again the day after, and then she came once more.',
    'On the fourth day she saw the old woman at last. "Why did you come every day?" the old woman asked. "It is only an old umbrella." Mita smiled. "It is old," she said, "but it is yours."',
  ], [
    [SCAN, 'Where did Mita stand in the rain?', ['In a shop', 'Under a tree', 'At the bus stop', 'Inside the school'], 1, 'লেখায় আছে: she **stood under a tree**।'],
    [SCAN, 'What was the old woman selling?', ['Umbrellas', 'Flowers', 'Tea', 'Peanuts'], 3, 'লেখায় আছে: An old woman was **selling peanuts** there।'],
    [WORD, 'The word "return" in the passage means', ['give back', 'throw away', 'buy again', 'keep safely'], 0, 'বুড়িমা বলেছিলেন ছাতাটা কাল **ফেরত দিতে**। return = ফেরত দেওয়া (give back)।'],
    [SCAN, 'When did Mita find the old woman again?', ['The next day', 'On the third day', 'On the fourth day', 'After a week'], 2, 'লেখায় আছে: **On the fourth day** she saw the old woman at last।'],
    [INFER, 'Why did Mita come back every day?', ['She wanted to buy some more peanuts.', 'She wanted to give the umbrella back.', 'She wanted a new umbrella.', 'She was waiting for the rain to stop.'], 1, 'সে ছাতাটা নিয়েই ফিরে এসেছিল: she came back **with the umbrella**।'],
    [MAIN, 'What does the story show about Mita?', ['She is honest.', 'She is afraid of rain.', 'She is often late for school.', 'She likes old things.'], 0, 'সামান্য একটা পুরোনো ছাতা ফেরত দিতে সে চার দিন এসেছে, কারণ জিনিসটা **অন্যের**। এটাই সততা।'],
  ]),

  passage('R-12', 'easy', 5, "My Grandfather's Bicycle", 'দাদুর সাইকেল', [
    'My grandfather has an old bicycle. He bought it in 1975, and he still rides it every morning. The bicycle is black, but the seat is new.',
    'He gets up at five and cleans the bicycle with a soft cloth. Then he rides to the market and buys vegetables and fish. He never takes a bus, and he does not like autos. "A bus does not know me," he says, "but this bicycle knows every road."',
    'My father wants to buy a new scooter for him. Grandfather always says no.',
    'Last month the doctor checked his heart and was surprised. "Your heart is strong," the doctor said. "What medicine do you take?" Grandfather pointed at the window. His bicycle was standing outside.',
  ], [
    [SCAN, 'When did Grandfather buy the bicycle?', ['Last month', 'In 1957', 'In 1975', 'At five in the morning'], 2, 'লেখায় আছে: He bought it **in 1975**।'],
    [SCAN, 'What does he use to clean the bicycle?', ['A soft cloth', 'Hot water', 'A brush', 'Old paper'], 0, 'লেখায় আছে: cleans the bicycle **with a soft cloth**।'],
    [SCAN, 'What does the father want to buy?', ['A new bicycle', 'A car', 'A new seat', 'A scooter'], 3, 'লেখায় আছে: My father wants to buy **a new scooter** for him।'],
    [WORD, 'The phrase "pointed at" in the passage means', ['broke with his hand', 'showed with his finger', 'closed quietly', 'walked towards'], 1, 'দাদু কথা না বলে জানালার দিকে **আঙুল দিয়ে দেখালেন**।'],
    [INFER, 'What did Grandfather want to tell the doctor?', ['He takes many medicines.', 'He wants a new window.', 'Cycling keeps him healthy.', 'His bicycle is too old to ride now.'], 2, 'ওষুধের কথা জিজ্ঞেস করায় তিনি সাইকেলটা দেখালেন। মানে **সাইকেল চালানোই তাঁর ওষুধ**।'],
    [MAIN, 'Which is the best title for the passage?', ['The Best Medicine', 'A New Scooter', 'The Fish Market', 'A Visit to the Hospital'], 0, 'পুরো গল্পটা সাইকেল নিয়ে, আর শেষে জানা যায় ওটাই তাঁকে **সুস্থ রেখেছে**।'],
  ]),

  passage('R-13', 'easy', 5, 'The Goat in the Classroom', 'ক্লাসঘরে ছাগল', [
    'One hot afternoon a goat walked into Class Five. The teacher was writing on the board, so he did not see it. The children saw it, but nobody said a word.',
    "The goat looked at the pictures on the wall. Then it went to the teacher's table and began to eat a sheet of paper. The children started to laugh. \"Why are you laughing?\" the teacher asked, and he turned round.",
    "The goat had half of the paper in its mouth. The other half was on the floor. The teacher picked it up and read it. It was the question paper for the next day's test!",
    'He looked at the goat, and he looked at the children. "There will be no test tomorrow," he said. The children clapped. After that day they always left the classroom door open.',
  ], [
    [SCAN, 'What was the teacher doing when the goat came in?', ['Reading a book', 'Eating his lunch', 'Talking to the children', 'Writing on the board'], 3, 'লেখায় আছে: The teacher **was writing on the board**।'],
    [SCAN, 'Where did the goat find the paper?', ['On the floor', "On the teacher's table", 'On the wall', "In a child's bag"], 1, "লেখায় আছে: it went to **the teacher's table** and began to eat a sheet of paper।"],
    [INFER, 'What did the goat eat?', ['Half of a question paper', 'A picture from the wall', "All the children's books", "The teacher's lunch"], 0, 'কাগজের অর্ধেক ছাগলের মুখে, আর কাগজটা ছিল **পরের দিনের পরীক্ষার প্রশ্নপত্র**।'],
    [WORD, 'The word "clapped" in the passage shows that the children were', ['angry', 'afraid', 'happy', 'sleepy'], 2, 'clapped = **হাততালি দিল**। পরীক্ষা হবে না শুনে তারা খুশি।'],
    [INFER, 'Why did the children leave the door open after that day?', ['The room was too hot.', 'They hoped that the goat would come again.', 'The door was broken.', 'The teacher told them to leave it open.'], 1, 'ছাগল এসেছিল বলেই পরীক্ষা বাতিল হয়েছিল। তাই তারা চাইত **ছাগলটা আবার আসুক**।'],
    [MAIN, 'What is the story mainly about?', ['How to look after a goat', 'A teacher who was always angry', 'A school without books', 'How a goat stopped a test'], 3, 'ছাগল প্রশ্নপত্র খেয়ে ফেলায় **পরীক্ষাটাই আর হল না**। গল্পটা এই নিয়েই।'],
  ]),

  passage('R-14', 'easy', 5, 'The Last Mango', 'শেষ আম', [
    "There is a mango tree in front of Rafi's house. This summer the tree gave many mangoes. Rafi and his sister Salma ate some, and their mother made pickle with the green ones.",
    'In June there was only one mango on the tree. It was big and yellow, and it was on the highest branch. "I saw it first," said Rafi. "But I am older," said Salma. They argued all morning.',
    "At noon there was a strong wind, and the mango fell. It fell on the other side of the wall, into their neighbour's garden. Old Mr Das lived there alone. He picked it up, washed it and cut it into three pieces. Then he called the children.",
    '"One for you, one for you and one for me," he said. It was the sweetest mango of the summer.',
  ], [
    [SCAN, 'What did the mother make with the green mangoes?', ['Juice', 'Pickle', 'Curry', 'Sweets'], 1, 'লেখায় আছে: their mother **made pickle** with the green ones।'],
    [WORD, 'The word "argued" in the passage means', ['played happily', 'worked hard', 'quarrelled with words', 'slept quietly'], 2, 'রাফি বলছে সে আগে দেখেছে, সালমা বলছে সে বড়। argued = **কথা কাটাকাটি করল**।'],
    [SCAN, 'Why did the mango fall?', ['There was a strong wind.', 'Rafi climbed the tree and shook it.', 'Mr Das cut the branch.', 'Salma threw a stone.'], 0, 'লেখায় আছে: there was **a strong wind**, and the mango fell।'],
    [SCAN, 'Where did the mango fall?', ['On the roof', "In front of Rafi's door", 'Into the pond', "In Mr Das's garden"], 3, "লেখায় আছে: into **their neighbour's garden**। সেই প্রতিবেশীই Mr Das।"],
    [INFER, 'What did Mr Das do with the mango?', ['He kept it for himself.', 'He shared it equally.', 'He gave it to Rafi because he was younger.', 'He sold it.'], 1, 'তিনি আমটা **তিন টুকরো** করে সবাইকে এক টুকরো করে দিলেন।'],
    [MAIN, 'Why was it "the sweetest mango of the summer"?', ['It was the biggest one.', 'It had sugar on it.', 'They ate it together.', 'It was green.'], 2, 'ঝগড়ার বদলে সবাই **ভাগ করে খেল**। সেই আনন্দেই আমটা সবচেয়ে মিষ্টি লেগেছিল।'],
  ]),

  passage('R-15', 'easy', 6, 'The Wrong Bus', 'ভুল বাস', [
    'Shyamal was going to his first day at a new job. He was so nervous that he got on the wrong bus. When he looked out of the window, he saw fields, not offices.',
    'He told the conductor about his mistake. "Get down at the next stop and wait on the other side of the road," the conductor said. "The 9.15 bus will take you there."',
    'At the next stop a man in a white shirt was standing beside a car. The car had a flat tyre, and he did not know how to change it. Shyamal looked at his watch. He had only fifteen minutes. But he put down his bag and helped the man.',
    'The man offered him a lift. "Where do you want to go?" he asked. Shyamal told him the name of the office. The man laughed. "I am the manager there," he said. "You are late, but I know the reason."',
  ], [
    [INFER, 'Why did Shyamal get on the wrong bus?', ['He was very nervous.', 'He could not read.', 'The conductor told him to get on.', 'He was half asleep.'], 0, 'লেখায় আছে: He was **so nervous that** he got on the wrong bus।'],
    [INFER, 'How did he know that he was on the wrong bus?', ['The bus was empty.', 'The ticket was too cheap.', 'He saw fields outside.', 'A passenger told him about it.'], 2, 'জানালা দিয়ে সে দেখল: he saw **fields, not offices**।'],
    [SCAN, "What was wrong with the man's car?", ['It had no petrol.', 'It had a flat tyre.', 'Its door was broken.', 'It was too old.'], 1, 'লেখায় আছে: The car had **a flat tyre**।'],
    [WORD, 'The phrase "offered him a lift" means', ['gave him some money', 'carried his bag', 'showed him the bus stop', 'said he would take him in the car'], 3, 'offered him a lift = **নিজের গাড়িতে পৌঁছে দিতে চাইলেন**।'],
    [INFER, 'Who was the man in the white shirt?', ["The manager of Shyamal's office", 'A bus conductor', 'A mechanic', 'An old friend'], 0, 'লোকটি নিজেই বললেন: **"I am the manager there"**।'],
    [MAIN, 'What can we say about Shyamal from this story?', ['He is always careless with time.', 'He helps others even when he is in a hurry.', 'He knows nothing about cars.', 'He does not want the job.'], 1, 'হাতে মাত্র পনেরো মিনিট, তবু সে **ব্যাগ নামিয়ে সাহায্য করল**।'],
  ]),

  passage('R-16', 'easy', 6, 'The Night Without Light', 'আলো-নেভা রাত', [
    'At eight o\'clock the lights went out in our lane. The television stopped, and so did the fan. "When will the light come back?" my little brother asked. Nobody knew.',
    'We took a mat and went up to the roof. Our neighbours were already there. Someone brought tea, and someone brought puffed rice. Father told us about his school days. Mother sang an old song. I did not know that she could sing so well.',
    'My brother looked up at the sky. "How many stars are there?" he asked. We began to count them. We reached two hundred and twelve, and then the lights came back.',
    'Everyone stood up, but nobody looked happy. "Can we do this again tomorrow?" my brother asked. Now, on the first Sunday of every month, we switch off the lights ourselves.',
  ], [
    [SCAN, 'What stopped when the lights went out?', ['The clock and the radio', 'The train', 'The television and the fan', 'The song'], 2, 'লেখায় আছে: **The television stopped, and so did the fan**। so did the fan = পাখাও থামল।'],
    [SCAN, 'Where did the family go?', ['To the roof', 'To the market', "To a neighbour's house", 'To the school'], 0, 'লেখায় আছে: We took a mat and **went up to the roof**।'],
    [INFER, 'What did the writer learn about the mother that night?', ['She was afraid of the dark.', 'She did not like tea.', 'She knew all the stars.', 'She could sing well.'], 3, 'লেখক আগে জানত না: I did not know that **she could sing so well**।'],
    [SCAN, 'How many stars did they count?', ['Two hundred and two', 'Two hundred and twelve', 'Two hundred and twenty', 'One hundred and twelve'], 1, 'লেখায় আছে: We reached **two hundred and twelve**।'],
    [INFER, 'Why did nobody look happy when the lights came back?', ['The tea was cold.', 'The fan did not start again.', 'They were enjoying the evening together.', 'It began to rain.'], 2, 'সবাই মিলে গল্প, গান আর তারা গোনা চলছিল। আলো আসায় **সেই আনন্দ থেমে গেল**।'],
    [MAIN, 'What do they do now on the first Sunday of every month?', ['They turn the lights off on purpose.', 'They watch television together.', 'They buy new lamps.', 'They visit the school.'], 0, 'লেখায় আছে: we **switch off the lights ourselves**। মানে নিজেরাই ইচ্ছে করে নেভায়।'],
  ]),

  passage('R-17', 'easy', 6, "The Fish Seller's Sums", 'মাছওয়ালির হিসেব', [
    'Malati sells fish at the evening market. She cannot read, but she never makes a mistake with money. People say that she is faster than a calculator.',
    'One evening a young man bought fish for three hundred and forty rupees. He gave her a five-hundred-rupee note. Malati gave him one hundred and sixty rupees at once. The young man checked it on his phone. "Correct!" he said. "How do you do it?"',
    '"I have sold fish for twenty years," Malati said. "The numbers live in my head." Then she looked at his phone. "Can that thing teach me to write my name?"',
    "The young man was a teacher. He came back the next evening with a notebook and a pencil. After three months there was a small board over Malati's shop. It had only one word on it, and she had written it herself.",
  ], [
    [SCAN, 'What can Malati not do at the beginning of the story?', ['Count money', 'Sell fish', 'Speak to customers', 'Read'], 3, 'লেখায় আছে: She **cannot read**। তবে টাকার হিসেবে তার ভুল হয় না।'],
    [SCAN, 'How much did the young man have to pay?', ['160 rupees', '340 rupees', '500 rupees', '240 rupees'], 1, 'লেখায় আছে: bought fish for **three hundred and forty rupees**। ১৬০ টাকা হল ফেরত।'],
    [WORD, 'The phrase "at once" in the passage means', ['immediately', 'one time only', 'slowly', 'by mistake'], 0, 'মালতী হিসেব করতে সময় নেয়নি। at once = **সঙ্গে সঙ্গে** (immediately)।'],
    [INFER, 'Why did the young man come back the next evening?', ['To return the fish', 'To buy a phone', 'To teach Malati to write', 'To check the money again'], 2, 'সে শিক্ষক, আর হাতে ছিল **a notebook and a pencil**। মালতী নাম লিখতে শিখতে চেয়েছিল।'],
    [INFER, "What was probably written on the board?", ['The price of fish', 'Her name', "The teacher's name", 'The day of the market'], 1, 'মালতী চেয়েছিল **নিজের নাম** লিখতে শিখতে, আর বোর্ডে ছিল একটাই শব্দ, তার নিজের হাতে লেখা।'],
    [MAIN, 'What does the story tell us?', ['It is never too late to learn.', 'Phones are better than people.', 'Fish is costly in the evening.', 'Teachers should not go to the market.'], 0, 'কুড়ি বছর মাছ বেচার পরেও মালতী **নতুন করে লিখতে শিখল**।'],
  ]),

  passage('R-18', 'easy', 6, 'The Parrot and the Thief', 'টিয়া আর চোর', [
    'Mr Sen had a green parrot. It could say only two words: "Who\'s there?" It said them all day, and Mr Sen was tired of it.',
    'One night Mr Sen was at his sister\'s house. A thief came to his door. There was no light in the house, and the thief was happy. He opened a window very quietly. "Who\'s there?" said a voice. The thief stopped. He waited for five minutes, and then he put one foot inside. "Who\'s there? Who\'s there?" said the voice again, louder than before.',
    'The thief ran so fast that he left his bag, his torch and one shoe behind.',
    'In the morning Mr Sen found them under the window. He looked at the parrot for a long time. Then he gave it a big red chilli. "You may ask that question as often as you like," he said.',
  ], [
    [INFER, 'Why was Mr Sen tired of the parrot?', ['It ate too much.', 'It flew around the house at night.', 'It said the same words all day.', 'It never spoke.'], 2, 'লেখায় আছে: **It said them all day**, and Mr Sen was tired of it।'],
    [SCAN, 'Where was Mr Sen that night?', ["At his sister's house", 'In his bedroom', 'At the police station', 'In the garden'], 0, "লেখায় আছে: Mr Sen was **at his sister's house**।"],
    [INFER, 'Who said "Who\'s there?" to the thief?', ['Mr Sen', 'A policeman', "Mr Sen's sister", 'The parrot'], 3, 'বাড়িতে কেউ ছিল না। ওই দুটো শব্দ বলতে পারত শুধু **টিয়াটা**।'],
    [WORD, '"He left his bag, his torch and one shoe behind" means that the thief', ['hid his things', 'did not take his things with him', 'sold his things to Mr Sen', 'stole these things'], 1, 'ভয়ে পালানোর সময় ব্যাগ, টর্চ আর জুতো **সেখানেই পড়ে রইল**।'],
    [INFER, 'Why did Mr Sen give the parrot a chilli?', ['To make it sleep', 'To stop it from talking', 'To thank it', 'To teach it a new word'], 2, 'টিয়ার জন্যই চোর কিছু নিতে পারেনি, তাই এটা তার **পুরস্কার**।'],
    [MAIN, 'How did Mr Sen feel about the question at the end?', ['He was glad to hear it.', 'He was still tired of it.', 'He was afraid of it.', 'He did not understand it.'], 0, 'এখন তিনি বলছেন: You may ask that question **as often as you like**। মানে আর বিরক্ত নন।'],
  ]),

  // ------------------------------------------------------------------------------------------------ medium
  passage('R-19', 'medium', 7, "The Stationmaster's Clock", 'স্টেশনের ঘড়ি', [
    'The clock at Dhulagram station had been five minutes slow for as long as anyone could remember. Lately, passengers who trusted it had been missing their trains, and those who knew about it laughed at them.',
    'When Mr Pal became the stationmaster, he was determined to repair it. He called a mechanic from the town. The mechanic opened the clock, looked inside and shook his head. "Nothing is broken," he said. "Somebody has set it slow on purpose."',
    'Mr Pal asked everyone who had worked at the station. At last he found a retired porter named Jagu, who was over eighty. "I did it," Jagu admitted. "In those days the last train was often taken by women who had been selling vegetables in our market all day. They had to walk four miles to the station, and they were always late. The guard used to look at our clock before he blew his whistle. Five minutes were enough for them."',
    'Mr Pal thought about this for a while. The vegetable sellers now came by bus, and the guards carried their own watches. The next morning the clock was set right. But below it Mr Pal put up a small brass plate. It said: "This clock was kept slow by a kind man."',
  ], [
    [SCAN, 'What did the mechanic find?', ['A broken wheel', 'Nothing broken', 'A letter from Jagu', 'Dust inside the clock'], 1, 'মিস্ত্রি বললেন: **"Nothing is broken."**'],
    [WORD, 'The phrase "on purpose" in the passage means', ['by mistake', 'long ago', 'for money', 'intentionally'], 3, 'ঘড়িটা নিজে থেকে খারাপ হয়নি, কেউ **ইচ্ছে করে** ধীর করেছিল। on purpose = intentionally।'],
    [INFER, 'Why did Jagu make the clock slow?', ['To help some women catch the last train', 'To trouble the new stationmaster', 'To leave his own work early', 'To make the mechanic come to the station'], 0, 'গার্ড ঘড়ি দেখে বাঁশি বাজাত, তাই পাঁচ মিনিট পিছিয়ে রাখলে সবজি-বিক্রেতা মহিলারা **শেষ ট্রেনটা ধরতে পারতেন**।'],
    [INFER, 'Why was the slow clock no longer needed?', ['Jagu had retired.', 'The last train was stopped.', 'The women travelled by bus.', 'The passengers bought a new clock.'], 2, 'লেখায় আছে: The vegetable sellers **now came by bus**, আর গার্ডদের নিজেদের ঘড়ি ছিল।'],
    [INFER, 'What did Mr Pal think of Jagu?', ['He was lazy.', 'He was a kind man.', 'He should be punished.', 'He did not know his work.'], 1, 'ফলকে লেখা: This clock was kept slow **by a kind man**।'],
    [MAIN, 'Which title suits the passage best?', ['How to Repair a Clock', 'The Vegetable Market', 'The Last Train to the Town', 'Five Minutes of Kindness'], 3, 'ঘড়ির পাঁচ মিনিট দেরি আসলে ছিল **একজনের দয়া**। গল্পের মূল কথা এটাই।'],
  ]),

  passage('R-20', 'medium', 7, "The Nurse's Notebook", 'নার্সের খাতা', [
    'When Sister Kamala began work at the health centre, she was given a desk, a chair and a thick notebook. "What should I write in it?" she asked. "Whatever you think is useful," the doctor replied.',
    'Other nurses wrote only the names of patients and medicines. Kamala also wrote down small things. One old man never said that he was in pain, but he stopped joking. One boy talked all day, and became quiet only when he had a fever.',
    'In the third year there was a fever in seven villages. The centre was so crowded that patients had to sit on the floor. A young doctor who had just arrived from the city did not know whom to see first. Kamala opened her notebook. "This boy must be seen now," she said, "although he says he is well. He is talking less than usual."',
    'She was right. The boy was taken to the hospital that night, and his life was saved. "Which machine told you?" the young doctor asked the next day. Kamala put the notebook in his hands. "This one," she said. "It needs no electricity, but you have to listen before you write."',
  ], [
    [SCAN, "How was Kamala's notebook different from the others?", ['It was thinner than theirs.', 'It had only the names of medicines.', 'It had small details about patients.', 'It was written by the doctor.'], 2, 'অন্যরা লিখতেন শুধু নাম আর ওষুধ, কিন্তু Kamala **also wrote down small things**।'],
    [INFER, 'What was the sign that the old man was in pain?', ['He stopped joking.', 'He shouted loudly.', 'He asked for medicine.', 'He sat on the floor.'], 0, 'লেখায় আছে: he never said that he was in pain, but **he stopped joking**।'],
    [INFER, 'Why did Kamala say that the boy must be seen at once?', ['He was crying.', 'He came from the city.', 'His father asked her.', 'He was unusually quiet.'], 3, 'খাতায় লেখা ছিল, জ্বর হলেই সে চুপ করে যায়। আর Kamala বলছেন: He is **talking less than usual**।'],
    [WORD, 'The word "crowded" in the passage means', ['very clean', 'full of people', 'closed for the day', 'far away'], 1, 'এত রোগী যে মেঝেতে বসতে হচ্ছিল। crowded = **ভিড়ে ঠাসা** (full of people)।'],
    [INFER, 'What did Kamala mean by "This one"?', ['The hospital', 'The new machine in the centre', 'Her notebook', 'The boy'], 2, 'ডাক্তার জানতে চাইলেন কোন যন্ত্র, আর Kamala তাঁর হাতে দিলেন **খাতাটা**।'],
    [MAIN, 'What is the main idea of the passage?', ['Careful attention can save a life.', 'Machines find an illness sooner than people.', 'A health centre needs more doctors.', 'Patients always tell the truth about their pain.'], 0, 'ছোট ছোট জিনিস **মন দিয়ে লক্ষ করা** আর লিখে রাখার জন্যই ছেলেটা বেঁচে গেল।'],
  ]),

  passage('R-21', 'medium', 8, 'The Two Tailors', 'দুই দর্জি', [
    'There were two tailors in the same lane. Bimal\'s shop had a glass door and bright lights. Kasem\'s shop had only a table and a lamp. Bimal promised every customer, "It will be ready tomorrow." Kasem usually said, "Please give me a week."',
    'Naturally, most people went to Bimal. But tomorrow often became the day after tomorrow, and a wedding shirt was once delivered after the wedding. When customers complained, Bimal blamed the machine, the weather or the electricity.',
    'One winter a school ordered two hundred uniforms. Bimal said that he would finish them in ten days. Kasem said that he needed thirty. The headmaster gave Bimal the work. On the tenth day, only forty uniforms were ready.',
    'That evening Bimal did something that he had never done before. He walked across the lane and asked Kasem for help. The two men worked side by side for two weeks, and the uniforms were finished.',
    'If you go to that lane today, you will find only one shop. It has a glass door, and inside there is an old lamp. On the wall there is a notice: "We will tell you the real date."',
  ], [
    [INFER, 'Why did most people go to Bimal at first?', ['His shop was the only one.', 'He promised quick work.', 'He was cheaper than Kasem.', 'He was a friend of the headmaster.'], 1, 'তিনি সবাইকে বলতেন **"It will be ready tomorrow"**, আর Kasem এক সপ্তাহ সময় চাইতেন।'],
    [WORD, 'The word "blamed" in the passage means that Bimal', ['said they were the cause of the delay', 'repaired them', 'was thankful for them', 'forgot about them'], 0, 'দেরির জন্য তিনি মেশিন, আবহাওয়া বা বিদ্যুৎকে **দোষ দিতেন**।'],
    [SCAN, 'How many uniforms were ready on the tenth day?', ['Ten', 'Two hundred', 'Thirty', 'Forty'], 3, 'লেখায় আছে: On the tenth day, **only forty** uniforms were ready।'],
    [INFER, 'What had Bimal never done before?', ['Made a school uniform', 'Worked at night', "Asked for Kasem's help", 'Promised a date'], 2, 'something that **he had never done before**-এর ঠিক পরেই আছে, তিনি **asked Kasem for help**।'],
    [INFER, 'What do the glass door and the old lamp in the one shop tell us?', ['The shop is very old.', 'The two tailors now work together.', 'Kasem sold his lamp.', 'The electricity often fails in the lane.'], 1, 'কাচের দরজা ছিল Bimal-এর, বাতি ছিল Kasem-এর। এক দোকানে দুটোই আছে, মানে **দুজন এখন একসঙ্গে**।'],
    [MAIN, 'What lesson does the story teach?', ['An honest date is better than a quick promise.', 'A bright shop brings more customers.', 'Working alone is faster than working together.', 'A big order should go to the cheaper shop.'], 0, 'শেষের নোটিশ: **"We will tell you the real date."** মিথ্যে আশ্বাসের চেয়ে সত্যি তারিখ ভালো।'],
  ]),

  passage('R-22', 'medium', 8, 'The Library on Wheels', 'চাকার উপরে লাইব্রেরি', [
    'Every Friday a blue bus comes to Kusumpur. It carries neither medicine nor vegetables. It carries books, eleven hundred of them, and a driver called Tapan who has read most of them.',
    'Tapan used to drive a school bus. He noticed that the children on his bus had an hour to spend every day, but they never had anything to read. When the school bought a new bus, he asked for the old one. He painted it, built shelves inside and begged his friends for books.',
    'At first only children came. Then a farmer asked whether there was any book about diseases of the potato. There was none, so Tapan brought one the next week. After that the farmers began to come too. A woman who had left school at twelve borrowed a book of stories, and she has now finished fifty.',
    'Nobody pays to borrow a book. However, there is one rule. When you return a book, you must tell Tapan one thing that you liked or disliked in it. "That is my fee," he says. "I earn more than any driver in the district."',
  ], [
    [SCAN, "What was Tapan's earlier job?", ['He sold vegetables.', 'He was a school teacher.', 'He drove a school bus.', 'He grew potatoes.'], 2, 'লেখায় আছে: Tapan **used to drive a school bus**। used to = আগে করত, এখন করে না।'],
    [SCAN, 'Where did he get the blue bus?', ['It was the old school bus.', 'He bought it from a farmer.', 'The district gave it to him.', 'He built it with his friends.'], 0, 'স্কুল নতুন বাস কেনায় he **asked for the old one**। সেটাই রং করে লাইব্রেরি।'],
    [INFER, 'Why did the farmers begin to come?', ['They wanted story books.', 'The books were sold cheaply.', 'Their children asked them.', 'They found a book useful for their work.'], 3, 'একজন চাষি আলুর রোগের বই চেয়েছিলেন, Tapan এনে দিলেন। **After that** the farmers began to come too।'],
    [WORD, 'The word "fee" in the passage means', ['a kind of book', 'payment for a service', 'a long journey', 'a school rule'], 1, 'fee = **পারিশ্রমিক** (payment)। টাকার বদলে Tapan নেয় পাঠকের মতামত।'],
    [INFER, 'What must a reader do when returning a book?', ['Pay a small amount', 'Bring another book', 'Say one thing about the book', 'Write a story'], 2, 'নিয়ম একটাই: you must **tell Tapan one thing that you liked or disliked** in it।'],
    [MAIN, 'What does Tapan mean when he says he earns "more than any driver"?', ["The readers' words are worth more than money to him.", 'He gets a high salary from the district.', 'He sells many books.', 'He drives longer than other drivers.'], 0, 'তিনি টাকা নেন না। বই নিয়ে মানুষের কথাই তাঁর কাছে **সবচেয়ে বড় রোজগার**।'],
  ]),

  passage('R-23', 'medium', 8, 'Notice at the Ferry Ghat', 'ফেরিঘাটের বিজ্ঞপ্তি', [
    'From Sunday, 5 July, the ferry between Ramghat and Char Shibpur will run on a new timetable. The first boat will leave Ramghat at 6 a.m. and the last boat at 6.40 p.m. There will be a boat every forty minutes. On market days, which are Tuesday and Saturday, there will be a boat every twenty minutes until noon.',
    'The fare is eight rupees for an adult. Children below five years travel free, and those between five and twelve pay half the fare. A bicycle is charged five rupees. Motorcycles will not be carried on market days before noon.',
    'Each boat can carry fifty passengers. When this number has been reached, nobody else will be allowed to board. All passengers must wear the life jackets that are provided. Anyone who refuses to wear one will be asked to leave the boat.',
    'The service will be stopped during a storm. If the red flag is flying at the ghat, please do not ask the boatmen to start. Monthly tickets may be bought at the ghat office between 10 a.m. and 4 p.m., except on Sundays. Passengers who have lost something should contact the same office within seven days.',
  ], [
    [SCAN, 'How often does a boat leave at 10 a.m. on a Tuesday?', ['Every forty minutes', 'Every twenty minutes', 'Once an hour', 'There is no boat.'], 1, 'মঙ্গলবার হাটের দিন, আর তখনও দুপুর হয়নি: a boat **every twenty minutes until noon**।'],
    [INFER, 'How much will a mother with children aged 4 and 8 pay?', ['Eight rupees', 'Sixteen rupees', 'Twenty rupees', 'Twelve rupees'], 3, 'মা ৮ টাকা, ৪ বছরের শিশু **বিনা ভাড়ায়**, ৮ বছরের শিশু **অর্ধেক** অর্থাৎ ৪ টাকা। মোট ১২।'],
    [INFER, 'When can a motorcycle NOT be taken on the boat?', ['On Saturday at 9 a.m.', 'On Saturday at 2 p.m.', 'On Monday at 9 a.m.', 'On Friday at noon'], 0, 'হাটের দিনে (মঙ্গল ও শনি) **before noon** মোটরসাইকেল নেওয়া হবে না।'],
    [WORD, 'The word "board" in the passage means', ['pay the fare', 'buy a ticket', 'get on the boat', 'read the notice'], 2, 'পঞ্চাশ জন হয়ে গেলে আর কাউকে **নৌকায় উঠতে** দেওয়া হবে না। এখানে board = ওঠা।'],
    [INFER, 'What does the red flag tell passengers?', ['The boat is full.', 'It is a market day.', 'The ghat office is open.', 'The boats are not running.'], 3, 'ঝড়ে ফেরি বন্ধ থাকে, আর লাল পতাকা দেখলে মাঝিদের **ছাড়তে বলা বারণ**।'],
    [MAIN, 'What is the main purpose of the notice?', ['To sell life jackets', 'To tell people the times, fares and rules', 'To ask for more boatmen', 'To invite people to the market on Saturday'], 1, 'পুরো বিজ্ঞপ্তিতে আছে **সময়, ভাড়া আর নিয়ম**।'],
  ]),

  passage('R-24', 'medium', 8, 'The Woman Who Repaired Radios', 'যে মহিলা রেডিও সারাতেন', [
    'Everyone in Baropukur said that radios were dead. Shops had stopped selling them, and young people listened to songs on their phones. Only Parul Bibi still sat in her small shop, repairing radios that were older than her children.',
    'She had learnt the work from her husband. After his death, the neighbours advised her to sell the tools. Instead of selling them, she began to use them. Some customers laughed at first. "Can a woman repair a radio?" they asked. Parul never argued. She simply asked them to come back the next day, and the next day the radio sang.',
    'Then came the great storm. The towers fell, and for six days no phone worked in the whole block. People wanted to know whether the river was rising, when help would arrive and which road was open. The only voice that still reached the village was the radio.',
    'On the second day of the storm there were forty people in front of Parul\'s shop. Each of them was carrying an old radio covered with dust. She worked until midnight by the light of a lamp. When someone offered her double the price, she refused. "Pay me the usual amount," she said. "But next time, do not say that a thing is dead because you have stopped listening to it."',
  ], [
    [SCAN, 'From whom did Parul learn to repair radios?', ['Her husband', 'Her children', 'A customer', 'Her neighbours'], 0, 'লেখায় আছে: She had learnt the work **from her husband**।'],
    [INFER, 'How did Parul answer the people who laughed at her?', ['She argued with them.', 'She closed the shop.', 'She did her work well.', 'She asked for more money.'], 2, 'তিনি তর্ক করেননি, শুধু পরদিন আসতে বলতেন, আর **the next day the radio sang**।'],
    [INFER, 'Why did the villagers suddenly need their radios?', ['The radios had become cheap.', 'Their phones did not work.', 'They wanted to hear songs in the storm.', 'The shops had begun to sell them.'], 1, 'টাওয়ার পড়ে যাওয়ায় for six days **no phone worked**। খবর আসছিল শুধু রেডিওতে।'],
    [WORD, 'The word "refused" in the passage means that she', ['agreed happily', 'asked for more', 'waited for a while', 'did not accept it'], 3, 'দ্বিগুণ দাম দিতে চাইলেও তিনি **নিতে রাজি হননি**। refused = রাজি হলেন না।'],
    [SCAN, 'How long were the phones out of order?', ['Six days', 'Two days', 'Forty days', 'One night'], 0, 'লেখায় আছে: **for six days** no phone worked in the whole block।'],
    [MAIN, 'What is the message of the passage?', ['Phones are bad for young people.', 'Storms destroy everything.', 'Old things and skills may still be of great value.', 'Shops should sell radios again at double the price.'], 2, 'যে রেডিওকে সবাই "dead" বলত, বিপদে **সেটাই কাজে লাগল**, আর কাজে লাগল Parul-এর হাতের কাজ।'],
  ]),

  passage('R-25', 'medium', 8, 'The Missing Rice', 'উধাও চাল', [
    'Every week a few kilos of rice disappeared from the store of the village school. The lock was never broken, and the window was always shut. The cook blamed the guard, and the guard blamed the cook.',
    'Sub-Inspector Farida Khatun was asked to look into the matter. She did not question anybody at first. She sat in the store for ten minutes and looked at the floor. Then she asked for a handful of flour and spread it near the wall.',
    'The next morning there were hundreds of tiny marks in the flour. They led to a hole behind the last sack. The hole was hardly bigger than a child\'s fist. When the wall was opened, the workers found nearly twenty kilos of rice, along with a pencil, a blue ribbon and a family of very fat rats.',
    'The cook and the guard looked at each other and felt ashamed. They had not spoken for a month. "You have both lost something bigger than rice," Farida told them. "The rats took the rice, but you gave away your friendship yourselves." That day the two men ate their lunch together, and the hole was closed with cement.',
  ], [
    [INFER, 'Why did Farida spread flour near the wall?', ['To feed the rats', 'To see the marks of feet', 'To clean the floor', 'To make bread for the school'], 1, 'পরদিন সকালে ময়দার উপর ছিল **hundreds of tiny marks**। ছাপ দেখতেই তিনি ময়দা ছড়িয়েছিলেন।'],
    [WORD, 'The phrase "look into" in the passage means', ['forget', 'write about', 'look down at', 'investigate'], 3, 'look into the matter = ব্যাপারটা **খতিয়ে দেখা, তদন্ত করা** (investigate)।'],
    [SCAN, 'What was found inside the wall along with the rice?', ['A pencil and a ribbon', 'A coin and a key', 'A lock and a sack', 'A bag of flour'], 0, 'লেখায় আছে: along with **a pencil, a blue ribbon** and a family of very fat rats।'],
    [INFER, 'Who had been taking the rice?', ['The cook', 'The guard', 'The rats', 'The workers'], 2, 'ছোট ছোট ছাপ গেছে গর্তে, আর সেখানেই চাল আর **ইঁদুরের পরিবার**।'],
    [INFER, 'What had the cook and the guard lost?', ['Their jobs', 'Their friendship', 'Their lunch', 'The key to the store'], 1, 'Farida বললেন: you **gave away your friendship** yourselves। এক মাস তাদের কথা বন্ধ ছিল।'],
    [MAIN, 'What does the story warn us against?', ['Blaming others without proof', 'Keeping rice in a school', 'Working with the police', 'Eating lunch late'], 0, 'প্রমাণ ছাড়াই দুজন **একে অপরকে দোষ দিয়েছিল**, অথচ চোর ছিল ইঁদুর।'],
  ]),

  // ------------------------------------------------------------------------------------------------ exam
  passage('R-26', 'exam', 9, 'The Art of Listening', 'শোনার শিল্প', [
    'Most of us believe that we are good listeners. In truth, we are often only waiting for our turn to speak. While the other person is still talking, we are already preparing our reply, and so we hear the beginning of every sentence but not the end.',
    'Consider two shopkeepers. A customer tells the first one that her new lamp does not work. Before she has finished, he explains how to change the bulb. He is polite and quick, and completely wrong, for the bulb was never the trouble. The second shopkeeper, when she goes to him, asks one question and then keeps quiet. He learns that the lamp goes out only when the fan is switched on. The fault lies in the wiring of her house, and the lamp is perfectly good. The first man lost a customer, though he had spoken well. The second hardly spoke at all, yet she told all her friends about him.',
    'Listening of this kind is not the same as silence. A silent man may be thinking about his dinner. A listener shows, by his eyes and by his questions, that the words have arrived. It is tiring work, which is perhaps why so few people do it.',
    'Nor should we imagine that listening means agreeing. A judge listens to both sides, and at least one of them will go home disappointed. But people can accept a decision they dislike far more easily if they feel that they have been heard.',
  ], [
    [INFER, 'According to the writer, what do most people do while another person is speaking?', ['They listen with full attention.', 'They get their own answer ready.', 'They fall asleep.', 'They write down every word.'], 1, 'লেখায় আছে: we are **already preparing our reply**।'],
    [INFER, 'Why was the first shopkeeper wrong?', ['He was rude to the customer.', 'He sold her a bad lamp.', 'He did not know how to change a bulb.', 'He answered before he knew the real problem.'], 3, 'মহিলার কথা শেষ হওয়ার আগেই (**Before she has finished**) তিনি বাল্ব বদলানো বোঝাতে লাগলেন, অথচ গোলমাল সেখানে ছিল না।'],
    [SCAN, 'Where was the real fault?', ['In the wiring of the house', 'In the bulb', 'In the lamp', 'In the shop'], 0, 'লেখায় আছে: The fault lies **in the wiring of her house**।'],
    [INFER, 'What is the difference between a silent man and a listener?', ['A listener never asks questions.', 'A silent man always agrees.', 'A listener shows that he has understood.', 'A silent man is more polite to customers.'], 2, 'শ্রোতা চোখ আর প্রশ্ন দিয়ে বোঝান that **the words have arrived**। চুপ থাকা মানেই শোনা নয়।'],
    [INFER, 'Why does the writer mention a judge?', ['To show that listening is not the same as agreeing', 'To show that judges are often wrong', 'To explain how a court works', 'To prove that people dislike decisions'], 0, 'ঠিক আগের বাক্যেই আছে: **Nor should we imagine that listening means agreeing**। বিচারক তার উদাহরণ।'],
    [MAIN, 'What is the central idea of the passage?', ['Shopkeepers should talk less.', 'Real listening is rare, active and valuable.', 'Silence is the best answer to every question.', 'Customers often hide the truth from shopkeepers.'], 1, 'শোনা **সক্রিয় কাজ**, অল্প লোকে পারে, আর তাতে মানুষের আস্থা বাড়ে। পুরো লেখার কথা এটাই।'],
  ]),

  passage('R-27', 'exam', 9, 'The Last Loom in the Lane', 'গলির শেষ তাঁত', [
    "When Gopal Basak was a boy, nobody could walk down the lane without hearing looms. Forty families wove saris there, and the sound began before sunrise. Today there is a mobile shop where the first loom stood, and only Gopal's loom is still working.",
    'Machines make in an hour what Gopal makes in four days. He does not blame them. "If I needed a cheap sari, I would buy one from a machine too," he says. What troubles him is something else. The young men who once learnt the craft now drive vans in distant cities, and the patterns exist only in his memory.',
    'Last year his granddaughter Tuli, who was studying computers, sat beside him with a notebook. She asked him to explain every pattern, and she drew each one on squared paper. He was puzzled. "What will you do with them?" he asked. She did not answer at once. By the end of the winter she had recorded ninety-one patterns, together with the name of the person who had first woven each of them.',
    'She put them on a website. Orders began to arrive, first from Kolkata and then from places whose names Gopal could not pronounce. He could not have woven them all in ten lifetimes. So three of the young men were asked to come home, and they did. Gopal is still not sure what a website is. "It seems to be a kind of lane," he says, "in which the looms can be heard again."',
  ], [
    [INFER, 'What worries Gopal most?', ['Machine-made saris are cheap.', 'He earns very little money.', 'The patterns may be lost.', 'The mobile shop is noisy.'], 2, 'What troubles him is something else: তরুণরা চলে গেছে, আর **the patterns exist only in his memory**।'],
    [INFER, "What is Gopal's attitude to machines?", ['He does not hate them.', 'He wants to buy one.', 'He thinks they are useless.', 'He is afraid that they will break.'], 0, 'লেখায় আছে: **He does not blame them**। সস্তা শাড়ি লাগলে তিনিও মেশিনেরটাই কিনতেন।'],
    [SCAN, 'What did Tuli write down with each pattern?', ['The price of the sari', "The weaver's address", 'The colour of the thread', 'The name of its first weaver'], 3, 'লেখায় আছে: together with **the name of the person who had first woven** each of them।'],
    [WORD, 'The word "puzzled" in the passage means', ['angry', 'confused', 'proud', 'tired'], 1, 'Tuli কেন আঁকছে, Gopal বুঝতে পারছিলেন না। puzzled = **ধাঁধায় পড়া** (confused)।'],
    [INFER, 'Why were three young men asked to come home?', ['There was too much work for one man.', 'They had lost their vans.', 'Tuli wanted to teach them computers.', 'Gopal had decided to stop weaving.'], 0, 'এত অর্ডার যে He could not have woven them all **in ten lifetimes**।'],
    [MAIN, 'What is the passage mainly about?', ['The history of saris in the cities', 'Why young men leave their villages', 'How new technology helped an old craft', 'The dangers of selling things on a website'], 2, 'কম্পিউটার আর ওয়েবসাইটের সাহায্যেই **পুরোনো তাঁতশিল্প আবার বেঁচে উঠল**।'],
  ]),

  passage('R-28', 'exam', 9, 'The Habit of Tomorrow', '"কাল করব" অভ্যাস', [
    'Nobody decides to waste a year. We only decide to waste an evening, and we do it three hundred times. The work that we put off is seldom refused; it is simply moved to tomorrow, where there always seems to be plenty of room.',
    'Tomorrow is attractive because the person who lives there is so much better than we are. He gets up early, he is never tired, and he has no telephone. We hand him our difficult tasks with complete confidence. The trouble is that when tomorrow arrives, we find nobody there but ourselves.',
    'Some people try to cure this habit by making grand plans. They draw a timetable in seven colours and promise to study for ten hours a day. By Wednesday the timetable has been broken, and by Friday it has been hidden under a book. A plan that is too heavy to lift will not be carried far.',
    'A better method is to make the beginning small. Do not promise to finish the chapter; promise to open the book and read one page. It is starting, not working, that frightens us, and once we have started, we usually go on. Had the ten-hour student begun with twenty minutes, he might still be studying.',
    'The clock does not care about our intentions. It treats the man with a plan and the man without one exactly alike. It makes a difference only to the one who has begun.',
  ], [
    [INFER, 'What does the writer mean by "we do it three hundred times"?', ['A year is wasted one evening at a time.', 'We work hard on most evenings.', 'We make three hundred plans every year.', 'We waste only one evening in a year.'], 0, 'কেউ ঠিক করে এক বছর নষ্ট করে না; **একটা একটা সন্ধ্যা** জুড়েই বছরটা যায়।'],
    [WORD, 'The phrase "put off" in the passage means', ['finish early', 'dislike', 'postpone', 'share with others'], 2, 'যে কাজ কালকের জন্য রেখে দেওয়া হয়। put off = **পিছিয়ে দেওয়া** (postpone)।'],
    [INFER, 'Who is "the person who lives there"?', ['A better version of ourselves', 'A neighbour with no telephone', 'A strict teacher', 'A student who studies ten hours a day'], 0, '"কাল"-এর মানুষটা আসলে আমরাই, যাকে আমরা **নিজেদের চেয়ে ভালো** বলে কল্পনা করি।'],
    [INFER, 'Why do grand plans usually fail?', ['They are made on Wednesday.', 'They have too many colours.', 'They are made by other people.', 'They ask for too much.'], 3, 'লেখায় আছে: A plan that is **too heavy to lift** will not be carried far।'],
    [INFER, 'What does the writer advise a student to do?', ['Study for ten hours a day', 'Begin with a very small step', 'Make a better timetable', 'Finish one chapter every day'], 1, 'পরামর্শ: **make the beginning small**। শুধু বই খুলে এক পাতা পড়বে, এটুকুই ঠিক করো।'],
    [MAIN, 'Which title suits the passage best?', ['How to Draw a Timetable', 'The Importance of a Good Clock', 'Begin Small, Begin Today', 'Why Students Dislike Books'], 2, 'মূল কথা: কাল নয়, **আজই, অল্প দিয়ে শুরু করো**।'],
  ]),

  passage('R-29', 'exam', 10, 'The Honest Witness', 'সৎ সাক্ষী', [
    'The case seemed simple. A shop had been robbed at night, and the owner was sure that the thief was Raju, a porter who had once been in trouble with the police. There was a witness too. Haripada, who sold flowers opposite the shop, had seen a man in a green shirt run away, and Raju owned a green shirt.',
    'In the courtroom the owner\'s lawyer smiled. "You saw the man clearly, didn\'t you?" he asked. Haripada was silent for a moment. He did not like Raju. The porter owed him two hundred rupees and had been rude to him more than once. A single word would be enough.',
    '"I saw a green shirt," he said slowly. "I did not see a face. If I said that it was Raju, I would be telling you what I think, not what I saw." The lawyer stopped smiling.',
    'The police began their work again, and a fortnight later the real thief was caught in the next town with the stolen money. He, too, had a green shirt.',
    'Raju went to the flower seller that evening. He paid back the two hundred rupees, but he could not find the words to thank him. "Don\'t thank me," said Haripada. "I was tempted, and I am not proud of it. But a man who sells flowers all his life should know the difference between a thing that looks fresh and a thing that is."',
  ], [
    [INFER, 'Why did the owner suspect Raju?', ['Raju had been in trouble before.', 'Raju had left the town.', 'Raju had the stolen money.', 'Raju worked in his shop.'], 0, 'লেখায় আছে: a porter who **had once been in trouble with the police**।'],
    [INFER, 'What reason did Haripada have to speak against Raju?', ['He was a friend of the owner.', 'Raju had taken his flowers.', 'The lawyer had paid him.', 'Raju owed him money and had been rude.'], 3, 'লেখায় আছে: The porter **owed him two hundred rupees** and **had been rude to him** more than once।'],
    [SCAN, 'What had Haripada really seen?', ["Raju's face", 'A man in a green shirt', 'Two men with a bag', 'Nothing at all'], 1, 'তিনি বললেন: **"I saw a green shirt. I did not see a face."**'],
    [WORD, 'The word "fortnight" in the passage means', ['four nights', 'forty days', 'two weeks', 'a month'], 2, 'fortnight = **দুই সপ্তাহ**, অর্থাৎ চোদ্দ দিন।'],
    [INFER, 'What did Haripada mean by "I was tempted"?', ['He had wanted to steal the money.', 'For a moment he had wanted to blame Raju.', 'He had been afraid of the lawyer.', 'He had wanted to buy a green shirt.'], 1, 'Raju-কে তাঁর পছন্দ ছিল না, আর **A single word would be enough**। সেই লোভটা তাঁর মনে এসেছিল।'],
    [MAIN, 'What does the last sentence of the passage suggest?', ['What seems true may not be true.', 'Old flowers should not be sold.', 'Flower sellers make good witnesses.', 'Thieves often wear green shirts.'], 0, 'দেখতে তাজা আর সত্যি তাজা এক নয়। তেমনই **সন্দেহ আর সত্যও এক নয়**।'],
  ]),

  passage('R-30', 'exam', 10, "The Teacher's Red Pen", 'মাস্টারমশাইয়ের লাল কলম', [
    'For twenty-six years Mr Lahiri had corrected essays with a red pen. He was respected for it, and a little feared. A page returned by him looked, as his students used to say, as if it had been in an accident.',
    'One evening he was correcting the work of a quiet girl named Shefali. She had made eleven mistakes on the first page, and he marked them all. On the second page she had described how her father, a night guard, came home every morning and stood at her bedside for a minute, believing that she was asleep. Mr Lahiri read it slowly, and forgot that he was holding a pen.',
    'When he turned back to the first page, he saw that it was covered with red, and that he had not written a single word about the father. He realised that Shefali would learn where her commas should go, but she would never learn that her teacher had been moved. He took a clean sheet and wrote four lines in blue ink. He did not hide the mistakes; he only told her what they could not spoil.',
    'Shefali is a writer now. In a drawer she keeps a sheet of paper whose ink has almost faded. When young writers ask her who taught her grammar, she names Mr Lahiri at once. When they ask her who taught her to write, she gives the same answer, but she takes a little longer over it.',
  ], [
    [INFER, 'Why did his pages look "as if" they had been in an accident?', ['They were torn.', 'They were full of red marks.', 'They had been lost on the road.', 'They were written in a hurry.'], 1, 'তিনি **লাল কলমে** এত দাগ দিতেন যে পাতাটা দুর্ঘটনায় পড়ার মতো দেখাত।'],
    [SCAN, 'What had Shefali written about on the second page?', ['An accident', 'Her teacher', 'Her father', 'Her school'], 2, 'লেখায় আছে: she had described how **her father**, a night guard, came home every morning।'],
    [WORD, 'The word "moved" in the passage means', ['sent to another school', 'made angry', 'pushed aside', 'touched in his feelings'], 3, 'এখানে moved মানে সরে যাওয়া নয়, **মন ছুঁয়ে যাওয়া**।'],
    [INFER, 'What did Mr Lahiri probably write in blue ink?', ['That her writing had touched him', 'A longer list of her mistakes', 'A letter to her father', 'The rules for using commas'], 0, 'তিনি **told her what they could not spoil**। অর্থাৎ ভুলগুলোও যে ভালোটুকু নষ্ট করতে পারেনি, সেটাই।'],
    [INFER, 'Why has Shefali kept the sheet of paper?', ['It has all the grammar rules.', 'She wants to correct it.', 'It gave her courage to write.', 'It was written by her father.'], 2, 'কে **লিখতে** শিখিয়েছেন জিজ্ঞেস করলেও তিনি Mr Lahiri-র নামই বলেন। ওই চার লাইনই তাঁকে সাহস দিয়েছিল।'],
    [MAIN, 'What is the main idea of the passage?', ['Red ink should not be used in schools.', 'Correction helps most when it comes with encouragement.', 'Good writers never make mistakes.', 'Teachers should not correct mistakes.'], 1, 'ভুল ধরা দরকার, তবে **ভালোটুকুও বলা দরকার**। দুটো মিলেই Shefali লেখিকা হয়েছেন।'],
  ]),
];
