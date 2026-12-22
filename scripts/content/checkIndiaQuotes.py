"""
Checks that every claim quote of an India Knowledge Hub entity (db/india/<section>/<id>.json) appears word for
word in its source PDF. Run it before marking an entity VERIFIED.

    python -I scripts/content/checkIndiaQuotes.py <entity.json> s1=<source1.pdf> [s2=<page.html> ...]

Download each source's `url` first (e.g. https://ncert.nic.in/textbook/pdf/kegy101.pdf, or save an official web
page as .html) and pass the local path under the source's id. A PDF is read page by page; an .html file has its
scripts, styles and tags removed; any other file is read as plain UTF-8 text. Exit code 1 when a quote is missing.

Comparison rules (what a PDF text layer cannot be trusted to keep):
  - case, spaces and line breaks are ignored, and so are hyphens ("north- west" = "north-west");
  - quote marks, primes, dashes and the degree sign all count as one "mark" character, because many NCERT PDFs
    turn ° and — into U+FFFD. Check those glyphs on the rendered page.
Printed page numbers come from the page header/footer and are not checked; the script prints the PDF page.

Needs: pip install pymupdf
"""
import html
import json
import re
import sys
import unicodedata

import pymupdf

MARKS = re.compile("[°´′″'\"‘’“”–—�]")


def norm(text):
    text = unicodedata.normalize("NFKC", text).replace("­", "")
    text = MARKS.sub("�", text)
    text = text.replace("-", "")
    return re.sub(r"\s+", "", text).lower()


def pages_of(path):
    """The source's text, as a list of pages (one page for a web page or text file)."""
    if path.lower().endswith(".pdf"):
        return [p.get_text() for p in pymupdf.open(path)]
    text = open(path, encoding="utf-8", errors="replace").read()
    if path.lower().endswith((".html", ".htm")):
        text = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", text)
        text = re.sub(r"(?s)<[^>]+>", " ", text)
        text = html.unescape(text)
    return [text]


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    sys.stdout.reconfigure(encoding="utf-8")  # python -I ignores PYTHONIOENCODING; quotes carry ° and —
    entity = json.load(open(sys.argv[1], encoding="utf-8"))
    pdfs = dict(arg.split("=", 1) for arg in sys.argv[2:])
    pages = {sid: [norm(p) for p in pages_of(path)] for sid, path in pdfs.items()}
    missing = 0
    quoted = [c for c in entity.get("claims", []) if c.get("kind") != "MAP"]
    measured = len(entity.get("claims", [])) - len(quoted)
    if measured:
        print(f"{measured} MAP claim(s) skipped: measured on the hub map, checked by scripts/validateIndia.js")
    for claim in quoted:
        sid = claim["source"]
        if sid not in pages:
            missing += 1
            print(f"{claim['id']}  MISSING  no file given for {sid}")
            continue
        quote = norm(claim["quote"])
        found = [i + 1 for i, text in enumerate(pages[sid]) if quote in text]
        if found:
            print(f"{claim['id']}  OK       {sid} pdf page {found}  (claim says {claim.get('page')})")
        else:
            missing += 1
            print(f"{claim['id']}  MISSING  {sid}  {claim['quote'][:90]}")
    print(f"{len(quoted) - missing} of {len(quoted)} quotes found")
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
