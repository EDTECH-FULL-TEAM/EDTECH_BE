# English Learning System — Roadmap (single source of truth)

> **Every session (human or AI) starts here.**
> 1. Read this whole file. 2. Read §13 "Session log" (latest entry first) and §12 "Task checklist".
> 3. Verify that the last items marked `[x]` really exist and work (run the tests listed in §11).
> 4. Continue with **"Exact next task"** in the latest session-log entry. 5. Update this file the moment a task is
> verified: tick it, add files changed, add any decision to §14 or problem to §15.
> Never mark a task `[x]` without verification. Never restart the analysis or rewrite finished modules.
>
> Legend: `[ ]` pending · `[x]` completed and verified · `[!]` blocked / needs investigation · `[~]` in progress

- **Created:** 2026-12-16 · **Owner:** project owner (approves publishing content and paid services)
- **Location:** `EDTECH_BE/docs/ENGLISH_LEARNING_ROADMAP.md` (versioned with the backend repo; moved here from the
  workspace root on 2026-12-16, owner decision D-01). Paths below are relative to the workspace root
  `f:\CODE\GIT EDTECH\` unless they start inside a repo.

---

## 1. Vision and objectives

A Bengali-medium student who starts with **no English** should gradually become able to understand English, build
correct sentences, write meaningful answers and do well in the descriptive English papers of West Bengal government
exams (WBPSC Clerkship Part-II, WBCS Mains, WB Police SI final, others).

Priorities, in order: understanding over quantity · fundamentals over shortcuts · practical usage over theory ·
continuous revision over one-time learning · simple Bengali explanation over academic language · real exam needs
over irrelevant advanced topics.

Success criteria (from the brief, §18): a student can start from zero; understand grammar through Bengali; build
simple then complex sentences on their own; use all important tenses; read passages; write paragraphs, letters,
reports, précis, essays and descriptive answers; find and fix their own mistakes; practise with part-wise and
cumulative mocks; keep old concepts alive through revision; speak confidently in everyday situations.

Three sections, one module:

| Section | What it is | Route prefix |
|---|---|---|
| **A. English Book** | Zero → exam-ready textbook: 7 levels, ~98 chapters, each split into small parts | `/english/book` |
| **B. Sentence Builder** | Student writes / translates; AI (Gemini, via backend) explains mistakes in Bengali | `/english/write` |
| **C. Spoken English** | Dialogues, role-play, listen & speak practice; text fallback | `/english/speak` |
| Shared engine | Concept map, mistake notebook, spaced revision, cumulative mock, daily practice, dashboard | `/english`, `/english/daily`, `/english/revision`, `/english/mistakes` |

---

## 2. Existing architecture (audited 2026-12-16)

### 2.1 Repos and stack
- `EDTECH_BE/` — Node ≥ 22.9, Express 5, Mongoose 9, zod 4, express-rate-limit 8, helmet, compression.
  Tests: `node:test` + `mongodb-memory-server` (`npm test`, env from `test/test.env`). Branch `test`, clean.
- `EDTECH_FE/` — Vite 8, React 19, react-router-dom 6, Tailwind 4, react-markdown + remark-gfm/math + KaTeX.
  Tests: Vitest + jsdom + Testing Library, all in `src/test/*.test.jsx`. Branch `test`, clean.
- `STUDENT_AUDIT_REPORT.md` (root) drives an earlier F1…F24 feature series; unrelated to this module.

### 2.2 Backend facts that matter here
- **Pipeline:** `src/app.js` → `/api/v1` (`requireDatabase`, `requestScope`) → `src/routes/index.js`
  (`optionalAuth`, `apiLimiter` 300/min) → feature routers. New router mounts before `/admin` (line 33).
- **Envelope:** success `{ success: true, data }`; error `{ success: false, error: { code, message, details? } }`.
  Throw `AppError(status, code, message, details)` (`src/utils/AppError.js`); Express 5 forwards async throws.
- **Auth:** `src/middleware/auth.js` — `optionalAuth` / `requireAuth`; `req.user.id` is a **string** (all models use
  `user_id: String`). Session = httpOnly cookie `edtech_session` or Bearer. Tests use `x-user-id` header.
- **Validation:** `validate({ params, query, body })` with zod → `req.valid.*` (`src/middleware/validate.js`).
- **Rate limits:** `limiter({ windowMs, limit, code })` in `src/middleware/rateLimiters.js`, keyed `u:<id>` or IP,
  in-memory per process → a **daily AI quota must be stored in Mongo**.
- **Config:** `src/config/index.js` reads `process.env` directly into a frozen object grouped by area; optional
  secrets follow `SUPABASE_SERVICE_ROLE_KEY || null`. Add an `ai` group.
- **Signed tokens:** `src/services/signedToken.js` (HMAC, purpose + exp) — reuse for quiz/mock tokens so answers
  never reach the browser before submission.
- **No outbound HTTP calls exist today.** The Gemini client will be the first (`fetch`, Node 22 built-in).
- **Content-as-code precedent:** `db/lessons/<subject>/<topic>.js` (+ `db/lessons/validate.js`) and
  `db/books/<book>/chNN-*.json` (+ `src/services/books.validate.js`), loaded at start-up, validated, cached.
- **Existing English learning content:** 18 bilingual exam-topic lessons in `db/lessons/english/` (~7.9k lines):
  sentence_basics, parts_of_speech, articles, tenses, grammar, prepositions, voice, narration, modals_conditionals,
  question_tags, reading_comprehension, error_spotting, sentence_improvement, fill_blanks, spelling,
  synonyms_antonyms, idioms_phrases, one_word_substitution. Served at `/learn/english/...`; their quizzes draw
  **generated MCQs** from the `questions` collection (`learn.service.js`, 10 per quiz, bilingual only).
- **Question model** (`src/models/Question.js`) is **MCQ only** (3–4 options, `correct_option_id` select:false),
  tied to exam categories (`exam_targets` required), PYQ provenance rules. Not suitable for typed answers,
  translation or sentence-building items.
- **Revision machinery:** `ReviewItem` (fixed intervals 1/3/7/21 days, mastered after 2 correct), mistake book
  (`review.service.js`), `mastery.logic.js` (stage score), `adaptive.logic.js` (difficulty from last 10 answers),
  vocabulary SRS (`vocabulary.service.js`, intervals 1/3/7/14/30, server-side MCQ sessions with TTL).
- **Vocabulary module** (`VocabularyWord` bank with Bengali meanings, examples, synonyms, confusables, categories,
  daily word, SRS) already exists at `/vocabulary` — reuse it, do not rebuild.
- **Exam catalogue** (`db/seed/catalog.js`, `db/seed/exams.js`): every category has the `english` subject (same 18
  topics). Clerkship Part-II descriptive paper is a label only; **no Police SI exam exists** (WB_POLICE has only
  Constable exams). `ExamCategory` stage `mode` allows `'DESCRIPTIVE'` but nothing uses it.

### 2.3 Frontend facts that matter here
- **Routes:** declared inline, flat, in `src/App.jsx` (`AppRoutes`, lines ~87–148), all eagerly imported (only the
  PDF reader is lazy). **`/learn/english/*` is already taken** by `ChapterPage` → the new module uses `/english/*`.
- **Nav:** `src/components/navigation/SiteNav.jsx` `ITEMS` (single source for desktop + mobile). Tabs: home · learn ▾
  (`/learn`, `/vocabulary`, `/tips`) · practice ▾ · revision · progress ▾. `test/siteNav.test.jsx` asserts exactly
  5 tabs → add English as a **child of "শেখো" (learn)**, plus `'/english'` in its `match`.
- **Design language** (no CSS tokens; class strings per file): card
  `rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6 dark:bg-slate-900 dark:ring-slate-800`;
  primary button `inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 font-semibold text-white
  hover:bg-indigo-500`; secondary `rounded-xl bg-white … text-indigo-700 ring-1 ring-indigo-200`; chips
  `rounded-full px-2 py-0.5 text-xs font-semibold` + tone; callouts `rounded-xl bg-amber-50 p-4 ring-1
  ring-amber-200`; `PageShell`; fonts Inter + Noto Sans Bengali, `[lang='bn']` line-height 1.75; `.md-body`
  Markdown typography; `.mark-wrong` / `.mark-right` ✗/✓ badges; dark mode via `dark:`.
- **i18n:** UI strings `{en, bn}` in `src/lib/*Copy.js`; `<Localized value markdown breaks />` renders both and CSS
  shows the active language (`html[data-ui-lang]`). New copy goes in `src/lib/englishCopy.js`.
- **Data:** `lib/api.js` `request()` unwraps the envelope, throws `ApiError`; `lib/dataSource.js` HTTP source +
  fixture source (`learnOffline` stub); `useDataSource()`, `useResource(key, loader)`.
- **Auth:** `useAuth()` / `useOptionalAuth()`; pages redirect themselves with `loginPath(location)`; soft gating via
  `LoginNudge`.
- **Reusable pieces:** `OptionButton`, `FeedbackPanel`, `CheckAnswer`, `AnswerExplanation`, `PracticeArena`
  (+ `practiceSource` contract), `SubmitConfirmDialog`, `Dialog`, `ArenaProgressBar`, `BookHomePage` exports
  (`ProgressBar`, `ContinueReading`), `CardGridSkeleton`, `LoadError`, `lib/pronounce.js` (`speak()` via
  `speechSynthesis`, `canSpeak()`), `Pronunciation` / `ListenButton`.
- **No speech recognition** anywhere yet.

### 2.4 Conflicts and risks found
| Risk | Mitigation |
|---|---|
| `/learn/english/*` route collision | New prefix `/english/*` (D-03) |
| Nav test asserts 5 tabs | English as child of "শেখো"; update `siteNav`/`mobileMenu` tests deliberately |
| Overlap with 18 existing English lessons and the vocabulary module | Keep them as the **exam-practice** layer; Book chapters link to them ("exam questions on this topic"), and vocabulary chapters link into `/vocabulary` with category filters. No duplicate content (D-04) |
| Question model is MCQ + exam-bound | English Book items live in their own content files and are graded by an English service (D-05) |
| In-memory rate limiter | Daily AI quota stored in Mongo (`english_ai_usage`) |
| Bundle size (all pages eager) | English pages loaded with `React.lazy` under one `Suspense` |
| `src/middleware/admin.js:33` regex `/^[a-fd]{24}$/i` should be `[a-f\d]` → admin `?preview=1` almost never works | Pre-existing bug, **out of scope**; reported to owner (K-01). The English module's draft preview must not rely on it |

---

## 3. Proposed module structure

### 3.1 Backend (`EDTECH_BE`)
```
db/english/
  course.js                 # levels + table of contents (ids, titles, order, status per chapter)
  concepts.js               # concept map: id → { title{bn,en}, parts[] } (the glue between all sections)
  chapters/L0-05-subject-verb-object.js   # one file per chapter, parts inside (§6)
  spoken/S1-01-greetings.js # spoken lessons
  validate.js               # content validator (CLI + used by tests and loader)
  README.md                 # authoring format + quality checklist (§10)
src/services/english/
  content.js                # load + validate + cache course, chapters, concepts, spoken
  grading.js                # grade every item type (MCQ, typed, order …), answer normalisation
  quiz.service.js           # part quiz (Mock A), signed tokens
  revision.logic.js         # pure: concept-state update, scheduling, cumulative selection (seeded RNG)
  revision.service.js       # Mock B, due list, daily practice
  progress.service.js       # reading/completion/bookmarks, dashboard aggregation
  mistakes.service.js       # mistake notebook
  ai/provider.js            # provider interface + registry (gemini | rules | fake)
  ai/gemini.js              # REST client, JSON-schema output, timeout, retry
  ai/rules.js               # offline rule-based fallback checker (clearly labelled)
  ai/prompts.js             # system prompts + response schema
  sentence.service.js       # Sentence Builder: quota, cache, call, validate, store, map concepts
  spoken.service.js
src/models/English*.js      # §7
src/routes/english.routes.js  (mounted at /api/v1/english)
src/validators/english.schemas.js
test/english*.test.js
```

### 3.2 Frontend (`EDTECH_FE`)
```
src/pages/english/EnglishHome.jsx       /english
src/pages/english/BookHome.jsx          /english/book
src/pages/english/ChapterPage.jsx       /english/book/:chapterId            (chapter overview, parts list)
src/pages/english/PartPage.jsx          /english/book/:chapterId/:partId    (reader)
src/pages/english/PartQuizPage.jsx      /english/book/:chapterId/:partId/practice   (Mock A)
src/pages/english/RevisionMockPage.jsx  /english/revision                    (Mock B)
src/pages/english/MockResultPage.jsx    /english/results/:attemptId
src/pages/english/SentenceBuilderPage.jsx /english/write  (+ /english/write/history)
src/pages/english/SpokenHome.jsx        /english/speak  (+ /english/speak/:lessonId)
src/pages/english/DailyPracticePage.jsx /english/daily
src/pages/english/MistakeNotebookPage.jsx /english/mistakes
src/components/english/*                 ItemRenderer (one component per item type), PartSidebar, ResultSummary …
src/lib/englishCopy.js  src/lib/englishSource.js (data-source methods)  src/lib/englishProgress.js (guest store)
src/test/english*.test.jsx
```

### 3.3 Access rules
- **Guests:** read every chapter and part; take part quizzes (Mock A); progress kept in localStorage and merged on
  login (same pattern as `useBookProgress`).
- **Signed-in only:** cumulative mock, spaced revision, daily practice, mistake notebook, Sentence Builder (AI
  cost + history), spoken progress.
- **No locking:** every chapter and part is always open. The recommended order is a suggestion ("next suggested
  part"), never a gate. No day-based schedule anywhere.

---

## 4. Curriculum

Design rules applied to the brief's list:
- **Spiral, not duplicate.** Level 0 introduces (pronoun, preposition, helping verb); Level 1 completes. Each later
  chapter names its prerequisites and links back.
- **Merged duplicates:** "Infinitives, Gerunds and Participles" + "Non-Finite Verbs" → L4-07. "Relative Clauses" →
  part of L4-05 Clauses. "Conditional Sentences" (L3) = zero/first only; "Conditional Structures" (L4) = second,
  third, mixed. Level 3 "Sentence Expansion" = adding detail to a sentence; Level 6 = "Expansion of an idea"
  (exam writing). L4 "Common Grammatical Errors" = method by category; L6 "Grammar & Error Correction" = exam drill.
- **Added (gaps the brief missed):** L1-13 Punctuation & Capital Letters (essential for every written paper);
  L3-13 "There is / There are" and "It" sentences (Bengali "আছে", "বৃষ্টি হচ্ছে" — a top source of errors).
- **Exam papers drive Level 6.** Verified so far (official WBPSC 2023 Clerkship scheme, [!] re-verify the current
  notice): Clerkship Part-II Group A English (50 marks) = **drafting a report from points/materials** and
  **condensing a prose passage (précis/summary)**. Translation into English is reported by third-party guides only.
  WB Police SI final English paper and WBCS Mains English: **not yet verified from official sources** (third-party
  guides list report drafting, translation into English, précis, correct usage) → tasks P1-09/P1-10. Until verified,
  L6-14/L6-15 are built from verified items only, and exam pages say which items are verified.
- **General vs exam content is labelled.** Exam-oriented parts carry an "পরীক্ষার জন্য" badge. No PYQ is invented;
  any real PYQ shown must come from the existing official-source PYQ store with its provenance.

Notation: chapter id `L<level>-<nn>`; part id `<chapter>-p<nn>`. Part titles below are the plan; the author may
split or merge parts while writing, then update this list.

### Level 0 — ভিত্তি (English Foundation)
| Id | Chapter | Parts |
|---|---|---|
| L0-01 | English Alphabet and Sounds | 26 letters: capital & small · writing letters correctly (b/d, p/q, m/n) · letter name vs letter sound · sounds Bengali speakers mix up (v/bh, f/ph, z/j, s/sh, w/v) · silent letters · reading short words aloud |
| L0-02 | Vowels and Consonants | vowel letters · consonant letters · short & long vowel sounds · vowel *sound* vs vowel *letter* (why "an hour", "a university") · y as vowel · syllables |
| L0-03 | Words and Their Formation | letter → word → sentence · root words · prefixes (un-, re-, dis-, in-, im-) · suffixes (-er, -ness, -ful, -ly, -tion) · compound words · word families |
| L0-04 | Parts of Speech: Introduction | why words have jobs · naming words · words instead of names · action words · describing words · joining words & exclamations · same word, different job |
| L0-05 | Subject, Verb and Object | what a sentence is · subject · verb · object · Bengali S-O-V vs English S-V-O · finding S, V, O · building S-V-O sentences from Bengali |
| L0-06 | Basic Sentence Structure | capital letter and full stop · S + V · S + V + O · S + am/is/are + word (I am a student) · fixed word order · adding place and time · first Bengali → English sentences |
| L0-07 | Singular and Plural | what "number" means · adding -s · -es · -ies / -ves · irregular plurals · uncountable nouns · plural after numbers (two books, not two book) |
| L0-08 | Articles A, An, The | what an article is · a vs an (sound rule) · the (a known thing) · no article · common mistakes |
| L0-09 | Basic Pronouns | I/we/you/he/she/it/they · subject vs object form (I/me) · possessive (my/mine) · he/she/it for "সে/ও/এটা" · translation practice |
| L0-10 | Basic Prepositions | what a preposition does · in/on/under/near · at/in for places · in/on/at for time · to/from/with/by · Bengali বিভক্তি (-এ, -তে, -র, -কে) → English preposition |
| L0-11 | Basic Helping Verbs | be (am/is/are/was/were) · have (have/has/had) · do (do/does/did) · helping vs main verb · first negatives and questions |

### Level 1 — Essential Grammar
| Id | Chapter | Parts |
|---|---|---|
| L1-01 | Noun | proper & common · collective · material & abstract · countable & uncountable · gender · possessive ('s / of) · what a noun can do in a sentence |
| L1-02 | Pronoun | personal (all forms) · reflexive & emphatic · demonstrative · interrogative · relative (first look) · indefinite (someone, each, none) · pronoun agreement · common errors (between you and me) |
| L1-03 | Verb | main vs helping · transitive & intransitive · V1–V2–V3 · regular verbs · irregular verbs in groups · linking verbs · -ing and -ed spelling rules |
| L1-04 | Adjective | position · kinds · order of adjectives · some/any/much/many/few/little · adjective vs adverb |
| L1-05 | Adverb | manner · time & place · frequency and its position · degree (very, too, enough) · forming -ly · tricky adverbs (hard/hardly, late/lately) |
| L1-06 | Preposition | time (since/for, during, by/until) · place (between/among, beside/besides) · movement (into, onto, across, through) · agent & instrument (by/with) · about/for/of · preposition at the end of a question |
| L1-07 | Conjunction | coordinating (and, but, or, so…) · subordinating (because, although, when, if) · correlative (either…or, not only…but also) · conjunction vs preposition (because / because of, although / despite) · common errors |
| L1-08 | Interjection | common interjections and their punctuation · speech vs formal writing |
| L1-09 | Articles in Detail | sound rule in depth · uses of "the" · zero article (meals, languages, games, institutions) · articles with proper nouns · exam traps |
| L1-10 | Subject-Verb Agreement | the basic rule · he/she/it + -s · there is / there are · subjects joined by "and" · "or / nor" · each / every / either · collective nouns · plural-looking singulars (news, mathematics) |
| L1-11 | Auxiliary Verbs | be: main vs auxiliary · do: questions, negatives, emphasis · have: auxiliary vs possession · short answers · contractions |
| L1-12 | Modal Verbs | what modals are (modal + base verb) · can/could · may/might · must/have to · should/ought to · will/would/shall · need, dare, used to |
| L1-13 | Punctuation and Capital Letters *(added)* | capital letters · full stop, question mark, exclamation mark · comma · apostrophe · quotation marks · colon & semicolon (basic) |
| L1-14 | Basic Sentence Types | assertive · interrogative · imperative · exclamatory · optative · identifying a sentence by its job |

### Level 2 — Tense Mastery
Every tense chapter follows the same skeleton so students learn the pattern once: **meaning & when to use (with
timeline) · positive · negative · interrogative · WH questions · special rules · Bengali → English translation ·
common mistakes · practical sentence construction.**

| Id | Chapter | Parts |
|---|---|---|
| L2-01 | Understanding Time and Tense | time vs tense · 3 times × 4 aspects · the verb-form table · timelines · Bengali tense endings mapped (করি / করছি / করেছি / করেছিলাম / করব) |
| L2-02 | Present Indefinite | what it is · subject–verb relationship · positive · negative · interrogative · WH questions · third-person singular rules · common mistakes · Bengali → English · practical construction |
| L2-03 | Present Continuous | meaning · positive · negative · interrogative · WH · -ing spelling · stative verbs (I know, not I am knowing) · planned future · Bengali "করছি" · mistakes |
| L2-04 | Present Perfect | meaning (finished, linked to now) · have/has + V3: all forms · already/yet/just/ever/never · since vs for · present perfect vs past indefinite · Bengali "করেছি" traps · mistakes |
| L2-05 | Present Perfect Continuous | meaning · all forms · since/for · vs present perfect · Bengali "…ধরে করছি" · mistakes |
| L2-06 | Past Indefinite | meaning · positive (V2) · did + V1: negative & question · WH · irregular verbs drill · used to · time words (yesterday, ago) · Bengali "করলাম / করেছিলাম" confusion · mistakes |
| L2-07 | Past Continuous | meaning · all forms · when / while · interrupted action · Bengali "করছিলাম" · mistakes |
| L2-08 | Past Perfect | meaning · all forms · two past actions (before/after/when) · Bengali · mistakes |
| L2-09 | Past Perfect Continuous | meaning · all forms · for/since in the past · Bengali · mistakes |
| L2-10 | Future Indefinite | will/shall: all forms · going to vs will · present tense for timetables · no "will" after if/when · Bengali "করব" · mistakes |
| L2-11 | Future Continuous | meaning · all forms · uses · Bengali · mistakes |
| L2-12 | Future Perfect | meaning · all forms · by + time · Bengali · mistakes |
| L2-13 | Future Perfect Continuous | meaning · all forms · uses · Bengali · mistakes |
| L2-14 | Tense Comparison | simple vs continuous · present perfect vs past · past vs past perfect · will vs going to · choosing a tense from time words · all 12 in one table |
| L2-15 | Common Tense Errors | did + V2 · since/for · stative verbs in -ing · tense shift inside a paragraph · will after if · mixed correction drill |

### Level 3 — Sentence Construction
| Id | Chapter | Parts |
|---|---|---|
| L3-01 | Subject + Verb | intransitive verbs · adding an adverb · adding place & time · translation |
| L3-02 | Subject + Verb + Object | one object · two objects (gave him a book) · object + complement (made him captain) · the five basic patterns |
| L3-03 | Positive Sentences | building from Bengali · word-order checklist · all tenses |
| L3-04 | Negative Sentences | where "not" goes · do/does/did not · never, no, nothing · no vs not · double negatives |
| L3-05 | Interrogative Sentences | yes/no questions with be, do, have, modals · short answers · intonation |
| L3-06 | WH Questions | what/where/when/why/how · who/whom/whose/which · how much/many/long/often · subject questions (Who called you?) · indirect questions (Do you know where he lives?) |
| L3-07 | Using Is, Am, Are | as main verb · location & condition · with -ing · with adjectives & nouns |
| L3-08 | Using Was and Were | all uses · was/were + -ing · was/were + V3 |
| L3-09 | Using Has, Have and Had | possession · perfect tenses · have to / had to · have something done |
| L3-10 | Using Do, Does and Did | questions & negatives · emphasis · do as main verb |
| L3-11 | Using Can, Could, May and Might | ability · permission · possibility · polite requests |
| L3-12 | Using Must, Should and Would | necessity · advice · polite and imagined situations · would like |
| L3-13 | "There is / There are" and "It" Sentences *(added)* | Bengali "আছে" → there is/are · "আমার আছে" → I have · "It" for weather, time, distance · It is + adjective + to · mistakes |
| L3-14 | Sentence Expansion (adding detail) | adjectives · adverbs · prepositional phrases · time & place · from 3 words to 15 |
| L3-15 | Joining Simple Sentences | and/but/so/because · who/which · participle (Hearing the news, he…) · too…to / so…that |
| L3-16 | Compound Sentences | coordinating conjunctions · punctuation · correlatives |
| L3-17 | Complex Sentence Construction | noun clauses (that, what) · relative clauses · adverb clauses (when, because, although, if) · building complex sentences from Bengali "যে…সে", "যখন…তখন" |
| L3-18 | Conditional Sentences (real) | zero conditional · first conditional · unless · Bengali "যদি…তবে" |
| L3-19 | Bengali-to-English Translation Patterns | আমার ভালো লাগে → I like · আমাকে যেতে হবে → I have to go · …মনে হয় → seem / I think · চলছে / হয়ে আসছে · passive-feeling Bengali (বলা হয়) · literal vs natural English |

### Level 4 — Intermediate and Advanced Grammar
| Id | Chapter | Parts |
|---|---|---|
| L4-01 | Voice Change | active vs passive · passive in each tense · with modals · questions · imperatives · two objects · when to use passive |
| L4-02 | Narration (Direct & Indirect Speech) | basics & punctuation · reporting verb · tense back-shift · pronouns, time & place words · questions · commands & requests · exclamations & wishes |
| L4-03 | Transformation of Sentences | simple ↔ compound ↔ complex · affirmative ↔ negative · assertive ↔ interrogative · exclamatory ↔ assertive · too…to / so…that · interchange of degree (link L4-04) |
| L4-04 | Degrees of Comparison | forms (-er/-est, more/most) · irregular · than & as…as · interchange · errors (more better, senior than) |
| L4-05 | Clauses | clause vs sentence · independent & dependent · noun clause · adjective (relative) clause: who/which/that/whose/whom · defining vs non-defining · adverb clause |
| L4-06 | Phrases | noun, adjective, adverb, prepositional phrases · phrase vs clause |
| L4-07 | Non-Finite Verbs (Infinitive, Gerund, Participle) | infinitive · gerund · participles · verb + gerund vs verb + infinitive · dangling participle |
| L4-08 | Conditional Structures | second · third · mixed · unless / provided / in case · wish / if only / as if |
| L4-09 | Question Tags | the basic rule · with be/do/have/modals · negative words · imperatives & let's · "I am → aren't I" |
| L4-10 | Advanced Prepositions | verb + preposition · adjective + preposition · noun + preposition · commonly misused · exam set |
| L4-11 | Advanced Subject-Verb Agreement | one of the · as well as / along with · a number of vs the number of · either/neither · amounts & distances · collective nouns in depth |
| L4-12 | Common Grammatical Errors | a method for error spotting · noun & pronoun errors · verb & tense · adjective & adverb · article & preposition · conjunction & parallelism · redundancy |

### Level 5 — Vocabulary and Practical English
These chapters teach **how to learn and use** words; word lists live in the existing vocabulary module and are linked
with filters, not copied.

| Id | Chapter | Parts |
|---|---|---|
| L5-01 | Daily-use Vocabulary | home & family · market & money · office & government office · travel · health · study |
| L5-02 | Synonyms | what a synonym is · near-synonyms and context · exam method |
| L5-03 | Antonyms | opposites · prefix antonyms (un-, in-, dis-) · exam method |
| L5-04 | One-word Substitution | people · places · actions & qualities · exam method |
| L5-05 | Idioms and Phrases | what an idiom is (why literal fails) · common idioms by theme · using idioms in writing (and when not to) |
| L5-06 | Phrasal Verbs | verb + particle · separable vs inseparable · 60 essential phrasal verbs by theme |
| L5-07 | Confusing Words | affect/effect, accept/except, … · Bengali-specific confusions (borrow/lend, say/tell, see/look/watch) |
| L5-08 | Commonly Misspelled Words | spelling rules (ie/ei, doubling, -able/-ible) · exam list |
| L5-09 | Word Usage | one word, many parts of speech · collocations (make/do, take/have) |
| L5-10 | Formal and Informal English | register · contractions & slang · formal equivalents for official writing |
| L5-11 | Connectors and Transition Words | addition · contrast · cause & effect · sequence · conclusion |
| L5-12 | Useful Expressions for Writing | opening & closing lines · stating opinions · giving examples · official letters & reports |

### Level 6 — Reading and Writing Skills
| Id | Chapter | Parts |
|---|---|---|
| L6-01 | Reading Comprehension | skimming & scanning · main idea · details · inference · vocabulary in context · answering in your own words |
| L6-02 | Paragraph Writing | topic sentence · supporting sentences · concluding sentence · 100–150 word paragraphs |
| L6-03 | Expansion of an Idea | understanding the idea · structure · model answers |
| L6-04 | Précis Writing *(exam)* | what a précis is · step-by-step method · one-third length & title · common faults · practice passages |
| L6-05 | Summary Writing | summary vs précis · method · practice |
| L6-06 | Letter Writing | informal letter format · formal letter format · tone |
| L6-07 | Formal Applications | to a government officer · leave, complaint, certificate request · format checklist |
| L6-08 | Report Writing *(exam)* | what a report is · newspaper report · official report **from given points** · format, tense and voice · model reports |
| L6-09 | Essay Writing | structure · introduction & conclusion · body paragraphs · model essays |
| L6-10 | Translation: Bengali to English *(exam)* | sentence translation · tense & voice choice · idioms & natural English · paragraph translation |
| L6-11 | Translation: English to Bengali | method · natural Bengali |
| L6-12 | Descriptive Answer Writing | reading the question · planning · word limits & time · presentation |
| L6-13 | Grammar and Error Correction *(exam)* | mixed exam-style drills by category |
| L6-14 | Writing Practice for WBPSC Exams *(exam)* | Clerkship Part-II paper walkthrough (verified pattern) · timed report · timed précis · WBCS Mains English ([!] after verification) |
| L6-15 | Writing Practice for Police SI *(exam)* | [!] built only after the official syllabus is verified (P1-10) |

**Totals:** 7 levels, 98 chapters, ≈ 620 parts. This is a large authoring job; it is done in **content waves**
(§12, phases 2C/3C …) with a quality gate per chapter, never generated in bulk.

### Spoken English curriculum (Section C)
| Level | Modules |
|---|---|
| S1 Speaking Foundations | greetings & goodbyes · introducing yourself · asking basic questions · answering simple questions · everyday expressions (please, sorry, excuse me) |
| S2 Daily Conversations | with friends · with teachers · at the office · shopping · travelling · asking for directions · phone calls |
| S3 Sentence Fluency | thinking in English (no word-by-word translation) · follow-up questions · describing people & places · past experiences · giving opinions |
| S4 Advanced Communication | group discussion · job interview · formal conversations · explaining an idea · agreeing & disagreeing · speaking on an unfamiliar topic |

Each module: dialogue (English, Bengali gloss per line, listen button) · key expressions with Bengali meaning ·
useful vocabulary · pronunciation notes (respelling + TTS) · common speaking mistakes · role-play · speak-and-check ·
text-mode practice.

---

## 5. Lesson content standard

Every part follows the brief's 12-step teaching structure. In the content file these are fields (§6); the reader
shows them in this order, Bengali first, English examples always visible:

1. **কী শিখব?** (what we are learning) 2. **কেন দরকার?** (why it matters) 3. **বাংলায় ধারণা** (basic concept in
Bengali) 4. **বিস্তারিত ব্যাখ্যা** 5. **নিয়ম ও সূত্র** (rules / formula) 6. **ধাপে ধাপে উদাহরণ** 7. **বাংলা থেকে ইংরেজি**
8. **ঠিক বনাম ভুল** 9. **বাঙালি ছাত্রছাত্রীদের সাধারণ ভুল** 10. **বাস্তব জীবনে** 11. **এক নজরে রিভিশন** 12. **অনুশীলন**

Minimums enforced by the validator (per part): ≥ 150 words of Bengali explanation · ≥ 1 rule · ≥ 6 worked examples,
each with Bengali source and a word-by-word breakdown where it teaches structure · ≥ 4 Bengali→English pairs · ≥ 3
correct/incorrect pairs with the reason · ≥ 2 common mistakes · ≥ 3 revision points · ≥ 12 practice items using ≥ 3
item types and all 3 difficulty levels, every item with a Bengali explanation (and for MCQs, why each wrong option
is wrong).

Language progression: Levels 0–2 explain fully in Bengali with English terms introduced in brackets; Levels 3–4 mix;
Levels 5–6 increase English, always keeping a Bengali summary.

---

## 6. Content data format (authoring)

Content is **code in the backend repo** (same as `db/lessons`): reviewed in git, validated at start-up and in
tests, served by the API, answers never shipped to the browser in advance.

```js
// db/english/chapters/L2-02-present-indefinite.js
module.exports = {
  id: 'L2-02', level: 2, number: 2,
  title: { en: 'Present Indefinite Tense', bn: 'Present Indefinite Tense (সাধারণ বর্তমান কাল)' },
  summary: { bn: '…', en: '…' },
  prerequisites: ['L0-05', 'L2-01'],
  examTopics: ['tenses'],                // existing catalogue topics → link to existing exam practice
  status: 'DRAFT',                       // DRAFT | REVIEWED | PUBLISHED (only the owner sets PUBLISHED)
  review: { by: null, at: null, notes: '' },
  parts: [{
    id: 'L2-02-p03', title: { en: 'Positive sentences', bn: 'হ্যাঁ-বাচক বাক্য গঠন' }, minutes: 12,
    concepts: ['tense.present_simple.form', 'sva.third_person_s'],   // ids from db/english/concepts.js
    learn: '…', why: '…', concept: '…', explain: '…',                // Bengali Markdown
    rules: [{ formula: 'Subject + V1 (+s/es) + Object', note: '…' }],
    examples: [{ bn: 'আমি ভাত খাই।', en: 'I eat rice.', breakdown: [['আমি','I','Subject'], ['খাই','eat','Verb'], ['ভাত','rice','Object']], note: '…' }],
    translate: [{ bn: '…', en: '…', literal: '…', note: '…' }],      // literal = the wrong word-by-word version, if useful
    rightWrong: [{ wrong: 'He go to school.', right: 'He goes to school.', why: '…' }],
    mistakes: [{ title: '…', body: '…' }],
    realLife: '…', revision: ['…'],
    items: [ /* practice items, below */ ],
  }],
};
```

**Practice item types** (all graded server-side by `services/english/grading.js`):

| type | Student does | Answer field | Grading |
|---|---|---|---|
| `mcq` | picks 1 of 3–4 options | `answer` index + `whyWrong[]` | exact |
| `fill` | types a word/phrase into a blank (or picks, if `options`) | `accept: []` | normalised match |
| `error` | taps the wrong segment of a sentence | `segments[]`, `wrong` index, `fix` | exact |
| `correct` | rewrites a wrong sentence | `accept: []` | normalised match; near-miss diff shown |
| `translate` | Bengali → English | `accept: []` (several natural versions) | normalised match; if no match: diff + optional AI check (signed-in, counts against quota) |
| `build` | makes a sentence from given words / a pattern | `accept: []` | normalised match |
| `order` | arranges shuffled words | `answer: [...]` | exact sequence |

Common item fields: `id` (`<part>-q<nn>`, never reused), `type`, `difficulty` 1|2|3 (beginner/intermediate/
advanced), `concept` (one concept id), `prompt {bn?, en?}`, `explain {bn}` (why right; for typed items also the
rule), `source: 'original'` (practice items are always original; nothing is labelled PYQ).

**Normalisation for typed answers:** trim, collapse spaces, case-insensitive except the first letter is not
required, final punctuation optional, curly quotes → straight, contractions expanded both ways
(don't ↔ do not). Never fuzzy-accept a different word.

**Concept map** (`db/english/concepts.js`): ~250 fine-grained concept ids (e.g. `article.a_an_sound`,
`tense.present_simple.third_person_s`, `sva.either_or`, `prep.time.in_on_at`), each with Bengali/English title and the
parts that teach it. Every item and every AI-detected error maps to a concept → one place connects Book, Sentence
Builder, Spoken, revision and daily practice.

---

## 7. Database and API

### 7.1 New collections (all `user_id: String`, prefixed `english_`)
| Model | Purpose | Key fields / indexes |
|---|---|---|
| `EnglishProgress` | one doc per user: reading state | `parts: { [partId]: { readAt, completedAt, bookmarked, lastSeenAt } }`, `last: { partId, at }`; unique `user_id` |
| `EnglishConceptState` | spaced revision per concept | `user_id, concept, level (1–3), stage, ease, due_at, seen, correct, wrong, skipped, streak, last_seen_at, last_wrong_at, recent: [last 10 results], item_history: [{ item, at, ok }] (cap 50)`; unique `{user_id, concept}`, `{user_id, due_at}` |
| `EnglishAttempt` | every quiz / mock / daily session | `user_id, kind (part|revision|daily|diagnostic), part?, items: [{ id, concept, type, given, ok, skipped, timeSec }], score, startedAt, submittedAt, token_hash`; `{user_id, submittedAt}`; TTL on unsubmitted (24 h) |
| `EnglishMistake` | mistake notebook | `user_id, source (quiz|sentence|spoken), concept, item? , text_wrong, text_right, explain_bn, count, last_at, resolved_at`; `{user_id, resolved_at, last_at}` |
| `EnglishSubmission` | Sentence Builder history | `user_id, mode (sentence|paragraph|translate|answer|daily), prompt?, text, analysis (validated JSON), provider, model, tokens_in/out, ms, concepts[], error_count, words, created_at`; `{user_id, created_at}` |
| `EnglishAiUsage` | daily AI quota | `user_id, day ('YYYY-MM-DD' IST), calls`; unique `{user_id, day}`; global row `user_id: '*'` for the project cap |
| `EnglishSpokenProgress` | spoken modules | `user_id, lessons: { [id]: { done, attempts, bestMatch } }` |

Indexes are added to `db/indexes.mongo.js` too (the security test checks this).

### 7.2 API (`/api/v1/english`)
| Method & path | Auth | Purpose |
|---|---|---|
| `GET /course` | public | levels + chapters + part titles (no content), status-filtered |
| `GET /chapters/:id` | public | chapter overview |
| `GET /parts/:id` | public | full part content **without** item answers |
| `GET/PUT /progress` | auth | reading state, completion, bookmarks (guest merge on login) |
| `POST /quiz/part` | optional | Mock A: `{ partId, size? }` → items + signed token |
| `POST /quiz/check-item` | optional | instant check of one item (practice mode) |
| `POST /quiz/submit` | optional | grade, store attempt (if signed in), update concept states & mistakes, return per-item explanations + summary |
| `POST /mock/revision` | auth | Mock B: cumulative selection (§8) |
| `GET /results/:attemptId` | auth | stored result |
| `GET /revision/due` | auth | concepts due, recommended parts |
| `POST /daily` | auth | today's generated set (idempotent per day) |
| `GET /dashboard` | auth | all dashboard figures (§9.4) |
| `GET /mistakes` · `PATCH /mistakes/:id` | auth | notebook; mark resolved |
| `POST /write/analyze` | auth + AI limiter + quota | Sentence Builder |
| `GET /write/history` · `GET /write/:id` | auth | history, improvement over time |
| `GET /write/stats` | auth | accuracy, frequent mistakes, complexity trend |
| `GET /spoken` · `GET /spoken/:id` · `PUT /spoken/progress` | public / auth | spoken lessons |
| `POST /spoken/roleplay` | auth + quota | AI role-play turn (text) |

---

## 8. Learning engine (revision, mocks, adaptivity)

All logic lives in `services/english/revision.logic.js` as **pure functions with an injectable RNG and clock**, so
it is fully unit-testable.

**Concept state update** (after every graded item):
- correct: `streak+1`; if not seen in the last 12 h, `stage+1` → `due = now + INTERVALS[stage]`,
  `INTERVALS = [1, 2, 4, 7, 15, 30, 60]` days.
- wrong: `stage = max(0, stage-2)`, `due = now + 1 day`, `last_wrong_at = now`, add/increment mistake.
- skipped: treated as wrong for scheduling, recorded separately (`skipped`).
- "correct but shaky": correct after a wrong on the same concept within 7 days → stage rises by at most 1 and the
  concept stays flagged until 3 correct in a row.
- `mastery = accuracy of recent 10, weighted to recent`; difficulty level per concept: beginner < 0.6 ≤ intermediate
  < 0.85 (with ≥ 8 answers) ≤ advanced. Level is earned by results, not by finishing a chapter.

**Mock A (current part):** 10–15 items from that part, all item types it has, difficulty ramps 1 → 3 (adjusted by
the concept's level), excludes items the student saw in their last 2 attempts at this part when enough remain.

**Mock B (cumulative revision):** pool = items of **completed or quiz-attempted parts** (+ the current part). Size
20 (configurable). Score each candidate concept:
`priority = 3·overdue_days_norm + 3·recent_wrong + 1.5·skipped + 2·(1 − mastery) + 1·days_since_seen_norm
+ 1·is_current_part` → pick concepts by weighted sampling, then for each concept pick an item the student has **not
seen recently**, preferring a **different item type** than last time (same concept, new format), and a difficulty
matching the concept level. Constraints: ≥ 30 % from the current chapter, ≤ 3 items per concept, ≥ 3 item types.
Mastered, not-due concepts still get ~10 % of slots (keeps memory honest).

**After every mock:** score, accuracy, correct / wrong / skipped, time, per-concept and per-chapter table, weak
concepts, "forgotten rules" (concepts that were mastered and are now wrong), recommended parts (deep links), and for
every wrong item: the student's answer, the correct answer, why theirs is wrong, why the right one is right, link to
the teaching part.

**Daily practice** (no deadline, no streak penalty, works after a gap): only from studied parts. Mix ≈ 40 % due
concepts, 20 % recent mistakes (quiz + Sentence Builder), 25 % recently completed parts, 15 % production (one
translation or sentence-building task, one short writing prompt routed to Sentence Builder). Optional diagnostic
items from unstudied parts are clearly labelled "ঐচ্ছিক — এখনো পড়োনি". After a long gap, the set is capped and
starts with the most-forgotten concepts.

**Cross-section loop:** Sentence Builder and role-play errors map to concept ids → `EnglishMistake` + concept state
marked wrong → they appear in Mock B and daily practice, and the student gets the teaching part link. Improvement
is tracked per concept over time (error rate per 100 words in later submissions).

---

## 9. UI/UX plan

### 9.1 Placement
- Nav: child of **"শেখো"** dropdown: "ইংরেজি শেখো — শূন্য থেকে পরীক্ষা পর্যন্ত" → `/english`. No new top tab, the
  dashboard stays unchanged except **one quick-link tuple** in `StudentHome`'s quick-links nav (D-06).
- `/learn/english` (existing exam lessons) gets a small banner linking to the English Book for beginners; each Book
  chapter links back to the matching exam lesson / practice.

### 9.2 Screens
- **English home `/english`:** three large destination cards (Book · Sentence Builder · Spoken), then Continue
  learning (last part), Current chapter + progress, Revision due (count + start), Daily practice, Weak topics (top 3
  concepts with links). Calm, few cards.
- **Book home:** level accordion (L0–L6) with chapter rows (status chip: not started / reading / done / needs
  revision), "suggested next" marker, search.
- **Part reader:** distraction-free column (`max-w-3xl`, comfortable Bengali line-height), left chapter sidebar with
  parts (collapsible drawer on mobile), sticky slim top bar with part progress, sections in the §5 order with clear
  visual blocks (rule box, example table with breakdown chips, ✓/✗ pairs, mistake callouts), bottom bar: Previous ·
  Mark complete · Practice this part (Mock A) · Next. Bookmark toggle. Quick-revision drawer.
- **Quiz / mock:** one item at a time, item-type renderer, practice mode (instant check) vs test mode (check at end),
  result page as in §8.
- **Sentence Builder:** mode tabs (Sentence · Paragraph · Bengali→English · Answer a question · Daily task), text box
  with word/char count, result in the §10.3 order with inline highlights, history and stats tab.
- **Spoken:** module list per level, lesson view (dialogue with per-line 🔊 and Bengali gloss), practice tabs
  (Listen & repeat · Speak & check · Role-play · Text mode).
- Responsive: phone-first stacks; sidebar → drawer; tap targets ≥ 44 px; dark mode; reduced-motion respected.

---

## 10. AI integration plan (Sentence Builder, role-play)

### 10.1 Research summary (2026-12-16; re-check before Phase 4)
- Official docs: rate limits are **per project**, per model, shown in AI Studio, and change over time; daily quotas
  reset at midnight Pacific. Google staff describe the free tier as best-effort and unstable. Some models have no
  free tier. Sources: [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits),
  [Pricing](https://ai.google.dev/gemini-api/docs/pricing),
  [forum](https://discuss.ai.google.dev/t/gemini-api-rate-limits-free-tier/125968).
- Structured output: `generationConfig.responseMimeType: 'application/json'` + `responseJsonSchema`, supported by
  current Flash / Flash-Lite models ([Structured outputs](https://ai.google.dev/gemini-api/docs/generate-content/structured-output)).
- Pricing per 1M tokens (standard, as listed): Gemini 2.5 Flash $0.30 in / $2.50 out; 2.5 Flash-Lite $0.10 / $0.40;
  3.1 Flash-Lite $0.25 / $1.50; 3.5 Flash-Lite $0.30 / $2.50; 3.8 Flash $0.75 / $3.75 until 2026-12-31 then higher.
  One analysis ≈ 1.5 k input + 1.2 k output tokens ≈ **$0.0035 on 2.5 Flash** (≈ ₹0.30) → 1,000 analyses ≈ $3.5.
- **Privacy:** on unpaid usage Google may use prompts and responses to improve products, and human reviewers may
  read them; with Cloud Billing enabled on the project, data is not used for improvement
  ([Terms](https://ai.google.dev/gemini-api/terms), [Data logging](https://ai.google.dev/gemini-api/docs/logs-policy)).

### 10.2 Decisions
- **Provider-independent interface:** `analyze({ mode, text, prompt, level }) → Analysis` with adapters `gemini`
  (REST `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`, key in
  `x-goog-api-key` header), `rules` (offline fallback) and `fake` (tests). Env: `AI_PROVIDER`, `GEMINI_API_KEY`,
  `GEMINI_MODEL`, `AI_TIMEOUT_MS` (20000), `AI_DAILY_LIMIT_PER_USER` (30), `AI_DAILY_LIMIT_GLOBAL` (1000),
  `AI_MAX_CHARS` (1500; 3000 for descriptive answers).
- **Model:** not hard-coded. Phase 4 starts with an **evaluation set of 40 real Bengali-student sentences**
  (articles, SVA, tense, prepositions, literal translations, paragraphs) and compares a Flash model with a
  Flash-Lite model on correctness, false positives and Bengali explanation quality; cheapest model that passes wins.
  Starting candidate: `gemini-2.5-flash` (GA, structured output). Confirm availability with the ListModels API.
- **Security:** key only in backend env; never logged; requests carry no user id, name or email; student text is
  sent with a notice ("ব্যক্তিগত তথ্য লিখো না"). **Free tier only, no billing** (D-07, owner decision 2026-12-16):
  the model choice is restricted to models that have a free tier on the project; the global daily cap is set below
  the project's free RPD shown in AI Studio.
- **Fallback when AI is missing, over quota or failing:** the `rules` checker (capitalisation, end punctuation,
  a/an by sound, he/she/it + base verb, did + V2, double negatives, common Bengali-student patterns, spelling from
  the vocabulary lexicon) — clearly labelled "সাধারণ যাচাই — AI নয়", never claims full correctness; plus "try again
  later".
- **Reliability:** zod-validate the model JSON; one retry on invalid JSON; reject outputs whose `corrected` changes
  meaning drastically (similarity check) → flag "uncertain". Cache by `sha256(mode + normalised text)` for 30 days
  (shared cache contains no user data).

### 10.3 Response schema (shown in this order)
`original` · `corrected` · `verdict` (correct | minor | errors) · `errors[]: { start, end, wrong, right, category
(grammar|tense|sva|article|preposition|vocabulary|spelling|punctuation|structure|clarity|naturalness),
severity (error|style), concept (enum from concepts.js), rule_bn, explain_bn, avoid_bn }` · `steps_bn[]` (build the
correct sentence from scratch) · `alternatives[]: { en, note_bn }` (1–2) · `literal_note_bn` (translation mode) ·
`practice[]: { prompt_bn, answer_en }` (3–5) · `encouragement_bn` (honest, specific). The server adds the lesson
recommendation from `concept` (the model never invents links).

Prompt rules: preserve meaning; do not rewrite style as "errors"; accept valid alternatives and say when several
constructions are correct; explain literal-vs-natural in translation; simple Bengali for a 10-year-old; output only
the JSON schema.

### 10.4 Speech
- TTS: existing `speechSynthesis` (`lib/pronounce.js`).
- Speech recognition: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`, `lang: 'en-IN'`), available
  in Chrome/Edge; in Chrome the audio is processed by Google's servers → shown in a consent note. Feature-detected;
  hidden where unsupported.
- **No pronunciation score.** We show "what we heard" vs the target with word-level match, labelled as a
  recognition check, not a pronunciation grade. Text mode is always available.
- Role-play: scripted branching dialogues first (offline, free); AI free conversation is an optional extra under
  the same quota.

---

## 11. Testing strategy

| Layer | Tests | Command |
|---|---|---|
| Content | `test/englishContent.test.js`: every chapter/part/concept file passes `db/english/validate.js`; ids unique; prerequisites exist; concepts referenced exist; item answers present; MCQ options distinct | `cd EDTECH_BE && node --env-file=test/test.env --test test/englishContent.test.js` |
| Logic | `test/englishRevision.test.js`: state updates, intervals, Mock B constraints, no-repeat, type rotation, daily mix, gap handling (seeded RNG + fixed clock) | same pattern |
| Grading | `test/englishGrading.test.js`: normalisation, contractions, each item type, near-miss | |
| API | `test/englishApi.test.js` (mongodb-memory-server, `x-user-id`): course/parts hide answers, quiz token tamper → 400, submit updates state, auth gates, guest merge | |
| AI | `test/englishAi.test.js` with `fake` provider + stubbed `fetch`: schema validation, retry, timeout → rules fallback, quota per user & global, key never in response/logs | |
| Frontend | `src/test/english*.test.jsx`: home, book navigation (free jump), reader prev/next/complete/bookmark, each item renderer, quiz flow, result page links, Sentence Builder states (loading/error/fallback), spoken feature-detect | `cd EDTECH_FE && npx vitest run src/test/english` |
| Regression | full `npm test` in both repos; compare against known failures (memory: `known-failing-tests`) | |
| Manual | phone (360 px), tablet, desktop; dark mode; Bengali rendering; keyboard only | |

Content QA (per chapter, before `REVIEWED`): grammar of every English sentence · Bengali clarity (a 10-year-old can
follow) · examples correct and natural · difficulty ramps · no duplicate items across parts · exam relevance tag
correct · every item explanation present · no invented PYQ.

---

## 12. Development phases and task checklist

### Phase 1 — Audit and planning
- [x] P1-01 Inspect the existing application (BE + FE), both repos clean on branch `test`
- [x] P1-02 Understand the architecture (§2)
- [x] P1-03 Identify integration points and conflicts (§2.4, §3)
- [x] P1-04 Design the complete curriculum (§4)
- [x] P1-05 Design the learning experience (§5, §8, §9)
- [x] P1-06 Research Gemini API, free tier, pricing, privacy (§10.1)
- [x] P1-07 Create this roadmap
- [x] P1-08 Finalise the technical architecture (§3, §6, §7)
- [x] P1-09 Verify the current official WBPSC Clerkship Part-II and WBCS Mains English syllabus (psc.wb.gov.in) — done 2026-12-27: Clerkship 2024 (Advt. 12/2024) Part-II Group A English 50 marks = report + précis + translation into English, 1 hour shared with Group B; L6-14 corrected. WBCS from 2025: comprehension, précis, usage, short essay, letter/report. Details: `docs/ENGLISH_LEARNING_AUDIT_REPORT.md`. **Current work and progress tracker: `docs/ENGLISH_LEARNING_IMPROVEMENT_PLAN.md`**
- [x] P1-10 Verify the official WB Police SI final-exam English syllabus (wbpolice.gov.in / prb.wb.gov.in) — done 2026-12-18: WBPRB "Information to Applicants" WB Police SI 2024 (05-03-2024, prb.wb.gov.in/uploads/recruitment/170973964879105.pdf) and Kolkata Police SI 2023 revised (29-08-2023, …/169330759270570.pdf), same wording: Final exam Paper-II English, 50 marks, 1 hour, conventional; items: report from points/material, translation into English (from Bengali/Hindi/Urdu/Nepali), précis/summary, correct use of words / correction of sentences / common phrases / synonyms and antonyms. Preliminary has no English section. Older (2019–2021) notices and past papers not checked.
- [ ] P1-11 Owner review of curriculum + decisions D-01…D-07

### Phase 2 — English Book foundation
- [x] P2-01 BE: `db/english/` scaffold — `course.js` (all 98 chapters as TOC, status DRAFT), `concepts.js` (initial set for L0 + L2), `validate.js`, `README.md` authoring guide — done 2026-12-16: `db/english/{course,concepts,index,validate}.js`, `README.md`, `src/services/english/normalize.js`, `test/englishContent.test.js` (8 pass), `npm run english:check`
- [x] P2-02 BE: content loader `services/english/content.js` (+ cache, answer-stripping presenter) — done 2026-12-16; drafts visible when `ENGLISH_SHOW_DRAFTS=true` (default on in development) or admin `?preview=1`
- [x] P2-03 BE: models `EnglishProgress`; routes `GET /course`, `/chapters/:id`, `/parts/:id`, `GET/PUT /progress`; indexes in `db/indexes.mongo.js` — done 2026-12-16: `src/models/EnglishProgress.js`, `src/services/english/progress.service.js`, `src/routes/english.routes.js` (mounted at `/api/v1/english`), `src/config/index.js` (`english.showDrafts`)
- [x] P2-04 BE tests: content + API — done 2026-12-16: `test/englishContent.test.js` (8 pass), `test/englishApi.test.js` (9 pass), shared fixture `test/englishFixture.js`; `test/security.test.js` index check passes
- [x] P2-05 FE: `englishCopy.js`, `englishSource.js` (HTTP + fixture stubs), lazy routes `/english/*`, nav child under "শেখো" (+ update nav tests) — done 2026-12-16: pages lazy-loaded (≈9 KB gzip total); fixture source rejects with OFFLINE
- [x] P2-06 FE: English home (Book card live; Sentence Builder / Spoken cards say "শীঘ্রই আসছে" until built)
- [x] P2-07 FE: Book home (levels, chapters, statuses, free navigation, suggested next) — plus chapter overview page `/english/book/:chapterId` (read-first suggestion, lessons, exam-practice links to the existing `/learn/english/*` lessons)
- [x] P2-08 FE: Part reader (sidebar, sections, prev/next, mark complete, bookmark, quick revision, progress)
- [x] P2-09 FE: guest progress in localStorage + merge on login
- [x] P2-10 FE tests — `src/test/english.test.jsx` (9 pass). [!] Visual check in a real browser (phone / desktop, dark mode) waits for real content (P2-C1); then record it here
- [ ] P2-C1 Content wave 1 (pilot, full quality): **L0-05 Subject, Verb and Object** and **L2-02 Present Indefinite** — all parts, all items; owner review of the pilot sets the standard for everything after
  [!] Both drafts written and valid (2026-12-16): `L0-05-subject-verb-object.js` (7 parts, 91 items) and
  `L2-02-present-indefinite.js` (8 parts, 104 items), `status: 'DRAFT'`. **Waiting for owner review** (read in the app
  at `/english/book/L0-05` in development). Tick only after review; review notes go in each file's `review.notes`

### Phase 3 — Assessment and revision
- [x] P3-01 Item grading service + normalisation (all 7 types) — `src/services/english/grading.js`: `gradeItem(item, response)`
  (mcq `{choice}`, fill `{text}`/`{choice}`, typed `{text}`, error `{segment}`, order `{words}`; empty/malformed = skipped),
  `reveal` (answer + explanation), feedback (mcq whyWrong, typed nearest accepted answer + word diff), `toPublic(item, {rng})`
  (no answers; shuffled order tiles). `test/englishGrading.test.js` 8 pass — also grades every pilot item both ways
- [x] P3-02 Mock A: quiz endpoint, signed token, check-item, submit — `src/services/english/quiz.service.js`;
  `POST /quiz/part` `{partId, mode: practice|test, size 10–15, exclude[]}`, `POST /quiz/check-item` (practice only),
  `POST /quiz/submit` (score, per-concept totals, per-item results). Guests allowed; nothing stored yet (P3-03)
- [x] P3-03 Models `EnglishAttempt`, `EnglishConceptState`, `EnglishMistake`; state updates on submit — pure
  `revision.logic.js`, `attempt.service.js` (once per quiz token; mistakes reopen / resolve), Mock A avoids the last 2
  attempts' items for signed-in students
- [x] P3-04 Mock B selection logic (pure) + endpoint — `revision.logic.selectRevision` + `POST /mock/revision` (auth;
  `{mode, size 10–30, chapterId?, partId?}`); submitted through `/quiz/submit`, stored as kind `revision`
- [x] P3-05 Result summary (topic-wise, weak concepts, forgotten rules, recommendations, per-item explanations, lesson links)
  — pure `summary.logic.js`; submit returns `summary` (stored on the attempt); `GET /results`, `GET /results/:attemptId`
- [x] P3-06 FE: item renderers, quiz page (practice/test modes), result page — `QuizItems.jsx` (one input per type),
  `EnglishQuizPage.jsx` (`/english/book/:chapterId/:partId/practice?mode=`, `/english/revision`), `EnglishResultView.jsx`
- [x] P3-07 FE: mistake notebook page — BE `mistake.service.js`: `GET /mistakes?status=open|resolved|all&concept=`
  (counts, open topics with lesson links, entries), `PATCH /mistakes/:id` `{resolved?, note?}` (owner only);
  `POST /mock/revision` takes `concepts[]` (≤ 20). FE `/english/mistakes` (`EnglishMistakesPage.jsx`); "practise these"
  opens `/english/revision?concepts=…&mode=practice`
- [x] P3-08 Tests (logic, API, FE) — BE `englishGrading`, `englishRevision`, `englishSummary`, `englishApi` (21),
  `englishContent` + security: 58/58; FE `english.test.jsx` 17/17
- [ ] P3-C1 Content wave 2: rest of Level 0 (L0-01…L0-11)
  [!] All 10 drafts written and valid (2026-12-16): L0-01 (5 parts), L0-02, L0-03, L0-04, L0-06, L0-08, L0-09 (3 each),
  L0-07, L0-10, L0-11 (4 each); every part meets the §6 minimums, `npm run english:check` passes. Tick after owner review.

### Phase 4 — Sentence Builder
- [ ] P4-01 Owner: create a free Gemini API key in AI Studio (no billing, D-07); set `GEMINI_API_KEY` in BE env; read the project's free RPM/RPD in AI Studio → set `AI_DAILY_LIMIT_GLOBAL` below it
- [ ] P4-02 Build the 40-sentence evaluation set; choose model (§10.2) — **set built** (`db/english/ai-eval.js`: 30
  with mistakes / 32 expected fixes, 10 correct) + runner `npm run english:ai-eval` (found / fixed / false alarms /
  Bengali / fallbacks / time). Rules baseline 2026-12-16: found 26/32, fixed 25/32, false alarms 0/10. **Open:** run
  with the owner's key for gemini-2.5-flash vs a Flash-Lite model, pick the cheapest that passes, note it here
- [x] P4-03 Provider interface + `gemini` + `rules` + `fake` adapters; config `ai` group — `src/services/english/ai/`
  (`index.analyze({mode, text, task})` → `{source: ai|rules, model, cached, reason, analysis}`); `config.ai` (`AI_PROVIDER`,
  `GEMINI_API_KEY`, `GEMINI_MODEL` default gemini-2.5-flash, `AI_TIMEOUT_MS`, daily limits); no key → rules
- [x] P4-04 Prompt + JSON schema + zod validation + retry + cache — `prompt.js` (student text fenced as data,
  concept ids listed, `PROMPT_VERSION`), `schema.js` (zod + `responseJsonSchema`; `normalize` re-locates error spans,
  drops invented concepts, fixes verdict, flags `uncertain` when < 50 % of words survive), one retry on bad JSON,
  `EnglishAiCache` (30-day TTL, no user data). Rules checker: SVA, do/does/did + V1, modal + V1, have + V3, a/an by
  sound, am/is/are, stative -ing, since/for, double negatives, repeated words, 14 Bengali-English phrases, capitals,
  end mark; verdict "unchecked" when nothing found. `test/englishAi.test.js` 9 pass
- [x] P4-05 Quota (`EnglishAiUsage`), per-user limiter, global cap; errors in Bengali — `quota.service.js` (atomic
  reserve per IST day, per student then global `*`, refund when the global cap refuses); only real model calls count
  (cache hits and rules are free); over quota → rules answer with `reason` USER_QUOTA / GLOBAL_QUOTA;
  `englishWriteLimiter` 10/min per student
- [x] P4-06 `POST /write/analyze`, history, stats; concept mapping → mistakes + concept states — `write.service.js`;
  `GET /write/history`, `GET /write/:id` (owner), `GET /write/stats` (error-free %, errors per 100 words earlier vs
  latest, top 5 mistake topics, usage); error concepts → one wrong per concept in concept states + notebook entries
  (source "sentence"); `EnglishSubmission`. `test/englishWriteApi.test.js` 4 pass
- [x] P4-07 FE writing interface, result view with highlights, history & improvement view — EDTECH_FE
  `EnglishWritePage.jsx` (`/english/write`; home card now opens it)
- [x] P4-08 AI-check option for `translate` items that do not match — `POST /quiz/ai-check` (auth, practice only,
  translate / build / correct items, refused when the answer already matches; question + accepted answers sent as
  reference; uses the daily quota, stored as a Sentence Builder check). FE: "Is my answer also right? Ask the AI"
  under a wrong written answer (signed in). Prompt v2 says reference answers are examples
- [x] P4-09 Tests (fake provider, stubbed fetch, quota, failure → fallback) — BE `englishAi` 9 + `englishWriteApi` 4;
  FE 3 Sentence Builder tests
- [ ] P4-C1 Content wave 3: Level 2 tenses (L2-01…L2-15)

### Phase 5 — Spoken English
- [ ] P5-01 Spoken content format + validator; modules S1 (5) and S2 (7) content
- [ ] P5-02 Lesson view: dialogue, gloss, TTS, expressions, mistakes
- [ ] P5-03 Speak & check (Web Speech API, feature-detected, consent note, transcript diff)
- [ ] P5-04 Scripted role-play; optional AI role-play (quota)
- [ ] P5-05 Text-mode practice; spoken progress
- [ ] P5-06 Tests
- [x] P5-C1 Content: S3, S4

### Phase 6 — Smart learning engine
- [ ] P6-01 Adaptive difficulty per concept wired into Mock A/B and daily
- [~] P6-02 Spaced revision due list + "revision due" surfaces (home "Your revision plan" card, 2026-12-24)
- [ ] P6-03 Daily practice generator + page
- [ ] P6-04 Cross-section loop (Sentence Builder / spoken mistakes → concepts → mocks & daily)
- [~] P6-05 English dashboard (§9.2 home + progress detail) (home redesign 2026-12-24; progress detail still to do)
- [ ] P6-06 Vocabulary Book link-up (save word from a lesson → existing vocabulary module)
- [ ] P6-07 Tests
- [ ] P6-C1 Content wave 4: Level 1 and Level 3

### Phase 7 — Testing and QA
- [ ] P7-01 Navigation, completion, both mocks, cumulative selection, persistence
- [ ] P7-02 AI evaluation re-run on eval set; API failure handling
- [ ] P7-03 Auth & security review (answers never leak, quotas, input limits, key handling)
- [ ] P7-04 Mobile / tablet / desktop, dark mode, accessibility
- [ ] P7-05 Full regression of existing app; fix critical bugs
- [ ] P7-C1 Content wave 5: Level 4, Level 5

### Phase 8 — Final content and product audit
- [ ] P8-C1 Content wave 6: Level 6 (exam chapters after P1-09/P1-10)
- [ ] P8-01 Curriculum completeness vs §4
- [ ] P8-02 Bengali explanation review; examples & exercises review
- [ ] P8-03 Exam relevance check against verified syllabi
- [ ] P8-04 Student flow walkthrough (zero → exam) and cross-section consistency
- [ ] P8-05 Final documentation update

### Optional improvements (add only when they prove useful)
- [~] O-01 Sentence of the Day (from lesson examples; not yet limited to studied concepts) · [ ] O-02 Writing improvement comparison (old vs new) ·
  [ ] O-03 Exam Writing Simulator (timed report/précis with exam-style feedback) · [ ] O-04 Confidence indicator
  (improvements, not just mistakes) · [ ] O-05 English Thinking Practice (picture/situation → sentence, no Bengali)
  (Mistake Notebook, Weak-topic detection, Smart revision and Bengali→English practice are already core tasks above.)

### Content tracker
| Level | Chapters | Drafted | Reviewed | Published |
|---|---|---|---|---|
| L0 | 11 | 11 (all) | 0 | 11 (2026-12-17, owner) |
| L1 | 14 | 14 (all) | 0 | 14 (2026-12-17, owner) |
| L2 | 15 | 15 (all) | 0 | 15 (2026-12-17, owner) |
| L3 | 19 | 19 (all) | 0 | 19 (2026-12-17/18, owner) |
| L4 | 12 | 12 (all) | 0 | 12 (2026-12-18, owner) |
| L5 | 12 | 12 (all) | 0 | 12 (2026-12-18, owner) |
| L6 | 15 | 15 (all) | 0 | 15 (2026-12-18, owner) |
| Spoken | 23 modules | 0 | 0 | 0 |

---

## 13. Session log (latest first)

### 2026-12-24 — Session 15: smart English home and Book redesign
- **Backend.** `GET /english/today` (optionalAuth, no-store), in `services/english/today.service.js`.
  - Sentence of the day: one Bengali→English example per Indian calendar day, from the published lessons' examples (≤12 words, both languages; pool of 2,442). It comes with its breakdown, note and source lesson.
  - For a signed-in student, it also returns:
    - concepts due (5, with mastery and lesson)
    - weak concepts (3)
    - open mistakes
    - last-7-days activity and streak
  - Test in `englishApi.test.js` (22/22).
- **Home** (`EnglishHomePage`):
  - gradient hero with continue/start
  - `TodayPanel` with three cards: sentence of the day (Bengali first, reveal, 🔊 listen); revision plan (guest login prompt); the week
  - `LevelPath`: 7 coloured level tiles with per-level progress and "You are here", each linking to `/english/book#level-N`
  - "Three ways to learn" cards
- **Book** (`EnglishBookPage`):
  - level jump bar (colour, %)
  - coloured level headers with number badge and progress bar
  - only the level being worked on opens; finished levels fold; a `#level-N` link opens and scrolls to that level
  - chapter status circles: number, progress ring, ✓ done, dashed when coming soon; the "Not started" chip is hidden
- **Lesson reader** (`EnglishPartPage`):
  - sticky 12-step bar that highlights the step on screen
  - 🔊 Listen on examples, natural translations and "right" sentences (browser speech)
  - "Test yourself" switch that hides each example's English until tapped
- **Tests.** `src/test/englishToday.test.jsx` (6) is new, plus 1 new reader test; `english.test.jsx` passes 30/30; vite build OK.
- **Next ideas:**
  - daily practice (P6-03)
  - progress detail page

### 2026-12-17 — Session 14: Level 3 content, L3-06 to L3-10
- **Written (EDTECH_BE, all DRAFT, one commit each):** L3-06 WH questions (4 parts, `wh.*`), L3-07 Is / am / are (3, `be.present_*`, `be.place_condition`), L3-08 Was / were (3, `be.past_*`), L3-09 Has / have / had (4, `have.*`), L3-10 Do / does / did (3, `do.*`). `npm run english:check`: 185 concepts, 50 chapter files, all valid.
- **Writer notes:** every short note / explain / whyWrong / revision line needs at least one Bengali letter (the danda does not count), so write "does-এর পরে V1", not "does + V1।". `accept` lists may not hold versions that differ only by commas or contractions (the validator treats them as duplicates).
- **Found:** the owner saw every chapter as "শীঘ্রই আসছে" because the local `.env` has `NODE_ENV=production`, which hides DRAFT content. Added `ENGLISH_SHOW_DRAFTS=true` to the local `.env` (git-ignored); the backend needs a restart. Remove it on a real production server.
- **Published (owner instruction, same day):** all 50 written chapters (L0-01…L3-10) set to PUBLISHED with `review: { by: 'owner', at: '2026-12-17' }` and a note that line-by-line review is still pending. Content + API tests: 30 pass.
- **Then (same session, published directly — owner: "direct publish"):** L3-11 Can / could / may / might (4 parts, `modal.ability|permission|possibility|request_offer`), L3-12 Must / should / would (4, `modal.must|should|would|would_like`), L3-13 There is / there are and It (4, `there.*`, `it.*`). `npm run english:check`: 197 concepts, 53 chapter files, all valid.
- **Then (2026-12-18, published directly):** L3-14 Sentence expansion (4, `expand.*`), L3-15 Joining simple sentences (4, `join.*`), L3-16 Compound sentences (3, `compound.*`), L3-17 Complex sentences (4, `complex.*`). `npm run english:check`: 212 concepts, 57 chapter files, all valid; content + API tests 30 pass.
- **Fixed:** new chapters stayed "শীঘ্রই আসছে" until a restart — the loader re-read chapter files only in development and never re-read `concepts.js`, so a new chapter with new concepts failed validation and was hidden. `src/services/english/content.js` now reloads `concepts.js` with the chapters, and `ENGLISH_WATCH=true` (added to the local `.env`) turns reloading on outside development. One restart needed to load the fix.
- **Then (2026-12-18, published directly):** L3-18 Conditional sentences (4 parts, `cond.zero|first|unless|bengali`), L3-19 Bengali-to-English translation patterns (5, `bnpat.*`). Level 3 complete. `npm run english:check`: 221 concepts, 59 chapter files, all valid.
- **Then (2026-12-18, published directly):** Level 4 — L4-01 Voice change (6 parts, `voice.*`), L4-02 Narration (6, `narr.*`), L4-03 Transformation (5, `transform.*`), L4-04 Degrees of comparison (5, `degree.*`), L4-05 Clauses (5, `clause.*`), L4-06 Phrases (4, `phrase.*`), L4-07 Non-finite verbs (5, `nonfinite.*`), L4-08 Conditional structures (5, `cond2.*`), L4-09 Question tags (4, `tag.*`), L4-10 Advanced prepositions (5, `prep.*`), L4-11 Advanced subject-verb agreement (5, `sva2.*`), L4-12 Common grammatical errors (6, `errors.*`). Level 4 complete. `npm run english:check`: 282 concepts, 71 chapter files, all valid.
- **Split of work (owner, 2026-12-18):** Copilot owns Spoken English (`db/english/spoken*`); Claude writes only Book chapters and commits only its own files.
- **Then (2026-12-18, published directly):** Level 5 — L5-01 Daily-use vocabulary (6 parts, `vocab.*`), L5-02 Synonyms (3, `syn.*`), L5-03 Antonyms (3, `ant.*`), L5-04 One-word substitution (4, `ows.*`), L5-05 Idioms and phrases (4, `idiom.*`), L5-06 Phrasal verbs (4, `phrasal.*`), L5-07 Confusing words (3, `confuse.*`), L5-08 Misspelled words (4, `spell.*`), L5-09 Word usage (3, `usage.*`), L5-10 Formal and informal (3, `register.*`), L5-11 Connectors and transitions (4, `link.*`), L5-12 Expressions for writing (4, `write.*`). Level 5 complete. Book check (`node db/english/validate.js`): 327 concepts, 83 chapter files, all valid. (`npm run english:check` also reports Copilot's in-progress spoken files.)
- **Then (2026-12-18, published directly):** Level 6 — L6-01 Reading comprehension (5 parts, `rc.*`), L6-02 Paragraph writing (4, `para.*`), L6-03 Expansion of an idea (3, `idea.*`), L6-04 Précis (5, `precis.*`), L6-05 Summary (3, `summary.*`), L6-06 Letters (3, `letter.*`), L6-07 Formal applications (3, `appl.*`), L6-08 Reports (4, `report.*`), L6-09 Essays (4, `essay.*`), L6-10 Bengali→English translation (4, `trans.*`), L6-11 English→Bengali translation (3, `ebtrans.*`), L6-12 Descriptive answers (4, `desc.*`), L6-13 Grammar and error correction (4, `spot.*`), L6-14 WBPSC writing practice (4, `wbpsc.*`; exam facts limited to the verified 2023 Clerkship Part-II scheme, student text says to check the latest notice; no WBCS Mains pattern claimed). **L6-15 Police SI held:** not written until P1-10 verifies the official syllabus. Book check: 380 concepts, 97 chapter files, all valid.
- **Then (2026-12-18):** P1-10 verified (see checklist); L6-15 Writing practice for Police SI written and published (4 parts, `police.*`: report, translation, précis, usage), original items only, no PYQ claimed. Coaching-site past-paper topics were not found (no working search); owner allows coaching sites for patterns/examples, labelled separately. **All 98 chapters written.** Book check: 384 concepts, 98 chapter files, all valid; content + API tests 30 pass.
- **Exact next task:** P1-09 (current Clerkship Part-II / WBCS Mains notice) to confirm or extend L6-14; owner line-by-line review of the published L3–L6 chapters; then tick the content-wave checklist items and move to P6/P7.

### 2026-12-16 — Session 13: Level 0 content (P3-C1)
- **Written (EDTECH_BE, all DRAFT):** `db/english/chapters/` L0-01 alphabet-and-sounds · L0-02 vowels-and-consonants ·
  L0-03 words-and-formation · L0-04 parts-of-speech-intro · L0-06 basic-sentence-structure · L0-07 singular-and-plural ·
  L0-08 articles-basic · L0-09 basic-pronouns · L0-10 basic-prepositions · L0-11 basic-helping-verbs. One commit each.
- **Notes for writers:** typed answers forgive case and final punctuation, so capital-letter and punctuation skills are
  tested with mcq / error items, not `correct` / `translate`. Tables do not count toward the 150 Bengali words — each
  explain needs Bengali prose. Every note / explain / whyWrong needs at least one Bengali word.
- **Tested:** `npm run english:check` — 12 chapter files, all valid. App tests deferred to the end (owner request).
- **Then (same session):** L1-01 Noun (6 parts), L1-02 Pronoun (5), L1-03 Verb (4), L1-04 Adjective (5), L1-05 Adverb (5), L1-06 Preposition (5), L1-07 Conjunction (5), L1-08 Interjection (3), L1-09 Articles in detail (5), L1-10 Subject-verb agreement (5), L1-11 Auxiliary verbs (5), L1-12 Modal verbs (6), L1-13 Punctuation & capitals (5, `strictPunctuation` items — grading honours the flag), L1-14 Basic sentence types (5), each with its concepts in `concepts.js`, one commit per chapter.
- **Then (same session):** L2-01 Time & tense (4 parts), L2-03 Present continuous (5), L2-04 Present perfect (5), L2-05 Present perfect continuous (4), L2-06 Past indefinite (5), L2-07 Past continuous (4), L2-08 Past perfect (4), L2-09 Past perfect continuous (3), L2-10 Future indefinite (5), L2-11 Future continuous (3), L2-12 Future perfect (3), L2-13 Future perfect continuous (2), L2-14 Tense comparison (4), L2-15 Common tense errors (4), each with its concepts, one commit per chapter. Level 2 complete (149 concepts, 40 chapter files, all valid).
- **Then (same session):** L3-01 Subject + Verb (4 parts), L3-02 Subject + Verb + Object (4), L3-03 Positive sentences (3), L3-04 Negative sentences (4), L3-05 Interrogative sentences (3), each with its concepts (new groups `pattern.*`, `neg.*`, `q.*`), one commit per chapter. Writer note: grading expands contractions (I'll = I will), so a `correct` item cannot test a contraction — use mcq for that. `npm run english:check`: 167 concepts, 45 chapter files, all valid.
- **Exact next task:** L3-06 WH Questions, then L3-07 to L3-19, then L4–L6, one commit per chapter; owner reviews L0–L3 drafts. App tests at the end.

### 2026-12-16 — Session 12: Sentence Builder (P4-03…P4-07, P4-09)
- **Implemented (EDTECH_BE):** `src/services/english/ai/` — `schema.js` (zod + JSON schema, `normalize`), `prompt.js`,
  `gemini.js` (REST, key in header only, AiError codes), `rules.js` (offline checker, §10.2 list), `fake.js`
  (rules-backed, for tests / local runs), `index.analyze` (cache → quota reserve → model → validate, 1 retry →
  rules fallback with reason). `quota.service.js` (IST day, per student + global), `write.service.js` (concept
  states + notebook entries source "sentence", `EnglishSubmission` history, stats). Models `EnglishAiCache`,
  `EnglishAiUsage`, `EnglishSubmission` (+ indexes). Routes `POST /write/analyze` (auth, 10/min),
  `GET /write/history | /write/stats | /write/:id`. `config.ai`, `.env.example` entries.
- **Implemented (EDTECH_FE):** `EnglishWritePage` (`/english/write`): three modes (sentence / translate / paragraph),
  privacy note, character limit; result: verdict, AI-or-basic-check label with the reason, mistakes marked in the
  student's own text (missing end mark shown as an insertion), corrected text, numbered explanations (rule / why /
  next time), steps, alternatives, literal-vs-natural note, practice with hidden answers, lesson links, checks left
  today; progress panel (total, error-free %, errors per 100 words earlier → latest, frequent mistake topics with
  lesson links, recent writing → open). Source calls + offline fixture stubs; English home card enabled.
- **Tested:** BE English + security 71/71. FE english 20/20; full FE 400/401 (known `patterns.test.jsx`); build ok.
- **Not done / owner:** P4-01 free Gemini key (until then the rules check answers, labelled "not AI"); P4-02
  evaluation set and model choice need the key; real-model output has not been seen yet.
- **Done after this log:** P4-08 (see checklist). **Exact next task:** **P5-01** (old note: P4-08 — "Check with AI" for `translate` / `typed` quiz items whose answer did not match:
  `POST /quiz/ai-check {quizToken, itemId, text}` (auth, practice mode only, quota) → analysis in translate mode with
  the item's Bengali prompt as task and the accepted answers as hints; FE button under the feedback of a wrong
  typed answer.

### 2026-12-16 — Session 11: mistake notebook (P3-07, P3-08)
- **Implemented:** EDTECH_BE `src/services/english/mistake.service.js` — `listMistakes` (status open / resolved / all,
  optional concept; counts; open topics most-first with the lesson to re-read: the mistake's own part when it teaches
  the concept, else the first visible part that does), `updateMistake` (resolve / reopen, personal note ≤ 500 chars,
  owner only, 404 `MISTAKE_NOT_FOUND`). `EnglishMistake.note` field. Routes `GET /mistakes`, `PATCH /mistakes/:id`
  (empty body 400). `createRevisionQuiz` accepts `concepts` (pool limited to those concepts; none → `NOTHING_TO_REVISE`).
  EDTECH_FE `EnglishMistakesPage` (`/english/mistakes`): open / fixed / all, topic chips, each entry with your answer,
  the right answer, the rule, "read again", note, mark fixed / keep; "practise these topics" → revision quiz in practice
  mode on those concepts (quiz page reads `?concepts=&mode=`). Links from the English home revision card and from a
  saved result with wrong answers.
- **Files changed:** BE `src/services/english/{mistake,quiz}.service.js`, `src/models/EnglishMistake.js`,
  `src/routes/english.routes.js`, `test/englishApi.test.js`, this roadmap. FE `src/App.jsx`,
  `src/lib/{englishCopy,englishSource,dataSource}.js`, `src/pages/english/{EnglishMistakesPage,EnglishQuizPage,
  EnglishResultView,EnglishHomePage}.jsx`, `src/test/english.test.jsx` (+3).
- **Tested:** BE English + security 58/58. FE english 17/17; full FE 397/398 (known `patterns.test.jsx`); build ok.
- **Exact next task:** **P4-03** — AI provider interface (P4-01 needs the owner's free Gemini key; P4-02 eval set can
  be drafted alongside): `src/services/english/ai/` with `rules` (offline checks: capital / full stop, a/an, repeated
  word, subject–verb agreement for he/she/it + simple present, common Bengali-English slips) and `fake` adapters,
  `gemini` adapter behind config `ai` (key from env only, never sent to the browser); zod-validated JSON result.

### 2026-12-16 — Session 10: quiz UI (P3-06)
- **Implemented (EDTECH_FE):** `englishSource.js` calls `startEnglishQuiz`, `startEnglishRevision`, `checkEnglishItem`,
  `submitEnglishQuiz`, `getEnglishResults`, `getEnglishResult` (offline fixture source rejects them as OFFLINE).
  `QuizItems.jsx`: one input per item type (mcq / fill-pick radios, typed text, error = tap a segment, order = tap
  tiles, undo), `ItemFeedback` (role=status; right answer, explanation, why-wrong, nearest answer). `EnglishQuizPage`
  (kind part | revision): one question at a time, Previous / Next, "Check" only in practice mode, Submit with an
  unanswered-count confirm, then `EnglishResultView` (score, lessons to re-read, topic table, weak / forgotten, every
  item with your answer, the right answer and the explanation). Part page block 12 has Practice / Test links; English
  home shows a revision card for signed-in students who have started. Guests can practise; the result says it is not saved.
- **Files changed (EDTECH_FE):** `src/App.jsx`, `src/lib/{englishSource,dataSource,englishCopy}.js`,
  `src/pages/english/{QuizItems,EnglishQuizPage,EnglishResultView,EnglishPartPage,EnglishHomePage}.jsx`,
  `src/test/english.test.jsx` (+5 tests). EDTECH_BE: this roadmap.
- **Tested:** `english.test.jsx` 14/14; full FE run 393/395 — the 2 failures are the known `patterns.test.jsx` and
  `arenaTime.test.jsx` (flaky in the full run, passes alone); `vite build` ok.
- **Exact next task:** **P3-07** — BE `GET /mistakes` (open / resolved filter, concept, part; owner only) and
  `PATCH /mistakes/:id` (mark resolved / reopen, personal note), then FE `/english/mistakes` notebook page grouped by
  concept with lesson links and "practise these" (revision quiz on those concepts).

### 2026-12-16 — Session 9: result summary (P3-05)
- **Implemented:** `src/services/english/summary.logic.js` `buildSummary` — per concept (right / wrong / skipped,
  accuracy, level after, lesson link), per chapter, `weak` (< 60 % here or level 1 after), `forgotten` (mastery ≥ 0.6
  with ≥ 2 right before, wrong or skipped now), `recommendations` (≤ 5 lessons, forgotten first, one entry per
  lesson). Lesson link = the item's own part when it teaches the concept, else the first visible teaching part.
  Submit now returns `summary` (replaces the earlier `concepts` field) and stores it on the attempt; the attempt
  service computes concept states before / after first, so "forgotten" uses the state from before the test.
  `GET /results` (owner's list) and `GET /results/:attemptId` (owner only: score, summary, each item with the
  answer given, the right answer, explanation and question from the current content).
- **Files changed (EDTECH_BE):** `src/services/english/{summary.logic,attempt.service,quiz.service}.js`,
  `src/models/EnglishAttempt.js`, `src/routes/english.routes.js`, `test/{englishSummary,englishApi}.test.js`,
  this roadmap.
- **Tested:** English + security 56/56.
- **Exact next task:** **P3-06** — FE (EDTECH_FE): `src/lib/englishSource.js` quiz / revision / results calls +
  fixture stubs; item renderers for all 7 types (`src/pages/english/items/*`: mcq, fill (type or pick), error (tap a
  segment), correct, translate, build, order (tap tiles)); `PartQuizPage` at `/english/book/:chapterId/:partId/practice`
  (practice mode with "Check", test mode; submit), result view (score, per-concept table, weak / forgotten,
  recommendations linking to lessons, every item with right answer and explanation); "Practice this lesson" button
  on the part page replacing the "coming soon" note; Vitest tests. Bengali-first copy in `englishCopy.js`.

### 2026-12-16 — Session 8: revision test, Mock B (P3-04)
- **Implemented:** `selectRevision(pool, states, {size, currentChapter, currentPart, now, rng})` in
  `revision.logic.js` — concept priority per §8 (never-practised = weakness + unseen = 3, no invented overdue bonus),
  weighted sampling, ≤ 3 per concept (relaxed only when the pool is too small), mastered-not-due concepts get ~10 %
  of the slots, per concept prefer items not seen this week, then a type other than last time, then difficulty
  near the concept's level; ≥ 30 % current chapter; ≥ 3 types (never more than the set size); mixed order.
  `quiz.service.createRevisionQuiz` (pool = completed parts from `EnglishProgress` + parts with stored attempts +
  current part; visible parts only; `NOTHING_TO_REVISE` 422 when empty). Tokens now carry kind `k`; item lookup is
  by id across parts (`content.itemWithContext`), so `/quiz/check-item` and `/quiz/submit` serve both kinds.
  Revision attempts are stored with `kind: 'revision'`; each mistake keeps its own part.
- **Files changed (EDTECH_BE):** `src/services/english/{revision.logic,quiz.service,attempt.service,content}.js`,
  `src/routes/english.routes.js`, `test/{englishRevision,englishApi}.test.js`, this roadmap.
- **Tested:** English + security 53/53 (selection over the pilot items with 20 seeds: size, no repeats, cap, types;
  weak concept chosen > 1.5× an average one, mastered gets 1–2 of 20; current chapter ≥ 30 %; recently seen avoided;
  API: 401 guest, 422 nothing studied, 400 size, pool from progress + attempts, stored as revision).
- **Exact next task:** **P3-05** — result summary: `GET /results/:attemptId` (auth, own attempts only) and a
  richer submit summary: topic-wise (per concept with title and its lesson part link), weak concepts (accuracy < 60 %
  in this test or concept level 1), "forgotten rules" (concepts answered right before, wrong now), recommendations
  (parts to re-read, ordered), per-item explanations already in `results`. Pure builder in
  `src/services/english/summary.logic.js`, unit-tested.

### 2026-12-16 — Session 7: attempts, concept states, mistakes (P3-03)
- **Implemented:** `src/services/english/revision.logic.js` (pure, clock passed in: stage ±, 12 h climb gap, due dates
  from `INTERVALS`, shaky flag, weighted mastery of last 10, level 1–3); models `EnglishAttempt`
  (`english_attempts`, unique `{user_id, token_hash}`), `EnglishConceptState` (`english_concept_states`, unique
  `{user_id, concept}`, `{user_id, due_at}`), `EnglishMistake` (`english_mistakes`, unique `{user_id, item}` for quiz
  mistakes); `attempt.service.js` — on a signed-in submit: store the attempt once per token (a re-submit returns the
  first, never counts twice), update concept states, add / reopen mistakes for wrong answers (skipped are not
  mistakes), resolve open ones answered right; `recentItemIds` feeds Mock A's "recently seen". `grading.js` gains
  `answerText` / `rightText`. Submit response adds `recorded`, `attemptId`, `duplicate`.
- **Files changed (EDTECH_BE):** `src/models/{EnglishAttempt,EnglishConceptState,EnglishMistake,index}.js`,
  `db/indexes.mongo.js`, `src/services/english/{revision.logic,attempt.service,quiz.service,grading}.js`,
  `src/routes/english.routes.js`, `test/{englishRevision,englishApi}.test.js`, this roadmap.
- **Tested:** English tests + security 48/48 (revision rules; stored attempt, state, mistake; duplicate submit;
  guests not stored; fresh-first selection from stored attempts; mistake resolved by a later right answer).
- **Exact next task:** **P3-04** — Mock B: pure `selectRevision` in `revision.logic.js` (pool = items of parts the
  student completed or quizzed + current part; concept priority per §8; weighted sampling with injectable rng; ≤ 3 per
  concept, ≥ 3 types, ≥ 30 % current chapter when given, ~10 % mastered-not-due; prefer unseen items and a different
  type than last time) and `POST /mock/revision` (auth) issuing a quiz token of kind `revision` that the existing
  check / submit handle.

### 2026-12-16 — Session 6: part quiz, Mock A (P3-02)
- **Implemented:** `src/services/english/quiz.service.js` — `selectItems` (pure: size, ≥ 1 of every type the part has,
  fresh before recently seen, ordered easy → hard, random within a difficulty), `createPartQuiz` (public items + token
  signed with purpose `english-part-quiz`, 6 h, holding part id, mode and item ids), `checkItem` (practice mode only:
  a test cannot be answered by checking; only issued items), `submitQuiz` (every issued item graded, unanswered =
  skipped; score; per-concept totals weakest first; per-item reveal). Routes in `english.routes.js` with zod bodies and
  two new limiters (`englishQuizLimiter` 60 / 10 min, `englishCheckLimiter` 60 / min). The client sends `exclude`
  (ids seen recently) until attempts are stored server-side (P3-03).
- **Files changed (EDTECH_BE):** `src/services/english/quiz.service.js`, `src/routes/english.routes.js`,
  `src/middleware/rateLimiters.js`, `test/{englishApi,englishGrading}.test.js`, this roadmap.
- **Tested:** English tests 32/32 (API: quiz shape, no answers leak, size cap, exclude, drafts / unknown / bad input
  refused, check in practice, refused in test mode, forged token, foreign item, submit score and concepts; unit:
  selection over every pilot part); `security.test.js` 9/9. Smoke test on the dev server with L0-05-p05.
- **Exact next task:** **P3-03** — models `EnglishAttempt` (user, part, mode, item results, score, time),
  `EnglishConceptState` (user × concept: stage, due, streak, recent answers, mastery, last wrong, shaky flag) and
  `EnglishMistake` (user × item: count, last given answer, resolved); pure `revision.logic.js` for the §8 state update
  (injectable clock); on submit by a signed-in student store the attempt, update states and mistakes; use stored
  attempts for Mock A `exclude` (last 2 attempts of the part). Indexes in `db/indexes.mongo.js`.

### 2026-12-16 — Session 5: grading service (P3-01)
- **Implemented:** `src/services/english/grading.js` — pure grading for all 7 item types, skipped handling, answer
  reveal, wrong-answer feedback (mcq reason; typed: nearest accepted answer with a word-level diff), and
  `toPublic()` that strips every answer field and shuffles order tiles (never into the solved order).
  Error items are graded on the tapped segment; the fix is shown in the reveal (typed fix not graded).
- **Files changed (EDTECH_BE):** `src/services/english/{grading,content}.js`, `test/{englishGrading,englishContent}.test.js`,
  this roadmap.
- **Tested:** `test/englishGrading.test.js` 8/8 — includes a sweep over all 195 pilot items: each accepted answer
  grades right, every other mcq option / error segment / fill option grades wrong, no public item leaks an answer.
  Full BE suite: 688 tests, 679 pass, 9 fail — all 9 pre-existing (the same 7 lesson / pattern / mastery / concept-sheet
  tests fail at commit fc930a5, before any English work, plus the known fact-bank and lexicon tests; K-03).
- **Fixed:** the book showed "0 chapters ready" in development because content was loaded once and `npm run dev`
  restarts only for `src/`. In development the content service now re-reads chapter files when one is saved, added
  or removed (checked at most once a second); elsewhere it still loads once. Test added (`englishContent.test.js`).
- **Exact next task:** **P3-02** — Mock A: `src/services/english/quiz.service.js` + routes `POST /quiz/part`
  (10–15 items, all the part's types, difficulty ramp 1 → 3, public items + HMAC-signed token holding item ids,
  part id, issue time; the secret from config, never sent), `POST /quiz/check-item` (practice mode, one item),
  `POST /quiz/submit` (verify token, grade with `gradeItem`, return per-item results + score; storing attempts and
  concept states is P3-03). zod validation, guests allowed, drafts only when `showDrafts` / admin preview.

### 2026-12-16 — Session 4: pilot content (P2-C1)
- **Implemented:** pilot chapters, full §5 standard, Bengali-first, `status: 'DRAFT'`:
  **L0-05 Subject, Verb and Object** — 7 parts (what a sentence is · subject · verb · object · Bengali S-O-V vs English
  S-V-O · finding S, V, O · building S-V-O from Bengali), 91 items. **L2-02 Present Indefinite** — 8 parts (use ·
  positive and subject–verb link · -s / -es / -ies / has spelling · do not / does not · Do / Does questions and short
  answers · WH questions incl. "who" as subject · Bengali → English traps (তিনি / আপনি, "আছে" = have / has) ·
  routines and an error-spotting checklist), 104 items. Later topics are named, not taught (e.g. a / an → L0-08,
  am / is / are → L0-06, -ing → L2-03).
- **Validator fixes (D-13):** error `fix`, rightWrong pairs and mcq options are compared as exact text (a capital or a
  full stop can be the lesson); the duplicate-question key includes mcq options. Tests added. Concept
  `sentence.capital_full_stop` Bengali title no longer calls the full stop "দাঁড়ি".
- **Files changed (EDTECH_BE):** `db/english/chapters/{L0-05-subject-verb-object,L2-02-present-indefinite}.js`,
  `db/english/{validate.js,concepts.js,README.md}`, `test/englishContent.test.js`, this roadmap.
- **Tested:** `npm run english:check` — 2 chapter files, all valid; BE English tests 17/17; FE `english.test.jsx` 9/9;
  typed contractions (doesn't / don't) match accepted "does not" / "do not".
- **Incomplete:** owner review of both pilots; P2-10 visual check in a real browser (now possible with real content).
- **Exact next task:** owner reviews L0-05 and L2-02 in the app (development shows drafts) and writes notes in
  `review.notes`; apply the notes. Meanwhile, without waiting: **P3-01** — item grading service for all 7 item types
  (`src/services/english/grading.js`, uses `normalize.matches`; mcq index, fill / translate / build / correct typed,
  error segment index + fix, order word list incl. `alsoAccept`), with unit tests over the pilot items.

### 2026-12-16 — Session 3: English Book frontend (P2-05…P2-10)
- **Implemented:** `/english` home (Book card live; Sentence Builder and Spoken marked "coming soon", not links),
  `/english/book` (7 levels, all 98 chapters, statuses, search, suggested next), `/english/book/:chapterId`
  (overview, read-first suggestion, lessons, exam-practice links), `/english/book/:chapterId/:partId` (reader: 12
  steps in order, chapter sidebar / phone drawer, bookmark, mark complete, previous / next across chapters, jump to
  quick revision); guest progress in localStorage, merged once at sign-in; "English" under the "শেখো" menu.
  Backend: chapter overview now returns exam-topic names (`examTopics: [{ code, title }]`).
- **Files changed (EDTECH_FE):** `src/App.jsx`, `src/components/navigation/SiteNav.jsx`, `src/lib/dataSource.js`,
  `src/lib/{englishCopy,englishSource,englishProgress}.js`, `src/hooks/useEnglishProgress.js`,
  `src/pages/english/{shared,EnglishHomePage,EnglishBookPage,EnglishChapterPage,EnglishPartPage}.jsx`,
  `src/test/english.test.jsx`, `src/test/mobileMenu.test.jsx`.
  **(EDTECH_BE):** `src/services/english/content.js`, `test/englishApi.test.js`, this roadmap.
- **Tested:** FE `npx vitest run src/test/english.test.jsx` 9/9; full FE suite 389/390 — the 1 failure is the known
  pre-existing `patterns.test.jsx` "Show next step (1/2)" (untouched files); `npx vite build` OK. BE English tests 17/17.
- **Incomplete:** no lesson content yet, so the reader has only been tested with fixtures; visual check pending.
- **Exact next task:** **P2-C1** — write the pilot chapter `EDTECH_BE/db/english/chapters/L0-05-subject-verb-object.js`
  (all parts, full §5 standard, `status: 'DRAFT'`), check with `npm run english:check`, read it in the app
  (drafts show in development), then `L2-02-present-indefinite.js`. Owner reviews the pilot before more content.
  After the pilot: Phase 3 (P3-01 grading service).

### 2026-12-16 — Session 2: English Book backend foundation (P2-01…P2-04)
- **Implemented:** table of contents (98 chapters), concept map (73 concepts, Levels 0 and 2), content validator
  enforcing §5/§6, typed-answer normaliser, authoring guide; content service (never sends answers), progress model,
  service and API (`GET /course`, `/chapters/:id`, `/parts/:id`, `GET/PUT /progress`).
- **Files changed (EDTECH_BE):** `db/english/{course,concepts,index,validate}.js`, `db/english/README.md`,
  `src/services/english/{normalize,content,progress.service}.js`, `src/models/EnglishProgress.js`,
  `src/models/index.js`, `src/routes/english.routes.js`, `src/routes/index.js`, `src/config/index.js`,
  `db/indexes.mongo.js`, `package.json` (`english:check`), `test/english{Content,Api}.test.js`,
  `test/englishFixture.js`.
- **Tested:** `node --env-file=test/test.env --test test/englishContent.test.js test/englishApi.test.js` → 17/17 pass;
  `test/security.test.js` index check passes; `npm run english:check` → all valid.
- **Owner instruction:** commits carry no AI co-author line (see §14 D-12).
- **Incomplete:** no chapter content yet (P2-C1); frontend not started.
- **Exact next task (done in session 3):** **P2-05** — FE: `src/lib/englishCopy.js`, `src/lib/englishSource.js` (HTTP + fixture stubs),
  lazy routes `/english/*` in `App.jsx`, nav child under "শেখো" in `SiteNav.jsx` (+ update `siteNav`/`mobileMenu`
  tests). Then P2-06…P2-10. In parallel, P2-C1 pilot content (L0-05, L2-02).

### 2026-12-16 — Session 1: audit and roadmap
- **Implemented:** project audit (BE + FE), curriculum, architecture, AI research, this roadmap. No code changed.
- **Files changed:** `EDTECH_BE/docs/ENGLISH_LEARNING_ROADMAP.md` (new; first written at the workspace root, moved
  into the backend repo the same day, D-01).
- **Owner decisions:** D-01 (roadmap in `EDTECH_BE/docs/`), D-07 (free AI only, Gemini free tier).
- **Tested:** nothing to test (no code). Both repos verified clean on branch `test`.
- **Incomplete:** P1-09, P1-10 (official exam syllabi), P1-11 (owner review of curriculum §4 still open).
- **Exact next task (done in session 2):** **P2-01** — create `EDTECH_BE/db/english/` scaffold: `course.js` with the §4 table of
  contents, `concepts.js` for L0 + L2, `validate.js` implementing §5/§6 rules, `README.md`. Then P2-02…P2-04.

---

## 14. Architectural decisions

| # | Decision | Why |
|---|---|---|
| D-01 | Roadmap lives in `EDTECH_BE/docs/` (owner, 2026-12-16) | Workspace root is not a git repo; the backend repo versions it |
| D-02 | One English module inside the existing app; no separate app | Brief §1, §17 |
| D-03 | Routes under `/english/*`; API under `/api/v1/english` | `/learn/english/*` is taken by the existing exam lessons |
| D-04 | Existing 18 English exam lessons + vocabulary module are kept and linked, not duplicated | Avoid duplicate content; they serve exam practice |
| D-05 | English Book items in content files with 7 item types, graded by an English service; not in `questions` | `Question` is MCQ-only and exam-bound; Book needs typed, translate, build and order items |
| D-06 | Nav: child of "শেখো"; dashboard gets one quick link only | Brief: do not redesign the dashboard; nav test expects 5 tabs |
| D-07 | **Free AI only** (owner, 2026-12-16): Gemini API free tier (no billing) as the primary provider, behind a provider interface; key server-side only. Consequences accepted: free-tier prompts may be used by Google and read by reviewers → students see a "no personal information" notice and requests carry no user identity; free quotas are small and can change → strict per-user and global daily caps, response cache, rule-based fallback. Another free provider can be added as a second adapter without code changes elsewhere | Owner decision; brief requires provider independence |
| D-08 | Concept ids are the single link between all sections | Lets every mistake drive lessons, mocks and daily practice |
| D-09 | Content never generated in bulk; per-chapter waves with validator + human review; status DRAFT → REVIEWED → PUBLISHED (owner) | Brief §13 quality rules; same model as the GK books |
| D-10 | Guests may read and take part quizzes; revision, mocks B, daily, AI need sign-in | AI cost and history need an account; learning stays open |
| D-11 | No pronunciation score; recognition-transcript comparison only | Web Speech API cannot measure pronunciation reliably |
| D-12 | Commits are made in the owner's name only, with **no AI co-author trailer**; agents commit locally after each verified step and the owner pushes from GitHub Desktop (the terminal's GitHub account cannot push) (owner, 2026-12-16) | Owner instruction |
| D-13 | Validator compares error fixes, rightWrong pairs and mcq options as exact text, and counts mcq options in the duplicate-question key; typed answers stay forgiving (case, final punctuation, contractions) | A capital letter or a full stop can be the very mistake taught; typed answers that test those use mcq / error items instead |

---

## 15. Known issues

| # | Issue | Status |
|---|---|---|
| K-01 | `EDTECH_BE/src/middleware/admin.js:33` `isAdminRequest` regex `/^[a-fd]{24}$/i` (should be `[a-f\d]`) → admin `?preview=1` rarely works | Pre-existing, out of scope; reported to owner |
| K-02 | Police SI exam is not in the exam catalogue | Needed only for L6-15 framing; decide with owner after P1-10 |
| K-03 | Pre-existing failing/flaky tests (see memory note `known-failing-tests`) | Not regressions; re-check each run |
