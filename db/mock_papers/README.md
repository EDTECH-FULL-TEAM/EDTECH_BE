# Mock papers (/mocks): source-based papers

Each file here is one full mock paper, copied from its source as printed. The importer turns
it into a `mock_papers` document. Students take it on the existing /mocks pages, in printed
order, with the paper's own time and marking.

```
db/mock_papers/<exam_slug>/<import_key>.json
node --env-file=.env scripts/importMockPaper.js db/mock_papers --dry-run   # checks only
node --env-file=.env scripts/importMockPaper.js db/mock_papers --publish   # import + publish
```

## Adding a paper (the repeatable workflow)

1. **Find it.** The paper must be complete, and recent ones come first. Note it in `SOURCES.md`
   with the link, publisher, date and whether it has an answer key. Keep the downloaded PDF in
   `E:\EDTECH\mock_downloads\<exam>\<paper>\`, outside the repo.
2. **Check it isn't here already.** Search `SOURCES.md` for the same title or set number. The
   importer also refuses a paper whose questions mostly match one already stored (80% or more).
   If the same paper appears on another site, add that site to `source.also_at` instead.
3. **Transcribe it.** Copy every question, option, answer and explanation as printed. Fix
   only the formatting (spacing, numbering, broken lines). Never write a missing question,
   option or answer yourself.
   - The answer key has no answer for a question, or the answer it gives is clearly wrong:
     set `"answer": null` (or keep the printed one) with `"needs_review": true` and a
     `review_note`. That question stays in the paper but carries no marks until checked.
   - A question repeated inside the paper stays. The importer only warns about it.
4. **Run `--dry-run`, then `--publish`.**

## File format

```json
{
  "import_key": "wbp-constable-aakash-set-01",
  "title": "WBP Constable Mock Test · Set 01",
  "exam": "WBP_CONSTABLE",
  "subject": "mixed",
  "source": {
    "name": "Aakash WBRS",
    "url": "https://… (page where the paper was found)",
    "file_url": "https://… (direct PDF link, if any)",
    "published_at": "2026-10-14",
    "licence": "personal",
    "also_at": [{ "name": "Other site", "url": "https://…" }],
    "note": "Answer key on the last page."
  },
  "expected_questions": 100,
  "time_limit_min": 60,
  "marking": { "positive": 1, "negative": 0 },
  "difficulty": "moderate",
  "topics": ["GK", "Arithmetic", "Reasoning", "English"],
  "questions": [
    {
      "n": 1,
      "section": "General Knowledge",
      "stem_en": "…",
      "stem_bn": "…",
      "options": ["…", "…", "…", "…"],
      "answer": "B",
      "explanation_en": "… (only if the source gives one)",
      "needs_review": false,
      "review_note": null
    }
  ]
}
```

- `held_on` (`YYYY-MM-DD`) and `sitting` (`"Shift 1"`, `"Session 2"`): for a real exam paper, the exam day and
  session. The exam page (`/exams/...`) sorts and names its cards by them.
- `licence`: use `personal` for a third-party paper (coaching, website, book). It is copied
  for the owner's private study only. `official` is a government exam paper, `own` is
  written for this site. If the site is ever made public, run
  `scripts/importMockPaper.js --unpublish-licence personal` first.
- `auto_publish`: `true` on a checked **official** paper makes the server load and publish it on
  start (production too). An admin who unpublishes it afterwards is respected.
- `notice` (`{en, bn}`): shown above the Start button, e.g. how this year's pattern differs.
- `options_bn`: the options in Bengali, same order, for a paper printed only in English.
- `figure`: picture of a figure question, `/papers/<paper>/<name>.png` (file in `frontend/public/papers`).
- Official papers rarely print explanations. Ours may be added there; the question, options and
  answer stay as printed.
- `answer`: a letter (`"A"` to `"E"`), a 0-based index, or `null`.
- `stem_bn` must be Bengali text and `stem_en` must not be mostly Bengali. Give either one or both.
- Re-importing a file updates its paper unless someone has already attempted it. In that
  case, give the new version a new `import_key`.

## Exam codes

`WBPSC_CLERKSHIP`, `WBPSC_MISC`, `WBP_CONSTABLE`, `WBP_SI`, `KP_CONSTABLE`, `KP_SI`, `WBSETCL_OE`,
`SSC_CGL`, `SSC_CHSL`, `SSC_MTS`, `SSC_GD`.
