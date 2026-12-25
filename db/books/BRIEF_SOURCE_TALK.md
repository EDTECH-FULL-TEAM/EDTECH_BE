# Brief: remove source-talk from student text

The owner's rule: student text never names or discusses its sources. Students should read facts, not "NCERT says…".

**Input.** Run `cd E:\EDTECH\backend && node scripts/content/scanSourceTalk.js <book> [<book>…] --json <scratch file>`. It lists every hit in student-facing fields, with its file, JSON path and surrounding text, several per field when there are several. Open the chapter at that path and fix it by hand: read the whole sentence first. The scanner cannot catch everything, so also read the sections around each hit for unlisted citations such as ministry or handbook names, dates when a page was read, or internal claim ids like "(c12)".

**How to fix each kind of hit.** Keep the fact; change only the wording.

- **Citation in brackets**, such as "(NCERT)", "(PIB)", "(WBBSE)", "(ASI)", "(RBI)" or "(NCERT, Class X)": delete the brackets and their contents.
- **Attribution phrase**, such as "NCERT বলছে," "এনসিইআরটি-র ভাষায়", "ASI অনুযায়ী", "PIB-র তথ্যে", "NCERT-র পর্যবেক্ষণ দিয়ে শুরু করো": rewrite the sentence so it states the fact directly. For example, "NCERT বলছে, দরিদ্রদের বেশিরভাগই গ্রামে থাকেন" becomes "দরিদ্রদের বেশিরভাগই গ্রামে থাকেন".
- **Pointers to a textbook figure or page**, such as "NCERT একাদশ শ্রেণি রসায়ন, চিত্র ২.৭ দেখে নাও": remove the pointer. If it carried a fact, keep the fact.
- **Process or limit notes**, such as "যাচাই করা যায়নি", "কোনো সূত্রে নেই; তাই পড়ানো হয়নি" or "আমরা যে … পাতা দেখেছি":
  - delete the note from student text;
  - if the sentence also teaches something, keep that part;
  - move the note itself, in English, to the chapter's `verification.notes` string. Append to it; keep the old text.
- **Two sources disagreeing**, for example two different builders given for one temple: give both facts neutrally, without naming the sources. For example, "কোনো কোনো বিবরণে X, আবার কোথাও Y — দুটি নামই মনে রাখো".
- **A source name that is itself the fact**: keep it. Examples are an organisation or report a question asks about ("RBI-এর রেপো রেট", "PIB কী?") and a book or author name in a literature chapter. Only the citing use goes.

**Do not change:**

- `claims`, `sources`, `quote`, `verification`, `pyq_map.json`, or any question stem (`q`), option (`a`, `w`) or answer key. A question's explanation (`e`) is student text: clean it like the rest;
- figures.json and models.json.

Keep Bengali grammar natural after each edit. Do not leave dangling commas or "তবে," with nothing after it.

**Finish:**

1. Re-run scanSourceTalk.js. Every remaining hit must be a legitimate fact use; list them in your report with the reason.
2. Run `cd E:\EDTECH\backend && node scripts/validateBooks.js` and `node -e "console.log(require('./src/services/books').loadBook('<book>').errors)"` for each book. Fix every error.
3. Report the count fixed per book and anything you were unsure of.

Do not run background jobs.
