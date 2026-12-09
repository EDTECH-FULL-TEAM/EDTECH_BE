# Batch 12 (2026-12-09): CA monthly pack, WB schemes, Bengal personalities, Computer

The owner asked for the four areas WBPSC asks every year. Today is **2026-12-09**; `accessed_at` is `"2026-12-09"`.

Paths: the repo is `f:\CODE\GIT EDTECH\EDTECH_BE` (older briefs say `E:\EDTECH\backend`; that is the same tree).
Scratch (fetched pages, scripts): `C:\Users\IVDISP~1\AppData\Local\Temp\claude\90db98635f231d10\a1bb3f95-0958-4487-afd8-a38ff129cc09\scratchpad\b12\<your-part>\`.

Read these first; all their rules apply:
- `db/gk/README.md`: the fact record format, question formats and topic packs.
- `db/gk/drafts/BRIEF.md`: sources, allowed and banned REFERENCE sites, practical notes and the validator command.
- `db/gk/drafts/BRIEF_PACKS.md`: topic packs (tables with must_remember / dont_confuse).
- `src/services/gkTaxonomy.js`: topics, code prefixes and subtopic slugs.
- For the CA monthly files: the header of `scripts/generators/factbank/validate.js` and the example
  `scripts/generators/factbank/current_affairs_2026_10.js`.

Rules for every fact:
- `verification.status` is `"UNVERIFIED"`, `method` is `"SOURCE_QUOTE"`, `verified_at` is null, and `bengali_review` is `"PENDING"`. The blind checker decides the final status.
- Every answer needs a verbatim quote from a page you fetched, saved in your scratch folder and checked by script. If you can't source it, drop it and list it in your issues file.
- Before writing a fact, grep `db/gk/*.jsonl`, `db/gk/drafts/**/*.jsonl` and `scripts/generators/factbank/*.js`, so you neither duplicate an existing fact nor contradict one. If you find an existing item that looks wrong or outdated, put it in your issues file with an official quote.
- Bengali in every field, in West Bengal exam style. Fact files use Bengali digits; the CA monthly factbank files use Western digits, like the existing month files.
- Write only your own files in `db/gk/drafts/b12/`. Do not edit published files.
- Validate before you finish: run the gkFacts validator (command in BRIEF.md) for `.jsonl` files, and `node scripts/generators/factbank/validate.js <file>` for month files.

## Part CA1: Current affairs, 23–31 October and 1–30 November 2026: India, economy, schemes, West Bengal
File `b12/ca_2026_11_national.js`, in the month-file shape (`month: '2026-11'`). Put any 23–31 October items in a separate file, `b12/ca_2026_10_tail.js` (`month: '2026-10'`).
- About 25 November items and up to 10 October-tail items: Union Cabinet decisions, new schemes or missions, RBI and economy (data releases, policy), the Supreme Court and constitutional bodies, defence, national appointments, and West Bengal state events.
- Sources: PIB, RBI, MoSPI, sci.gov.in, eci.gov.in, ministry sites, wb.gov.in, egiyan / DD News / News on AIR. Each `src.date` is the event date and must fall inside the file's month.
- Exam level: what a WBPSC/SSC paper would ask (who, what, where, how much, which ministry). No trivia such as tender numbers.
- Do NOT overlap with `scripts/generators/factbank/current_affairs_2026_10.js`, which covers 1–22 October.

## Part CA2: Current affairs, 23–31 October and 1–30 November 2026: world, sports, awards, science, reports, days
File `b12/ca_2026_11_world.js` (`month: '2026-11'`). October-tail items go in `b12/ca_2026_10_tail_world.js`.
- About 25 November items and up to 10 October-tail items: summits and international bodies, bilateral agreements, sports results, awards (national and international), ISRO / DRDO / science, reports and indices (with publisher and India's rank), and important days in November with their 2026 themes where official.
- Sources: PIB, MEA, ISRO, DRDO, the official sites of the bodies (un.org, olympics.com, ICC, FIFA, BWF, nobelprize.org, the awarding body), DD News / News on AIR.
- The same rules about dates and overlap as CA1. CA1 does national topics, so you do not.

## Part S: West Bengal government schemes (facts, topic `west_bengal_gk`, subtopic `schemes`)
File `b12/wb_schemes.jsonl`. Codes **GK-WBG-281 to GK-WBG-310 only**. Issues go in `b12/wb_schemes_issues.json`.
- Missing exam favourites: Lakshmir Bhandar, Krishak Bandhu, Sabooj Sathi, Rupashree, Taruner Swapna, Duare Sarkar, Paray Samadhan, Khadya Sathi, Lok Prasar Prakalpa, Karmashree, Gatidhara, Samabyathi, Manabik, Jai Bangla, Bangla Awas Yojana, Snehalaya, Sikshashree (already GK-WBG-110: don't repeat), Matir Srristi, Chief Minister's Relief Fund, Banglar Bari, Anandadhara (WBSRLM), Prachesta, Muktir Alo, Annapurna Bhandar, and any scheme launched by the new state government (sworn in 9 May 2026, see GK-CA-137).
- **The state government changed in May 2026.** For every scheme, check its official portal or a state notification for its CURRENT status: running, renamed, merged or closed. Write what the source supports, as `fact_kind: "CHANGING"` with `valid_from` and `review_by: "2027-04-30"`. Launch year, department and purpose are STATIC; amounts and current status are CHANGING. Never claim a scheme is still running unless a 2026 source shows that.
- For each scheme: the official English and Bengali names, the launch year, the nodal department, the beneficiaries, and the headline benefit if the portal states it.
- Add one topic pack, **GK-WBG-281 "West Bengal schemes and who they are for"** (Scheme | Department | Beneficiary | Launch year), plus single facts for the exam favourites.
- Official sources only: wb.gov.in, the scheme portals (e.g. socialsecurity.wb.gov.in, wbkanyashree.gov.in, krishakbandhu.net, wbsaboojsathi.gov.in, duaresarkar.wb.gov.in, wbhousing / wbprd.gov.in, wbfood.gov.in), the WB Budget speeches (finance.wb.gov.in), and egazette.wb.gov.in.

## Part P1: Bengal personalities: reformers, Renaissance, freedom fighters (topic `west_bengal_gk`)
File `b12/wb_personalities_1.jsonl`. Codes **GK-WBG-311 to GK-WBG-335 only**. Subtopics `renaissance`, `freedom_movement` and `personalities`.
- Already covered, so don't repeat these (list them in pack.related instead): GK-WBG-006, 007, 008, 009, 020, 222–233.
- **GK-WBG-311 pack "Bengal Renaissance and social reformers"** (Person | Born–Died | Known for):
  - Rammohun Roy, Derozio, Vidyasagar, Debendranath Tagore, Keshab Chandra Sen, Ramakrishna, Vivekananda, Begum Rokeya, Harish Chandra Mukherjee and Michael Madhusudan Dutt
- **GK-WBG-312 pack "Revolutionaries of Bengal"** (Person | Event | Year):
  - Khudiram Bose, Prafulla Chaki, Aurobindo (Alipore Bomb case), Bagha Jatin (Balasore 1915), Surya Sen (Chittagong Armoury Raid 1930), Pritilata Waddedar, Kalpana Datta, Bina Das, Binoy-Badal-Dinesh (Writers' Building 1930), Matangini Hazra and Rash Behari Bose
- **GK-WBG-313 pack "Netaji Subhas Chandra Bose"** (Year | Event):
  - ICS resignation 1921, Congress President 1938 (Haripura) and 1939 (Tripuri), Forward Bloc 1939, the escape in 1941, INA and Azad Hind Government 1943, Parakram Diwas 23 January
- Single facts for exam favourites the packs don't cover in depth: Vivekananda's Chicago 1893 speech and National Youth Day; Derozio and Young Bengal; Begum Rokeya and *Sultana's Dream*; C.R. Das; the Swadeshi-era Bengal leaders; and so on.
- Sources: NCERT (Class 8 *Our Pasts III*, Class 12 *Themes III*), IGNOU eGyanKosh, PIB backgrounders (Parakram Diwas, National Youth Day), netaji.gov.in / the Ministry of Culture, indianculture.gov.in, the National Archives, belurmath.org and the institution's own site. REFERENCE rule as in BRIEF.md.

## Part P2: Bengal personalities: literature, arts, science, cinema, sport (topic `west_bengal_gk`)
File `b12/wb_personalities_2.jsonl`. Codes **GK-WBG-336 to GK-WBG-360 only**. Subtopics `literature_culture`, `personalities` and `sports`.
- Grep first: `literature_culture` already has 37 facts. Do not repeat them.
- **GK-WBG-336 pack "Bengali writers and their famous works"** (Writer | Works | Honour):
  - Bankim Chandra (Anandamath, Vande Mataram), Rabindranath (Gitanjali, Jana Gana Mana, Amar Shonar Bangla), Sarat Chandra, Kazi Nazrul Islam (Bidrohi), Jibanananda Das (Banalata Sen), Bibhutibhushan (Pather Panchali), Tarashankar, Ashapurna Devi (Jnanpith), Mahasweta Devi (Jnanpith, Magsaysay), Sunil Gangopadhyay, Sukumar Ray, Shankha Ghosh (Jnanpith)
- **GK-WBG-337 pack "Bengal in cinema, music and art"** (Person | Field | Known for / Honour):
  - Satyajit Ray (Honorary Oscar 1992, Bharat Ratna), Ritwik Ghatak, Mrinal Sen, Uttam Kumar, Suchitra Sen, Soumitra Chatterjee (Dadasaheb Phalke), Abanindranath Tagore (Bengal School, Bharat Mata), Nandalal Bose (Constitution illustrations), Jamini Roy, Ravi Shankar (Bharat Ratna), Hemanta Mukherjee, Manna Dey (Phalke)
- **GK-WBG-338 pack "Sport: Bengal's names"** (Person | Sport | Honour):
  - Sourav Ganguly, Pankaj Roy, Leander Paes (Olympic bronze 1996, born Kolkata), Chuni Goswami, P. K. Banerjee, Mihir Sen (Palk Strait), Bula Chowdhury, Jhulan Goswami, Dipa Karmakar (Tripura: do NOT include as Bengal), Swapna Barman (Asian Games gold 2018); also Mohun Bagan 1911 IFA Shield.
- Single facts for exam favourites.
- Sources: sahitya-akademi.gov.in, jnanpith.net, padmaawards.gov.in, dff.gov.in / PIB (Phalke), oscars.org, indianculture.gov.in, ngmaindia.gov.in, olympics.com, the Ministry of Youth Affairs & Sports and Arjuna lists (yas.nic.in / PIB), Britannica (REFERENCE rule).

## Part C: Computer awareness (topic `computer_awareness`)
File `b12/computer.jsonl`. Codes **GK-CMP-017 to GK-CMP-060 only**. Use all six subtopics.
- Already covered (don't repeat): CMP-001 to 016 (CPU parts, RAM/ROM/cache, memory units, OS, translators, ASCII/Unicode, IP/MAC, DNS, WWW, network types, Word/PowerPoint/Excel basics, full forms, malware, phishing / IT Act, CERT-In).
- Add:
  - generations of computers and their technology
  - input/output devices
  - storage devices (HDD, SSD, optical, pen drive) and their capacity order
  - binary/decimal/hex conversion basics
  - bits, nibbles and bytes
  - types of computers (super, mainframe, mini, micro); PARAM and India's supercomputers (C-DAC)
  - fathers / pioneers (Babbage, Ada Lovelace, ENIAC, von Neumann)
  - system vs application software; open source; popular operating systems; file extensions (.docx, .xlsx, .pptx, .pdf, .jpg, .exe)
  - Excel functions (SUM, AVERAGE, COUNT, IF, VLOOKUP), the ribbon, mail merge
  - keyboard shortcuts (Ctrl+C/V/X/Z/Y/S/P, F5 slideshow, F7 spelling, Ctrl+Home)
  - networking devices (router, switch, hub, modem, bridge, gateway); protocols (HTTP/HTTPS, FTP, SMTP, POP3, IMAP, TCP/IP)
  - email terms (CC, BCC); browsers and search engines
  - cloud computing, AI / ML basics
  - firewall, antivirus, encryption, OTP / two-factor; cyber-crime helpline 1930 and cybercrime.gov.in
  - Digital India terms: UPI (NPCI), DigiLocker, Aadhaar (UIDAI), BHIM
- Mix in two packs: **GK-CMP-017 "Computer full forms"** and **GK-CMP-018 "Keyboard shortcuts in MS Office"**.
- Sources: NCERT / CBSE / NIOS computer textbooks (ncert.nic.in, nios.ac.in), NIELIT, C-DAC (cdac.in), MeitY, CERT-In, cybercrime.gov.in, NPCI, UIDAI, DigiLocker, Microsoft Support (support.microsoft.com) for shortcuts and Excel functions, and Britannica / university pages under the REFERENCE rule.

## Report
Reply with a short report: items per subtopic or month, formats used, what you dropped and why, any official-source disagreements, and any existing-item issues you found. Also include the exact validator outputs.
