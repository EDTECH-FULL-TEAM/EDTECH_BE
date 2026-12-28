# English Learning Module: Improvement Plan

**Date:** 27 December 2026 · **Status: approved by the owner on 27 December 2026. Phase 3 (building) has started.**
**Based on:** [ENGLISH_LEARNING_AUDIT_REPORT.md](ENGLISH_LEARNING_AUDIT_REPORT.md)

---

## Progress tracker

**Update this after every step.** `[x]` done and tested · `[~]` partly done · `[ ]` not started

| Batch | Status |
|---|---|
| 1. Trust repair | **Done, 27 Dec 2026. Committed** |
| 2. Memory engine | **Done, 27 Dec 2026. Committed** |
| 3. Writing, part 1 | **Built and tested, 27 Dec 2026. Committed. One target missed: grammar found without AI is 47%, goal 50%** |
| 4. Daily plan | **Done, 27 Dec 2026. Committed** |
| 5. Writing, part 2 | **Done, 27 Dec 2026. Committed** |
| 6. Learning games | **Done, 28 Dec 2026. Committed. The comparison of later recall with and without games is not measured yet** |
| 7. Diagnosis and readiness | **Done, 28 Dec 2026. Committed. Reading cannot be measured yet: there is no timed reading test** |
| 8. Content gaps | **Started, 28 Dec 2026.** Step 2 (timed reading passages) done and committed |

### Batch 1 steps
- [x] **B1-01** Shuffle MCQ and fill-in options, "build a sentence" words, and the position of the wrong part in "find the error"
- [x] **B1-02** Correct the exam facts: L6-14, L6-15, L6-07, L6-02
- [x] **B1-03** Fix the confirmed content errors (audit §6)
- [x] **B1-04** Accept the correct answers that are now rejected
- [x] **B1-05** "Not sure" result for typed answers that are close
- [x] **B1-06** Writing checker: false "p.m." error
- [x] **B1-07** Rewrite short explanations: Level 0
- [x] **B1-08** Rewrite short explanations: Level 1
- [x] **B1-09** Rewrite short explanations: Level 2
- [x] **B1-10** Stronger content checker, and the false test failure
- [x] **B1-11** Full test run and report to the owner

### Batch 2 steps
- [x] **B2-01** Review schedule: 1, 3, 7, 15, 30, then every 60 days; wrong is always due tomorrow
- [x] **B2-02** Six memory states, from answers on different days (`memoryState` in `revision.logic.js`)
- [x] **B2-03** Finishing a lesson starts its schedule, with or without a quiz
- [x] **B2-04** Three recall questions at the end of a lesson
- [x] **B2-05** Same-skill groups and "needs" map (`db/english/skills.js`)
- [x] **B2-06** Lesson quiz: about 30% from earlier lessons
- [x] **B2-07** Correct sentences in paragraph practice raise memory
- [x] **B2-08** Script to recalculate memory from saved attempts, with backup and restore
- [x] **B2-09** Show the memory state on the result page and English home
- [x] **B2-10** Full test run and browser check

**Still open from Batch 2**
- [ ] Run `npm run english:rebuild-memory` on the live database after deploying (the local one has nothing to recalculate)
- [ ] Free writing still counts only mistakes: "no mistake found" does not prove a sentence is right

### Batch 3 steps
- [x] **B3-01** Writing tasks, Stages 1 to 5: 4 + 4 + 4 + 4 + 8 = 24 tasks (`db/english/writing/`), checked by `english:check`
- [x] **B3-02** Ten exam-length translation passages, and whole-passage mode for the 36 old paragraphs
- [~] **B3-03** Report checker without AI: structure, points, 5W1H, length, opinion, grammar, spelling. Works, but grammar is 3 points under the goal
- [x] **B3-04** Writing API: drafts, hand in, give up, results; mistakes go to the notebook
- [x] **B3-05** Drafts saved in the browser and on the account
- [x] **B3-06** Paragraph practice progress saved on the account
- [x] **B3-07** "লেখার পথ" page and the writing page with four help levels
- [x] **B3-08** Result page: where and why first, correction on request, model answer, correct and hand in again
- [x] **B3-09** Full test run and browser check on phone and desktop sizes

**Still open from Batch 3**
- [ ] Grammar mistakes found without AI: 47% on unseen reports, goal 50%
- [x] 16 independent reports, comparing first and second drafts, précis and mock papers: done in Batch 5
- [x] "Three similar mistakes add that rule to the next day's plan": done in Batch 4, already after one mistake

### Batch 4 steps
- [x] **B4-01** Plan for 15, 30 and 60 minutes, with a reason for every part (`plan.logic.js`)
- [x] **B4-02** A rule answered wrong yesterday comes first; after a week away the plan is short
- [x] **B4-03** Exam route: 29 chapters chosen by hand, used when the exam is 90 days away or less
- [x] **B4-04** Streak counts every kind of practice and does not show 0 in the morning
- [x] **B4-05** Sentence of the day only from lessons the student has finished
- [x] **B4-06** "আজকের পড়া" card on the English home, in place of the revision card (`PlanCard.jsx`)
- [x] **B4-07** Tests and browser check on phone and desktop sizes

### Batch 5 steps
- [x] **B5-01** 16 independent reports, stage 6: only the points are given, with a target time (`db/english/writing/independent*.js`)
- [x] **B5-02** 12 précis tasks, stage 7, with a no-AI check: a third of the length, title, one paragraph, main ideas, copied words, no opinion (`precis.logic.js`)
- [x] **B5-03** Second version compared with the first: put right, still there, new (`draft.logic.js`)
- [x] **B5-04** 6 practice papers with a clock, two each for Clerkship Part II, Miscellaneous Main and Police SI (`papers*.js`, `EnglishWritingPaperPage.jsx`)
- [x] **B5-05** Two checks: AI readers looked for wrong Bengali and English, and 40 answers in a student's own words tested the checker
- [x] **B5-06** Tests and browser check on phone and desktop sizes

### Batch 6 steps
- [x] **B6-01** Find and fix (`detective`): tap the wrong part, type the repair, then name the rule
- [x] **B6-02** Sentence Builder with unneeded extra words (`builder`) and single sentences from Bengali (`translate`)
- [x] **B6-03** V1, V2, V3 (`forms`): 127 verbs, both forms typed (`db/english/games/verbs.js`)
- [x] **B6-04** One sentence, many changes (`change`): 20 chains, 74 steps (`chains.js`)
- [x] **B6-05** Complete the story (`story`): 21 stories, 168 gaps, each with the student's own ending (`stories.js`, `stories.more.js`; the owner asked for 100+ more on 28 Dec 2026)
- [x] **B6-06** Report puzzle placed at the start of the writing path's stage 4 (`ReportPuzzle.jsx`)
- [x] **B6-07** Vocabulary themes: the Vocabulary page already filters by theme, so nothing new was built
- [x] **B6-08** AI readers checked the new content; tests and browser check on phone and desktop sizes
- [ ] **B6-09** Compare later recall of concepts practised in games with concepts that were not. Needs weeks of real use; attempts already store the game's name
- [x] **B6-10** 28 Dec 2026: Parts of Speech Detective (`/english/games/pos`), the seventh game. 159 sentences labelled word by word (`db/english/games/pos/sentences.js`) and 57 word sets (`sets.js`) give 2,011 questions in 6 kinds and 4 levels; quick start or own choice of parts, level, kind and source; a report on mix-ups, repaired mistakes and what stayed in memory

### Batch 7 steps
- [x] **B7-01** Why a topic stays weak: six causes, each with its answers and the next step (`readiness.logic.js`)
- [x] **B7-02** Readiness by skill for Police SI Main, Clerkship Part II and Miscellaneous Main, with the evidence behind every number (`readiness.service.js`, `EnglishReadinessPage.jsx`)
- [x] **B7-03** English Book topics due and open mistakes on the main Revision page
- [x] **B7-04** Timed, exam-length reading passages, so that Reading can be measured (done as Batch 8 step 2)
- [ ] **B7-05** English on the main Mastery page, and a place to enter real exam results
- [ ] **B7-06** Compare the estimate with timed practice papers. Needs real use

### Extra work asked by the owner, 27 Dec 2026
- [x] **X-01** Every Bengali and English pair in the Book, paragraphs and writing tasks read and corrected
- [x] **X-02** Spoken English: all 23 lessons now 44 to 48 minutes (`db/english/spoken/extra/`), and the old lessons repaired
- [x] **X-03** Independent check of all spoken lessons

- [x] **X-04** 28 Dec 2026: more questions in every game. Rounds of 12 to 20 questions; 230 verbs, 40 chains (148 steps), 21 stories (`verbs.more.js`, `chains.more.js`, `stories.more.js`)
- [x] **X-05** 28 Dec 2026: longer lesson practice that grows. 20 of the lesson's own questions + 2 for every earlier lesson finished (up to 40); a chapter test of 30 + 3 for every earlier chapter studied (up to 60); a short practice of 10. 2,936 new questions made from the lessons' own sentences (`derive.logic.js`, exceptions in `db/english/derived.js`)
- [x] **B8-02** 28 Dec 2026: `/english/reading`, 10 original passages (156 to 253 words) with 60 questions, timed by the server (`db/english/reading.js`). First tries within the time feed the Reading skill on the readiness page
- [x] **B8-03** 28 Dec 2026: voice (L4-01), three new lessons: was laughed at, was made to / seen to / allowed to, passive back to active
- [x] **B8-04** 28 Dec 2026: narration (L4-02), two new lessons: indirect back to direct, mixed speech
- [x] **B8-05** 28 Dec 2026: transformation (L4-03), two new lessons: as soon as / no sooner … than / hardly … when, and lest / so that … not / for fear of
- [x] **B8-06** 28 Dec 2026: person and number (L0-09-p04), before Agreement
- [x] **B8-07** 28 Dec 2026: determiners (L1-04-p06): one-slot rule, which noun follows, all / both / half
- [x] **B8-08** 28 Dec 2026: today's words (`/vocabulary?tab=today`): 5 new words at a time with the due ones, 91 one-word substitutions and 45 idioms added to the bank, written recall after two right answers
- [x] **B8-09** 28 Dec 2026: Miscellaneous Main chapter (L6-16), 5 lessons: paper and time plan, 200-word report, long précis, two translations, written grammar and usage. A student whose exam is Miscellaneous now gets it on the exam route instead of L6-14. The two full 150-mark papers were built in B5-04
- [x] **X-06** 28 Dec 2026: reading page with colour and a photo on every story, 20 more stories (30 in all, 180 questions), and the grammar of each story: what is studied before the start, the sentences marked and explained after it (`reading.more.js`, `reading.grammar.js`, `reading.pictures.json`)
- [x] **X-07** 28 Dec 2026: right answers in other words are marked right (wrong = incorrect, big = large, time phrase at either end), from a hand-made list with conditions, no AI (`services/english/synonyms.js`). Add a row there when a student meets a new pair.

### Work log
- **27 Dec 2026, B1-01 done.** Every quiz now has its own option order, stored as a seed in the signed quiz token, so showing and marking always agree. "Build" words are shuffled, and three-part "find the error" sentences are split so the wrong part moves. The right MCQ option was B 70% of the time; it is now about 33% each. Code: `grading.js` (`arrange`), `quiz.service.js`. Tests: backend 79/79, frontend 36/36, content check clean.

- **27 Dec 2026, B1-02 done.** L6-14 now teaches the 2024 Clerkship scheme: report, précis **and translation**, 1 hour shared with Bengali. Both mocks have a translation passage. L6-15 mocks follow the 2025 and 2026 police papers (report or précis 10, translation 20, prepositions 5, sentences 10, corrections 5), with model reports of 170 to 185 words. L6-07 and L6-02 no longer say that applications and paragraphs are "almost certain" questions. L6-04 précis timing corrected.
- **27 Dec 2026, B1-06 done.** "11 p.m. and" is no longer marked as a missing capital.

- **27 Dec 2026, B1-03 done.** The confirmed content errors are fixed, plus the faults an independent reviewer and the explanation writers found later. "Wrong use" headings now say plainly that the form is wrong.
- **27 Dec 2026, B1-04 done.** More correct answers added to about 115 typed questions. Only 24 of the 98 chapters were sampled for this, so some correct answers are still missing elsewhere. B1-05 covers those.
- **27 Dec 2026, B1-05 done.** A typed answer that is close but not on the list now shows "this may also be right" with our answer. It does not count as a mistake or change mastery. On 1,486 sentences known to be wrong, 33 are let through: 10 as "may be right", 23 marked right (most differ only in capitals or punctuation, which the marking already forgave). Code: `loose.js`, `grading.js`, `quiz.service.js`, `attempt.service.js`.
- **27 Dec 2026, B1-07, 08, 09 done.** About 2,050 short explanations in Levels 0 to 2 rewritten to say why, nearly all with an example. A sample of 81 was read, not every one. **Still short:** about 2,900 in Levels 3 to 6 (not part of Batch 1).
- **27 Dec 2026, B1-10 done.** `english:check` now rejects Level 0 to 2 explanations under 8 words or ending in "এই নিয়ম". Tests pick options by their text, not their position.
- **27 Dec 2026, B1-11 done.** Backend 83/83, frontend English tests 37/37, content check valid, production build works. **Not checked in a real browser.**

- **27 Dec 2026, Batch 2 built.** The old engine let 8 right answers in 8 minutes reach the top level; now one day's work can never be Strong or Mastered. Code: `revision.logic.js`, new `memory.service.js`, `quiz.service.js`, `progress.service.js`, `scripts/rebuildEnglishMemory.js`. Checked with simulated students (steady, forgetful, cramming, daily, options only, long break) and in a real browser on phone and desktop sizes.
- **27 Dec 2026, choices made in Batch 2.** (1) A "gap" is the time between scheduled reviews, so extra daily practice does not stop a topic from becoming Mastered. (2) After a mistake, a topic needs a new long gap before it is Strong or Mastered again. (3) A well-known topic answered wrong falls back to a 3-day step, not to the start. (4) "Needs" is listed per chapter, not per concept. (5) Lesson recall uses the existing quiz API with `recall: true`, not a new address.

- **27 Dec 2026, Batch 3 built.** Checker measured once on 30 new reports it had never seen (`npm run english:report-eval`, "unseen"): structure faults 24 of 26 (92%), grammar mistakes 76 of 161 (47%), false alarms 2 of 78 (3%). Those two false alarms were then fixed; nothing else was tuned on that set. The other sets score 66 to 92% only because the rules were written while looking at them. No false alarm on 1,675 accepted answers; one on 7,168 course sentences.
- **27 Dec 2026, Batch 3 tests.** English backend 106/106 and content check valid. Whole frontend 463 of 466: the 3 failures are outside English and also happen without Batch 3 (`patterns`, `structuredText` looks for an old folder name, `pyqPracticeFlow` fails when the local `.env` sets a development user).

- **27 Dec 2026, X-01.** A student-visible wrong pair ("driving" given as "parking") led to a full read of 7,902 pairs: about 100 corrections. A second read with 40 wrong pairs hidden in it found all 40. Readers were AI, not a human teacher.
- **27 Dec 2026, X-02 and X-03.** "When to use" notes in 16 spoken lessons had been made by a script and were often wrong; all are now written by hand and the script is removed. Second check: 45 of 46 quietly changed words were found, plus about 10 small real faults, now fixed. Lesson minutes are calculated from the content, not typed in. **Do not run `db/english/spoken/_generate.py`:** it would overwrite the repaired lessons.
- **27 Dec 2026, Batch 4 built.** The exam route is chosen by hand because 88 of the 98 chapters carry an exam topic. Chosen minutes and skipped parts are kept in the browser, not on the account.

- **27 Dec 2026, Batch 5 built.** Readers found all 30 quietly changed words, plus about 15 small real faults, now fixed. In the 40 student-style answers, 292 of 298 correct points were recognised at first and all 298 after more accepted words were added, so 298 is not an independent figure. Seven kinds of false language alarm were removed; mistakes found on the unseen reports stay at 47%. The app shows what is present and what is missing, never an exam mark. Paper patterns follow past papers and may change.

- **28 Dec 2026, Batch 6 built.** One shared screen and the existing marking (`games.logic.js`, `games.service.js`, `EnglishGamesPage.jsx`). Questions come from earlier mistakes first, then weak or due topics of studied lessons. No game answer that counts is multiple choice; the rule question after a repair is, but it is not counted. Readers found 16 of 17 quietly changed words, so a small fault may remain; the few real ones they found are fixed.
- **28 Dec 2026, 15 more stories.** 120 new gaps at the owner's request. One reader solved all gaps without seeing the answers, which added missed right answers; another found 9 of 10 planted errors. A story now comes back only after all the others have been played.
- **28 Dec 2026, Batch 7 built.** No number appears with too little evidence, and no overall estimate until every part of the chosen exam's paper has been tested. Only the first answer to a question counts, and only reports written before seeing the model, within the time and word limit. Readers found all 13 errors planted in the new verbs and chains.

- **28 Dec 2026, X-05.** The owner asked for more than 13 questions a lesson, growing with earlier lessons. All 3,167 made questions were read by AI readers with 28 planted errors: all 28 found. 193 right/wrong rows are not used because the "wrong" sentence can be right without its lesson; 447 questions got other accepted answers. Eleven lesson rows whose Bengali and English did not match exactly were corrected. The 22 lessons that mix several skills keep only their written questions.
- **28 Dec 2026, B8-02.** A blind solver agreed with the key on all 60 questions; a second reader found all 10 planted errors and four awkward Bengali phrases, now fixed. The readers were AI, not a human teacher. The passages are shorter than the longest exam passages; longer ones can be added at the end of the file.
- **28 Dec 2026, B8-03 and B8-04.** Five lessons with 146 questions (90 written, 56 made from their sentences), added after the last lesson of each chapter so old progress is untouched. A blind solver matched the key on every choice question and its typed answers added other accepted ones; a second reader found all 11 planted errors and nine real faults, now fixed. The readers were AI, not a human teacher. Marking also fixed: a full stop left out before a closing quotation mark no longer makes a typed answer wrong.
- **28 Dec 2026, X-06.** Asked for by the owner. A blind solver matched the key on all 120 new questions; two readers found all 14 planted errors and several real slips in the stories, now fixed. Photos are from Wikimedia Commons under free licences, with credit; none are AI-made. Small copies are kept in `frontend/public/reading/`, because Wikimedia refuses many photos at once.
- **28 Dec 2026, B8-05.** 49 questions. The blind solver agreed with every choice question; the reader found 5 of 6 planted errors and one rule stated too strictly, now fixed. All readers were AI, not a human teacher.
- **28 Dec 2026, X-07.** Asked for by the owner. Every swap the list allows in our own sentences (about 1,460) was listed, grouped by word pair and looked over; pairs that failed got conditions. None of the 2,553 known wrong sentences is newly accepted because of the list.
- **28 Dec 2026, B8-06 and B8-07.** 72 questions (40 written, 32 from the lessons' sentences). The blind solver matched the key on all 71 it was given (one was added after); the reader found all 6 planted errors and several loose rules, now fixed. All readers were AI, not a human teacher. Next: vocabulary links into daily recall.
- **28 Dec 2026, B8-08.** Before this, only words marked "learned" by hand ever came back. New words now come by themselves up to the daily target, and words missed in free practice come due too. A word that shares a synonym with the asked word is never offered as a wrong option. The blind solver matched the key on all 272 questions; the reader found all 7 planted errors and one real wrong meaning, now fixed with 18 smaller suggestions looked at (the fixes were not read a second time). The readers were AI; the Bengali still shows as awaiting review. No manual seeding: the server loads the bank into its own database every time it starts (`src/db/bootstrap.js`). Next: Miscellaneous Main chapter.
- **28 Dec 2026, B8-09.** 105 questions (66 written, 39 made from the lessons). The blind solver matched the key on 104; the other asks the marks and time of the paper, which cannot be known without the lesson. The reader found 6 of 7 planted errors and about 20 real faults (a report with facts not in its points, wrong advice on dengue mosquitoes, rules put too strictly), now fixed; the fixes were not read a second time. All readers were AI, not a human teacher.
- **28 Dec 2026, B6-10.** Plan followed: label each sentence once and make every question from the labels, so one checked label serves all six kinds; keep results as ordinary attempts with "right>chosen" tags, and work out weak parts, mix-ups, due dates and level from them, instead of a second tracker. The seven real exam questions on parts of speech in our papers (Clerkship 2023, WBCS 2022) ask for the job of a marked word, a gerund or participle, or a kind of noun; our papers for WBP, KP and SSC hold none, so level 3 follows the Clerkship form. Three of the seven are in the game, marked as real questions. Of the bank's 105 questions, 30 sentences were used again, now with every word labelled. A blind labeller agreed on 1,046 of 1,050 words and all 165 marked words; the other 4 are words where both answers are accepted. A reader found all 8 planted errors and about 30 real faults in wording, meaning or templates, now fixed; the fixes were not read a second time. Both checkers were AI. The / my / this count as determiner or adjective, number words as adjective or determiner, since school books differ. Sentence and word places are part of the question ids: add at the end, never change the words of an existing sentence
<!--LOG-->

---

## 1. The plan in brief

**Goal:** a student who starts from zero can write a translation, a report and a précis alone, on time. These three skills carry most of the marks in the Clerkship, Miscellaneous and Police SI papers.

**Approach:** repair and connect what exists. The course already has enough grammar lessons, so most of the work goes into recall and writing.

| Batch | What the student gets | Impact | Complexity |
|---|---|---|---|
| **1. Trust repair** | Correct exam information, fair quizzes, wrong rules fixed | Critical | Medium |
| **2. Memory engine** | Revision that reflects what they really remember | Critical | Medium |
| **3. Writing, part 1** | Report path from week one, and whole-passage translation, both with checking | Critical | Large |
| **4. Daily plan** | One button: "today's study", built from their own weak points | High | Medium |
| **5. Writing, part 2** | Independent timed reports, précis, full mock papers | Critical | Large |
| **6. Learning games** | Four games, each training one exam skill | High | Medium |
| **7. Diagnosis and readiness** | Why they struggle; how ready they are, skill by skill | High | Medium |
| **8. Content gaps** | Missing rules, more vocabulary, exam-length passages | Medium | Large, in small sets |

Each batch is built, tested and reported separately, then stops for your review.

**Why translation comes early:** in the 2019 Clerkship papers and the latest police papers it carried 20 of 50 marks, more than any other single task.

**Recommendation:** approve Batch 1 now. It corrects wrong information that students can see today, and every later batch relies on its scores.

---

## 2. Principles

| Principle | Basis | What it means here |
|---|---|---|
| Recall beats re-reading | [Dunlosky et al.](https://www.aft.org/ae/fall2013/dunlosky) rate practice testing and spaced practice highest of ten study methods | Short recall every day; no "read again" as the main advice |
| Longer gaps suit distant exams | [Cepeda et al., 2008](https://pubmed.ncbi.nlm.nih.gov/19076480/): the best gap grows with the time until the test | 1, 3, 7, 15 and 30 days, stretched or shortened by results |
| Grammar lessons alone do not improve writing | [Graham and Perin, 2007](https://typeset.io/pdf/a-meta-analysis-of-writing-instruction-for-adolescent-55m4vy9ytc.pdf): sentence combining +0.50, separate grammar teaching −0.32 | Writing runs **beside** grammar from the start |
| Games help when tied to a learning goal | [Meta-analyses](https://scholarworks.gsu.edu/alesl_facpub/2) of language games report medium to large gains | Every game must train a named concept and feed the memory engine |

*Caution: the writing study covers school students in general, not Bengali-medium learners of English. We should measure our own results too.*

**Rules for every batch**
- Prepared answers and rules check the work first. AI runs only when the student asks.
- Nothing is locked.
- Existing progress is never deleted.
- Lesson text never mentions sources, and no practice item is called a PYQ unless its paper is on record.

---

## 3. Batch 1: Trust repair

### Work
1. **Correct L6-14** to the 2024 scheme: three tasks, and about 30 minutes for English. Add translation to both mock papers, using the 15 / 15 / 20 split of the 2019 papers.
   Also bring the **L6-15** police mocks in line with the 2025 and 2026 papers, and remove the "almost certain" claims in **L6-07** and **L6-02**.
2. **Shuffle options** for MCQs and fill-in items on the server, and shuffle the "build a sentence" words.
3. **Rebalance "find the error" items**, whose parts cannot be shuffled, and add "No error" options where they suit the exam.
4. **Fix the confirmed content errors** in audit §6.
5. **Widen accepted answers** for the roughly 115 questions found so far.
6. **Add a third result, "not sure".** When a typed answer is close to an accepted one and no rule is broken, show both side by side and do not count it as wrong.
7. **Rewrite short explanations**, Levels 0–2 first. Each says what is wrong, why, and gives one correct example.
8. **Strengthen the content checker** so that uneven answer positions, very short explanations and unshuffled words fail the check.
9. Fix the false "p.m." error and the false test failure.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | The student is misinformed about the exam, rewarded for guessing, and told that correct English is wrong |
| Why necessary | Every score, weak topic and recommendation depends on fair marking |
| How it improves learning | Wrong answers start to teach, and right answers start to mean something |
| How we measure it | "Always choose B" scores near chance; no known correct answer is rejected |
| Improve or build new? | Improve only |

### Done when
- [ ] Always choosing one position scores 28–39% on MCQs (most have three options)
- [ ] L6-14 matches the official 2024 scheme word for word on tasks, marks and time
- [ ] Every error in audit §6 is fixed and re-checked by someone who did not write the fix
- [ ] All 115 rejected answers have been accepted, or rejected with a recorded reason
- [ ] No Level 0–2 explanation is a bare label
- [ ] All existing tests pass

**Also recommended:** a careful read of the 74 chapters not yet read, spread over later batches and starting with the exam chapters.

---

## 4. Batch 2: Memory engine

### Review schedule
| Step | When |
|---|---|
| 0 | At the end of the lesson: 3 quick recall questions, no hints |
| 1–5 | After 1, 3, 7, 15 and 30 days |
| Upkeep | Every 60 days |

- **Right on the due day:** move to the next gap. **Right but early:** the gap does not grow.
- **Wrong:** back to tomorrow, even if a second try in the same session is right.
- **Finishing a lesson starts the schedule,** with or without the quiz.

### Six memory states
These are worked out from answers, never from lesson completion. The first matching row, from the top, applies.

| State | Bengali label | Rule |
|---|---|---|
| Not learned | এখনো শেখা হয়নি | No answers yet |
| Weak memory | দুর্বল | Last answer wrong, or under 60% in recent answers |
| Needs revision | ঝালিয়ে নাও | The review date has passed |
| Mastered | আয়ত্ত | Right on 5 different days, one after a gap of 30+ days, at least 2 of them **written without options** |
| Strong memory | মনে আছে | Right on 3 different days, one after a gap of 7+ days, at least 1 written |
| Learning | শিখছি | Everything else |

### Connecting old and new topics
- Give each concept a **family**, so am/is/are in Levels 0, 1 and 3 counts as one skill.
- Give each concept a **needs** list. Present Indefinite, for example, needs Subject, Pronoun, Verb, Person and Number, and Agreement.
- Each lesson quiz becomes **about 70% new topic and 30% earlier topics**, choosing the weakest ones it needs.
- Correct sentences in free writing and paragraphs now **raise** memory strength. Today they count only when wrong.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | "I understood it that day, but forgot it in the exam" |
| Why necessary | Today 8 right answers in 8 minutes count as top level |
| How it improves learning | Old rules are recalled just before they fade, inside new topics |
| How we measure it | Percentage right on the **first** answer after 7+ and 30+ days, without hints |
| Improve or build new? | Improve the existing engine; no second one |

### Done when
- [x] No concept can be Strong or Mastered from one day's work
- [x] A concept answered wrong today is always due tomorrow
- [x] Lesson quizzes contain earlier-topic questions once the student has studied some
- [ ] Existing students' memory is recalculated from their saved attempts, after a backup, with lesson progress unchanged

---

## 5. Batches 3 and 5: Writing Mastery

Batch 3 builds report Stages 1–5 and whole-passage translation. Batch 5 adds Stages 6–7, précis and full mock papers.

### Report path

A separate path, **"লেখার পথ"**, running beside the grammar levels. A student in Level 0 starts Stage 1 in the first week.

| Stage | Start beside | The student writes | Help given | How it is checked |
|---|---|---|---|---|
| 1 Sentences | Level 0 | 3–5 simple sentences about a situation | Words, pattern | Accepted answers |
| 2 Joined sentences | Level 1 | Two sentences into one (and, because, when, who) | Choice of connector, then none | Accepted answers |
| 3 Paragraph | Level 2 | 5–8 sentences, about 60 words | Topic sentence, guiding questions | Checklist and model |
| 4 Report structure | Level 2–3 | Headline, dateline and lead from given facts | Labelled sample reports | Structure checks |
| 5 Guided report | Level 3–4 | A full report, growing from 100 to 200 words | Reduced in four steps | Full check |
| 6 Independent report | Any time | A full report, timed, **before** seeing a model | Points only, as in the exam | Full check |
| 7 Improvement | After every report | A second, corrected version | Comments on the student's own mistakes | First and second drafts compared |

**How help is reduced in Stage 5**
1. Points, keywords, sentence starters, 5W1H questions and outline
2. Points, keywords and outline
3. Points and outline
4. Points only

A student moves to less help after two good reports, and can ask for more help at any time.

### Topics and models
Start with **24 report tasks**: 8 guided and 16 independent. They cover accidents, floods, fires, blood donation, pollution, cybercrime, school events, awareness campaigns, public events, theft and rescue. At least a third will be **official reports**, which have no complete model today. Every task has a checked model answer and a list of required points.

### Feedback
| Checked every time, free | Checked with AI, only on request | Judged by the student against the model |
|---|---|---|
| Headline, dateline, lead | Grammar beyond the basic rules | Clarity |
| Every given point used | Word choice | Order of ideas |
| 5W1H covered | Awkward sentences | Formal tone |
| Word limit and time | | |
| Past tense kept throughout | | |
| "In my opinion" and similar phrases | | |
| Common grammar and spelling mistakes | | |

- The student sees **where** the mistake is, **why** it is wrong and a hint **before** the correction. The report is not rewritten for them.
- Each mistake links to its lesson. Three similar mistakes add that rule to the next day's plan.
- The result is a simple table by skill, labelled **"practice estimate, not exam marks"**.

**An honest limit:** without AI, the present checker found only 4 of 17 mistakes in a weak student's report. New rules will help, especially for tense, uncountable nouns and was/were, but they will not catch everything. The screen must say so, and must never call a report "correct" just because no mistake was found.

### Translation and précis
Both use the same writing screen.
- **Translation (Batch 3):** the existing 36 paragraphs get a "translate the whole passage at once" mode. Add 10 exam-length passages of about 100 words. The student sees sentence-by-sentence comparison, with accepted variants.
- **Précis (Batch 5):** 12 passages, growing from about 100 to 280 words. Checks: one-third length, title, single paragraph, key ideas present, copied sentences flagged.
- **Mock papers (Batch 5):** separate papers for Clerkship, Miscellaneous and Police SI, with each exam's own tasks, marks and time.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | The student reads about reports but never writes one |
| Why necessary | Four of the five written papers studied list a report; in the fifth (WBCS) it is an alternative to a letter |
| How it improves learning | Small daily writing, less help over time, and a second draft after each report |
| How we measure it | Points covered, mistakes per 100 words, minutes taken, and first draft vs second |
| Improve or build new? | Reuse the Sentence Builder, its history and the notebook; build the task library, checks and draft saving |

### Done when
- [x] A Level 0 student can start and finish a Stage 1 task
- [x] The model answer stays hidden until the student submits or chooses to give up
- [ ] On a test set of 30 sample reports with known faults: at least 90% of structure faults and 50% of planted grammar mistakes are found without AI, with under 5% false alarms. **Result: 92% structure, 47% grammar, 3% false alarms, so the grammar part is missed**
- [x] Drafts survive closing the browser and changing device

---

## 6. Batch 4: Daily plan and dashboard

One card at the top of the English home: **"আজকের পড়া"**. The student picks 15, 30 or 60 minutes. A 30-minute day looks like this:

| Block | Minutes | Source |
|---|---|---|
| Recall | 7 | Due and weak concepts |
| New lesson | 10 | Next lesson on the student's route |
| Vocabulary | 4 | Existing vocabulary module and word banks |
| Sentence game | 4 | Weakest skill |
| Writing | 5 | Current writing stage |

- Every item says **why** it is there, for example "গতকাল ভুল করেছিলে".
- Blocks can be skipped or done in any order. After a break, the plan stays short and starts with the most-forgotten topics. No penalty.
- **Exam route:** a student with a near exam date gets a short path through essential lessons. Low-value lessons stay available under "আরও শিখতে চাইলে".
- The sentence of the day will use only topics the student has studied.
- The streak will count any real practice, and will not show 0 in the morning.

The home page keeps its present design. The new card replaces the separate revision card, so the page does not get longer.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | "What should I study today?" |
| Why necessary | 412 lessons and five tools are too many choices for a beginner |
| How it improves learning | Recall and writing happen daily, not only when remembered |
| How we measure it | Days with recall **and** writing; share of due reviews done on time |
| Improve or build new? | Extend the existing "today" service; build the daily set |

### Done when
- [x] The plan is different for two students with different weak points
- [x] It never includes an unstudied topic without saying so
- [x] It works on a small phone without sideways scrolling

---

## 7. Batch 6: Learning games

All eight of your ideas were considered. Four are worth building, two are upgrades, and two should fold into other work.

| Your idea | Decision | Exam skill | Reason |
|---|---|---|---|
| A. Sentence Builder | **Upgrade** | Word order | "Order the words" exists; add longer sentences and unneeded extra words |
| B. Grammar Detective | **Build** | Correction of sentences | Find **and type** the repair, then name the rule. Include prepositions and word pairs, as in the police papers. |
| C. Bengali-to-English Challenge | **Upgrade** | Translation | Paragraph practice exists; add single-sentence rounds from weak topics |
| D. Memory Match | **Build, changed** | Verb forms, vocabulary | Matching is only recognition. Make it "see go, type went / gone". |
| E. Sentence Transformation | **Build** | Voice, narration, tense | One sentence through several changes, all typed |
| F. Complete the Story | **Build** | Tense, connectors | Typed gaps, then the student writes the last two sentences |
| G. Report Writing Puzzle | **Fold into** report Stage 4 | Report structure | It is the natural first step there |
| H. Vocabulary Adventure | **Fold into** daily vocabulary | Vocabulary | Use themes (hospital, office, travel) from L5-01; skip a separate game world |

**Rules for every game:** a named learning goal, 3–5 minutes, mostly typed or built answers, difficulty taken from memory state, mistakes sent to the notebook. No points shop, lives or leaderboard.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | Practice is mostly choosing options, and becomes dull |
| Why necessary | Only 23% of current practice asks the student to produce English |
| How it improves learning | More typed recall in short, varied rounds |
| How we measure it | Later recall of concepts practised in games vs concepts that were not |
| Improve or build new? | One shared game screen using the existing questions and marking |

### Done when
- [x] Each game updates memory for the correct concept
- [x] Fewer than 1 in 4 game answers are multiple choice

---

## 8. Batch 7: Diagnosis and exam readiness

### Why is the student struggling?
| Pattern in the answers | Likely cause | What the plan does |
|---|---|---|
| Wrong from the first day, even with options | Rule not understood | Simpler explanation, 3 easy examples |
| Right at first, wrong after a gap | Forgotten | More frequent recall |
| Right when choosing, wrong when writing | Cannot apply it yet | Sentence building and translation |
| Right words, wrong letters | Spelling | Spelling list from their own mistakes |
| Right grammar, wrong word | Vocabulary | Word practice in sentences |
| Right alone, wrong inside a paragraph | Attention while writing | Self-check list and short edits |

A cause is shown only after enough evidence, at least 5 answers on 2 different days.

### Readiness, shown by skill
| Skill | Evidence used |
|---|---|
| Grammar | Finding **and** repairing mistakes, on unseen questions |
| Vocabulary | Typed recall after 7+ days |
| Memory | First answer right after 7+ and 30+ days |
| Translation | Unseen sentences and passages |
| Reading | Exam-length passages with a time limit |
| Sentence formation | Built or typed sentences |
| Report writing | Independent reports only, no help, within the time and word limit |
| **Overall** | Weighted by the tasks in the chosen exam's official paper |

- With too little evidence it says **"এখনো যথেষ্ট তথ্য নেই"** and shows what to do next, not a number.
- It is always labelled an **estimate**. Real exam results, if the student enters them, are shown separately.
- Overall readiness cannot be high while report writing or translation is untested.
- English results will also feed the site's main Revision and Mastery pages.

### Why it matters
| Question | Answer |
|---|---|
| Problem solved | Lesson completion looks like progress but proves nothing |
| Why necessary | The student needs to know what will cost marks |
| How it improves learning | Effort moves to the weakest skill with the most marks |
| How we measure it | Compare the estimate with the student's timed mock papers |
| Improve or build new? | Reuse attempts, writing history and concept states; build the calculation and one page |

### Done when
- [x] Completing every lesson without practice gives no readiness score
- [x] Every number can be opened to see the evidence behind it

---

## 9. Batch 8: Content gaps

In this order, a few chapters at a time:

1. **A Miscellaneous Main chapter,** with full 150-mark practice papers
2. **Exam-length reading passages** with timed questions
3. **Voice:** laughed at, was made to, passive to active
4. **Narration:** indirect to direct, mixed speech
5. **Transformation:** Hardly/Scarcely … when, lest
6. **Person and number:** one short lesson in Level 0 or 1, before Agreement
7. **Determiners:** one page bringing together what is already taught
8. **Vocabulary:** link the existing idiom, one-word and synonym banks into daily recall **before** writing new lists

**Not recommended:** new tense chapters, more MCQs, letter-writing expansion (WBCS only) or more Spoken English for these exams.

---

## 10. Database and API changes

Small additions to what exists.

| Area | Change |
|---|---|
| `english_concept_states` | Add: days answered right, written-answer results, longest gap recalled |
| `english_submissions` | Add: task, stage, draft or submitted, checklist result, time taken, link to earlier draft |
| `english_attempts` | Use the existing "daily" type; add "game" and "recall" |
| Paragraph progress | Move from the browser to the account, merging what is already saved |
| Concept map file | Add `family` and `needs` |
| New content files | Report tasks, précis passages, stories |

| New API | Purpose |
|---|---|
| `GET /english/daily` | Today's plan with reasons |
| `POST /english/recall` | End-of-lesson recall |
| `GET /english/writing/tasks`, `/tasks/:id` | Writing path; the model is hidden until submission |
| `PUT /english/writing/drafts/:id` | Save a draft |
| `POST /english/writing/submit` | Check a report, précis or translation |
| `POST /english/games/:type` | Start a game round |
| `GET /english/readiness` | Skills, evidence, estimate |

**Protecting existing data:** new fields are optional, nothing is renamed or removed, memory is recalculated from saved attempts after a backup, and each change can be reversed.

---

## 11. Screens

- Keep the present colours, cards and navigation.
- Home answers three questions first: what to do today, what was forgotten, what to write.
- Lesson page: keep all 12 steps, and add a short "try it" question after the rules and after the examples, so practice is not only at the bottom.
- Bengali first in Levels 0–2; large tap areas; no required typing in Bengali.
- Phone-specific changes must leave the desktop view unchanged.

---

## 12. Testing

| Check | How |
|---|---|
| Existing work is safe | All current tests pass before and after each batch |
| Marking is fair | Every accepted answer passes, known wrong answers fail, position bias is measured |
| Memory rules | Simulated students: steady, forgetful, guessing, returning after a long break |
| Writing checks | 30 sample reports with known mistakes, **written before the rules** so the test is honest |
| Content | A second reader checks each change without seeing the answer key |
| Screens | Small phone, tablet and desktop; light and dark |
| **Real learning** | You, or a few real students, use it for 2 weeks; compare recall after 7 days and mistakes per 100 words |

The last row matters most, because there is currently no student data showing whether the course works.

---

## 13. Decisions needed

| # | Decision | Recommendation |
|---|---|---|
| 1 | Start Batch 1? | **Yes** |
| 2 | Is this batch order right? | Yes. If you are preparing for Clerkship Part II now, swap Batches 4 and 5 so that précis and mock papers come before the daily plan. |
| 3 | Use AI for deeper report feedback? | Yes, only when the student presses a button. It needs a Gemini key from you. On the free plan, Google may use the submitted text, so students should not enter personal details. |
| 4 | Which exam comes first? | Clerkship Part II, then Miscellaneous Main and Police SI, since the tasks overlap |
| 5 | Read the remaining 74 chapters for errors? | Yes, gradually, starting with the exam chapters |
