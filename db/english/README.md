# English Book content (`db/english/`)

The zero-to-exam English course for Bengali-medium students. Plan, curriculum and decisions:
[`docs/ENGLISH_LEARNING_ROADMAP.md`](../../docs/ENGLISH_LEARNING_ROADMAP.md) (§4 curriculum, §5 lesson standard,
§6 format). Check everything with:

```
npm run english:check                       # = node db/english/validate.js
node db/english/validate.js db/english/chapters/L2-02-present-indefinite.js
```

`test/englishContent.test.js` runs the same checks, so invalid content fails `npm test`.

## Files

| File | What it holds |
|---|---|
| `course.js` | Levels and the table of contents: chapter `id` (`L2-02`), `slug`, `title {en, bn}`, `examTopics` (existing catalogue topics that practise the chapter at exam level), `exam`, `added`. Ids are never reused or renumbered. |
| `concepts.js` | The concept map: `{ id, chapter, title }`. Every practice item and every AI-detected mistake names one concept; this is how a mistake in the Sentence Builder leads to the right lesson part, the revision mock and daily practice. Never rename a used id; retire it with `retired: true`. |
| `chapters/<id>-<slug>.js` | One written chapter. Its file name must match `course.js`. |

## Chapter file

```js
module.exports = {
  id: 'L2-02',
  level: 2,
  status: 'DRAFT',                 // DRAFT → REVIEWED → PUBLISHED (only the owner publishes)
  review: { by: null, at: null, notes: '' },   // REVIEWED / PUBLISHED need by + at
  summary: { bn: '…', en: '…' },
  prerequisites: ['L0-05', 'L2-01'],           // chapters to read first (a suggestion, never a lock)
  parts: [ /* parts, numbered L2-02-p01, -p02 … in order */ ],
};
```

The chapter title comes from `course.js`; it is not repeated in the file.

## Part (the 12-step teaching structure)

Bengali fields are Markdown written in simple, standard West Bengal Bengali, for a student who knows no English.
English terms appear with their Bengali meaning the first time: `Subject (কর্তা)`.

| Field | Step | Minimum |
|---|---|---|
| `id`, `title {en, bn}`, `minutes` (3–40), `concepts: [ids]` | | ≥ 1 concept |
| `learn` | 1. কী শিখব? | Bengali |
| `why` | 2. কেন দরকার? | Bengali |
| `concept` | 3. বাংলায় ধারণা | Bengali |
| `explain` | 4. বিস্তারিত ব্যাখ্যা | Bengali; `learn + why + concept + explain` ≥ 150 Bengali words |
| `rules: [{ formula, note }]` | 5. নিয়ম ও সূত্র | ≥ 1 |
| `examples: [{ bn, en, breakdown?, note? }]` | 6. ধাপে ধাপে উদাহরণ | ≥ 6; `breakdown` rows are `[bengali, english, role]` |
| `translate: [{ bn, en, literal?, note? }]` | 7. বাংলা থেকে ইংরেজি | ≥ 4; `literal` = the wrong word-by-word version, when it teaches something |
| `rightWrong: [{ wrong, right, why }]` | 8. ঠিক বনাম ভুল | ≥ 3 |
| `mistakes: [{ title, body }]` | 9. বাঙালি ছাত্রছাত্রীদের সাধারণ ভুল | ≥ 2 |
| `realLife` | 10. বাস্তব জীবনে | Bengali |
| `revision: [text]` | 11. এক নজরে রিভিশন | ≥ 3 |
| `items: [item]` | 12. অনুশীলন | ≥ 12, ≥ 3 types, difficulties 1, 2 and 3 all present |

## Practice items

Common fields: `id` (`<part id>-q01`…, never reused), `type`, `difficulty` (1 beginner · 2 intermediate ·
3 advanced), `concept` (one concept id), `prompt { bn?, en? }`, `explain { bn }` (why the answer is right, the rule
behind it, the usual trap and one more example; at least 8 words in Levels 0–2; never name an option by its position,
because options are shuffled). Optional `strictPunctuation: true` when punctuation is what is being tested. `source` may only be
`'original'`: practice items are never labelled as previous-year questions.

| `type` | The student… | Fields |
|---|---|---|
| `mcq` | picks one option | `options` (3–4, distinct, no "all/none of the above"), `answer` (index), `whyWrong` (one Bengali reason per option, `null` for the correct one) |
| `fill` | fills the blank `___` | `accept` (all correct fillers); optional `options` to pick from |
| `error` | taps the wrong part of a sentence | `segments` (≥ 3), `wrong` (index), `fix` (the corrected segment) |
| `correct` | rewrites a wrong sentence | `prompt.en` = the wrong sentence, `accept` = every natural correct version. Typed answers ignore case and final punctuation, so teach capital letters and full stops with `mcq` or `error` items instead |
| `translate` | translates Bengali into English | `prompt.bn`, `accept` = every natural correct translation |
| `build` | makes a sentence from words or a pattern | `accept`, optional `words` |
| `order` | puts shuffled words in order | `answer` (the words in order), optional `alsoAccept` (other correct orders) |

Typed answers are compared after normalisation (`src/services/english/normalize.js`): case, extra spaces, curly
quotes, final punctuation and commas are ignored, and contractions match their full form (`don't` = `do not`). A
different word, a missing word or a different word order is never accepted, so **list every correct version in
`accept`** (for example both "He reads a book." and "He is reading a book." when the Bengali allows both).

## Quality checklist (before `REVIEWED`)

The validator checks structure. A person checks the rest, part by part:

- [ ] Every English sentence is grammatical and natural (read it aloud).
- [ ] The Bengali explanation is clear to a 10-year-old; no unexplained jargon; the *why* of each rule is given.
- [ ] Examples move from easy to hard and use familiar, everyday Bengali situations.
- [ ] Each `rightWrong` pair shows a mistake Bengali-medium students really make.
- [ ] Every `accept` list contains all natural answers (no correct answer would be marked wrong).
- [ ] Every MCQ distractor is definitely wrong, and `whyWrong` says why.
- [ ] No item repeats another item in different words; items test the part's concepts.
- [ ] Exam-specific statements are backed by a verified official syllabus (roadmap P1-09/P1-10); nothing is called a
      PYQ.
- [ ] The chapter links back to its prerequisites and does not teach things from later chapters without saying so.

Record the review in `review` and update the content tracker in the roadmap (§12).
