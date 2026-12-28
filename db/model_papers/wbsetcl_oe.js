'use strict';

/**
 * WBSETCL Office Executive model papers: fixed full-length papers in the 2026 pattern
 * (REC/2026/04, db/seed/exams.js WBSETCL_OE): Bengali 10, English 10, Arithmetic 20,
 * Reasoning 15, General Knowledge 10, MS Office 20 = 85 questions, 1 mark each, −0.33 for a
 * wrong answer, 90 minutes, with a minimum of 4 in Bengali and 8 in MS Office.
 *
 * The notification prints no topic list. Topic counts follow what the two official Office
 * Executive papers of 2023 asked, scaled to the 2026 section sizes.
 *
 * Questions come only from the published bank. None is a previous-year question: the two real
 * papers are at /mocks. Section order is the order of the notification.
 */

const t = (en, bn) => ({ en, bn });
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

module.exports = {
  exam: 'WBSETCL_OE',
  name: t('WBSETCL Office Executive', 'WBSETCL অফিস এক্সিকিউটিভ'),
  category: 'WBSETCL',
  prefix: 'WBS-MP',
  file: 'wbsetcl_oe',
  minutes: 90,
  marking: { positive: 1, negative: 0.33 },
  title: (n) => t(`WBSETCL Office Executive · Model Paper ${n}`, `WBSETCL অফিস এক্সিকিউটিভ · মডেল প্রশ্নপত্র ${bnNum(n)}`),
  layout: 'sections',
  // No previous-year question of any exam: a paper must not look like a real one.
  noPyq: true,
  englishRequired: true,
  // One sum of a kind per paper: not two that differ only in their numbers.
  oneShape: true,
  // Ship the generated questions with the papers (wbsetcl_oe.questions.json).
  bundle: true,
  // Fine as practice, unsuitable in a paper: a "(Set 7)" ending, a weak analogy, a family
  // puzzle whose names mislead, two on the Akademi's regional centres, and a Word shortcut that
  // a PowerPoint question in the same paper asks too.
  leaveOut: { stem: /\(Set \d+\)/, codes: ['QA-RSN-000574', 'QA-RSN-000167', 'GKQ-ART-119-2', 'GKQ-ART-103-2', 'WBS-WORD-015'] },
  levels: {
    easy: { name: t('Easy', 'সহজ'), mix: { 1: 0.2, 2: 0.5, 3: 0.3 } },
    standard: { name: t('Exam level', 'পরীক্ষার মান'), mix: { 2: 0.35, 3: 0.5, 4: 0.15 } },
    hard: { name: t('Hard', 'কঠিন'), mix: { 3: 0.45, 4: 0.45, 5: 0.1 } },
  },
  batches: [
    { seed: 'wbsetcl-oe-model-2026-12', first: 1, levels: ['easy', 'easy', 'standard', 'standard', 'hard'] },
  ],
  sections: [
    {
      subject: 'bengali',
      name: t('Bengali', 'বাংলা'),
      count: 10,
      minimum: 4,
      // One passage with its three questions; the rest one each, idioms two.
      topics: { bn_passage: 3, bn_idioms: 2, bn_spelling: 1, bn_synonyms: 1, bn_antonyms: 1, bn_sandhi_samas: 1, bn_word_sound: 1 },
      // By paper number: the last two slots take turns among the smaller chapters.
      rotate: [
        { bn_sandhi_samas: 1, bn_word_sound: 1 },
        { bn_karak: 1, bn_literature: 1 },
        { bn_sentence: 1, bn_sandhi_samas: 1 },
        { bn_word_sound: 1, bn_literature: 1 },
        { bn_karak: 1, bn_sentence: 1 },
      ],
      grouped: 'bn_passage',
    },
    {
      subject: 'english',
      name: t('General English', 'সাধারণ ইংরেজি'),
      count: 10,
      topics: { sentence_improvement: 2, synonyms_antonyms: 2, idioms_phrases: 2, one_word_substitution: 1, voice: 1, spelling: 1, tenses: 1 },
    },
    {
      subject: 'quant',
      name: t('Arithmetic', 'পাটিগণিত'),
      count: 20,
      topics: {
        time_speed_distance: 3, interest: 3, simplification: 2, number_system: 2, percentage: 2, profit_loss: 2,
        ratio_proportion: 2, time_work: 2, average: 1, partnership: 1,
      },
    },
    {
      subject: 'reasoning',
      name: t('Reasoning', 'যুক্তি'),
      count: 15,
      topics: {
        seating_arrangement: 2, series: 2, analogy: 2, alphabet_test: 2, syllogism: 1, blood_relations: 1,
        classification: 2, ranking_order: 1, coding_decoding: 1, direction_sense: 1,
      },
    },
    {
      subject: 'gs',
      name: t('General Knowledge', 'সাধারণ জ্ঞান'),
      count: 10,
      topics: { west_bengal_gk: 3, indian_history: 2, polity: 1, general_science: 1, current_affairs: 1, art_culture: 1, important_days: 1 },
    },
    {
      subject: 'computer',
      name: t('MS Office', 'MS Office'),
      count: 20,
      minimum: 8,
      topics: { ms_powerpoint: 5, ms_excel: 5, ms_word: 5, computer_basics: 5 },
    },
  ],
  currentAffairsSubtopic: /^ca_\d{4}_\d{2}$/,
};
