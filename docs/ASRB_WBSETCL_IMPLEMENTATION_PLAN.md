# ASRB and WBSETCL: implementation plan

Date: 2026-12-28. **Status: approved by the owner on 2026-12-28 (WBSETCL first; ASRB Mains starts with 10 mocks). Batches 1, 2 and 3 are built; see the log at the end.** The facts behind this plan are in `ASRB_WBSETCL_EXAM_RESEARCH.md`.

Order of importance: authenticity → syllabus coverage → question quality → PYQ relevance → exam readiness → quantity.

## 1. Exam category structure

| Category | Exam | Stages |
|---|---|---|
| `ASRB` | `ASRB_T3_T4_IT` | Prelims (100 Q, 60 min, −0.25) and Mains IT (100 Q, 300 marks, 120 min, −1) |
| `WBSETCL` | `WBSETCL_OE` | One computer test (85 Q, 90 min, −0.33, part minimums) |

Both appear on `/exams` with the existing card design. Each exam page shows: overview, posts, official syllabus, pattern, subjects, chapters, real papers, mocks, model papers, important topics, roadmap and progress. Other ASRB groups or WBSETCL posts can be added later as further exams in the same category.

## 2. Subjects and chapters

| Subject | Chapters | New? |
|---|---|---|
| Quantitative Aptitude | Existing 15, plus geometry, trigonometry, charts, linear graphs; mensuration gains the missing solids | Extended |
| Reasoning | Existing 7, plus alphabet, classification, ranking, inequality, Venn, statement and conclusion, figures | Extended |
| English | Existing 18, plus sentence order | Extended |
| General Knowledge | Existing topics, plus Indian scientific research | Extended |
| Bengali language | Passage, spelling, synonyms, antonyms, idioms, karak, sandhi, word classes, sentence order, literature | **New** |
| MS Office and computer | Word, Excel, PowerPoint, computer basics | **New** |
| General Agriculture | The 7 official units | **New** |
| Information Technology | The 10 official units | **New** |

Subjects show only under the exams that need them, so SSC and WBPSC students see no change.

## 3. Labels

| Label the student sees | Stored as | Rule |
|---|---|---|
| Verified previous-year question | `OFFICIAL_VERIFIED` | Only from an official paper, with link, year, shift and question number, compared with the page |
| Official model question | `OFFICIAL_MODEL` (new value) | Only from a paper issued by the recruiting body; none found so far |
| PYQ-inspired practice | `ADAPTED_PYQ` | Written on the pattern of a named real question |
| New practice question | `ORIGINAL_PRACTICE` | Everything else we write |

- A real question keeps the name of its own exam. A question from the WBSETCL Assistant Engineer (IT & CS) paper shown to an ASRB student says "WBSETCL AE (IT & CS) 2023", never "ASRB PYQ".
- Officially cancelled questions are not published. Questions whose official answer looks doubtful are held back.

## 4. Reusing existing questions

1. One question, many exams: add the new exam to the question's existing list of target exams. No copies.
2. Tag by chapter, using the verified topic lists. Never tag a whole subject.
3. Leave out Bengali-only questions and other exams' chapters when tagging. Leave out very hard items and out-of-date current affairs when a mock is built.
4. Existing real questions keep their original exam name. They can be offered as practice for the new exams, but they do not count as that exam's PYQs.
5. Topic mastery is shared, so earlier progress counts. Readiness is worked out separately for each exam from its own weights and mocks.

## 5. Coverage and questions needed

How "required new" is worked out:

- Target: 25 mocks per exam with no question repeated between mocks.
- New subjects get 20% extra, to allow for rejected questions and later replacement.
- Extended subjects: 25 per missing ASRB Quant item, 40 per missing WBSETCL Reasoning topic, 40 for sentence order, and 50 for scientific research.
- "Existing relevant" is the number tagged in Batch 1 on the local database. Real papers of other exams and questions written only in Bengali are left out, because both exams are set in English.
- "Missing topics" means topics with fewer than 20 published questions.

### WBSETCL Office Executive

| Subject | Existing relevant | Usable real questions, 2023 OE papers | Missing topics | Mock need (25) | Required new | Coverage | Priority |
|---|---:|---:|---|---:|---:|---:|---|
| Bengali | 0 | 19 | All | 250 | 300 | 0% | 1 |
| MS Office | about 34 | 33 | Word, Excel, PowerPoint | 500 | 600 | about 10% | 1 |
| Reasoning | 2,105 | 71 | 7 topics | 375 | 280 | 59% | 2 |
| English | 3,442 | 20 | Sentence order | 250 | 40 | 90% | 3 |
| Arithmetic | 7,145 | 20 | None | 500 | 0 | 100% | 3 |
| GK | 4,481 | 20 | None; keep current affairs fresh | 250 | 0 | 100% | 4 |
| **Total** | | **183** | | **2,125** | **1,220** | **about 59%** | |

A further 117 usable questions on shared subjects (aptitude, English, Bengali) come from three other official WBSETCL 2023 papers: AE Electrical, AE IT & CS and Technician Grade III. They keep their own paper's name.

### ASRB T-3 / T-4, Information Technology

| Subject | Existing relevant | Official ASRB PYQs | Missing topics | Mock need (25) | Required new | Coverage | Priority |
|---|---:|---:|---|---:|---:|---:|---|
| General Agriculture | about 86, scattered | 0 | All 7 units | 625 | 750 | 0% | 1 |
| Quantitative Aptitude | 6,425 | 0 | 21 of 36 items | 625 | 525 | about 42% | 2 |
| General English | 3,442 | 0 | None | 625 | 0 | 100% | 4 |
| GK | 3,867 | 0 | Scientific research | 625 | 50 | about 89% | 4 |
| **Prelims total** | | **0** | | **2,500** | **1,325** | **about 58%** | |
| **IT (Mains)** | about 7 | 0 (36 related questions in the WBSETCL paper, before leaving out doubtful ones) | All 10 units | 2,500 | 3,000 | 0% | 1 |

**Altogether about 5,545 new questions, of which 3,000 are IT.** This is the largest cost in the plan. That is why Mains mocks are built in steps (section 7).

## 6. How new questions are made and checked

1. Write in small sets by chapter, from the official syllabus. For Agriculture, use ICAR and government sources. For IT and MS Office, use the makers' own documentation and standard references.
2. Give each question one correct answer, an explanation, Bengali support, and step-by-step working for maths. Technical terms stay in English.
3. A second checker solves every question without seeing the answer. Any disagreement is settled from a source, or the question is dropped.
4. Maths answers are also worked out by code. Programming output questions are run.
5. Duplicate check against the whole bank and within the set.
6. MS Office questions name the version when the answer depends on it.
7. Laws, office-holders and institutions carry a "checked on" date.

## 7. Mocks

| | WBSETCL | ASRB Prelims | ASRB Mains IT |
|---|---|---|---|
| Questions / marks | 85 / 85 | 100 / 100 | 100 / 300 |
| Time | 90 min | 60 min | 120 min |
| Sections | Bengali 10, English 10, Arithmetic 20, Reasoning 15, GK 10, MS Office 20 | 25 each: GK, English, Quant, Agriculture | 10 units, 10 questions each |
| Marking | +1 / −0.33 | +1 / −0.25 | +3 / −1 |
| Pass line shown | Category minimum, Bengali 4, MS Office 8 | Category minimum | Category minimum |
| Levels | 5 foundation, 15 exam, 5 advanced | 5 foundation, 15 exam, 5 advanced | First 10, then 20, then 25, in the same proportions |

- WBSETCL topic mix follows the 2023 papers, scaled to 2026. For example, 15 Reasoning questions give about 2 seating, 1–2 each of series, analogy and alphabet, and the rest rotate.
- Equal shares for the 10 IT units are **our assumption**, because the official syllabus gives no weights. The mock page will say so.
- A mock is published only when every question in it has passed the checks. If there is enough good content for only 12 mocks, 12 are shown.
- Test language: English by default, as in the real exam, with a switch to Bengali help in practice and review.

## 8. Model papers

- `/model-papers` gets an exam picker: WBPSC Clerkship, WBSETCL, ASRB. The 15 Clerkship papers and students' results stay as they are.
- The two official 2023 WBSETCL papers are offered as **real papers in the 2023 pattern** (100 questions, no negative marking). A note explains that 2026 is different, that some questions were cancelled or held back, and links to the official PDF.
- Papers we make are labelled "Platform model paper". Start with 5 for WBSETCL and 5 for ASRB Prelims, using questions kept apart from the mocks. These need about 425 and 500 more questions: existing strong topics supply most of them, and Bengali, MS Office and Agriculture need about 50, 100 and 125 beyond the table above, or fewer papers at first.
- Exam mode hides all answers. Review mode shows answers, steps, shortcuts, difficulty and source. Neither exam has a written descriptive paper, so no model essays are needed.

## 9. Database and API changes

| Change | Where |
|---|---|
| Two category codes, and the ASRB Mains stage | `src/models/constants.js`, `db/seed/catalog.js`, `db/seed/exams.js` |
| New subjects and topics | `db/seed/catalog.js`, `db/seed/topic-summaries/` |
| One shared category-to-stage list, replacing the copies in scripts | `scripts/addCategoryTargets.js`, `generateAndSeed.js`, `seedGkFacts.js`, `seedHardBanks.js`, `seedProfitLossHard.js`, `db/seed/topic-summaries/index.js` |
| Topic-by-topic tagging rules for the new exams | `src/db/bootstrap.js` and the tagging script |
| `OFFICIAL_MODEL` source type; the two official sites added to the trusted hosts | `src/models/Question.js`, `questionProvenance.js`, `examStyleJson.js` |
| Import that skips cancelled questions | `src/services/importers/examStyleJson.js` |
| Model papers for many exams, marks by exam, part minimums | `src/services/modelPapers.service.js`, `db/model_papers/`, `scripts/buildModelPapers.js` |
| Target exam, today's plan, syllabus map and starting test know the new exams | `targetExam.service.js`, `today.service.js`, `syllabusMap.service.js`, `diagnostic.logic.js` |

All changes add to what exists. No student record is changed or deleted, and no question is copied. Content loads when the server starts, as it does today.

## 10. Frontend changes

- New exam cards and category routes (`lib/routes.js`, `CategorySelect.jsx`, `HomePage.jsx`).
- Exam picker on `ModelPapersPage.jsx`.
- Result page: part-wise marks, minimum reached or not, accuracy, time per question, weak topics.
- Roadmap page on the existing study plan pattern: what to study first, weak topics, revision due, when to take a mock.
- Clear source labels on every question.
- Phone and desktop checked; existing exam pages must look the same as before.

## 11. Roadmap for the student

1. **Both exams together:** percentage, ratio, profit and loss, interest, work, speed, English vocabulary and grammar, Indian history, polity, science.
2. **WBSETCL first block:** MS Office shortcuts and ribbon tabs, Bengali idioms and spelling, seating, series.
3. **ASRB Prelims block:** Agriculture units 1–3 and 5–7, then geometry, trigonometry and charts.
4. **ASRB Mains block:** start early and keep a little every day, because Mains decides the job. Order: programming → DBMS → networking → OS → software engineering → web → database administration → servers → mobile → AI.
5. One foundation mock after the first block, then exam-level mocks weekly, and advanced mocks only when exam-level scores are steady.

## 12. Batches

Each batch ends with tests, a report and a stop for review.

| Batch | Work | Result |
|---|---|---|
| 1 | Categories, exam pages, shared category list, topic-wise tagging of existing questions | Both exams open, with honest question counts |
| 2 | The 2023 WBSETCL real papers, every question compared with the page | Up to 183 real OE questions, two real papers |
| 3 | MS Office and Bengali question sets; model paper system for many exams | First 5 WBSETCL mocks |
| 4 | General Agriculture; geometry, trigonometry, charts | First 5 ASRB Prelims mocks |
| 5 | IT units 5, 3, 2, 1 | IT chapter practice |
| 6 | IT units 4, 6–10 | First Mains mocks |
| 7 | Missing Reasoning topics; WBSETCL and ASRB Prelims mocks up to 25 | Full mock sets |
| 8 | Mains mocks up to 20–25, roadmap, readiness, model papers | Complete |

Batches 3 and 4 can change places if ASRB announces its Prelims date first. IT practice should not wait for the later batches if Mains preparation starts now.

## 13. Testing

- **Backend:** new categories, tagging rules, no cross-exam leaks, import of cancelled questions, marking (+1/−0.33, +1/−0.25, +3/−1), part minimums, old Clerkship papers unchanged.
- **Content:** answer solved twice, duplicates, source link present, no practice question labelled as a PYQ, every mock matches its section counts.
- **Frontend:** exam picker, exam mode hides answers, review mode shows them, phone and desktop, old exams unchanged.
- **Live site:** after each deployment, compare the question counts with the local ones.

## 14. Log

- **Batch 1, 2026-12-28 (built and tested).** Both exams are on `/exams` and the home page with their official patterns. Existing questions were tagged on the local database: WBSETCL 17,173, ASRB 13,734; no real papers of other exams and no Bengali-only questions. The category list now lives in one file, `db/seed/targets.js`. Tagging runs by itself when the server starts.
- **Change from sections 2 and 9:** a new subject or chapter joins the catalogue only in the batch that brings its questions. Adding empty ones now would have put empty chapters in every student's Learn and progress lists. Until then the exam page shows the full official pattern and says which subjects are still being prepared. The `OFFICIAL_MODEL` label also waits until an official model paper exists.
- **Batch 2, 2026-12-28 (built).** Both shifts of the official 2023 Office Executive paper are on `/mocks` as full 100-question papers, with the printed pictures, our own Bengali explanations and, for the parts printed in English, our own Bengali translation. 126 of the questions are also in the question bank as real questions (63 per shift: Reasoning 71, General Studies 18, Quantitative Aptitude 19, English 18). `ensureOfficialPapers()` loads the papers when the server starts.
- **How Batch 2 was checked:** all 196 usable answers match the options marked in the official PDFs; two readers compared the picture-only questions with the page and found all 16 planted errors and no real one; 188 questions were solved without the key, and 186 agreed. The other two were already marked as doubtful.
- **Kept out of the bank (still in the full papers):** 8 picture questions, 4 cancelled questions, 5 with a doubtful key, 1 with impossible data, 2 on bank head offices that changed after the 2025 merger, 2 on paragraph order (no chapter yet). 19 Bengali and 33 MS Office questions wait for their chapters in Batch 3. In the full papers the cancelled and doubtful questions carry no marks, so Shift 1 is out of 97 and Shift 2 out of 94.
- **Batch 3, 2026-12-28 (built).** Two new WBSETCL subjects with their own chapters: Bengali (10 chapters, 405 questions) and MS Office (Word 149, Excel 160, PowerPoint 130, computer basics 120). All 964 are our own practice questions. Each of the 14 chapters has a concept sheet. 52 more real questions from the 2023 papers joined the bank, so it now holds 178. The Reasoning chapters alphabet test, classification and ranking (535 questions) are also stored as files, because the live server never runs generators.
- **Model papers:** the model paper system now works for many exams (`--exam` in `scripts/buildModelPapers.js`, exam picker on `/model-papers`). Five WBSETCL papers: two easy, two at exam level, one hard; 85 questions, 90 minutes, +1/−0.33, 425 different questions and no real exam question. The result page shows whether the minimum marks were reached (Bengali 4, MS Office 8).
- **Same papers on every server:** generated questions can have other codes on another database. The papers' 215 generated questions are therefore shipped in `db/model_papers/wbsetcl_oe.questions.json` and matched by their text when the server starts (`scripts/seedModelPaperQuestions.js`).
- **How Batch 3 was checked:** the 964 new questions were solved without the key; one difference was found and corrected. Readers of the explanations and concept sheets found all 18 planted errors and also some real ones, which were corrected. All five papers were read in full.
- **Who sees Bengali and MS Office:** their chapters are in the progress lists only for students whose target exam is a WBSETCL one, or who have answered there.
- **Batch 4, 2026-12-29 (built).** General Agriculture is a new ASRB subject: 7 chapters, 754 questions (crops 220, livestock 90, poultry and fish 100, machinery and marketing 110, ICAR and extension 100, laws 85, world centres 49), each chapter with a concept sheet. Mathematics gets geometry (150), trigonometry (130) and charts (110) with lessons, patterns and sheets, plus 110 more mensuration and 45 more algebra questions. 57 new Geography questions in both languages are for every student. All 1,356 are our own practice questions; no official ASRB paper was found, so nothing is marked as a real exam question.
- **Charts:** a question can hold its numbers in a chart block and the site draws the bar, pie, histogram or frequency polygon from them (`ExamChart.jsx`), so the picture always agrees with the question.
- **ASRB Prelims papers:** five on `/model-papers?exam=ASRB_T3_T4_IT` (two easy, two at exam level, one hard); 100 questions, 60 minutes, +1/−0.25, 25 per section, 500 different questions. The syllabus gives no marks per chapter, so the split inside each section is our own choice, and the page says so.
- **Who sees the new chapters:** agriculture, geometry, trigonometry and charts are in the lists only for students whose target exam is the ASRB one, or who have answered there. Agriculture opens from the exam page, not from Learn Basics.
- **How Batch 4 was checked:** the new questions were solved without the key, and the differences were settled one by one. Readers of the explanations and sheets found all planted errors and also some real ones, which were corrected. Six questions with disputed or repeated facts were dropped. All five papers were read in full.
- **For later:** few of the older Geography questions exist in both languages, so more are needed before the ASRB papers can grow to 25.
- **Batch 5, 2026-12-29 (pushed).** Information Technology is a new ASRB subject for the Mains paper: 4 chapters, 1,198 questions (operating systems 300, computer networks 298, DBMS 300, data structures and programming 300), each with a concept sheet. All are our own practice questions; no official ASRB paper was found, so nothing is marked as a real exam question. The other six units (4, 6-10) come in Batch 6, and the exam page says so.
- **Marking:** IT practice tests use the Mains rule, +3/−1. The Prelims subjects keep +1/−0.25.
- **Code inside questions:** a question set with `"code": true` may show program or SQL blocks; everything else in it is still plain text (`withCode` in `src/utils/plainText.js`).
- **Who sees IT:** its chapters are in the lists only for students whose target exam is the ASRB one, or who have answered there. It opens from the exam page.
- **How Batch 5 was checked:** 591 programs and queries (Python, C++, Java, SQL) were really run and their results compared with the answer key. PL/SQL could not be run here and was traced by hand. All questions were solved without the key and every difference was settled one by one. Readers found all 32 planted errors in the explanations and also some real ones, which were corrected. Two questions were dropped.
- **Batch 6, 2026-12-31 (pushed).** The other six IT units are ready: software engineering, web development, mobile app development, Linux and Windows server administration, database administration, and artificial intelligence; 300 questions each (1,800), each with a concept sheet. All 10 units of the Mains syllabus now have practice, 2,998 questions together. All are our own practice questions.
- **ASRB Mains papers:** ten on `/model-papers?exam=ASRB_T3_T4_IT_MAINS` (two easy, six at exam level, two hard); 100 questions, 300 marks, 120 minutes, +3/−1, no question used twice. The syllabus gives no marks per unit, so each paper takes 10 questions from each unit, one unit after another; this is our own choice, and the page says so.
- **How Batch 6 was checked:** 551 programs, queries and calculations were really run and compared with the answer key; Kotlin, Swift and Dart could not be run here and were traced by hand. All 1,800 questions were solved without the key, and every difference was settled. Readers found every planted error in the explanations and sheets and also some real ones, which were corrected. Silly wrong options were replaced, and those 114 questions were solved again. Three repeated questions were rewritten. Two of the ten papers were read in full; the others were checked by program for look-alike questions.
- **WBSETCL papers and exam page, 2026-12-31 (built, asked for by the owner ahead of Batch 7).** Fifteen WBSETCL model papers instead of five: five easy, five at exam level, five hard; 85 questions each, 1,275 different questions, none shared with the Clerkship or ASRB Prelims papers (papers 6 to 15) and none a real exam question. The first five papers are unchanged.
- **Real papers:** all six sessions of the WBSEDCL Office Executive exam of 8 and 9 September 2021 are on `/mocks` (510 questions, official answers, our own Bengali translation and explanations). WBSEDCL is a different company, and every page says so. For WBSETCL Office Executive itself, only the two shifts of 2023 were found on the official site.
- **Exam page:** `/exams/wbsetcl` starts with two large tiles (model papers, previous years' papers), then colourful subject cards that show how many questions the exam has, then every real session. Clerkship, WB Police and ASRB get the tiles too. The papers come from the public `GET /mock-papers/official`.
- **How it was checked:** the 500 official answers were read from the PDFs in two independent ways (text colour, and the tick or cross beside each option) and agree. Ten questions dropped by the board carry no marks. The generated questions new to the model papers were solved without the key; one with two right answers was replaced. Readers missed three planted wrong keys, which is why the second reading of the keys was added.
- **Found on the way:** a question removed from its set file can stay published in the local database, and one had been picked for paper 11. `buildModelPapers.js` now picks set questions only if they are still in the files.
- **Batch 7, part 1: WBSETCL, 2026-12-31 (built, waiting for review).** Five new Reasoning chapters (inequality, calendar, clock, Venn diagrams, figure reasoning) and more mathematical operations, and an English chapter on sentence order (120 questions). Bengali now has a full lesson for each of its 10 chapters (`/learn/bangla`, listed only for students whose target exam is WBSETCL) and 734 questions instead of 405. MS Office has 160 more questions. The WBSEDCL 2021 papers are also in the question bank by chapter, labelled as WBSEDCL.
- **Model papers 16 to 25:** ten more at exam level, so WBSETCL has 25 papers and 2,125 different questions. Papers 1 to 15 keep the same questions in the same places.
- **Mock tests on chosen chapters:** the chapter list of every exam subject has a panel "Take a mock test": the whole subject, or any chapters the student ticks. The questions are shared evenly between the chapters (`selectBalanced` in `src/services/mockGenerator.pipeline.js`).
- **How it was checked:** the new Bengali questions and the 445 generated questions new to papers 16 to 25 were solved without the key, and no key was wrong. One English question had two right answers and two maths questions did not say which moment they meant. The cause was in the generators, so it was fixed there, in the paper files, and in place on every server at start (`scripts/repairGeneratedWording.js`).
- **Also fixed:** the practice and exam modes of a Learn chapter always asked for WBPSC questions, so they were empty for a chapter only another exam has. The chapter now says whose questions to use (`practiceCategory`). The priority note named WBPSC even when it counted another exam's papers.
- **Built from files only:** the papers were built on a temporary database filled from the committed files, because the local database is not the live one.
- **Batch 7, part 2: ASRB Prelims, 2026-12-31 (built).** ASRB Prelims has 25 model papers and 2,500 different questions: 6 easy, 13 at exam level, 6 hard. Papers 1 to 5 keep the same questions in the same places, and no question is shared with the Clerkship or WBSETCL papers.
- **New questions:** 675 of our own in two languages: history 103, polity 105, economy 75, general science 95, art and culture 43, geography 40, livestock 75, poultry and fish 65, machinery and market 54, world centres 20. They are in chapter practice too.
- **How it was checked:** every new question was solved without the key, and all agreed with it. A second reader checked the Bengali and the explanations and found nine wrong facts (such as the leader of the Matua sect and the year of the Haripura session), which were corrected or taken out. Five questions with a disputed or changeable answer were dropped. The questions the papers take from the older bank were solved without the key as well, except 80 current affairs questions, which have their own sources; no key was wrong. Practice sentences that were correct grammar but meant nothing are left out (`leaveOut` in `asrb_prelims.js`).
- **Batch 8, 2026-12-31 (built, waiting for review).** ASRB Mains has 25 model papers and 2,500 different questions: 5 easy, 14 at exam level, 6 hard. Papers 1 to 10 keep the same questions in the same places. All questions come from the IT sets that were checked in Batches 5 and 6.
- **Roadmap:** `/roadmap/WBSETCL_OE` and `/roadmap/ASRB_T3_T4_IT` show the order of section 11, with every chapter of the exam in it once (`db/roadmaps/`). A signed-in student sees the next chapter, revision due, weak chapters and progress on each step. ASRB has a second track, a little IT every day for Mains. The page says that the order is our own advice. Nothing is locked.
- **One plan, not two:** for a student with one of these target exams, Today's Study on the home page takes its next chapter from the same rules (`src/services/roadmap.logic.js`), so the two pages agree.
- **When to take a mock:** an easy paper when 80% of the first two steps is ready (for Mains, half of the IT units); exam level after 50% on an easy paper, one a week; hard after three exam-level papers of 60% or more within 10 points. These limits are ours, not the board's.
- **Readiness:** the average marks per part over the last three papers, and how often the official minimum was reached (WBSETCL: Bengali 4, MS Office 8). The overall minimum marks are quoted in the words of the notification. No cut-off is shown.
- **Batch 9, 2026-12-31 (pushed).** MS Office has a full lesson for each of its 4 chapters (`/learn/ms-office`, listed only for students whose target exam is WBSETCL), from the first screen to exam level: `db/lessons/computer/`. The lessons are built around the facts our 719 MS Office practice questions and the 40 real questions of 2023 test. Shared table helpers are in `db/lessons/kit.js`. The study page, the roadmap and "Learn this topic" after a wrong answer open the lesson by themselves.
- **How it was checked:** the Excel formulas with a stated result were run in Excel itself (90 checks; `DAYS` does not exist in the Excel 2010 used, so it was worked out by hand). Two readers checked every other fact and the Bengali.
- **Also fixed:** a lesson answer showed the word "উত্তর" twice, and lessons without question patterns (Bengali, English, MS Office) had an empty "Question Patterns" part.
- **Shortcut check, 2026-12-31 (pushed).** All 173 key questions, the lesson tables and the sheets of MS Office were compared with the shortcut pages of support.microsoft.com. One row was removed: Ctrl + = for subscript in Word (the current page says Ctrl + Shift + Minus; PowerPoint still has Ctrl + =). The bullet question `ppt-152` now says "content placeholder", because Tab is reliable there. Word zoom 500% and 63 table columns, and PowerPoint zoom 400%, were tried in the programs.
- **Batch 10, 2026-12-31 (pushed).** Two more Bengali chapters for WBSETCL: one word for many (`bn_one_word`, 144 questions) and office terms (`bn_terminology`, 125 questions), each with a full lesson and a concept sheet. Neither was asked in the 2023 papers we hold, so both sit in the last part of the roadmap and carry no "asked in 2023" note.
- **How it was checked:** every one-word answer was looked up in Bengali dictionaries (Bangla Academy, english-bangla.com, the Chicago South Asia dictionaries); every office term is in the Government of India glossary *Fundamental Administrative Terminology (English-Bangla)*, with its printing errors corrected. Two readers who did not see the answers chose the same answer for all 269.
