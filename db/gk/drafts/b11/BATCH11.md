# Batch 11 (2026-12-02): Governors-General & Viceroys, and important years

Owner asked for two things in the history drills:
1. All Governors-General and Viceroys, each with their achievements or special events.
2. A list of important years, each saying why it matters. Only years at exam level, not every year.

Read these first; all their rules apply:
- `drafts/BRIEF.md`: practical notes, allowed and banned REFERENCE sites, the validator command.
- `drafts/BRIEF_PACKS.md` and "Topic packs" in `db/gk/README.md`.
- Example packs: GK-HIS-102 (Battles of Panipat) in `db/gk/indian_history.jsonl`, and GK-IGK-300 in `db/gk/indian_gk.jsonl`.

Rules for every fact:
- Status UNVERIFIED, bengali_review PENDING.
- Each table row and each answer needs an allowed source quote that names the person or year AND the event. A second REFERENCE quote from a different site is fine where no official page exists.
- Drop any row you can't source, and list it in your issues file with the reason. Never write "the source says" in student text.
- Bengali in every field. Use the usual exam spellings: ওয়ারেন হেস্টিংস, লর্ড কর্নওয়ালিস, লর্ড ডালহৌসি, লর্ড ক্যানিং, লর্ড কার্জন and so on.
- Keep events to exam level: 1–3 per person, the ones WBPSC, WBCS, SSC and Railway papers ask about.
- Existing facts to agree with, NOT to repeat as single facts (list them in pack.related): GK-HIS-011 (Plassey, Permanent Settlement), GK-HIS-016 (Rowlatt, Gandhi-Irwin, 1935), GK-HIS-017 (Partition of Bengal), GK-HIS-023 (Sati ban, English education, Doctrine of Lapse), GK-HIS-026 (Regulating Act to GoI Act 1935), GK-HIS-012, 014, 015, 025, 102, 008, 019, 021.

Official and institutional sources worth trying:
- NCERT Class 8 *Our Pasts III*, Class 12 *Themes in Indian History III* (ncert.nic.in textbook PDFs).
- IGNOU eGyanKosh.
- rashtrapatibhavan.gov.in (history of the building and its residents: Viceroys and Governors-General).
- legislative.gov.in and indiacode for Acts.
- PIB backgrounders, and the National Archives (abhilekh-patal).

## Part G: Governors-General and Viceroys (drafter 1)

File `b11/governors.jsonl`, topic indian_history, subtopic `company_rule` (packs 201–202) or `acts_policies` (203–205; use what gkTaxonomy SUBTOPICS allows). Codes **GK-HIS-201 to GK-HIS-239 only**. Issues go in `b11/governors_issues.json`.

Packs (tags governors_general, viceroys, topic_pack). Columns: Name | Term (years) | Key events / achievements (en+bn), with at most 20 rows each:
- **GK-HIS-201 "Governors-General of Bengal (1773–1833)":** Warren Hastings, Cornwallis, John Shore, Wellesley, Minto I, Hastings (Moira), Amherst, William Bentinck (as GG of Bengal 1828–33). Acting holders are optional.
- **GK-HIS-202 "Governors-General of India (1833–1858)":** Bentinck, Auckland, Ellenborough, Hardinge I, Dalhousie, Canning.
- **GK-HIS-203 "Viceroys of India, part 1 (1858–1905)":** Canning, Elgin I, John Lawrence, Mayo, Northbrook, Lytton, Ripon, Dufferin, Lansdowne, Elgin II, Curzon.
- **GK-HIS-204 "Viceroys of India, part 2 (1905–1947)":** Minto II, Hardinge II, Chelmsford, Reading, Irwin, Willingdon, Linlithgow, Wavell, Mountbatten.
- **GK-HIS-205 "Governors-General of independent India (1947–1950)":** Mountbatten, C. Rajagopalachari. In must_remember, the office ended on 26 Jan 1950.

Each pack needs must_remember and dont_confuse. The classic traps:
- Bentinck: GG of Bengal, then the first GG of India.
- Canning: the last GG and the first Viceroy.
- Hardinge I vs Hardinge II, Minto I vs Minto II, Elgin I vs Elgin II.
- Ripon: local self-government, the 1881 census, the Ilbert Bill.
- Mayo: the 1872 census, and assassinated in office.
- Clive is the Governor of Bengal, not a Governor-General.

Single facts GK-HIS-210 to 239, one per exam favourite that isn't already a single fact. 1–2 questions each (DIRECT / MATCH / CHRONOLOGY):
- first GG of Bengal (Warren Hastings, Regulating Act 1773), first GG of India (Bentinck, Charter Act 1833), first Viceroy (Canning, GoI Act 1858)
- last Viceroy and first GG of free India (Mountbatten), first and only Indian GG (Rajagopalachari)
- Subsidiary Alliance (Wellesley 1798), Vernacular Press Act (Lytton 1878), Ilbert Bill (Ripon 1883), local self-government resolution (Ripon 1882)
- first census 1872 (Mayo) and first synchronous census 1881 (Ripon), Mayo assassinated 1872
- Delhi Durbar 1911 and capital to Delhi (Hardinge II), Morley-Minto reforms 1909 (Minto II), Montagu-Chelmsford 1919 (Chelmsford)
- Simon Commission (Irwin), August Offer 1940 and Cripps 1942 (Linlithgow), Wavell Plan / Simla Conference 1945 (Wavell)
- first railway 1853 (Dalhousie), Wood's Despatch 1854 (Dalhousie)

Skip any of these an existing fact already covers. PAIRS or MATCH questions across the packs are welcome.

## Part Y: Important years (drafter 2)

File `b11/years.jsonl`, topic indian_history. Codes **GK-HIS-250 to GK-HIS-279 only**. Issues go in `b11/years_issues.json`.

Packs (tags important_years, chronology, topic_pack). Columns: Year | Event | Why it matters (en+bn). "Why it matters" is one short line on the consequence asked in exams, e.g. "1757 Plassey: the start of British political power in Bengal". At most 20 rows each, only exam-level years:
- **GK-HIS-250 "Important years: ancient India":** e.g. 326 BCE Alexander's invasion, c.321 BCE Chandragupta Maurya, c.261 BCE Kalinga war, 78 CE Saka era, c.320 CE Gupta era, 1191/1192 Tarain.
- **GK-HIS-251 "Important years: medieval India":** e.g. 1206 Delhi Sultanate, 1398 Timur, 1498 Vasco da Gama at Calicut, 1526 Panipat I, 1556 Panipat II, 1565 Talikota, 1576 Haldighati, 1600 East India Company, 1674 Shivaji's coronation, 1739 Nadir Shah, 1761 Panipat III.
- **GK-HIS-252 "Important years: Company rule to the Congress (1757–1885)":** e.g. 1757 Plassey, 1764 Buxar, 1765 Diwani, 1773 Regulating Act, 1793 Permanent Settlement, 1829 Sati ban, 1835 English Education, 1853 first railway, 1857 Revolt, 1858 Crown rule, 1885 INC.
- **GK-HIS-253 "Important years: the freedom struggle (1905–1950)":** e.g. 1905 Partition of Bengal, 1906 Muslim League, 1907 Surat split, 1909 Morley-Minto, 1911 annulment and capital shift, 1916 Lucknow Pact, 1919 Jallianwala Bagh, 1920 Non-Cooperation, 1922 Chauri Chaura, 1928 Simon Commission, 1929 Purna Swaraj, 1930 Dandi, 1931 Gandhi-Irwin Pact, 1935 GoI Act, 1942 Quit India, 1946 Cabinet Mission, 1947 Independence, 1950 Republic.

Questions inside the packs:
- CHRONOLOGY: arrange 4 events in order.
- "In which year …".
- "What happened in …".

Make the wrong options plausible: nearby years, and the classic mixes like 1905/1911, 1919/1920 and 1929/1930.

No new single facts unless a year has an exam-favourite detail that no existing fact covers (GK-HIS-260 to 279, at most 10).

## Both drafters

- **linked_existing:**
  - Grep `db/pyq/*.json`, `scripts/generators/**/*.js` and `db/gk/*.jsonl` for stems on your rows ("Governor-General", "Viceroy", "ভাইসরয়", "বড়লাট", the person's name, "in which year").
  - Stems about your new facts go in that fact's `linked_existing`, verbatim and copied by script.
  - Stems about existing facts go in `b11/existing_links_<part>.json`. Don't edit existing facts.
- **Validate** with the BRIEF.md validator command. It must pass.
- **Report back:**
  - rows kept, rows dropped and why
  - which source supports each pack
  - any place where sources disagree, especially terms of office
