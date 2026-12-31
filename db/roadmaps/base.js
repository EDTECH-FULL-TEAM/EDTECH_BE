'use strict';

const t = (en, bn) => ({ en, bn });

/** The first phase of both exams: the chapters they share and many others need. */
module.exports = {
  id: 'base',
  name: t('Build the base', 'ভিত তৈরি করো'),
  note: t(
    'WBSETCL and ASRB both ask these subjects, so this work counts for both exams.',
    'WBSETCL আর ASRB, দুই পরীক্ষাতেই এই বিষয়গুলো আছে। তাই এখানকার পড়া দুই জায়গাতেই কাজে লাগবে।',
  ),
  // Subjects take turns, so no week is only maths.
  chapters: [
    'quant.percentage', 'english.sentence_basics', 'gs.indian_history',
    'quant.ratio_proportion', 'english.parts_of_speech', 'gs.polity',
    'quant.profit_loss', 'english.tenses', 'gs.general_science',
    'quant.interest', 'english.synonyms_antonyms',
    'quant.time_work', 'english.grammar',
    'quant.time_speed_distance',
  ],
};
