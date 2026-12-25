'use strict';

/**
 * Makes the lesson voice clips ahead of time, so the first student to open a lesson does not wait for them.
 * Uses the same lines the "video lesson" player asks for (heading + up to 14 sentences of each section).
 * Slow on a small CPU (a few seconds a line): run it for the books you want, and stop it any time; finished
 * clips stay in the cache.
 *
 *   npm run voice:warm -- science history
 */
const fs = require('fs');
const path = require('path');
const tts = require('../src/services/tts');

const ROOT = path.join(__dirname, '../db/books');
const MAX_LINES = 14;

// Same as frontend SectionVisual plain()/sentencesOf() and SectionLesson lessonSlides().
const plain = (md) =>
  String(md || '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
const sentencesOf = (md) =>
  String(md || '')
    .split(/\n+/)
    .flatMap((p) => p.split(/(?<=[।!?])\s+|(?<=\.)\s+(?=[A-Zঀ-৿*])/))
    .map((s) => s.trim())
    .filter((s) => s && !/^\|/.test(s));
const lessonLines = (section) => [
  section.heading,
  ...sentencesOf(section.standard || section.quick)
    .map(plain)
    .filter((t) => t.length >= 6)
    .slice(0, MAX_LINES),
];

async function main() {
  const books = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(ROOT).filter((b) => fs.statSync(path.join(ROOT, b)).isDirectory());
  console.log(`Voice: ${tts.ENGINE}`);
  for (const book of books) {
    const files = fs.readdirSync(path.join(ROOT, book)).filter((f) => /^ch.*\.json$/.test(f)).sort();
    let made = 0;
    let lines = 0;
    const started = Date.now();
    for (const f of files) {
      const ch = JSON.parse(fs.readFileSync(path.join(ROOT, book, f), 'utf8'));
      for (const s of ch.sections || []) {
        for (const line of lessonLines(s)) {
          if (!/[\u0980-\u09FF]/.test(line || '')) continue;
          lines += 1;
          const text = tts.cleanText(line);
          const key = tts.keyOf(text);
          if (fs.existsSync(path.join(tts.CACHE_DIR, key.slice(0, 2), `${key}.mp3`))) continue;
          try {
            await tts.lineAudio(text);
            made += 1;
          } catch (e) {
            console.warn(`  ${book}/${f}: ${e.message}`);
          }
        }
      }
      console.log(`${book}/${f}: ${lines} lines so far, ${made} new, ${Math.round((Date.now() - started) / 1000)} s`);
    }
  }
  await tts.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
