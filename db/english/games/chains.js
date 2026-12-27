'use strict';

const MORE = require('./chains.more');

/**
 * "One sentence, many changes": each chain starts from one sentence, and every step changes the sentence before it.
 * `after`: the chapter whose rules the chain needs. Ids come from the position in this file (G-T01-1): add new
 * chains at the end of chains.more.js only.
 */

const step = (concept, bn, accept, why) => ({ concept, bn, accept, why });
const chain = (level, after, bn, start, steps) => ({ level, after, bn, start, steps });

const CHAINS = [
  chain(1, 'L3-05', 'সে রোজ বাজারে যায়।', 'He goes to the market every day.', [
    step('tense.present_simple.negative', 'না-বাচক (negative) করো।', ['He does not go to the market every day.'], 'does not-এর পরে V1: goes থেকে go।'),
    step('tense.past_simple.did_v1', 'এবার অতীতে (past indefinite) নাও, না-বাচকই থাকবে।', ['He did not go to the market every day.'], 'অতীতে did not + V1।'),
    step('q.yesno_do', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো, অতীতেই।', ['Did he go to the market every day?'], 'Did + কর্তা + V1 + …?'),
    step('tense.past_simple.positive', 'এবার প্রশ্ন থেকে সাধারণ হ্যাঁ-বাচক বাক্য করো, অতীতেই।', ['He went to the market every day.'], 'did চলে গেলে verb নিজেই V2: went।'),
  ]),
  chain(1, 'L3-05', 'মেয়েরা মাঠে খেলছে।', 'The girls are playing in the field.', [
    step('tense.past_continuous', 'অতীতে নাও: খেলছিল।', ['The girls were playing in the field.'], 'বহুবচন কর্তার সঙ্গে are থেকে were।'),
    step('neg.not_position', 'এবার না-বাচক করো।', ['The girls were not playing in the field.'], 'not বসে were-এর ঠিক পরে।'),
    step('q.yesno_aux', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Were the girls playing in the field?'], 'were কর্তার আগে চলে আসে।'),
    step('sva.basic', 'এবার the girls-এর জায়গায় the girl বসাও, প্রশ্নই থাকবে।', ['Was the girl playing in the field?'], 'একজন হলে was।'),
  ]),
  chain(1, 'L3-05', 'আমি চিঠিটা লিখেছি।', 'I have written the letter.', [
    step('aux.have_forms', 'I-এর জায়গায় She বসাও।', ['She has written the letter.'], 'She-এর সঙ্গে has।'),
    step('neg.not_position', 'এবার না-বাচক করো।', ['She has not written the letter.', 'She has not written the letter yet.', 'She has not yet written the letter.'], 'has-এর পরে not; written বদলায় না।'),
    step('q.yesno_aux', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Has she written the letter?', 'Has she written the letter yet?'], 'has কর্তার আগে আসে।'),
    step('tense.present_perfect_vs_past', 'এবার শেষে yesterday বসিয়ে সাধারণ হ্যাঁ-বাচক বাক্য করো।', ['She wrote the letter yesterday.', 'Yesterday she wrote the letter.'], 'yesterday থাকলে present perfect চলে না, V2 বসে: wrote।'),
  ]),
  chain(1, 'L3-05', 'তারা কাল কলকাতায় যাবে।', 'They will go to Kolkata tomorrow.', [
    step('neg.not_position', 'না-বাচক করো।', ['They will not go to Kolkata tomorrow.'], 'not বসে will-এর পরে: will not (won\'t)।'),
    step('q.yesno_aux', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Will they go to Kolkata tomorrow?'], 'will কর্তার আগে আসে।'),
    step('wh.basic_order', 'এবার When দিয়ে প্রশ্ন করো।', ['When will they go to Kolkata?'], 'When + will + কর্তা + V1; tomorrow-ই উত্তর, তাই সেটা বাদ।'),
    step('tense.past_simple.did_v1', 'এবার প্রশ্নটা অতীতে নাও।', ['When did they go to Kolkata?'], 'When + did + কর্তা + V1।'),
  ]),
  chain(1, 'L3-05', 'রিনা ভাত রান্না করে।', 'Rina cooks rice.', [
    step('tense.present_continuous.form', 'এই মুহূর্তের কাজ বোঝাও: রান্না করছে। শেষে now বসাও।', ['Rina is cooking rice now.', 'Rina is now cooking rice.', 'Now Rina is cooking rice.'], 'এখন চলছে, তাই is + cooking।'),
    step('tense.present_perfect.form', 'এবার বোঝাও কাজটা সবে শেষ: just ব্যবহার করো, now বাদ।', ['Rina has just cooked rice.'], 'কাজ সবে শেষ হলে has + just + V3।'),
    step('tense.past_simple.positive', 'এবার just তুলে last night বসাও।', ['Rina cooked rice last night.', 'Last night Rina cooked rice.'], 'last night আছে, তাই V2: cooked।'),
    step('tense.future_simple', 'এবার last night-এর জায়গায় tomorrow বসাও।', ['Rina will cook rice tomorrow.', 'Tomorrow Rina will cook rice.', 'Rina is going to cook rice tomorrow.'], 'ভবিষ্যতে will + V1।'),
  ]),
  chain(1, 'L3-05', 'ছেলেটি একটি বই পড়ে।', 'The boy reads a book.', [
    step('number.plural_s_es', 'কর্তা আর কর্ম দুটোই বহুবচন করো।', ['The boys read books.'], 'কর্তা বহুবচন হলে verb-এ s থাকে না; books-এর আগে a বসে না।'),
    step('tense.present_simple.question', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Do the boys read books?'], 'বহুবচনে Do।'),
    step('tense.present_simple.wh', 'এবার What দিয়ে প্রশ্ন করো।', ['What do the boys read?'], 'What + do + কর্তা + V1; books-ই উত্তর, তাই বাদ।'),
    step('tense.present_simple.third_person_s', 'এবার the boys-এর জায়গায় the boy বসাও।', ['What does the boy read?'], 'একজন হলে does, আর verb থাকে V1।'),
  ]),

  chain(2, 'L4-01', 'পুলিশ চোরটাকে ধরেছিল।', 'The police caught the thief.', [
    step('voice.basics', 'Passive voice করো।', ['The thief was caught by the police.'], 'past indefinite-এর passive: was / were + V3।'),
    step('voice.tenses', 'এবার passive রেখেই present perfect করো।', ['The thief has been caught by the police.'], 'present perfect-এর passive: has been + V3।'),
    step('voice.questions', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Has the thief been caught by the police?'], 'has সামনে আসে, been caught একসঙ্গে থাকে।'),
    step('voice.questions', 'এবার active voice করো, প্রশ্নই থাকবে।', ['Have the police caught the thief?'], 'the police বহুবচন, তাই Have।'),
  ]),
  chain(2, 'L4-01', 'মিস্ত্রিরা সেতুটা সারাচ্ছে।', 'The workers are repairing the bridge.', [
    step('voice.tenses', 'Passive voice করো।', ['The bridge is being repaired by the workers.'], 'এখন চলছে, তাই is / are + being + V3।'),
    step('voice.tenses', 'এবার অতীতে নাও: সারানো হচ্ছিল।', ['The bridge was being repaired by the workers.'], 'তখন চলছিল, তাই was + being + V3।'),
    step('voice.modals', 'এবার must দিয়ে লেখো: সারাতেই হবে (passive-ই থাকবে)।', ['The bridge must be repaired by the workers.'], 'modal-এর passive: must + be + V3।'),
    step('voice.modals', 'এবার active voice করো।', ['The workers must repair the bridge.'], 'active-এ must-এর পরে সরাসরি V1।'),
  ]),
  chain(2, 'L4-01', 'সে গান গায়।', 'She sings a song.', [
    step('voice.basics', 'Passive voice করো।', ['A song is sung by her.'], 'is + V3 (sung); she হয় her।'),
    step('voice.tenses', 'এবার future indefinite করো।', ['A song will be sung by her.'], 'ভবিষ্যতের passive: will be + V3।'),
    step('neg.not_position', 'এবার না-বাচক করো।', ['A song will not be sung by her.'], 'not বসে will-এর পরে, be-এর আগে।'),
    step('voice.basics', 'এবার active voice করো।', ['She will not sing a song.'], 'her আবার she; will not + V1।'),
  ]),
  chain(2, 'L4-01', 'কে জানলাটা ভেঙেছিল?', 'Who broke the window?', [
    step('voice.questions', 'Passive voice করো (By whom দিয়ে শুরু করো)।', ['By whom was the window broken?'], 'By whom + was + কর্ম + V3।'),
    step('voice.basics', 'এবার উত্তর দাও: ছেলেরা ভেঙেছিল (the boys)। Passive বাক্যে লেখো।', ['The window was broken by the boys.'], 'passive-এ was + V3 (broken), আর কর্তার আগে by।'),
    step('voice.basics', 'এবার active voice করো।', ['The boys broke the window.'], 'past indefinite-এ V2: broke।'),
    step('tense.past_simple.did_v1', 'এবার না-বাচক করো।', ['The boys did not break the window.'], 'অতীতের না-বাচকে did not + V1: break।'),
  ]),
  chain(2, 'L4-04', 'রহিম ক্লাসের সবচেয়ে লম্বা ছেলে।', 'Rahim is the tallest boy in the class.', [
    step('degree.interchange', 'Comparative degree-তে লেখো, মানে একই থাকবে। Rahim দিয়ে শুরু করো।', ['Rahim is taller than any other boy in the class.', 'Rahim is taller than every other boy in the class.', 'Rahim is taller than all other boys in the class.', 'Rahim is taller than all the other boys in the class.'], 'than any other + একবচন।'),
    step('degree.interchange', 'এবার positive degree-তে লেখো। No other boy দিয়ে শুরু করো।', ['No other boy in the class is as tall as Rahim.', 'No other boy in the class is so tall as Rahim.'], 'No other … as + মূল রূপ + as।'),
    step('tense.past_simple.use', 'এবার বাক্যটা অতীতে নাও।', ['No other boy in the class was as tall as Rahim.', 'No other boy in the class was so tall as Rahim.'], 'is থেকে was; তুলনার গঠন একই থাকে।'),
    step('degree.interchange', 'এবার superlative degree-তে ফেরো, অতীতেই। Rahim দিয়ে শুরু করো।', ['Rahim was the tallest boy in the class.', 'Rahim was the tallest boy of the class.'], 'superlative-এর গঠন: the + -est।'),
  ]),
  chain(2, 'L4-04', 'লোহা সোনার চেয়ে বেশি কাজের।', 'Iron is more useful than gold.', [
    step('degree.interchange', 'Positive degree-তে লেখো, মানে একই থাকবে। Gold দিয়ে শুরু করো।', ['Gold is not as useful as iron.', 'Gold is not so useful as iron.'], 'not as + মূল রূপ + as।'),
    step('q.yesno_aux', 'এবার not তুলে হ্যাঁ/না প্রশ্ন করো।', ['Is gold as useful as iron?'], 'is কর্তার আগে আসে।'),
    step('degree.structures', 'এবার comparative দিয়ে একই ধরনের প্রশ্ন করো: সোনা কি লোহার চেয়ে বেশি কাজের?', ['Is gold more useful than iron?'], 'লম্বা adjective-এর আগে more, পরে than।'),
  ]),

  chain(3, 'L4-02', 'সে বলল, "আমি অসুস্থ।"', 'He said, "I am ill."', [
    step('narr.pronouns_time', 'Indirect speech করো।', ['He said that he was ill.'], 'I থেকে he; অতীতের said, তাই am থেকে was।'),
    step('narr.basics', 'এবার said-এর জায়গায় told me বসাও।', ['He told me that he was ill.'], 'told-এর পরে সরাসরি মানুষটা, to বসে না।'),
    step('narr.backshift', 'এবার that-এর পরের কথাটা বদলাও: সে আমাকে বলেছিল যে সে পরের দিন আসবে।', ['He told me that he would come the next day.', 'He told me that he would come the following day.'], 'will থেকে would, tomorrow থেকে the next day।'),
    step('narr.pronouns_time', 'এবার direct speech করো।', ['He said to me, "I will come tomorrow."', 'He told me, "I will come tomorrow."', 'He said to me, "I shall come tomorrow."'], 'would থেকে will, the next day থেকে tomorrow, he থেকে I।'),
  ]),
  chain(3, 'L4-02', 'শিক্ষক আমাদের বললেন, "তোমরা কি তৈরি?"', 'The teacher said to us, "Are you ready?"', [
    step('narr.questions', 'Indirect speech করো।', ['The teacher asked us if we were ready.', 'The teacher asked us whether we were ready.'], 'হ্যাঁ/না প্রশ্নে asked … if / whether; পরে সাধারণ বাক্যের ক্রম।'),
    step('narr.questions', 'এবার প্রশ্নটা বদলাও: "Where are you going?" Indirect speech-এ পুরো বাক্য লেখো।', ['The teacher asked us where we were going.'], 'WH প্রশ্নে if বসে না; where-এর পরে কর্তা, তারপর were।'),
    step('narr.commands', 'এবার তিনি বললেন "Sit down." Indirect speech-এ পুরো বাক্য লেখো।', ['The teacher told us to sit down.', 'The teacher asked us to sit down.', 'The teacher ordered us to sit down.'], 'আদেশে told / asked + মানুষ + to + V1।'),
    step('narr.commands', 'এবার "Do not talk." Indirect speech-এ পুরো বাক্য লেখো।', ['The teacher told us not to talk.', 'The teacher asked us not to talk.', 'The teacher ordered us not to talk.', 'The teacher forbade us to talk.'], 'না-বাচক আদেশে not to + V1।'),
  ]),
  chain(3, 'L4-03', 'চা এত গরম যে আমি খেতে পারছি না।', 'The tea is so hot that I cannot drink it.', [
    step('transform.too_degree', 'too … to দিয়ে লেখো।', ['The tea is too hot for me to drink.'], 'too + adjective + for me to + V1; শেষের it বাদ যায়।'),
    step('tense.past_simple.use', 'এবার অতীতে নাও।', ['The tea was too hot for me to drink.'], 'is থেকে was।'),
    step('transform.too_degree', 'এবার so … that দিয়ে লেখো, অতীতেই।', ['The tea was so hot that I could not drink it.'], 'অতীতে cannot থেকে could not; it ফিরে আসে।'),
  ]),
  chain(3, 'L4-03', 'গরিব হলেও সে সৎ।', 'Though he is poor, he is honest.', [
    step('transform.scc', 'but দিয়ে compound sentence করো।', ['He is poor but he is honest.', 'He is poor but honest.', 'He is poor, but he is honest.'], 'but বসলে though বসে না।'),
    step('transform.scc', 'এবার In spite of দিয়ে simple sentence করো।', ['In spite of being poor, he is honest.', 'In spite of his poverty, he is honest.', 'In spite of his being poor, he is honest.', 'He is honest in spite of being poor.', 'He is honest in spite of his poverty.'], 'in spite of-এর পরে noun বা -ing বসে, পুরো বাক্য নয়।'),
    step('transform.scc', 'এবার Though দিয়ে complex sentence করো, কিন্তু অতীতে।', ['Though he was poor, he was honest.', 'Although he was poor, he was honest.', 'He was honest though he was poor.', 'He was honest although he was poor.'], 'দুটো verb-ই অতীতে যায়: was … was।'),
  ]),
  chain(3, 'L4-03', 'সূর্য উঠল আর কুয়াশা কেটে গেল।', 'The sun rose and the fog disappeared.', [
    step('transform.scc', 'When দিয়ে complex sentence করো।', ['When the sun rose, the fog disappeared.', 'The fog disappeared when the sun rose.'], 'when বসলে and বাদ যায়।'),
    step('conj.fixed_pairs_errors', 'এবার As soon as দিয়ে লেখো।', ['As soon as the sun rose, the fog disappeared.', 'The fog disappeared as soon as the sun rose.'], 'As soon as + V2, তারপর V2।'),
    step('conj.fixed_pairs_errors', 'এবার No sooner … than দিয়ে লেখো।', ['No sooner did the sun rise than the fog disappeared.', 'No sooner had the sun risen than the fog disappeared.'], 'No sooner-এর পরে did / had কর্তার আগে, আর জোড়া শব্দ than।'),
  ]),
  chain(3, 'L4-03', 'পরিশ্রম করো, নইলে ফেল করবে।', 'Work hard or you will fail.', [
    step('cond.first', 'If you do not দিয়ে শুরু করো।', ['If you do not work hard, you will fail.'], 'If অংশে will বসে না।'),
    step('cond.unless', 'এবার Unless দিয়ে শুরু করো।', ['Unless you work hard, you will fail.'], 'Unless নিজেই না-বাচক, তাই do not বসে না।'),
    step('cond.first', 'এবার হ্যাঁ-বাচক করো: পরিশ্রম করলে পাশ করবে। If দিয়ে শুরু করো, pass ব্যবহার করো।', ['If you work hard, you will pass.'], 'If + present, তারপর will + V1।'),
    step('cond2.second', 'এবার কল্পনা বোঝাও: পরিশ্রম করলে পাশ করতে (কিন্তু করছ না)। If দিয়েই।', ['If you worked hard, you would pass.'], 'If + V2, তারপর would + V1।'),
  ]),
  chain(3, 'L4-01', 'দরজাটা বন্ধ করো।', 'Shut the door.', [
    step('voice.imperative', 'Passive voice করো (Let দিয়ে)।', ['Let the door be shut.'], 'Let + কর্ম + be + V3।'),
    step('voice.tenses', 'এবার বোঝাও দরজাটা বন্ধ করা হয়েছে: passive, present perfect।', ['The door has been shut.'], 'has been + V3; shut-এর V3-ও shut।'),
    step('voice.questions', 'এবার হ্যাঁ/না প্রশ্ন করো।', ['Has the door been shut?'], 'has কর্তার আগে আসে।'),
  ]),
  chain(3, 'L4-03', 'কী সুন্দর ফুলটা!', 'What a beautiful flower it is!', [
    step('transform.exclamatory', 'Assertive (সাধারণ) বাক্য করো।', ['It is a very beautiful flower.'], 'What a বাদ দিয়ে very বসে।'),
    step('number.plural_s_es', 'এবার বহুবচন করো।', ['They are very beautiful flowers.', 'These are very beautiful flowers.'], 'It থেকে They, is থেকে are, a বাদ, flowers।'),
    step('transform.exclamatory', 'এবার আবার What দিয়ে exclamatory করো, বহুবচনেই।', ['What beautiful flowers they are!', 'What beautiful flowers these are!', 'What beautiful flowers!'], 'বহুবচনে What-এর পরে a বসে না।'),
  ]),
];

const pad = (n) => String(n + 1).padStart(2, '0');
const TRANSFORMS = Object.freeze([...CHAINS, ...MORE].map((c, i) => ({
  id: `G-T${pad(i)}`,
  level: c.level,
  after: c.after,
  start: { en: c.start, bn: c.bn },
  items: c.steps.map((s, k) => ({
    id: `G-T${pad(i)}-${k + 1}`,
    type: 'change',
    difficulty: c.level,
    concept: s.concept,
    prompt: { en: k ? c.steps[k - 1].accept[0] : c.start, bn: s.bn },
    accept: s.accept,
    explain: { bn: s.why },
  })),
})));

module.exports = { TRANSFORMS };
