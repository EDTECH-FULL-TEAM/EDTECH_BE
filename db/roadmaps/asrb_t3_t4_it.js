'use strict';

const base = require('./base');

const t = (en, bn) => ({ en, bn });

module.exports = {
  exam: 'ASRB_T3_T4_IT',
  phases: [
    base,
    {
      id: 'first',
      name: t('Agriculture, then new maths', 'কৃষিবিদ্যা, তারপর নতুন অঙ্ক'),
      note: t(
        'Agriculture has 25 of the 100 Prelims questions, and it is a new subject for most students.',
        'প্রিলিমসের ১০০টি প্রশ্নের ২৫টি কৃষিবিদ্যা থেকে, আর বেশির ভাগের কাছেই এটা নতুন বিষয়।',
      ),
      chapters: [
        'agriculture.ag_crops', 'agriculture.ag_livestock', 'agriculture.ag_poultry_fish', 'agriculture.ag_machinery_market',
        'agriculture.ag_icar_extension', 'agriculture.ag_laws', 'agriculture.ag_world_centres',
        'quant.geometry', 'quant.trigonometry', 'quant.data_charts',
      ],
    },
    {
      id: 'rest',
      name: t('The remaining Prelims chapters', 'প্রিলিমসের বাকি অধ্যায়'),
      note: t(
        'The syllabus names these too, and gives no marks per chapter.',
        'সিলেবাসে এগুলোও আছে। কোন অধ্যায়ে কত নম্বর, তা সেখানে বলা নেই।',
      ),
      chapters: [
        'gs.geography', 'quant.number_system', 'english.error_spotting', 'gs.economy', 'quant.simplification',
        'english.reading_comprehension', 'gs.art_culture', 'quant.average', 'english.articles', 'gs.current_affairs',
        'quant.mensuration', 'english.prepositions', 'gs.indian_gk', 'quant.algebra', 'english.fill_blanks',
        'quant.partnership', 'english.sentence_improvement', 'quant.mixture_alligation', 'english.idioms_phrases',
        'english.one_word_substitution', 'english.spelling', 'english.voice', 'english.narration',
        'english.modals_conditionals', 'english.question_tags', 'english.sentence_order',
      ],
    },
  ],
  daily: {
    id: 'mains',
    name: t('Mains: a little IT every day', 'মেইনস: রোজ একটু IT'),
    note: t(
      'Only the Mains marks make the merit list, so do not leave this for after Prelims. Study a little every day beside the steps above.',
      'মেধা তালিকা হয় শুধু মেইনসের নম্বরে। তাই এটা প্রিলিমসের পরের জন্য ফেলে রেখো না; উপরের ধাপগুলোর পাশাপাশি রোজ একটু করে পড়ো।',
    ),
    chapters: ['it.it_programming', 'it.it_dbms', 'it.it_networks', 'it.it_os', 'it.it_software', 'it.it_web', 'it.it_dba', 'it.it_servers', 'it.it_mobile', 'it.it_ai'],
  },
  papers: [
    { set: 'ASRB_T3_T4_IT', after: ['base', 'first'], share: 0.8 },
    { set: 'ASRB_T3_T4_IT_MAINS', after: ['mains'], share: 0.5 },
  ],
};
