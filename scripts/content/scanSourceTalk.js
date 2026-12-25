/**
 * Finds source-talk in the student-facing text of the study books: text that names or discusses where a fact comes
 * from ("NCERT বলছে", "(PIB)", "যাচাই করা যায়নি"). Owner rule: student text states facts; sources live only in
 * claims, sources and verification notes.
 *
 *   node scripts/content/scanSourceTalk.js [book ...] [--json out.json]
 *
 * Exit code 1 when anything is found. Some hits are legitimate (an organisation that is itself the fact, such as "ASI
 * protects the fort"); those are judged by hand.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '../../db/books');
// Fields that are not shown to students as lesson text.
const SKIP = new Set(['claims', 'sources', 'verification', 'quote', 'note', 'notes', 'questions', 'practice', 'claim', 'url', 'source', 'id', 'code']);
const PUBS = 'NCERT|WBBSE|IGNOU|NIOS|PIB|ASI|MEA|RBI|ECI|UNESCO|e-?PG ?Pathshala|এনসিইআরটি|পর্ষদ|ইগনু';
const PATTERNS = [
  new RegExp(`\\((?:${PUBS})[^)]{0,40}\\)`, 'g'), // "(NCERT)", "(PIB, Ministry of Culture)"
  /NCERT|এনসিইআরটি|পাঠ্যবই|ইগনু|IGNOU|NIOS|e-?PG ?Pathshala/g, // textbook-source names never belong in lesson text
  new RegExp(`(?:${PUBS})[- ]?(?:এর|-এর|র|-র)?\\s*(?:অনুযায়ী|মতে|বলে|বলছে|ভাষায়|তথ্যে|পৃষ্ঠা|পাতা|প্রতিবেদন)`, 'g'),
  /পাদটীকা|উৎসের ভাষায়|উৎসে ধরা|উৎস-পাঠে|ওয়েবসাইট অনুযায়ী|সরকারি বিবরণে|(?:MEA|ISRO|SEBI|ICMR|PIB)[- ]?(?:এর|-এর|র|-র)?\s*(?:বিবরণ|অনুযায়ী)|মূল পাঠে|নিজের পাঠ থেকে/g,
  /যাচাই করা যায়নি|যাচাইকৃত|উৎস অনুযায়ী|উৎসে নেই|সূত্রে নেই|পড়ানো হয়নি|কোনো সূত্রেই|উদ্ধৃতি ছাড়া/g,
];

function scanBook(book) {
  const hits = [];
  const dir = path.join(ROOT, book);
  for (const file of fs.readdirSync(dir).filter((f) => /^ch.*\.json$/.test(f))) {
    const walk = (v, at) => {
      if (typeof v === 'string') {
        for (const re of PATTERNS) {
          for (const m of v.matchAll(re)) {
            hits.push({ book, file, path: at, hit: m[0], context: v.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60).replace(/\s+/g, ' ') });
          }
        }
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${at}[${i}]`));
      else if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) {
          // Practice questions: the stem, options and key stay as written; only the explanation (e) is lesson text.
          if (k === 'questions' && Array.isArray(v[k])) v[k].forEach((q, i) => q && walk(q.e, `${at}.questions[${i}].e`));
          else if (!SKIP.has(k)) walk(v[k], `${at}.${k}`);
        }
      }
    };
    walk(JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')), '');
  }
  return hits;
}

function main(argv) {
  const out = argv.includes('--json') ? argv[argv.indexOf('--json') + 1] : null;
  const named = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--json');
  const books = named.length ? named : fs.readdirSync(ROOT).filter((d) => fs.statSync(path.join(ROOT, d)).isDirectory());
  const hits = books.flatMap(scanBook);
  const per = {};
  for (const h of hits) per[h.book] = (per[h.book] || 0) + 1;
  if (out) fs.writeFileSync(out, `${JSON.stringify(hits, null, 1)}\n`);
  console.log(hits.length, per);
  return hits.length ? 1 : 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { scanBook };
