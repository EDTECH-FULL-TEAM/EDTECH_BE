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

// Family puzzles made with random names: a man's name for a mother, a woman's for a father.
const MEN = 'Subhash|Tapan|Kaushik|Rajesh|Sourav|Sandip|Debashis|Biswajit|Anirban|Amit|Arjun|Rahul';
const WOMEN = 'Rina|Kavita|Mita|Tanushree|Priya|Sneha|Moumita|Swati|Rima|Sunita|Anita|Puja';
const WRONG_NAMES = `\\b(?:${MEN}) is the (?:mother|sister|daughter|wife)|\\b(?:${WOMEN}) is the (?:father|brother|son|husband)`;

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
  // Many students take these exams too, so no question is shared with their papers.
  apartFrom: ['wbpsc_clerkship', 'asrb_prelims'],
  // Fine as practice, unsuitable in a paper: a "(Set 7)" ending, a weak analogy, a family
  // puzzle whose names mislead, two on the Akademi's regional centres, a Word shortcut that
  // a PowerPoint question in the same paper asks too, an odd-one-out with a second defensible
  // answer, a sentence two options improve, and sums that repeat another of the same paper.
  // Two people of one name ("How is Tapan related to Tapan?") cannot be answered.
  // `stemBn`: a clumsy "মিতা-এর" (for "মিতার"), and "মেলান / সাজান" instead of the তুমি form.
  leaveOut: {
    stem: new RegExp(`\\(Set \\d+\\)|How is (\\w+) related to \\1\\?|${WRONG_NAMES}`),
    stemBn: /[\u09BE-\u09CC\u09DF]-(?:এর|কে)|মেলান|সাজান|করুন/,
    codes: [
      'QA-RSN-000574', 'QA-RSN-000167', 'GKQ-ART-119-2', 'GKQ-ART-103-2', 'WBS-WORD-015',
      'QA-RSN-001049', 'QA-RSN-000914', 'WBS-CLAS-050', 'WBS-CLAS-059', 'WBS-CLAS-149', 'QA-ENG-002333', 'QA-ENG-001760',
      'QA-PLH-95A207FC84F12FB59F3A', 'QA-QNT-004903', 'QA-QNT-005351', 'QA-QNT-005352',
    ],
  },
  levels: {
    easy: { name: t('Easy', 'সহজ'), mix: { 1: 0.2, 2: 0.5, 3: 0.3 } },
    standard: { name: t('Exam level', 'পরীক্ষার মান'), mix: { 2: 0.35, 3: 0.5, 4: 0.15 } },
    hard: { name: t('Hard', 'কঠিন'), mix: { 3: 0.45, 4: 0.45, 5: 0.1 } },
  },
  batches: [
    { seed: 'wbsetcl-oe-model-2026-12', first: 1, levels: ['easy', 'easy', 'standard', 'standard', 'hard'] },
    // Ten more: five papers at each level in all. --add keeps the papers already built.
    { seed: 'wbsetcl-oe-model-2026-12-b', first: 6, levels: ['easy', 'easy', 'easy', 'standard', 'standard', 'standard', 'hard', 'hard', 'hard', 'hard'] },
    // Ten more at exam level: 5 easy, 15 exam level and 5 hard in all. Their Reasoning also has the
    // pictures, inequalities and Venn diagrams of 2023 (6, 6 and 2 of its 80 questions), and their
    // English its sentence order (one in each shift).
    {
      seed: 'wbsetcl-oe-model-2026-12-c',
      first: 16,
      levels: Array(10).fill('standard'),
      topics: {
        english: { sentence_improvement: 1, sentence_order: 1 },
        reasoning: { analogy: 1, alphabet_test: 1, classification: 1, figure_reasoning: 1, inequality: 1, venn_diagram: 1 },
      },
    },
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
  // Monthly questions, and the GK library's checked facts of the year. Days and their themes have a topic of their own.
  currentAffairsSubtopic: /^(ca_\d{4}_\d{2}|appointments|awards|economy_banking|international|national|reports_indexes|schemes|sci_tech|sports|summits|west_bengal)$/,
};
