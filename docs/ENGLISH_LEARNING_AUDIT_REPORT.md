# English Learning Module: Audit Report

**Date:** 27 December 2026 · **Phase 1 of 3** · No code, content or data was changed.
**Next document:** [ENGLISH_LEARNING_IMPROVEMENT_PLAN.md](ENGLISH_LEARNING_IMPROVEMENT_PLAN.md)

---

## 1. Verdict

The module has a complete, well-structured course and a real revision engine. It is **not yet able to do its main job**, which is to make a beginner remember and write English without help. Adding more lessons will not fix that. Five things will:

| # | Problem | Evidence | Effect on the student |
|---|---|---|---|
| 1 | **The Clerkship chapter is out of date.** It teaches two Part-II English tasks. The current official scheme has three. | L6-14 vs WBPSC Advt. 12/2024 (§5) | A candidate would not know to prepare **translation into English**, worth 20 of 50 marks in the 2019 papers |
| 2 | **Quiz answers can be guessed.** 70% of MCQ answers are option B, and options are never shuffled. | 1,720 of 2,443 MCQs | Scores, "mastery" and weak topics cannot be trusted |
| 3 | **The student almost never writes.** No lesson asks for a full report or précis to be typed and checked. | 0 such tasks among 5,353 items | The most valuable exam skill is read about, not practised |
| 4 | **Old lessons are not recalled inside new ones.** | 28 of 5,353 items (0.5%) use a concept from an earlier chapter | Each topic is learned alone, then forgotten |
| 5 | **Mastery comes too easily, and forgetting is scheduled wrongly.** | 8 right answers in 8 minutes gives the top level (§7) | The system says "known" when it is not |

**What to keep:** the 98 chapters, the Bengali teaching text, the 7 question types, the concept map, the mistake notebook, the paragraph practice and the page design. None of these needs rebuilding.

---

## 2. How this audit was done, and its limits

| Area | Method | Coverage |
|---|---|---|
| Engine, API, database models | Read the code; ran the real functions in simulations | All English services |
| Content structure | Script over every chapter, lesson and question | All 98 chapters |
| Content quality | Read in full by two independent reviewers; the important claims were then re-checked against the source | **24 of 98 chapters** |
| Writing checker | Tested with sample student reports | 5 samples, plus the project's 40-sentence set |
| Exam syllabus | Official WBPSC and WBPRB PDFs | §5 |
| Student results | Local database | **No data:** 0 quiz attempts, 0 writing submissions |

**Limits to remember:**
- 74 chapters were checked by script only. They very likely contain mistakes like those in §6.
- No student has quiz results in the local database, so nothing here proves how much anyone learned. The production database was not examined.
- The screens were reviewed from their code, not on a phone.

---

## 3. What exists today

### Content

| Level | Chapters | Lessons | Questions | Own time estimate |
|---|---|---|---|---|
| 0 Absolute Foundation | 11 | 42 | 546 | 9 h |
| 1 Essential Grammar | 14 | 69 | 897 | 14 h |
| 2 Tense Mastery | 15 | 63 | 819 | 13 h |
| 3 Sentence Formation | 19 | 71 | 923 | 13 h |
| 4 Intermediate and Advanced Grammar | 12 | 61 | 793 | 12 h |
| 5 Vocabulary and Practical English | 12 | 45 | 585 | 9 h |
| 6 Reading and Writing | 15 | 61 | 790 | 13 h |
| **Total** | **98** | **412** | **5,353** | **84 h** |

There are also 36 Bengali paragraphs to translate (181 sentences), 23 Spoken English lessons, a separate vocabulary module (298 words) and the older exam-practice bank.

### Features

| Feature | State | Comment |
|---|---|---|
| Lesson reader (12 steps) | Working | Follows almost exactly the teaching order you asked for |
| Lesson quiz, practice and test modes | Working | Weakened by guessable answers (§7) |
| Revision test across old lessons | Working | Good selection logic, fed by weak signals |
| Spaced repetition | Partly working | Four scheduling faults (§7) |
| Mistake notebook | Working | Good: links each mistake to its lesson |
| Sentence of the day | Working, low value | Same lesson for about 6 days running; not limited to what the student has learned |
| Weekly streak | Working, misleading | Counts quizzes only; shows 0 until today's quiz is done; writing and reading do not count |
| Progress tracking | Partly working | Measures lessons ticked "complete", not ability |
| Sentence Builder (free writing) | Limited | Without an AI key it finds few mistakes (§8) |
| Paragraph translation | Working | The best production practice on the site; progress is saved only in that browser |
| Daily practice | **Missing** | Planned as P6-03, not built |
| Report writing with feedback | **Missing** | |
| Exam readiness | **Missing** | |

---

## 4. Topic-by-topic classification

**No topic is marked "Complete and verified".** The answer-position fault affects every topic's practice, and no chapter has passed the line-by-line review that its own file asks for. "Read" means the main chapter was read in full; "Data" means it was checked by script only.

| Topic | Where | Status | Checked | Main reason |
|---|---|---|---|---|
| Alphabet, pronunciation, basic vocabulary | L0-01 to L0-03, L5-01 | Needs improvement | Part read | The very first chapter asks for full typed sentences |
| Parts of speech | L0-04, L1-01 to L1-08 | Needs improvement | Part read | L0-04 is good; small errors in Noun |
| Articles | L0-08, L1-09 | Needs improvement | Part read | L0-08 uses past tense before it is taught |
| Determiners | Inside L1-01, L1-04 | **Incomplete** | Data | some/any, each/every, few/a few are taught, but never brought together as one topic |
| Singular and plural | L0-07 | Needs improvement | Data | The -ies/-ves rule has no writing question |
| Person and number | Scattered | **Incomplete** | Data | "Person" is barely explained, yet Narration depends on it |
| Subject-verb agreement | L1-10, L4-11 | Needs improvement | Part read | L1-10 is good |
| Tense | L2-01 to L2-15 | Needs improvement | Part read | L2-02 and L2-04 are good; **L2-14 teaches wrong rules** |
| Auxiliary and modal verbs | L0-11, L1-11, L1-12, L3-07 to L3-12 | Needs improvement | Part read | The same skill is repeated in up to four places |
| Sentence structure | L0-05, L0-06, L3 | Needs improvement | Part read | L0-05 is good; accepted answers are too narrow |
| Prepositions | L0-10, L1-06, L4-10 | Needs improvement | Data | |
| Conjunctions | L1-07, L3-15 to L3-17 | Needs improvement | Part read | Two chapters disagree on "though … yet" |
| Voice change | L4-01 | **Incomplete** | Read | No "was laughed at", passive to active, or "was made to" |
| Narration change | L4-02 | **Incomplete** | Read | No indirect to direct, or mixed speech |
| Transformation of sentences | L4-03 | **Incomplete** | Read | Hardly/Scarcely … when is only in another chapter; no "lest" |
| Error detection | L2-15, L4-12, L6-13 | Needs improvement | Part read | Only 7 questions course-wide include "No error" |
| Sentence correction | L4-12, L6-13 | Needs improvement | Part read | |
| Synonyms and antonyms | L5-02, L5-03 | **Incomplete** | Data | About 100 table rows; the 379-question bank is not linked to revision |
| Idioms and phrases | L5-05 | **Incomplete** | Read | About 50 taught |
| Phrasal verbs | L5-06 | Needs improvement | Data | About 90 table rows |
| One-word substitution | L5-04 | **Incomplete** | Read | About 115 taught |
| Spelling correction | L5-08 | Needs improvement | Data | |
| Translation, Bengali to English | L3-19, L6-10, 36 paragraphs | Needs improvement | Read | L6-10 has a wrong rule; only two model paragraphs |
| Translation, English to Bengali | L6-11 | Low priority for the English paper | Data | It belongs to the Bengali paper |
| Reading comprehension | L6-01 | **Incomplete** | Data | No exam-length passage; the longest one is about 58 words |
| Paragraph writing | L6-02 | **Incomplete** | Data | No task to write and check a paragraph |
| **Report writing** | L6-08, L6-14, L6-15 | **Incomplete** | Read | Good theory, no writing task, no full official-report model (§8) |
| **Précis writing** | L6-04, L6-14, L6-15 | **Incomplete** | Read | Good method; passages of only 83–105 words; nothing to type and check |
| Letters and applications | L6-06, L6-07 | Low priority, except WBCS Main | Data | Not in the Clerkship, Miscellaneous or Police SI English papers, though L6-07 says it is |

### Low-value or repeated content

This is not wrong, but it should not sit on the main path of a student with an exam date:

- **Future Perfect Continuous (L2-13)** and most of **Interjection (L1-08)**: rarely useful.
- **is/am/are, has/have, do/does** are taught in L0-11, L1-11 and L3-07 to L3-10. **Modals** are in L1-12, L3-11 and L3-12. **Error correction** is in L2-15, L4-12 and L6-13.
- **Summary writing (L6-05)** overlaps précis.

The repetition could be useful as revision. At present the system treats each copy as a new, unrelated concept (§7).

---

## 5. Examination coverage

### What the official papers require

All the papers below need written answers, except Clerkship Part I, which is MCQ.

| Exam | English paper | Marks and time | Tasks in the official syllabus |
|---|---|---|---|
| **WBPSC Clerkship 2024, Part II** (Advt. 12/2024) | Group A | 50 marks; **1 hour for English and Bengali together** | Report from points · précis · **translation into English** |
| **WBPSC Clerkship 2024, Part I** | MCQ section | 30 of 100 marks; 90 minutes for the whole paper | Vocabulary, grammar, sentence structure, synonyms, antonyms |
| **WBPSC Miscellaneous 2024, Final** (Advt. 13/2024) | Paper I | **150 marks; 1 h 30 min** | Report · translation into English · précis · correct use of words, correction of sentences, common phrases, synonyms and antonyms |
| **WB Police SI 2024, Final** | Paper II | 50 marks; 1 hour | Same four as Miscellaneous |
| **Kolkata Police SI 2023, Final** | Paper II | 50 marks; 1 hour | Same four |
| **WBCS 2024, Main** (Advt. 08/2024) | Paper II | 200 marks; 3 hours | Letter (150 words) or report (200 words) · précis · composition · translation into English |
| **WBCS 2025 onwards, Main** (new scheme) | Paper B | 300 marks, qualifying only | Comprehension · précis · usage and vocabulary · short essay · letter or report. A separate 250-mark English Essay counts for merit. |

- The Police SI and Miscellaneous **preliminary** exams have no English section.
- Stated standard: Clerkship is **Madhyamik** level; Miscellaneous is **Higher Secondary** level.

**Report, précis and translation into English are the core of the Clerkship, Miscellaneous and Police papers.** The plan is built around them. WBCS from 2025 drops translation and adds comprehension and essays.

### Where the course falls short

| Finding | Severity |
|---|---|
| L6-14 presents Clerkship Part II as two tasks, from the 2023 scheme. The 2024 scheme adds translation into English. Both of its mock papers leave translation out. | **Critical** |
| L6-14's mock gives English 40 minutes. The real paper gives one hour for English **and** Bengali, so about 30 minutes for English. | **Critical** |
| There is no preparation for Miscellaneous Main, which carries **150 marks**, three times the others. | High |
| Lesson quizzes in the exam chapters are the same MCQ and short items as Level 0. | High |

**Timing:** WBPSC scheduled Clerkship Part I for 26 and 27 December 2026. Part II comes next for those who qualify, so L6-14 is the most urgent correction.

### Previous-year question patterns

The marks show where preparation time should go.

| Paper | Translation into English | Report | Précis | Grammar and usage |
|---|---|---|---|---|
| Clerkship Part II, 2019 (both sittings) | **20** | 15 | 15 | None |
| Miscellaneous Main, 2018 and 2019 exams | 40 | 40 | 40 | 30 |
| WB Police SI, February 2026 | **20** | 10, report **or** précis | (same 10) | 20 |
| Kolkata Police SI, December 2025 | **20** | 10, report **or** précis | (same 10) | 20 |

**Translation is the largest single task in Clerkship and Police papers.** Report writing remains essential, especially for Miscellaneous (40) and Clerkship (15).

| Task | What was really asked |
|---|---|
| Report | Up to about **200 words**. Road accident, bank dacoity, godown fire, Covid precautions in markets, firecracker pollution, accidents from mobile-phone use, visit to a fire-hit slum |
| Précis | Passages of about 135 to 280 words, with a title |
| Translation | One passage, about 100 words in the police papers; two passages in Miscellaneous |
| Grammar and usage | **All written:** fill in prepositions or verb forms, rewrite wrong sentences, make sentences with idioms, make sentences that separate pairs such as *ascent / assent* |

**What this shows about the course**
- Model reports of 71–86 words and précis passages of 83–105 words are well below exam length.
- The Police mock papers (L6-15) make report, précis and translation all compulsory, and have no preposition or word-pair question. The two most recent papers were different.
- L6-07 calls application writing, and L6-02 calls a 120-word paragraph, "almost certain" in these exams. Neither is in the Clerkship, Miscellaneous or Police written syllabus.
- No real paper used MCQs for this part, yet most of the course's exam practice does.

*Evidence: the Clerkship and Miscellaneous papers are official WBPSC files. The police papers are scans of the printed papers hosted by a coaching site; I checked the Kolkata 2025 scan myself. The new police pattern rests on only two papers, so it may change. No official copy of the 2023 Clerkship Part II or Miscellaneous paper was found.*

---

## 6. Content quality

### What is good

- The Bengali is mostly natural and suited to a beginner.
- L0-04, L0-05, L1-10, L2-02 and L2-04 are strong chapters.
- The newspaper report format, the one-third précis rule and Bengali-speaker mistakes are taught well.

### Confirmed errors

| Where | Problem |
|---|---|
| L2-14, lessons 3 and 4 | Marks "By noon, I will finish the report" as wrong. It is correct English. |
| L2-14-p03-q01 | "The flight ___ at nine tomorrow": all three options are grammatical |
| L2-14-p02-q03, q13 | Rejects "I graduated before I joined the job", which is correct |
| L6-10, lesson 2 | Teaches that Bengali "-েছিল" means had + V3. The same lesson translates "তৈরি হয়েছিল" as "was built". |
| L6-10-p03-q10 | Marks the correct "I gave my word" as the mistake, and its fix keeps the real mistake ("that I **will** come") |
| L3-17 vs L4-12 | One marks "though … yet" wrong; the other teaches it as correct |
| L4-12-p01-q12 | Accepts "I had seen him yesterday" in a chapter about avoiding such errors |
| L1-01, lesson 6 | "It is **a** two hours' journey" is itself a common exam error |
| L6-04-p03-q10 | Rejects a good title unless the student types the word "Title:" |
| L6-08-p01-q11 | Requires the number 200, which the question never gives |
| L6-15 mocks | Reviewer's count: model reports run 71–86 words, while L6-08 recommends 100–150 and real papers allow up to 200 |

The reviewers' other findings, including arguable ones, are kept for the correction batch.

### Correct answers marked wrong

The reviewers found **115 of 584 typed questions (about 20%)** where at least one correct answer is rejected. About 77 of those are clear-cut. I re-ran a sample through the real checker, and all of these were rejected:

- "Maybe **she** is at home." (only "he" is listed for সে)
- "The flight **will leave** at nine." (ফ্লাইট ন'টায় ছাড়বে)
- "**Class has started.**" · "Police caught the thief."

For a beginner, being told that correct English is wrong does real damage, because it breaks trust in the site and in their own ability.

### Explanations after a question are too short

This matters most when the student gets something wrong. The average explanation is **5.6 words in Level 0, falling to 2.8 words in Level 6**. In 94 of 98 chapters, more than half are five words or fewer. Examples:

- "সূচি — present।"
- "may be + V3 — এই নিয়ম।"

These remind someone who already knows the rule. They do not teach someone who does not.

### Learning order

| Problem | Example |
|---|---|
| Uses grammar not yet taught | L0-01 asks for full sentences; L0-08 needs past tense; L2-01 needs perfect tenses |
| Writing starts far too late | The first writing lesson comes after **351 lessons, about 70 hours** |
| No short route | A student with 60 days sees the same 84-hour path as everyone else |

---

## 7. Memory and revision

### How it works now

Each of 384 concepts has a stage. A right answer moves it up, a wrong one moves it down, and the gaps are 1, 2, 4, 7, 15, 30 and 60 days. The design is sound. The faults below were reproduced by running the real code.

| # | Fault | Proof |
|---|---|---|
| M1 | **Answers are guessable.** Always choosing B scores 70% on MCQs. Where a blank has options, the first is right in 124 of 142. In "find the error", the middle part is right in 65%. In 21 of 23 "build the sentence" items the words are already in order. | Count over all items |
| M2 | **Mastery in one sitting.** 8 right answers in 8 minutes gives the highest level, at 100%. | Simulation |
| M3 | **A mistake can be scheduled late.** A concept answered wrong and then right in the same quiz can come back in 7 to 15 days instead of tomorrow. | Simulation |
| M4 | **Revising early inflates memory.** Six right answers 12 hours apart postpone the next review by 60 days. | Simulation |
| M5 | **Finishing a lesson schedules nothing.** Revision starts only if the student also takes the quiz. | Code |
| M6 | **The first review is after 2 days,** not the next day. | Simulation |
| M7 | **Choosing and writing count the same.** Picking "goes" from three options is worth as much as writing "She goes to school" from memory. | Code |
| M8 | **Repeat quizzes repeat questions.** Each lesson has 13 questions and a quiz uses 12, so the second quiz has 11 of the same 12. | Simulation |
| M9 | **Writing can only lower a score.** Mistakes in free writing and paragraphs reduce memory strength; correct sentences add nothing. | Code |
| M10 | **The same skill is split up.** am/is/are is tracked separately in L0, L1 and L3. A student can be "strong" in one and "weak" in another. | Concept map |
| M11 | **No link between related concepts.** The system does not know that Tense depends on Person, Number and Agreement. | Concept map |

**Question mix:** 46% MCQ, 16% fill in, 15% find the error and 23% actual production (translate, correct, order, build). The average translation answer is 4.6 to 7.5 words long, even in Level 6.

---

## 8. Report writing and writing feedback

### Teaching

L6-08 explains headline, by-line, dateline, lead, 5W1H and tense well. What is missing:

- A place to write a complete report and have it checked
- A complete model of an **official** report (only a table of its parts exists)
- Steps between a single sentence and a full report
- A reason to start writing before Level 6
- Saving a draft, comparing versions, or timed writing

### Feedback

No AI key is set on this computer, so the free rule-based checker does all the work here. (I could not see the production settings.) I tested it with a typical weak student's accident report containing **17 deliberate mistakes**:

| Result | Count |
|---|---|
| Mistakes found | **4** (a auto, two man, a eye witness, people … is) |
| Mistakes missed | **13**, including "was happen", "Five peoples was", "they has seized", "informations", and present tense used for past events |

- "A fire **breaks** out at a shop last night. The firemen came and **control** the fire." → **no mistakes reported**
- A correct report was given a **false error**: after "11 p.m. and", it asked for a capital letter.
- Three unrelated sentences about mangoes, mother and cricket raised no comment, because the checker does not look at topic, structure, missing points, word limit or tense consistency.

On the project's own 40-sentence test it finds 26 of 32 mistakes with no false alarms. That score is too optimistic, because those are single, simple sentences.

**Conclusion:** report structure, point coverage, word count and tense can be checked reliably without AI. Full grammar checking of free writing cannot. That needs either AI, used only when the student asks, or a guided comparison with a model answer.

---

## 9. Personalisation, dashboard and screens

| Question the student should be able to answer | Today |
|---|---|
| What should I learn today? | Partly: "continue lesson" |
| What have I forgotten? | Partly: up to 5 due concepts, only after quizzes |
| Which concepts are weak? | Partly: up to 3 |
| Which writing skill should I practise? | No |
| How much have I improved? | No |
| Am I ready for the exam? | No |

- The system knows **which** concept is weak but not **why**: rule not understood, forgotten, spelling, translation or vocabulary.
- English Book results do not reach the site's main Revision page, Mastery page or Learning Analysis. The student has two separate pictures of their English.
- The vocabulary module and the idiom, one-word and synonym banks (over 1,000 questions) are not linked from the English home or used in its revision.
- The lesson page is one long scroll of 12 sections, with all practice at the very end.
- Nothing is locked, which matches your requirement.

---

## 10. Technical findings

| Finding | Severity |
|---|---|
| 77 of 78 backend English tests pass. The one failure is a **false alarm in the test**: a question's option is the word "answer", which the test mistakes for a leaked answer key. | Low |
| 36 of 36 frontend English tests pass; all content files validate | Good |
| Answers are never sent to the browser before checking; quiz tokens are signed | Good |
| The validator does not check answer position, explanation length or word order, which is how those faults got through | Medium |
| Paragraph progress is stored only in the browser, so it is lost on a new phone | Medium |
| Full attempt history is stored, so memory can be recalculated without losing progress | Helpful |

---

## 11. Sources

**Official**
- WBPSC Clerkship 2024 scheme and syllabus, Advt. 12/2024; Part-I date announcement, No. 370/PSC(I) (psc.wb.gov.in)
- WBPSC Miscellaneous Services 2024 scheme and syllabus, Advt. 13/2024
- WBCS 2024 scheme and syllabus, Advt. 08/2024; WBCS 2025 scheme and syllabus
- WBPSC past papers: Clerkship Part II 2019; Miscellaneous Main 2018 and 2019
- [WB Police SI 2024, information to applicants](https://prb.wb.gov.in/uploads/recruitment/170973964879105.pdf)
- [Kolkata Police SI 2023, revised](https://prb.wb.gov.in/uploads/recruitment/169330759270570.pdf)

**Scans hosted by a coaching site**
- [WB Police SI Main, 2026](https://www.adda247.com/jobs/wp-content/uploads/sites/22/2026/02/22181143/WBP.pdf) · [Kolkata Police SI Main, 2025](https://www.adda247.com/jobs/wp-content/uploads/sites/22/2025/12/31112719/kp-si-main-paper-2.pdf)

**Project files:** `db/english/`, `src/services/english/`, and the English pages in the frontend.
