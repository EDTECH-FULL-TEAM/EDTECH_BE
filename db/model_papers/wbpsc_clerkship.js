'use strict';

/**
 * WBPSC Clerkship Part-I model papers: fixed full-length papers every student takes in the
 * same form, so scores and ranks compare like for like.
 *
 * Pattern: Clerkship 2024 scheme (Advt 12/2024, db/seed/exams.js WBPSC_CLERKSHIP):
 * English 30 + General Studies 40 + Arithmetic 30 = 100 questions, 1 mark each,
 * −0.25 for a wrong answer, 90 minutes.
 *
 * Layout copies the 2023 Session I paper: Q1–30 English, then GS and Arithmetic mixed in
 * Q31–100. The topic counts per section follow the six recent official papers in the bank
 * (2019 Forenoon/Afternoon, 2023 Sessions I–IV; 583 questions), scaled to one paper,
 * with West Bengal GK given 2 questions because it is a WB state exam.
 *
 * Questions come only from the published bank (never written for the paper): Bengali and
 * English text, no figure, GS source-checked (or a verified monthly current-affairs pack),
 * no Clerkship PYQ itself (students practise those as real papers), no repeat across the
 * five papers. scripts/buildModelPapers.js picks them; the chosen codes are frozen in
 * wbpsc_clerkship.papers.json.
 */

const t = (en, bn) => ({ en, bn });
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

module.exports = {
  exam: 'WBPSC_CLERKSHIP',
  name: t('WBPSC Clerkship', 'WBPSC ক্লার্কশিপ'),
  file: 'wbpsc_clerkship',
  category: 'WBPSC',
  prefix: 'CLK-MP',
  count: 5,
  minutes: 90,
  marking: { positive: 1, negative: 0.25 },
  title: (n) => t(`WBPSC Clerkship Part-I · Model Paper ${n}`, `WBPSC ক্লার্কশিপ পার্ট-I · মডেল প্রশ্নপত্র ${bnNum(n)}`),
  // Share of each difficulty in a section: mostly exam level (3), some easier, some harder.
  difficultyMix: { 2: 0.25, 3: 0.55, 4: 0.2 },
  // Paper levels. Same pattern, topic mix and marking at every level; only the share of
  // easier and harder questions changes. "standard" is the real exam's level.
  levels: {
    easy: { name: t('Easy', 'সহজ'), mix: { 1: 0.2, 2: 0.5, 3: 0.3 } },
    standard: { name: t('Exam level', 'পরীক্ষার মান'), mix: { 2: 0.25, 3: 0.55, 4: 0.2 } },
    hard: { name: t('Hard', 'কঠিন'), mix: { 3: 0.4, 4: 0.45, 5: 0.15 } },
  },
  // Papers 1–5 (the first build, all exam level) stay frozen. Batch 2 adds papers 6–15
  // with their own seed, never reusing a question from an earlier paper.
  batches: [
    { seed: 'wbpsc-clerkship-model-2026-11', first: 1, levels: ['standard', 'standard', 'standard', 'standard', 'standard'] },
    {
      seed: 'wbpsc-clerkship-model-2026-12',
      first: 6,
      levels: ['easy', 'easy', 'easy', 'standard', 'standard', 'standard', 'standard', 'hard', 'hard', 'hard'],
      // Only 35 unused geography questions have both Bengali and English text, too few for
      // 5 per paper; the two freed slots go to West Bengal GK (which includes WB geography)
      // and Indian GK. The GS total stays 40.
      topics: { gs: { geography: 3, west_bengal_gk: 3, indian_gk: 6 } },
    },
  ],
  sections: [
    {
      subject: 'english',
      name: t('English', 'ইংরেজি'),
      count: 30,
      topics: {
        grammar: 9, error_spotting: 4, fill_blanks: 3, sentence_improvement: 2, idioms_phrases: 3,
        synonyms_antonyms: 3, one_word_substitution: 1, voice: 1, narration: 1, articles: 1, prepositions: 1, spelling: 1,
      },
    },
    {
      subject: 'gs',
      name: t('General Studies', 'সাধারণ পাঠ'),
      count: 40,
      topics: {
        current_affairs: 7, indian_gk: 5, indian_history: 6, geography: 5, general_science: 5, polity: 3,
        art_culture: 2, west_bengal_gk: 2, organisations: 1, environment: 1, economy: 1, static_gk: 1, important_days: 1,
      },
    },
    {
      subject: 'quant',
      name: t('Arithmetic', 'পাটিগণিত'),
      count: 30,
      topics: {
        simplification: 7, time_speed_distance: 3, percentage: 3, number_system: 3, time_work: 2, interest: 2,
        profit_loss: 2, ratio_proportion: 2, average: 1, mixture_alligation: 1, pipes_cistern: 1, partnership: 1, ages: 1, algebra: 1,
      },
    },
  ],
  // Current-affairs questions must come from a verified monthly pack, so no paper asks stale "current" news.
  currentAffairsSubtopic: /^ca_\d{4}_\d{2}$/,
};
