'use strict';

/**
 * ASRB T-3 / T-4 Mains model papers, Information Technology group: 100 questions, 300 marks
 * (+3 / −1), 120 minutes, in the pattern of the notification of 11 Nov 2026 (db/seed/exams.js
 * ASRB_T3_T4_IT). Only the Mains marks decide the merit list.
 *
 * The official syllabus lists 10 units and gives no weights, and no earlier paper was found.
 * Ten questions from each unit is our own even share.
 *
 * Questions come only from db/question_sets/it/. None is a previous-year question.
 */

const t = (en, bn) => ({ en, bn });
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

module.exports = {
  exam: 'ASRB_T3_T4_IT',
  set: 'ASRB_T3_T4_IT_MAINS',
  name: t('ASRB T-3 / T-4 Mains (IT)', 'ASRB T-3 / T-4 মেইনস (IT)'),
  category: 'ASRB',
  prefix: 'ASRBM-MP',
  file: 'asrb_mains',
  minutes: 120,
  marking: { positive: 3, negative: 1 },
  title: (n) => t(`ASRB T-3 / T-4 Mains, IT · Model Paper ${n}`, `ASRB T-3 / T-4 মেইনস, IT · মডেল প্রশ্নপত্র ${bnNum(n)}`),
  // One question of every unit in turn, so the units are mixed through the paper.
  layout: 'rounds',
  noPyq: true,
  spread: true,
  levels: {
    easy: { name: t('Easy', 'সহজ'), mix: { 1: 0.15, 2: 0.45, 3: 0.4 } },
    standard: { name: t('Exam level', 'পরীক্ষার মান'), mix: { 2: 0.25, 3: 0.5, 4: 0.25 } },
    hard: { name: t('Hard', 'কঠিন'), mix: { 3: 0.45, 4: 0.45, 5: 0.1 } },
  },
  batches: [
    { seed: 'asrb-mains-model-2026-12', first: 1, levels: ['easy', 'easy', 'standard', 'standard', 'standard', 'standard', 'standard', 'standard', 'hard', 'hard'] },
    // Fifteen more: 5 easy, 14 exam level and 6 hard in all. --add keeps the papers already built.
    { seed: 'asrb-mains-model-2026-12-b', first: 11, levels: [...Array(3).fill('easy'), ...Array(8).fill('standard'), ...Array(4).fill('hard')] },
  ],
  sections: [
    {
      subject: 'it',
      name: t('Information Technology', 'তথ্যপ্রযুক্তি (IT)'),
      count: 100,
      // No question may give away another's answer.
      guard: true,
      topics: { it_os: 10, it_networks: 10, it_dbms: 10, it_software: 10, it_programming: 10, it_web: 10, it_mobile: 10, it_servers: 10, it_dba: 10, it_ai: 10 },
    },
  ],
};
