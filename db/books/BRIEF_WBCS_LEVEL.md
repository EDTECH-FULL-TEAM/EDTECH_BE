# Brief: bring a study book up to WBCS level

You are improving one or more GK study books in `E:\EDTECH\backend\db\books\<book>\`. Read `db/books/README.md` first: it holds the chapter format, the source rules and the validator.

## Input

`<book>/drafts/wbcs_gaps.json` has two lists:

- **`gaps`**: real WBCS Prelims questions, from official papers, that are mapped to a section where `taught` is false. Each one has the question, the options, the official answer and a mapping note. The chapter cannot answer the question yet.
- **`thin_deep`**: sections whose `deep` text is missing or under 300 characters.

## Goal

Make every chapter teach what WBCS actually asks.

### 1. Close each gap

For each gap:

- Add the missing fact to that section, normally in its `deep` text (Bengali, Markdown).
- If the fact is a short, exam-shaped point, put it in an `exam_note` or `dont_confuse` box instead.
- Back every new fact with a claim, `{id, claim, source, page, quote}`, from an allowed source (see "Sources" below). Then list that claim id in the section's or box's `claims`.
- Once a student reading the chapter could now answer the question, set `taught: true` on that entry in `pyq_map.json`. Leave its note, but add " Taught 2026-12-25." at the end.
- Teach the fact itself, not the question. Do not copy the question, and do not write "WBCS asked this" style lines unless the box is an `exam_note`. Never invent the year or paper.
- If the official answer looks wrong against the sources, do not teach the wrong answer. Leave `taught: false` and list it in your report.
- If several gaps need the same fact, write it once.

### 2. Fill thin deep text

For each `thin_deep` section, write or extend `deep` to 150–450 words of real WBCS-level depth: causes and effects, comparisons, lists that the exam picks from, numbers, and dates. Use only facts that have a claim.

## Sources (owner rules)

Allowed sources:

- The NCERT and WBBSE textbooks already listed in each chapter's `sources`.
- Other NCERT or WBBSE textbook chapters, added to `sources` with an https URL.
- Official Government of India or West Bengal pages (`*.gov.in`, `*.nic.in`, RBI, ECI, ASI, PIB). Record `accessed_at` for these.

Never use Wikipedia, news sites, coaching sites or AI output as a source.

Claim quotes must be verbatim from the source. Keep them short.

If no allowed source has the fact, add it only when it is plain standard textbook knowledge that you are certain of. Note it in the chapter's `verification.notes` as "2026-12-25 WBCS fill: <fact> from standard knowledge, no reachable source", and never build a practice question on it. When unsure, skip it and report it.

## Student text rules

- Bengali, in your own words, never copied paragraphs.
- No source-talk in student text: never "NCERT বলে", "পাঠ্যবইয়ে নেই" and the like.
- Bold the key terms with `**...**`, because the app builds concept maps and video lessons from bold terms.
- Do not change existing practice questions, figures.json, models.json or toc.js.
- Do not touch other books.
- Append to each changed chapter's `verification.notes` string (it is a string, keep the old text): " 2026-12-25 WBCS-level fill: N gaps taught, M sections deepened."

## Finish

1. Run `cd E:\EDTECH\backend && node scripts/validateBooks.js`, and also `node -e "console.log(require('./src/services/books').loadBook('<book>').errors)"` for each of your books. Fix every error. A loader error drops the whole chapter.
2. Report per book:
   - gaps taught, and gaps left with the reason;
   - sections deepened;
   - answer keys you think are wrong;
   - facts added from standard knowledge.

## Practical notes

- One web request at a time, with a generic User-Agent and no email or contact details.
- Do not run background jobs.
