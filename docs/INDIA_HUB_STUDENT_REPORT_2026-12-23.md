# ভারত জানো (India Knowledge Hub): what a student misses, and how to make it better

Report for the owner, 2026-12-23. Based on the live pages at `localhost:5173/learn/gk/india` (phone screenshots at
390 px and desktop at 1366 px), the hub code in `EDTECH_FE/src/pages/india` and `src/components/india`, and the
content in `db/india/`.

## 1. Where the hub stands today

| | Now |
|---|---|
| Sections | 16 (West Bengal added today); all have pages |
| Topic pages | 203 published, about 4,000 sourced facts, levels re-set to WBCS |
| Pages with a photo | **5** (wildlife and 3 mountains, 1 river, 1 crop) |
| Pages with a map/diagram | 35 (rivers, minerals, crops, a few others); **none** in history, constitution, defence, economy, science, awards, records, West Bengal |
| Pages with flashcards | 36 (states only) |
| Practice from a page | one "Practise" button that opens the whole GK topic, not this page's facts |
| Sections still thin | economy (no transport, power pages), science (6 pages waiting on a source decision), awards (no Phalke, Jnanpith), West Bengal (no tribes, culture; schemes page has one scheme) |

What already works well: every fact has its official source and exact quote; level switch (Basics / Exam /
Advanced); Exam corner with traps, a memory trick and quick revision; mark studied, bookmark, continue where you
left off; interactive India map; dark mode.

## 2. What a student feels is missing (by importance)

### A. Problems students notice in the first minute

1. **The phone view is cut on the right.** At 390 px wide, titles, the level tabs ("Importa…"), the stats row
   and the "Interactive India map" button run off the screen. Most students use a phone. *Check on a real phone
   first; if confirmed, fix before anything else (desktop must stay pixel-identical: mobile-only rule).*
2. **The hub home is a long list of plain text cards.** 16 cards of the same size with an emoji and two lines.
   Nothing says "start here", nothing shows what is new or how much each section has. On a phone it is a very
   long scroll before anything feels useful.
3. **Topic pages open as a list of closed boxes.** A student sees 8 grey headings and must tap each one.
   The facts look like a document, not a study tool.
4. **Language mixes on one screen.** With the site in English, page text is English but the Exam corner and
   links are Bengali. Bengali-first is right; it should be consistent on one screen.
5. **Almost no pictures.** 198 of 203 pages have no photo. History, constitution, defence, science and awards
   pages are text only. Students remember a monument, a person's face, a medal or a dance far better from a
   picture.

### B. Features students expect from a "learn India" section

| # | Feature | Why a student wants it | Effort |
|---|---|---|---|
| B1 | **Quick test at the end of every page** (5–10 questions from the existing bank, matched to this page's topic and subtopic) | "I read it, now did I learn it?" Today Practise leaves the page and opens the whole GK topic | M (bank exists; needs topic/subtopic tags per page) |
| B2 | **"Asked in WBCS" box per page**: the real WBCS prelims questions (from `db/pyq`, verified answer keys) on this topic, with year | Shows why the page matters; strongest motivation for WBCS students. Only official papers, so the PYQ label is honest | M |
| B3 | **Flashcards on every page** (today only states) | Fast revision on the bus; already built, just needs cards made from each page's level-2 facts | S–M |
| B4 | **Map quiz**: "tap the state / river / park" on the India and West Bengal maps | Map questions are common in WBCS geography; the map is already built (roadmap P9-02/03) | M |
| B5 | **Timelines** for history, national movement, Governors-General, space missions, amendments | Dates are the hardest thing to remember; a line shows order at a glance (V-20, V-23) | M |
| B6 | **Comparison tables**: CAPFs side by side, three armed forces, Fundamental Rights vs DPSP, Lok Sabha vs Rajya Sabha, Himalayan vs Peninsular rivers | WBCS asks "which is correct / not matched"; a table answers those directly | S–M |
| B7 | **Search across the whole hub** (today search works only inside one section) | "Where was Farakka?" Students search by word, not by section | S |
| B8 | **Revision mode**: "what I bookmarked", "what I studied 7 days ago", one-tap mixed test from them | Turns the hub from a book into a revision tool (roadmap P9-04) | M |
| B9 | **Daily "one fact of India"** card on Home and the hub | Brings students back every day; uses existing level-2 facts | S |
| B10 | **Progress per section on the hub card** (x of y pages studied, a small ring) | Today the count shows only inside a section | S |
| B11 | **Download / print a one-page summary** per page (Exam corner + key table) | Students still revise from paper before the exam | S |
| B12 | **Audio: hear the Bengali name and key line** | Helps weak readers; names like ব্রহ্মপুত্র, ঝাড়খণ্ড (roadmap O-03) | M |

### C. Design changes that make it look modern and inviting

1. **Hub home:**
   - top: "Continue" + "Today's fact" + "Asked in WBCS this week" in one row
   - West Bengal card as a wide banner with a picture
   - section cards with a cover photo, page count and a progress ring
   - a "Start here (5 pages every student must know)" strip
2. **Topic page header:** a cover photo or map on the right, the 3–5 "must-know" facts as big cards
   ("At a glance") before the boxes; first box open by default.
3. **Fact rows:** number and date chips in colour (e.g. **১৯৫০**, **৩২ অনুচ্ছেদ**), the star for must-know,
   source numbers smaller.
4. **Section colours:** one soft colour per group (land = green, nation = blue, heritage = amber, West Bengal =
   orange) used on tiles, headers and chips, so students know where they are.
5. **Exam corner:** make it a card students can flip ("trap → why it is wrong"), not a list.
6. **Empty or thin pages:** show "more coming" with the date, and links to the book chapter, instead of a short page
   that looks unfinished.

## 3. Pictures: what to add, and the rules

The code already shows photos (`HubPhoto`: Wikimedia Commons file, caption, credit, licence, opens the Commons page).
Only 5 pages use it. Proposal: **one cover photo per page, 2–4 on pages where a picture teaches something.**

| Section | Pictures that teach | Notes |
|---|---|---|
| History | monuments (Sanchi, Hampi, Qutb Minar, Red Fort), Harappan seals, coins, portraits of reformers | ASI / Commons public-domain photos |
| Classical dances | one photo per dance | label the dance and state |
| World Heritage | each cultural site | ties to the UNESCO list on the page |
| Constitution | Parliament House, Supreme Court, Constituent Assembly photo | no flag or State Emblem as decoration (protected: K-10) |
| Defence | ships, aircraft, regiment insignia only where Commons licence allows | PIB / MoD images are often GODL-India |
| Science, space | portraits of scientists, BARC, rockets, Chandrayaan | ISRO images: check licence per file |
| Awards | the medals (Bharat Ratna, PVC), not people's private photos | |
| Rivers, mountains, parks, West Bengal | dams, peaks, passes, Sundarbans, Darjeeling, Haldia port, Howrah Bridge | |

Rules (already decided, keep them):
- **Only real photos with a licence** (Commons, government GODL); credit shown. No AI pictures of facts, people or
  places: a wrong detail in a picture teaches a wrong fact.
- **Maps and diagrams are drawn by our code from sourced data** (owner OD-2). India's border as the official map.
- Every photo has a Bengali caption saying what it shows, and `alt` text.
- Lazy loading and small sizes (phones on slow data).

## 4. Content gaps students will notice (from the agents' reports today)

- **Economy:** no highways, railways, airports, waterways, corridors or power pages (official sites block automated
  reading; official PDFs can be used).
- **Science:** CSIR, IISc, a full C.V. Raman, Meghnad Saha, J.C. Bose, Ramanujan are written and checked but blocked
  by the source rule; DST, A.P.J. Abdul Kalam and S.N. Bose not written.
- **Awards:** no Dadasaheb Phalke or Jnanpith page; Bharat Ratna list incomplete.
- **West Bengal:** no tribes and languages, no culture and firsts; schemes page has only Swasthya Sathi; many
  WBCS-asked West Bengal facts missing because the WBBSE books are scanned images (OCR would fix most).
- **Defence:** no rank chart.
- Facts WBCS has asked that no official source gave are listed in each agent report; they can be filled once more
  sources are allowed or OCR is done.

## 5. Suggested order of work

| Step | What | Why first |
|---|---|---|
| 1 | Fix the phone overflow (if confirmed on a real phone) | Every student sees it |
| 2 | Source decision (ICAR, CSIR, IISc, institutes, PSUs) + OCR of WBBSE books; fill the gaps in §4 | Content students need for WBCS |
| 3 | B1 quick test per page + B2 "Asked in WBCS" box | Biggest learning value; uses what exists |
| 4 | Pictures: a cover photo for every page, more where they teach (§3) | Biggest change in how attractive it feels |
| 5 | Hub home and topic page redesign (§2C) | |
| 6 | Flashcards on every page, comparison tables, timelines | |
| 7 | Map quiz, revision mode, daily fact, whole-hub search | |
| 8 | Print summary, audio | |

## 6. What I checked and what I did not

- Checked: hub home, a section page and two topic pages (Fundamental Rights, Sundarbans) as screenshots on a 390 px
  phone and 1366 px desktop; counts of photos, visuals and flashcards across all 203 pages; the hub code.
- Not checked: a real phone (the cut-off may come from the headless browser's window size; confirm before fixing),
  dark mode, slow network, screen readers, signed-in progress. The states section was still being re-levelled by
  an agent while these counts were taken.

## 7. Progress (updated 2026-12-24)

| Point | Status |
|---|---|
| A1 phone cut-off | Not a real problem: measured at 390 px, no page is wider than the screen (the cut came from the screenshot tool) |
| A2 / C1 hub home | Done: cover photo and colour band per section, page count, progress, "Start here" strip, today's fact |
| A3 / C2 topic pages | Done: "Key facts at a glance" cards on top; first box opens by default |
| A5 / §3 pictures | In progress: wildlife, states, rivers, mountains, minerals, agriculture done; science/space/defence/economy running; history/constitution/awards/records next |
| B1 + B2 quick test and "Asked in WBCS" | Done: 109 pages show real WBCS prelims questions (456 links, `db/india/pyq_links.json`); tap an answer, it is checked against the official key, with the paper and key links. 5 questions with doubtful keys left out. Facts WBCS asked that pages miss: `india_sources/PYQ_MISSING_FACTS.md` |
| B3 flashcards | Done: pages without written cards get up to 12 cards made from their own facts (159 more pages) |
| B7 whole-hub search | Done: search box on the hub home; Bengali or English; numbers match whole numbers ("21" is not "214"); shows the fact that matched |
| B8 revision | Done (first step): "My revision" on the hub home lists bookmarked pages and pages studied a week or more ago |
| B9 daily fact | Done |
| B10 section progress | Done |
| B11 print | Done: "Print / save PDF" on every topic page opens all boxes and prints without the site menu |
| C3 number chips, C4 section colours | Done |
| B4 map quiz | Done: on the map page, "Find the state" and "From the capital", 10 questions a round, a wrong tap shows both states; tiny UTs left out |
| B5 / B6 timelines and comparison tables | Code done (new `timeline` and `compare` visual types, checked like other visuals: every word from the page's sourced facts). Content being added by agents |
| Still open | A4 language mix (content is Bengali-first; English is missing in some traps); B12 audio; C5 flip cards; §4 content gaps (source decision, OCR; WBCS gaps in `india_sources/PYQ_MISSING_FACTS.md`) |
