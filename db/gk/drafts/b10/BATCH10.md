# Batch 10 (2026-12-01): Bharat Ratna firsts + Param Vir Chakra firsts & full list

Owner asked (drill "National awards", /learn/gk/drill/national_awards): a table of Bharat Ratna firsts (first recipient,
first woman, first sportsperson, first Bengali, first foreigner ...) and the same for the Param Vir Chakra.

Read first, all rules apply: `drafts/BRIEF.md` (incl. Practical notes, allowed/banned REFERENCE sites, validator command),
`drafts/BRIEF_PACKS.md`, "Topic packs" in `db/gk/README.md`, `drafts/b5/BATCH5_TITLES.md` (quote must name the person AND the
answer). Example packs: GK-IGK-300 in db/gk/indian_gk.jsonl, drafts/b9/dances.jsonl. Status UNVERIFIED, bengali_review PENDING.
Never write "the source says" in student text. Drop anything without an allowed quote and list it in `b10/issues.json`.
Existing facts to agree with (do NOT repeat as single facts): GK-SGK-104 (first Bharat Ratna C. Rajagopalachari 1954),
GK-SGK-110/111 (PVC criteria, origin 1950), GK-SGK-112 (Major Somnath Sharma first PVC). Put them in pack.related.

Output file: `b10/awards_firsts.jsonl`, topic static_gk, subtopic awards_honours, codes GK-SGK-430 upward.

## Pack GK-SGK-430 "Bharat Ratna: the firsts" (tags bharat_ratna, civilian_honours, topic_pack, firsts)
Table columns: Record | Recipient | Year  (en+bn). Candidate rows (keep only sourced):
first recipients 1954 (C. Rajagopalachari, S. Radhakrishnan, C. V. Raman: one row each or one row "first three"),
first woman (Indira Gandhi 1971), first sportsperson (Sachin Tendulkar 2014; also youngest), first Bengali (Dr B. C. Roy 1961),
first foreigner / non-Indian (Khan Abdul Ghaffar Khan 1987; Nelson Mandela 1990 second), first naturalised citizen (Mother Teresa 1980),
first posthumous (Lal Bahadur Shastri 1966), first scientist (C. V. Raman 1954), first musician (M. S. Subbulakshmi 1998),
first film actor (M. G. Ramachandran 1988), first film-maker (Satyajit Ray 1992). Max 20 rows.
"First X" derived from the official year-wise list (MHA / padmaawards.gov.in Bharat Ratna list PDF) is acceptable ONLY when the
full list makes it unambiguous; say in verification notes which rows are derived. Prefer a second REFERENCE quote that says "first".
Bengali/"first Bengali" and "first foreigner" are the usual exam traps: in dont_confuse explain Mother Teresa (naturalised Indian,
1980) vs Khan Abdul Ghaffar Khan (first non-Indian, 1987), and C. V. Raman (worked in Calcutta, not Bengali) vs B. C. Roy.

## Pack GK-SGK-431 "Param Vir Chakra: the firsts and records" (tags param_vir_chakra, gallantry_awards, defence, topic_pack, firsts)
Table columns: Record | Recipient | Year. Candidate rows: first recipient (Maj Somnath Sharma 1947), only Air Force recipient
(Fg Offr Nirmal Jit Singh Sekhon 1971), only UN-mission recipient (Capt G. S. Salaria, Congo 1961), youngest (Grenadier Yogendra
Singh Yadav, Kargil 1999), first living recipient (only if an allowed source says so), Siachen (Bana Singh 1987),
Sri Lanka/IPKF (Maj R. Parameswaran 1987), 1965 war (CQMH Abdul Hamid; Lt Col A. B. Tarapore), first/most recent etc.
must_remember: PVC instituted 26 Jan 1950 with effect from 15 Aug 1947; no Navy recipient; total number of recipients (sourced);
designed by Savitri Khanolkar (only if sourced).

## Packs GK-SGK-432 / GK-SGK-433 "Param Vir Chakra: full list" part 1 (1947-1965) and part 2 (1971-1999)
Columns: Recipient | Year | Operation / war  (war column values: 1947-48 J&K, Congo 1961, 1962 China, 1965 Indo-Pak,
1971 Indo-Pak, 1987 (Siachen / Sri Lanka), 1999 Kargil). Official source: Indian Army / indianarmy.nic.in PVC list,
gallantryawards.gov.in. Unit column optional (keep to 4 columns max).

## Single facts GK-SGK-434..  one per "first" that is not already a single fact (first woman, first sportsperson,
first Bengali, first foreigner, only IAF PVC, youngest PVC ...), 1-2 questions each; MATCH/PAIRS questions inside the packs.

## linked_existing
grep db/pyq/*.json, scripts/generators/**/*.js, db/gk/*.jsonl for stems on these firsts ("first woman" + Bharat Ratna,
"first foreigner", "Param Vir", "পরমবীর", "ভারতরত্ন" ...). Stems about your new facts go into that fact's linked_existing
(verbatim, copied by script). Stems about existing facts (SGK-104/112): list in `b10/existing_links.json`, don't edit them.

Validate with the BRIEF.md validator command. Report: rows kept, rows dropped and why, derived rows, source disagreements.

## Part S (added 2026-12-01): all national sports awards of India, file `b10/sports_awards.jsonl` (separate drafter)
Owner: "show all types of Indian sports awards (Major Dhyan Chand Khel Ratna, Arjuna, Dronacharya ...)" at the bottom of the
National awards drill. Existing facts to agree with, not repeat: GK-SGK-108, GK-SGK-109, GK-SGK-315 (put in pack.related).
Pack GK-SGK-440 "National sports awards of India" (tags sports_awards, national_sports_awards, topic_pack), columns:
Award | Given for | Started (year) | First recipient  (en+bn). Rows (keep only sourced, current official names):
Major Dhyan Chand Khel Ratna (renamed from Rajiv Gandhi Khel Ratna in 2021; first: Viswanathan Anand 1991-92),
Arjuna Award, Arjuna Award (Lifetime) (formerly Major Dhyan Chand Award for lifetime achievement, renamed 2023 if sourced),
Dronacharya Award (Regular / Lifetime) for coaches, Rashtriya Khel Protsahan Puruskar, Maulana Abul Kalam Azad (MAKA) Trophy,
Tenzing Norgay National Adventure Award, and Khelo India / other only if Ministry of Youth Affairs & Sports lists it as a
national sports award. Cash amounts in must_remember only if official (MYAS scheme guidelines / PIB). dont_confuse: Khel Ratna
(athletes) vs Dronacharya (coaches) vs Dhyan Chand/Arjuna Lifetime; MAKA trophy goes to a university; old vs new names.
Single facts GK-SGK-441.. for each award not already covered (1-2 questions each). Official sources: yas.gov.in,
dbtyas-sports.gov.in, PIB, presidentofindia.gov.in. Same rules, validator, issues file `b10/sports_issues.json`.
