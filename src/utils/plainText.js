'use strict';

/**
 * The site shows question text as Markdown with $math$. Text typed as it is printed needs two things:
 * line ends that stay line ends, and (for Excel references, file names, "#####") its marks escaped.
 */

/** A single line end stays a line end instead of joining the two lines. */
const keepLines = (s) => String(s).replace(/([^\n\s])[ \t]*\n(?=[^\n])/g, '$1  \n');

/** Text shown exactly as written: no formula, emphasis, heading, list or automatic link. */
function asPrinted(s) {
  return keepLines(
    String(s)
      .replace(/[\\`*_#$<~[\]|]/g, '\\$&')
      .replace(/^(\s*\d+)([.)])(?=\s)/gm, '$1\\$2')
      .replace(/^(\s*)([-+>])(?=\s)/gm, '$1\\$2')
      // U+2060 (no width) stops "www.x.com" and "a@b.com" turning into links inside an option.
      .replace(/(https?:)(?=\/\/)|(www)(?=\.)|(@)(?=[a-z0-9-]+\.[a-z])/gi, '$&\u2060'),
  );
}

/** Text as written, except code: fenced blocks and `code` spans stay Markdown, so a program keeps its shape. */
const withCode = (s) =>
  String(s)
    .split(/(```\w*\n[\s\S]*?\n```|`[^`\n]+`)/)
    .map((part, i) => (i % 2 ? part : asPrinted(part)))
    .join('');

module.exports = { keepLines, asPrinted, withCode };
