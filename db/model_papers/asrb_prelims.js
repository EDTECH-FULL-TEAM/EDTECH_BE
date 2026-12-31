'use strict';

/**
 * ASRB T-3 / T-4 Prelims model papers: fixed full-length papers in the pattern of the
 * notification of 11 Nov 2026 (db/seed/exams.js ASRB_T3_T4_IT): General Knowledge, General
 * English, Quantitative Aptitude and General Agriculture, 25 questions each, +1 / −0.25,
 * 60 minutes. The Prelims is the same for every group, so nothing here is only for IT.
 *
 * The official syllabus gives no weight to a chapter, and no earlier paper was found. The
 * counts inside a section are our own even spread over the syllabus lines.
 *
 * Questions come only from the published bank. None is a previous-year question.
 */

const t = (en, bn) => ({ en, bn });
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

module.exports = {
  exam: 'ASRB_T3_T4_IT',
  name: t('ASRB T-3 / T-4 Prelims', 'ASRB T-3 / T-4 প্রিলিমস'),
  category: 'ASRB',
  prefix: 'ASRB-MP',
  file: 'asrb_prelims',
  minutes: 60,
  marking: { positive: 1, negative: 0.25 },
  title: (n) => t(`ASRB T-3 / T-4 Prelims · Model Paper ${n}`, `ASRB T-3 / T-4 প্রিলিমস · মডেল প্রশ্নপত্র ${bnNum(n)}`),
  layout: 'sections',
  noPyq: true,
  englishRequired: true,
  oneShape: true,
  // Easy and hard questions are mixed inside a section.
  spread: true,
  bundle: true,
  apartFrom: ['wbsetcl_oe', 'wbpsc_clerkship'],
  // Geometry is in this syllabus.
  geometry: true,
  // Left out: other papers' numbering, source names, and practice sentences that are correct grammar but mean nothing.
  leaveOut: {
    stem: new RegExp([
      '\\(Set \\d+\\)', '\\((article|preposition) question \\d+\\)', 'NCERT', 'Archaeological Survey',
      'be examined next week', 'not been announced yet', 'considered a serious matter', 'been reported in the newspaper',
      '(scenery|luggage|information) are extremely useful', 'I wish I was .* in this country',
      '(girls?|boys?|books|butter|roads|principal|teachers|players|police|Economics|friends?|students?|Cattle|The (young|poor|rich|blind|old)|Rice and curry|jury|Mathematics|scissors|trousers|spectacles) ___ discussed in detail',
    ].join('|')),
    codes: ['GKQ-ART-119-2', 'GKQ-ART-103-2', 'QA-ENG-000562', 'QA-ENG-003326', 'QA-QNT-003794', 'QA-QNT-003993'],
  },
  levels: {
    easy: { name: t('Easy', 'সহজ'), mix: { 1: 0.2, 2: 0.5, 3: 0.3 } },
    standard: { name: t('Exam level', 'পরীক্ষার মান'), mix: { 2: 0.35, 3: 0.5, 4: 0.15 } },
    hard: { name: t('Hard', 'কঠিন'), mix: { 3: 0.45, 4: 0.45, 5: 0.1 } },
  },
  batches: [
    { seed: 'asrb-prelims-model-2026-12', first: 1, levels: ['easy', 'easy', 'standard', 'standard', 'hard'] },
    // Twenty more, same topics: 6 easy, 13 exam level and 6 hard in all. --add keeps the papers already built.
    { seed: 'asrb-prelims-model-2026-12-b', first: 6, levels: [...Array(4).fill('easy'), ...Array(11).fill('standard'), ...Array(5).fill('hard')] },
  ],
  sections: [
    {
      subject: 'gs',
      name: t('General Knowledge', 'সাধারণ জ্ঞান'),
      count: 25,
      topics: { indian_history: 4, polity: 4, general_science: 4, current_affairs: 4, geography: 3, economy: 3, indian_gk: 2, art_culture: 1 },
    },
    {
      subject: 'english',
      name: t('General English', 'সাধারণ ইংরেজি'),
      count: 25,
      topics: {
        error_spotting: 3, sentence_improvement: 3, fill_blanks: 3, synonyms_antonyms: 3, idioms_phrases: 2, one_word_substitution: 2,
        grammar: 2, reading_comprehension: 1, spelling: 1, tenses: 1, voice: 1, narration: 1, prepositions: 1, articles: 1,
      },
    },
    {
      subject: 'quant',
      name: t('Quantitative Aptitude', 'পরিমাণগত দক্ষতা'),
      count: 25,
      topics: {
        geometry: 3, trigonometry: 3, data_charts: 3, mensuration: 2, algebra: 2, number_system: 2, simplification: 1, percentage: 1,
        ratio_proportion: 1, average: 1, profit_loss: 1, interest: 1, time_work: 1, time_speed_distance: 1, mixture_alligation: 1, partnership: 1,
      },
    },
    {
      subject: 'agriculture',
      name: t('General Agriculture', 'সাধারণ কৃষিবিদ্যা'),
      count: 25,
      // No question may give away another's answer, as in General Knowledge.
      guard: true,
      topics: { ag_crops: 6, ag_livestock: 4, ag_poultry_fish: 4, ag_machinery_market: 4, ag_icar_extension: 3, ag_laws: 2, ag_world_centres: 2 },
    },
  ],
  currentAffairsSubtopic: /^ca_\d{4}_\d{2}$/,
};
