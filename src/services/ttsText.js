'use strict';

/**
 * Lesson text → what the neural Bengali voice can read. The model knows only Bengali letters and a little
 * punctuation (not even every Bengali digit), so numbers become words, short English abbreviations are spelled out
 * with Bengali letter names, English glosses in brackets are dropped and other marks become pauses.
 */

const UNITS = (
  'শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চোদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ কুড়ি ' +
  'একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আঠাশ উনত্রিশ তিরিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ ' +
  'সাঁইত্রিশ আটত্রিশ উনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ ' +
  'আটচল্লিশ উনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন উনষাট ষাট একষট্টি ' +
  'বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি উনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর ' +
  'পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর উনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ' +
  'উননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই'
).split(' ');
const HUNDREDS = ['', 'একশো', 'দুশো', 'তিনশো', 'চারশো', 'পাঁচশো', 'ছশো', 'সাতশো', 'আটশো', 'নশো'];
const ORDINALS = ['', 'প্রথম', 'দ্বিতীয়', 'তৃতীয়', 'চতুর্থ', 'পঞ্চম', 'ষষ্ঠ', 'সপ্তম', 'অষ্টম', 'নবম', 'দশম'];
const LETTERS = {
  A: 'এ', B: 'বি', C: 'সি', D: 'ডি', E: 'ই', F: 'এফ', G: 'জি', H: 'এইচ', I: 'আই', J: 'জে', K: 'কে', L: 'এল', M: 'এম',
  N: 'এন', O: 'ও', P: 'পি', Q: 'কিউ', R: 'আর', S: 'এস', T: 'টি', U: 'ইউ', V: 'ভি', W: 'ডাবলিউ', X: 'এক্স', Y: 'ওয়াই', Z: 'জেড',
};

const toLatinDigits = (s) => s.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6));

/** A whole number in Bengali words, Indian grouping (হাজার, লক্ষ, কোটি). */
function numberWords(n) {
  if (n < 100) return UNITS[n];
  if (n < 1000) return [HUNDREDS[Math.floor(n / 100)], n % 100 ? UNITS[n % 100] : ''].filter(Boolean).join(' ');
  const parts = [];
  const add = (v, word) => v && parts.push(`${numberWords(v)} ${word}`);
  add(Math.floor(n / 1e7), 'কোটি');
  add(Math.floor((n % 1e7) / 1e5), 'লক্ষ');
  add(Math.floor((n % 1e5) / 1e3), 'হাজার');
  if (n % 1000) parts.push(numberWords(n % 1000));
  return parts.join(' ');
}

/** 1947 is "উনিশশো সাতচল্লিশ", as years are said; other numbers in full. */
function sayNumber(digits) {
  const n = Number(digits);
  if (!Number.isSafeInteger(n)) return digits.split('').map((d) => UNITS[d]).join(' ');
  if (digits.length > 1 && digits.startsWith('0')) return digits.split('').map((d) => UNITS[d]).join(' ');
  if (n >= 1100 && n < 2000) {
    const head = `${UNITS[Math.floor(n / 100)]}শো`;
    return n % 100 ? `${head} ${UNITS[n % 100]}` : head;
  }
  return numberWords(n);
}

function sayDecimal(intPart, frac) {
  return `${sayNumber(intPart)} দশমিক ${frac.split('').map((d) => UNITS[d]).join(' ')}`;
}

/** Lesson line → speakable Bengali. `allowed` (a Set of characters) removes anything the model cannot read. */
function speakable(text, allowed) {
  let s = toLatinDigits(String(text || ''))
    .replace(/\*\*|__|`/g, '')
    // English glosses in brackets: (luminous), [Article 21]
    .replace(/\(([^()ঀ-৿]*)\)/g, ' ')
    .replace(/\[([^\[\]ঀ-৿]*)\]/g, ' ')
    // 1,23,456 → 123456
    .replace(/(\d),(?=\d)/g, '$1')
    // ordinals: ১ম ২য় ৩য় ৪র্থ ৫ম ৬ষ্ঠ ১০ম
    .replace(/\b(\d{1,2})(?:ম|য়|য়|র্থ|ষ্ঠ|তম)(?![ঀ-৿])/g, (m, d) => (ORDINALS[Number(d)] ? ORDINALS[Number(d)] : `${sayNumber(d)}তম`))
    // ranges: 1947–50, 10-12
    .replace(/(\d)\s?[–—-]\s?(?=\d)/g, '$1 থেকে ')
    .replace(/(\d+)\.(\d+)/g, (m, a, b) => sayDecimal(a, b))
    .replace(/\s?%/g, ' শতাংশ')
    .replace(/(\d+)/g, (m, d) => ` ${sayNumber(d)} `)
    // abbreviations: RBI → আর বি আই; other English words are skipped
    .replace(/\b[A-Z]{2,6}s?\b/g, (w) => ` ${w.replace(/s$/, '').split('').map((c) => LETTERS[c]).join(' ')} `)
    .replace(/[A-Za-z][A-Za-z'’.&-]*/g, ' ')
    .replace(/\s?&\s?/g, ' ও ')
    .replace(/[;:–…]/g, ',')
    .replace(/[“”"«»()[\]{}/\\|#*_=+<>~^]/g, ' ');
  if (allowed) s = [...s].filter((c) => allowed.has(c) || /\s/.test(c)).join('');
  s = s
    .replace(/\s+([,।?!.])/g, '$1')
    .replace(/([,।?!.])(?:\s*[,।?!.])+/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/^[\s,।.]+/, '')
    .trim();
  if (s && !/[।?!.]$/.test(s)) s += '।';
  return s;
}

module.exports = { speakable, numberWords, sayNumber };
