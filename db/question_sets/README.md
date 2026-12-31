# Question sets

Practice questions written for this site, one JSON file per chapter: `<subject>/<topic>.json`. The server loads them
at start (`scripts/seedQuestionSets.js`) when a file changed, in production too. They are always stored as
`ORIGINAL_PRACTICE`, never as previous-year questions.

```json
{
  "subject": "computer",
  "topic": "ms_word",
  "questions": [
    {
      "k": "word-001",
      "c": "right align shortcut",
      "d": 2,
      "q": { "en": "...", "bn": "..." },
      "o": ["correct", "wrong", "wrong", "wrong"],
      "obn": ["...", "...", "...", "..."],
      "why": { "en": "...", "bn": "..." },
      "src": "https://..."
    }
  ]
}
```

- `k` is the permanent identity: the stored code is `WBS-<K>`. Edit a question in place; never reuse a key for another question. To take a question out, set `"off": true` (it is archived, so old attempts keep working).
- The **first option is the correct one**. The loader puts the options in a fixed shuffled order.
- `d` is the difficulty, 1 to 5. `c` is the single point tested, unique in the file.
- Bengali-language questions have only `q.bn` and Bengali options. The same text is stored for the English side, as in the real paper.
- Passage questions carry the whole passage in `q.bn` and the passage number in `p`; a paper takes the questions of one passage together.
- `steps` (a list of `{ en, bn }`) replaces `why` where the working has several steps; `short`, `sub`, `pattern` and `time` are optional.
- `reasoning/` is written by `scripts/exportReasoningSets.js` from the tested generators, because the server never runs generators in production.
- `"plain": true` beside `topic` means ordinary text: marks such as `$`, `#`, `*` and `_` are shown as typed. Without it the text may hold Markdown and `$math$`. A single line end is a line end in both.
- `"code": true` (Information Technology) is ordinary text too, but fenced blocks (```python) and `` `code` `` between backticks are shown as code. Everything else is shown as typed.
- A chart is a fenced block named `chart` inside the question text (both languages), holding JSON the site draws itself (`ExamChart.jsx`): `{type:"bar",unit,labels,series:[{name?,values}]}`, `{type:"pie",unit:"%" or "°",labels,values}` (adds up to 100 or 360) or `{type:"histogram" or "polygon",x,y,edges,values}` (one more edge than values). Every number needed for the answer must be in the block.
- A picture is a fenced block named `figure`, the same in both languages, drawn by the site (`ReasonFigure.jsx`, which lists the shapes): `{panels:[..],options?:[4 pictures]}`. With `options` the four answers are "Figure A" to "Figure D", and they keep that order.
- `agriculture/` and the chapters geometry, trigonometry and data_charts in `quant/` are for ASRB students; who sees them is set in `src/services/examSubjects.js`. `quant/mensuration.json` and `quant/algebra.json` add questions to chapters everyone has.
- `src` is the page the answer was checked on. It is kept for us, not shown in the explanation.

Check the files: `node scripts/seedQuestionSets.js --check`.

`gs/geography.json` belongs to the Geography chapter that every student sees; it is not limited to ASRB.
