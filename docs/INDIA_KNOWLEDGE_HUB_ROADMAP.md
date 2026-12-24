# India Knowledge Hub — Roadmap (single source of truth)

> **Every session (human or AI) starts here.**
> 1. Read this whole file. 2. Read §13 "Session log" (latest entry first) and §12 "Phases and task checklist".
> 3. Verify that the last items marked `[x]` really exist and work (run the tests listed in §11).
> 4. Continue with **"Exact next task"** in the latest session-log entry. 5. Update this file as soon as a task is
> verified: tick it, list the files changed, and add any decision to §14 or problem to §15.
> Never mark a task `[x]` without verification. Never restart the analysis or rewrite finished modules.
>
> Legend: `[ ]` pending · `[x]` completed and verified · `[!]` blocked / needs an owner decision · `[~]` in progress

- **Created:** 2026-12-22 · **Owner:** project owner (approves sources, published content, map data and any paid service)
- **Location:** `EDTECH_BE/docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md`, versioned with the backend, next to
  `ENGLISH_LEARNING_ROADMAP.md`. Paths below are relative to the workspace root `f:\CODE\GIT EDTECH\` unless they
  start inside a repo (`EDTECH_BE/…`, `EDTECH_FE/…`).
- **Brief:** the owner's "Master development prompt: India Knowledge Hub" (2026-12-22). This file condenses it; where
  the brief conflicts with an existing owner rule, the conflict is listed in §2.5 and waits for a decision in §14.

---

## 1. Vision and objectives

A visual, India-focused GK learning space **inside the existing GK section** (`/learn/gk`), not a separate app. A
Bengali-medium student aged 10–50, preparing for WBPSC Clerkship, WBCS, WBPSC Misc., WB Police SI/Constable, SSC
CGL/CHSL, Railways and other exams, should be able to open one topic, see it on a map or diagram, read a short but
sufficient explanation, remember it, and test it at once.

Learning loop: **SEE → UNDERSTAND → REMEMBER → PRACTICE → REVISE**.

Priorities, in order: correct facts with sources · meaningful visuals (no decoration) · easy navigation without
long scrolling · memory and exam focus · breadth. *Do not prioritise many topics quickly.*

Success criteria:
- every fact traceable to an official source with a date
- every map follows India's official boundary
- every topic reachable in two clicks from `/learn/gk`, with sections that open and close independently
- every topic ends in practice that feeds the existing revision and mistake system
- nothing duplicates the Geography, History or Polity books or the GK fact library; the hub links to them

---

## 2. Existing architecture (audited 2026-12-22)

### 2.1 Repos and stack
- `EDTECH_BE/`: Node ≥ 22.9, Express 5, Mongoose 9, zod 4. Tests use `node:test` + `mongodb-memory-server`
  (`npm test`, env `test/test.env`, students act through the `x-user-id` header). Envelope `{ success, data }`.
- `EDTECH_FE/`: Vite 8, React 19, react-router-dom 6.30, Tailwind 4, react-markdown (+ GFM, KaTeX). Tests use
  Vitest + jsdom + Testing Library, all in `src/test/*.test.jsx`.
- **No map, chart, 3D or animation library in either repo**: no leaflet, d3, three, react-simple-maps,
  topojson, framer-motion, recharts or panzoom. Charts are hand-written SVG (`EDTECH_FE/src/components/analytics/charts.jsx`).

### 2.2 GK content today (backend): three stores, one question bank
All three end up as `questions` documents with `subject: 'gs'` and `provenance: 'ORIGINAL_PRACTICE'`, so practice,
custom tests, mocks, bookmarks, the mistake book and spaced revision already work for anything we add.

| Store | Where | Shape | Notes |
|---|---|---|---|
| **GK fact library** | `db/gk/*.jsonl` → `gk_facts` (`src/models/GkFact.js`), spec `db/gk/README.md`, validator `src/services/gkFacts.validate.js`, seeded by `scripts/seedGkFacts.js` at start-up | Bilingual `{en,bn}` title/statement/explanation, `sources[]{title,url,publisher,publisher_type,accessed_at,quote}`, `verification`, `bengali_review`, `dates.review_by`, `reference_year`, topic **packs** (`must_remember`, `table`, `dont_confuse`, `memory_trick`), `questions[]` (DIRECT, STATEMENT, MATCH, CHRONOLOGY, PAIRS, ASSERTION_REASON) | 805 facts. geography 26 (physical_india 5, rivers 5, mountains 2, climate_soil 3, agriculture 2, minerals 2, parks 2, dams 2, world 3); indian_gk 109 (national_symbols 20, institutions_hq 18, important_firsts 8, states/UTs 2, misc 61). **No image field.** |
| **Study books** | `db/books/<book>/chNN-*.json`, spec `db/books/README.md`, loader `src/services/books.js`, validator `src/services/books.validate.js` | Bengali only. Sections with **quick / standard / deep** text, boxes (exam_note, dont_confuse, …), claims with quotes, timeline, terms, `locate[]` (geography), questions | Geography has 16 chapters (location & states, physiography, rivers & lakes, climate, soils/vegetation/parks, dams, agriculture, minerals & energy, industries, transport & population, 4 × West Bengal, earth, world). History 29, Polity 22, Science 15, Economy 11, Environment 7, Art & culture 6, Indian GK 7, Static GK 7. |
| **Fact banks & templates** | `scripts/generators/factbank/*.js`, `scripts/generators/supplement/gs.js` (tables STATE_CAPITALS, NATIONAL_PARKS, RIVER_CITIES, DAMS …) | `{d, q, a, w, e}` items in en+bn | Not source-quoted (`source_check` absent → shown as "source pending"). |

Other pieces:
- **Taxonomy:** `src/services/gkTaxonomy.js`. 16 cards in sections india / west_bengal / other, with subtopics.
  Geography already has physical_india, states_capitals, rivers, mountains_plateaus, climate_soil, agriculture,
  minerals_resources, parks_sanctuaries, dams_projects, transport_population. Indian GK has national_symbols,
  union_territories, institutions_hq, important_firsts.
  **There are no subtopics yet for defence/security, space, science institutions or infrastructure.**
- **Routes:** `/api/v1/gk/*` (`src/routes/gk.routes.js`):
  - cards, facts (filters `card`, `subtopic`, `q`, `mine=bookmarked|due|unseen|known`), packs, fact questions and PYQs
  - drills, daily, revision, bookmark and review
  - admin at `/api/v1/admin/gk` (verification, Bengali review, JSONL import)
- **Progress:** `GkFactProgress` (bookmark, seen, 1/3/7/21-day stages), `GkDailySet`, `ReviewItem`, `Bookmark`,
  `BookProgress` (`last{chapter,section}` = continue reading), and the mastery service (`/me/mastery`), which counts
  GS book sections read or facts seen. **No generic "recently viewed".**
- **Questions:** `src/models/Question.js`.
  - MCQ only: 3–4 options, `correct_option_id` select:false.
  - `media[]` (`{url, kind: image|svg|table, alt}`) exists on the stem and options. The presenter
    (`src/services/presenters.js`) returns stem media but **drops option media**, and no seeding path fills `media`.
  - PYQ vs practice is enforced by `provenance` and `src/services/questionProvenance.js`; generated questions can
    never be PYQs.
- **Tests and mocks** filter by **topic**, not subtopic (`/custom-tests`, `/mock/create-session`). Subtopic-level
  practice goes through `/practice/questions?subtopic=` or `/gk/facts/:code/questions`.
- **Static files:** the backend serves none (no `express.static`). The only images are book figures in
  `db/books/<book>/figures.json`, which are Wikimedia Commons hot-links with credit and licence, validated by
  `validateFigures`. Only Geography has them: 15 figures.

### 2.3 GK section today (frontend)
- **Routes** (`EDTECH_FE/src/App.jsx` L101–107, all imported eagerly):
  - `/learn/gk` → `GkDashboardPage`
  - `/learn/gk/revision`, `/learn/gk/topic/:code`, `/learn/gk/drill/:id`
  - `/learn/gk/:chapter/book[/:code]` (book reader)
  - `/learn/gk/:chapter` → `GkChapterPage`, which redirects unknown slugs to `/learn/gk`
  - Only the English module is lazy-loaded (`lazyPage()`, App.jsx L58–70).
- **Dashboard** (`src/pages/learn/GkDashboardPage.jsx`):
  - hero + "রিভিশন সেন্টার"
  - `SubjectTabs` (link tabs per subject)
  - `CustomTestLauncher` + `CustomHistoryCard`
  - inner ARIA tablist **"অধ্যায় ও বই" / "বিভ্রান্তি ড্রিল"**, kept in the URL as `?view=drills`
    (L155–158, tabs array L185, two-way panel switch L205)
  - `GkMockDialog`
- **Reusable UI:**
  - accessible accordion `src/components/topic-hub/ConceptSection.jsx`
  - book reader `src/pages/learn/BookChapterPage.jsx`: `DepthSwitch` Quick/Standard/Deep, sticky section nav,
    "mark section read", `Figure` with credit and licence (not exported), `locate` table, timeline
  - `FactActions` (bookmark / knew it / revise again), `DrillTableView` (`FullTable`, search across `{en,bn}`,
    "State-wise at a glance" grouping), `ProgressBar`, `CompletionBar`, `Dialog`, `PracticeArena` (any practice source)
- **Language:** `<Localized value={{en,bn}}/>` renders both languages and CSS hides one; copy lives in
  `src/lib/*Copy.js` (`gkCopy.js`: `GK`, `DRILL`, `PACK`).
- **Question media:** `QuizPage` draws `question.media` as images; **`PracticeArena` and `MockTestEngine` ignore
  `media`.**

### 2.4 Reuse map: brief requirement → existing piece

| Brief asks for | Reuse | New work |
|---|---|---|
| Third tab inside GK | Dashboard tablist (`?view=`) | `['india', '🇮🇳', DRILL.tabIndia]` + three-way panel switch |
| Level 1 / 2 / 3 | Book `DepthSwitch` quick / standard / deep | Same three levels on hub items |
| Collapsible sections, expand/collapse all | `ConceptSection` accordion | Wrapper with "expand all / collapse all", remembered open state |
| Bookmark, mark as studied | `FactActions`, `GkFactProgress`, book "mark read" | Per-entity progress (states, rivers …) |
| Search within topics | `DrillTableView` search, FactList search | Hub-wide search over entity names {en,bn} |
| Continue learning | `BookProgress.last` | Hub "last viewed" (guest: localStorage) |
| Sourced facts, data years | GK fact `sources[].quote`, `dates.review_by`, `reference_year` | Same rules on hub entities + `as_of`, `figure_status` |
| Topic MCQ, match, statement, PYQ | Question formats, `/practice/questions?subtopic=`, PYQ packs, `PracticeArena` | — |
| Image / map questions | `Question.media` | Render media in `PracticeArena`/`MockTestEngine`; return option media; map-click item |
| Mixed revision tests | Drills `mix_<group>`, custom tests | Hub-level mix by subtopic set |
| Maps and figures | Book `figures.json` (Commons, licence, official boundary) | Data-drawn SVG maps (needs OD-1, OD-2) |
| State tables | `gs.js` tables, `DrillTableView` grouping | Full state entities with sources |

### 2.5 Conflicts and risks (brief vs existing rules)

| # | Conflict / risk | Existing rule | Proposal |
|---|---|---|---|
| C-1 | Brief: "generate educational illustrations with an image tool", "3D illustrations" | `db/books/README.md` (owner, 2026-11-20): *"Images are never generated or drawn by us"*. Only Commons files with licence. | Owner decision **OD-2** |
| C-2 | Brief: interactive maps (click a state, a river, a mineral belt) | Same rule; maps must show the **official boundary** (MHA political map, GODL-India, or NCERT). An interactive map needs vector boundary data that we render ourselves. | Owner decision **OD-1** |
| C-3 | Brief: content in Bengali for Bengali-medium students; the app is bilingual | Books are **Bengali only**; GK facts are **en + bn** | **OD-4** (proposal: hub = en + bn like facts) |
| C-4 | Brief sections 12, 13 (History, Constitution) | History (29 ch) and Polity (22 ch) books already exist | **OD-6** (proposal: visual index + timelines/charts that link into the books) |
| C-5 | Source rules | GK/books: official `gov.in`/`nic.in` pages, NCERT/WBBSE; *"A news site, Wikipedia or a coaching site is never a source"* | Keep. Brief's list (Census, MoSPI, RBI, IMD, GSI, IBM, MoD, ISRO, MoEFCC, NCERT) fits. International bodies (UNESCO, Ramsar) need **OD-7** |
| C-6 | Name "Knowledge map" | Already used on `GkChapterPage` (`KnowledgeMap`, gkCopy `PACK.mapTitle` "জ্ঞানের মানচিত্র") | Pick a different Bengali name (OD-5) |
| C-7 | New catalogue topics | Every catalogue topic needs exactly one concept sheet (`test/topicSummaries.test.js`) and a WBPSC syllabus note (`test/gk.test.js`) | Add **subtopics** to existing cards, never new catalogue topics |
| C-8 | Map legality and accuracy | Indian maps must follow the Survey of India depiction; open datasets (OSM, default Natural Earth) draw de facto lines | No third-party tile maps (Leaflet/OSM/Google). Only our SVG from an approved dataset |
| C-9 | Bundle size / speed on low-end phones | GK pages are eager-loaded | Lazy-load the hub route; map SVG fetched on demand; no 3D in v1 |
| C-10 | Volume: 36 states × ~60 sourced items ≈ 2,000 claims | Every claim needs a quote and a date | Content waves (§12) and Bengali review per wave; ship states in batches |

---

## 3. Proposed architecture: an atlas layer over existing content

The hub is **not** a fourth content store of loose facts. It is a **gazetteer of entities** (a state, a river, a
mountain range, a mineral, a force, a mission …). Each entity carries:
- its structured, sourced attributes
- its place on the map
- **links** to what already exists: GK facts (`GK-GEO-012`), book sections (`GEO-03#s2`), subtopic practice, PYQs

### 3.1 Backend (content as code, like books)
- `EDTECH_BE/db/india/README.md`: format spec (written in P2-01).
- `EDTECH_BE/db/india/<section>/<entity>.json`, e.g. `states/WB.json`, `rivers/ganga.json`; one
  `EDTECH_BE/db/india/<section>/_index.json` per section for order and grouping.
- `EDTECH_BE/db/india/maps/`: generated map geometry (simplified SVG paths keyed by entity id, plus provenance).
- `EDTECH_BE/src/services/india.js` (loader + cache, as `books.js`) and `src/services/india.validate.js`
  (as `books.validate.js`). Invalid files are reported and shown to no one.
- Routes `src/routes/india.routes.js`, mounted at `/api/v1/india`, before `/admin`.
- Model `src/models/IndiaHubProgress.js` `{user_id, entity, studied_at, bookmarked, last_viewed_at}`, unique
  `(user_id, entity)`. **Add its index to `db/indexes.mongo.js`** (`test/security.test.js` checks this).
- Questions for hub topics are ordinary `questions` (gs, ORIGINAL_PRACTICE) tagged with an existing card topic and
  a (new or existing) subtopic, so all practice/revision machinery applies. Seeded via GK facts (preferred, sourced)
  or fact banks.

### 3.2 Frontend
- Routes, lazy-loaded with `lazyPage()`:
  - `/learn/gk/india` (hub home)
  - `/learn/gk/india/:section` (e.g. `states`, `rivers`)
  - `/learn/gk/india/:section/:id` (e.g. `states/WB`)
  - Static `india` outranks `/learn/gk/:chapter` in React Router v6; **a test must prove it** (P2-06).
  - Never name a section `book`, because it would collide with `/learn/gk/:chapter/book/:code`.
- GK dashboard gets a third tab (`?view=india`) showing a short hub teaser grid that links to `/learn/gk/india`.
- New components in `src/components/india/`:
  - `IndiaMap` (plain SVG + React; click/keyboard select, highlight, labels, pinch/wheel zoom without a library)
  - `EntityGrid`, `EntityPage` (accordion sections A–F)
  - `HubAccordion` (built on `ConceptSection` + expand/collapse all + remembered state)
  - `FactRow` (label, value, level, source chip, "as of" chip)
  - `SourceList`, `MapQuiz`
- Export `Figure` from `BookChapterPage.jsx` (or move it to `components/`) instead of copying it.
- Copy file `src/lib/indiaCopy.js`, data client `src/lib/indiaSource.js` spread into `createHttpDataSource`.
  Guest progress in localStorage `edtech:india`, merged at sign-in (as `englishProgress.js`).

### 3.3 Access rules
Reading is public (like books). Progress, bookmarks and studied marks need sign-in, with a guest copy in localStorage.
Admin publishes by file status (`DRAFT` / `PUBLISHED`), as with books.

---

## 4. Content hierarchy

Fifteen sections from the brief, grouped into hub tiles like the reference layout (India at a Glance, States & UTs,
Rivers, Mountains & Hills, Minerals, Defence Forces, Space & Science, History & Culture, Economy, Environment,
Constitution, Achievements), plus "Quick learning": map quiz, practice.

| # | Section (hub tile) | Main entities / sub-pages | Existing content to link | Card → subtopic for questions |
|---|---|---|---|---|
| 1 | India at a Glance | Basic info, national symbols, extent & extreme points, neighbours, administrative counts, economy snapshot | GEO-01, indian_gk national_symbols (20 facts), Indian GK book | geography→physical_india, indian_gk→national_symbols |
| 2 | States & UTs | 28 states + 8 UTs (counts since 26 Jan 2020), sections A–F per entity | GEO-01, GEO-11…14 (WB), gs.js STATE_CAPITALS, west_bengal_gk card | geography→states_capitals, indian_gk→union_territories |
| 3 | Rivers & water | Indus, Ganga, Brahmaputra systems; peninsular rivers; classification; lakes, wetlands, dams, waterfalls, projects | GEO-03, GEO-06, gs.js RIVER_CITIES/DAMS | geography→rivers, dams_projects |
| 4 | Mountains, hills, plateaus | Himalayan zones, peaks, passes, glaciers; other ranges and hills; plateaus | GEO-02 | geography→mountains_plateaus |
| 5 | Minerals & energy | Metallic, non-metallic, energy resources; belts, mines | GEO-08 | geography→minerals_resources |
| 6 | Defence & security | Army, Navy, Air Force, Coast Guard, CAPFs, other agencies, rank charts | indian_gk institutions_hq | **new** indian_gk→defence_security |
| 7 | Space programme | ISRO, centres, launch vehicles, missions (completed / ongoing / planned) | general_science facts | **new** general_science→space_programme |
| 8 | Science & technology | Institutions, developments, scientists, achievements | general_science discoveries | **new** general_science→science_institutions |
| 9 | Economy & infrastructure | Macro terms, RBI, budget, planning; highways, rail zones, ports, airports, waterways, corridors | Economy book, GEO-09/10 | economy→(existing), **new** geography→infrastructure |
| 10 | Agriculture, soil, climate | Crops by season, revolutions, soils, monsoon, climate regions | GEO-04, 05, 07 | geography→agriculture, climate_soil |
| 11 | Parks, wildlife, biodiversity | National parks, sanctuaries, biosphere, tiger & elephant reserves, Ramsar sites, species | GEO-05, Environment book, gs.js NATIONAL_PARKS | geography→parks_sanctuaries, environment→… |
| 12 | History & culture | Ancient / medieval / modern timelines, art & culture, heritage sites | History book (29), Art & culture book | indian_history→…, art_culture→… |
| 13 | Constitution & polity | Org charts, comparison tables | Polity book (22) | polity→… |
| 14 | Achievements | Awards, sports, national achievements, current achievements (dated) | important_days, current_affairs facts | static_gk / current_affairs |
| 15 | Firsts & records | Firsts; largest/smallest/highest/longest … with reference year | indian_gk important_firsts | indian_gk→important_firsts |

Sections 12 and 13 are visual indexes (timelines, org charts, comparison tables) that **link into the books**; they
do not re-teach them (OD-6). New subtopics must be added to `gkTaxonomy.js` (additive; existing tags keep meaning).

State page sections (accordion, brief §5): **A** Basic · **B** Geography · **C** Natural resources · **D** Economy ·
**E** Important places · **F** Exam special. Each item has a level (1 basic, 2 exam facts, 3 advanced).

---

## 5. Content standard

1. **Sources.** Official pages only (`gov.in`, `nic.in`, ministries, constitutional bodies), NCERT and WBBSE
   textbooks, and other authoritative government publications. Never Wikipedia, news sites or coaching sites
   (existing rule). Each claim keeps its source id, page/URL, verbatim quote and `accessed_at`.
2. **Dynamic data** (GDP, population, office holders, counts, records) carries:
   - `as_of` (date or FY)
   - `reference_year`
   - `figure_status`: `final` | `provisional` | `estimate` | `advance_estimate`
   - the source
   - `review_by`

   Never mix figures from different years without saying so.
3. **Population:** Census 2011 is the reference until a newer census is officially published. Always say "Census 2011".
4. **Administrative changes:**
   - 28 states and 8 UTs (since 26 Jan 2020)
   - Telangana since 2014
   - J&K and Ladakh as UTs since 31 Oct 2019

   Reject any source or map that predates these without saying so.
5. **Measurements** (river length, peak height, area) are never invented. Where sources differ, show the
   figure with its source and measuring convention.
6. **Disputed or claimed areas** follow the Government of India position (e.g. the whole of J&K and Ladakh,
   Arunachal Pradesh as Indian territory). Explain the facts neutrally where an exam asks about them.
7. **Bilingual:** en + bn (proposal OD-4).
   - Bengali names follow WBBSE/NCERT Bengali usage (e.g. ব্রহ্মপুত্র, গোদাবরী).
   - Keep one gazetteer of Bengali spellings in `db/india/names.json` so a name is spelt the same everywhere.
   - `bengali_review` stays `PENDING` until the owner's reviewer signs off (existing rule: no file may claim a review).
8. **Exam blocks** on every topic:
   - key facts, important dates and locations
   - comparisons, frequently tested points
   - **common traps**, a memory technique, quick revision
9. **PYQ labelling:** only questions with real paper references (`OFFICIAL_VERIFIED` / `ADAPTED_PYQ`) are PYQs.
   Generated or hand-written practice is `ORIGINAL_PRACTICE` and is never labelled PYQ.
10. **Verification:** draft → `VERIFIED` only after every claim is checked against its quote. Publish only VERIFIED.

### 5.1 Authoritative sources (check each URL when first used)

| Area | Sources |
|---|---|
| Map & boundaries | Survey of India (surveyofindia.gov.in, onlinemaps.surveyofindia.gov.in); MHA political map of India (GODL-India); NCERT atlas maps |
| Basic facts, symbols | National Portal of India (india.gov.in, knowindia.india.gov.in); MHA; NCERT |
| Population, admin | Census of India (censusindia.gov.in); state government portals (`*.gov.in`) |
| Economy | MoSPI (mospi.gov.in); RBI (rbi.org.in); Economic Survey and Budget (indiabudget.gov.in); NITI Aayog (niti.gov.in) |
| Rivers, dams, water | Central Water Commission (cwc.gov.in); India-WRIS (indiawris.gov.in); Ministry of Jal Shakti |
| Climate | IMD (mausam.imd.gov.in) |
| Minerals | Geological Survey of India (gsi.gov.in); Indian Bureau of Mines (ibm.gov.in); Ministry of Mines (mines.gov.in); Ministry of Coal |
| Defence & security | MoD (mod.gov.in); Army (indianarmy.nic.in); Navy (indiannavy.nic.in); IAF (indianairforce.nic.in); Coast Guard (indiancoastguard.gov.in); MHA (CAPFs); NDMA/NDRF |
| Space & science | ISRO (isro.gov.in); DRDO, CSIR, ICMR, ICAR, BARC, DST official sites |
| Environment | MoEFCC (moef.gov.in); NTCA (ntca.gov.in); Wildlife Institute of India ENVIS; Ramsar & UNESCO lists (OD-7) |
| Infrastructure | NHAI / MoRTH; Indian Railways; Ministry of Ports, Shipping and Waterways; IWAI; AAI |
| Polity | Constitution text (legislative.gov.in); ECI; Parliament sites |
| Awards, sports | padmaawards.gov.in; Ministry of Youth Affairs & Sports |
| Textbooks on this PC | NCERT social science Class VI–VIII and history PDFs + text in `C:\Users\IV DISPLAY\edtech-sources\ncert\` (e.g. `gees101` "Geographical Diversity of India"); WBBSE books in `…\edtech-sources\wbbse\` |

---

## 6. Content data format (first draft; the final format and rules are in `db/india/README.md`)

```jsonc
// db/india/states/WB.json
{
  "id": "WB", "kind": "state", "status": "DRAFT",
  "name": { "en": "West Bengal", "bn": "পশ্চিমবঙ্গ" },
  "map": { "layer": "states", "feature": "WB" },            // id in db/india/maps/states.json
  "links": { "facts": ["GK-WBG-001"], "book": [{ "book": "geography", "chapter": "GEO-11", "section": "s1" }],
             "practice": { "topic": "west_bengal_gk", "subtopic": "geography" } },
  "sections": [
    { "id": "basic", "title": { "en": "Basic information", "bn": "মৌলিক তথ্য" }, "items": [
      { "id": "capital", "level": 1, "label": { "en": "Capital", "bn": "রাজধানী" },
        "value": { "en": "Kolkata", "bn": "কলকাতা" }, "claim": "c1" },
      { "id": "population", "level": 2, "label": { "en": "Population", "bn": "জনসংখ্যা" },
        "value": { "en": "…", "bn": "…" }, "claim": "c2",
        "as_of": "2011-03-01", "reference_year": 2011, "figure_status": "final", "review_by": "2027-12-31" }
    ] }
    // geography, resources, economy, places, exam (traps, memory_trick, quick_revision)
  ],
  "claims": [ { "id": "c1", "source": "s1", "page": "…", "quote": "…" } ],
  "sources": [ { "id": "s1", "title": "…", "publisher": "…", "publisher_type": "OFFICIAL", "url": "https://…gov.in/…", "accessed_at": "2026-12-22" } ],
  "verification": { "status": "UNVERIFIED" }, "bengali_review": { "status": "PENDING" }
}
```

Rivers add `route[]` (ordered points: source → confluences → mouth, each with `state` and a claim), `tributaries[]`
(left/right bank), `dams[]`, `cities[]`. Minerals add `belts[]` and `states[]` with rank and year. Missions add
`launch_date`, `vehicle`, `phase: completed|ongoing|planned`. Validation rules (P2-02):
- ids are unique and every link resolves
- every item has a claim and every claim a source
- dynamic items have `as_of` and `figure_status`
- both languages are present and the Bengali is in Bengali script
- no PYQ claims
- map feature ids exist

---

## 7. Maps and visual learning

### 7.1 Base map pipeline (blocked on OD-1)
1. **Boundary data**, owner to choose (OD-1). Options found 2026-12-22:
   - **(a) Survey of India** Political Map of India (digital). Official. SoI maps are under copyright; free for
     students' educational use, but publishing on the internet falls under National Map Policy licences
     (publishing / internet licence). Download needs an SoI portal account.
   - **(b) Natural Earth** v5+ "point-of-view" country file for India (public domain) for the **outer boundary as
     India claims it**, plus a state layer from DataMeet (`datameet/maps`, CC BY 4.0 / CC BY 2.5 IN; README warns of
     old boundaries in some files). Every line is checked visually against the MHA political map before use.
   - **(c) No interactive maps:** Commons map images only (current book rule). This loses click-to-learn and map
     quizzes.

   **Recommendation:** (b) for development now, checked against the MHA/SoI map. Before public launch, check the
   SoI internet licence and switch the outer boundary to SoI data if required.
2. **Build step** (dev-time only, `EDTECH_BE/scripts/india/buildMaps.js`):
   - project with d3-geo (devDependency of the script, not shipped)
   - simplify, then output `db/india/maps/<layer>.json` `{ viewBox, features: { id: path }, source, licence, built_at }`
   - layers: `india` (outline), `states`, `rivers` (main stems only), `points` (cities, dams, parks, mines, HQs …)
     with coordinates and claims
3. **Runtime:** plain SVG in React, with no tiles and no map library. Pinch/wheel zoom and pan come from a small
   hook (CSS transform). Map JSON is fetched on demand and cached. Labels are bilingual. Budget: hub home ≤ 150 KB
   gzip including map.
4. **Accessibility:** every map has a list/table alternative (keyboard and screen reader). Colours are not the
   only signal, and each map has a caption and alt text {en,bn}.

### 7.2 Other visuals
- **Charts** (GDP shares, production by state): hand-written SVG like `analytics/charts.jsx`, drawn from sourced
  numbers.
- **Schematic diagrams** (river route source → mouth, tributary trees, Himalayan zones cross-section, org charts,
  rank ladders, mission timelines): SVG drawn by our code from sourced data. This needs OD-2 because the current
  rule says "never drawn by us".
- **Photos and existing maps:** Wikimedia Commons hot-links with credit and licence, reusing `figures.json`
  validation rules (GODL-India, PD, CC0, CC BY, CC BY-SA).
- **3D:** none in v1. Pseudo-3D SVG cross-sections where they teach something. Revisit three.js only for 2–3
  lazy-loaded scenes if the owner wants (OD-3).
- **Generated illustrations:** only if OD-2 allows. Free tools only. Never for maps or anything with factual
  labels; labels are added by us as SVG text. Each is marked "illustrative".

### 7.3 Visual asset inventory

| ID | Visual | Section | How | Status |
|---|---|---|---|---|
| V-01 | India political map (states/UTs, capitals) | 1, 2 | Data-drawn SVG | [ ] |
| V-02 | India physical / relief map | 1, 4 | Commons (MHA/NCERT-based) or SoI | [ ] |
| V-03 | India on the world map (locator) | 1 | Data-drawn (Natural Earth IND POV) | [ ] |
| V-04 | Extent infographic: lat/long extremes, standard meridian, N–S/E–W extent | 1 | Drawn SVG from NCERT figures | [x] as four group pictures on `at_a_glance/location` (types `zones`, `extent`, `clocks`, `compass`); lat/long extremes wait for an official source |
| V-05 | National symbols gallery (flag, emblem, animal, bird, flower, tree …) | 1 | Commons; check State Emblem usage rules | [ ] |
| V-06 | State locator maps × 36 | 2 | From V-01 (highlight) | [ ] |
| V-07 | River systems map (Himalayan / peninsular, flow arrows) | 3 | Data-drawn | [ ] |
| V-08 | River route diagrams × ~12 (source → mouth, states crossed) | 3 | Schematic SVG | [ ] |
| V-09 | Tributary trees (Indus, Ganga, Brahmaputra, peninsular) | 3 | Schematic SVG | [ ] |
| V-10 | Dams & multipurpose projects map | 3 | Points layer | [ ] |
| V-11 | Himalayan zones cross-section (Trans, Greater, Lesser, Shiwalik) | 4 | Pseudo-3D SVG | [ ] |
| V-12 | Ranges, hills, plateaus map | 4 | Data-drawn, checked against NCERT map | [ ] |
| V-13 | Mineral distribution (select mineral → states, belts, mines) | 5 | Points + state shading | [ ] |
| V-14 | Soil, rainfall, climate-region maps | 10 | Commons (NCERT/IMD-based) | [ ] |
| V-15 | Crop distribution by state | 10 | State shading from MoA&FW data | [ ] |
| V-16 | Parks, tiger reserves, Ramsar sites map | 11 | Points layer | [ ] |
| V-17 | Rank insignia charts (Army, Navy, IAF, police) | 6 | Commons images (licence check) + drawn ladder | [ ] |
| V-18 | Force comparison & org structure diagrams | 6 | Drawn SVG | [ ] |
| V-19 | HQs and commands map | 6 | Points layer | [ ] |
| V-20 | ISRO centres map, mission timeline, launch vehicle comparison | 7 | Points + drawn SVG | [ ] |
| V-21 | Economy charts (sector shares, trend) | 9 | SVG charts | [ ] |
| V-22 | Transport networks (NH, rail zones, ports, waterways, corridors) | 9 | Commons/official or data-drawn | [ ] |
| V-23 | History timelines; empire maps | 12 | Drawn timelines; NCERT/Commons maps | [ ] |
| V-24 | Constitution org charts, comparison tables | 13 | Drawn SVG / tables | [ ] |
| V-25 | Optional 3D scenes (Himalaya relief, river valley, earth layers) | 4, 3 | three.js, lazy | [ ] |

### 7.4 Image-generation prompts (pending; used only if OD-2 allows; no maps, no factual labels)
- **IG-01 Himalayan cross-section (illustrative).** "Clean educational illustration, side cross-section of the
  Himalaya from the Indo-Gangetic plain in the south to the Tibetan plateau in the north, four parallel ranges rising
  in height from south to north, snow on the highest range, rivers cutting through, soft flat colours, no text, no
  labels, white background, 16:9."
- **IG-02 River life cycle.** "Educational illustration of a river from a mountain glacier source through a V-shaped
  valley, waterfall, meanders and ox-bow lake on a plain, to a delta at the sea, flat style, no text, 16:9."
- **IG-03 Monsoon winds.** "Simple illustration of summer monsoon: moist winds blowing from a warm ocean towards
  land, clouds piling against mountains, rain on the windward side and dry land beyond, no text, 16:9."
- **IG-04 Earth layers.** "Cut-away globe showing crust, mantle, outer core and inner core with distinct colours,
  flat educational style, no text, square."
- **IG-05 Mining types.** "Side-by-side illustration of an open-cast mine and an underground shaft mine, flat
  educational style, no text, 16:9."

Labels in Bengali and English are added by our SVG overlay after the owner approves each image.

---

## 8. Database and API (proposed)

| Method & path | Purpose |
|---|---|
| `GET /api/v1/india` | Hub home: sections, counts, the student's progress summary |
| `GET /api/v1/india/:section` | Section index (entities, grouping, map layer id) |
| `GET /api/v1/india/:section/:id` | One entity with sections, claims, sources, links |
| `GET /api/v1/india/maps/:layer` | Map geometry (cacheable, `Cache-Control` long) |
| `GET /api/v1/india/search?q=` | Name search {en,bn} across entities |
| `GET /api/v1/india/progress` · `PUT /api/v1/india/progress/:entity` | Studied / bookmark / last viewed (auth) |
| `POST /api/v1/india/map-quiz` · `POST /api/v1/india/map-quiz/check` | Map-click quiz with a signed token (`src/services/signedToken.js`) so answers stay server-side |

Collections: `india_hub_progress` (new). Content stays in files. Questions stay in `questions`.

---

## 9. UI/UX

- **Hub home** (`/learn/gk/india`): hero "🇮🇳 India Knowledge Hub" with a Bengali title (OD-5, e.g. "ভারত জানো"),
  then a tile grid of the sections (icon, title {en,bn}, progress), "Continue learning", "Recently viewed" and
  "Quick learning" (map quiz, mixed practice).
- **Section page:** map + entity grid side by side on desktop, stacked on mobile. Clicking a state on the map or in
  the grid opens it. Search box, filters (e.g. state / UT, Himalayan / peninsular).
- **Entity page:**
  - header with locator map
  - depth switch (Level 1 / 2 / 3 = Quick / Standard / Deep)
  - accordion sections A–F with "expand all / collapse all"; open state remembered per entity
  - each fact row shows a source chip and "as of" chip
  - exam box (traps, memory trick, quick revision)
  - links to related GK facts and book sections
  - "Practise this topic"
  - bookmark / mark as studied
- **Consistency:** existing Tailwind classes, indigo accent, emerald/teal GK hero gradient, `Localized`, existing
  skeletons and error states. No new design tokens.
- **Performance:** lazy route, map JSON on demand, images `loading="lazy"` with width/height, no layout shift.
- **Accessibility:** ARIA tabs/accordion (as existing), keyboard map selection, list alternative to every map,
  44 px touch targets.

---

## 10. Quiz and map practice

| Brief item | How |
|---|---|
| Topic MCQ | `/practice/questions?subject=gs&subtopic=…` in `PracticeArena` |
| Statement-based, match the following | Existing formats STATEMENT, MATCH (GK fact `questions[]`) |
| True / false | Not an MCQ shape (model needs 3–4 options) → write as STATEMENT ("which is/are correct") |
| PYQs | Existing PYQ packs; only real-paper questions |
| Image identification | `Question.media`. Needs: `PracticeArena` + `MockTestEngine` render stem media; presenter returns option media |
| Map-based MCQ ("which state is highlighted?") | Stem `media` `{kind:'svg', url:'india-map:states#WB'}` rendered by `IndiaMap` (FE resolves the scheme) |
| Location identification (click the map) | New map-click quiz (§8), results stored as practice attempts so weak topics and revision pick them up |
| Mixed revision test | Hub mix by subtopic set; or drills `mix_<group>` |
| After quiz: score, answers, explanations, weak topics | Existing `PracticeArena` analysis and mistake book |

---

## 11. Testing strategy

| Layer | Tests | Command |
|---|---|---|
| Content | `india.validate.js` unit tests; every real file in `db/india/` validates; links resolve to real GK codes and book sections; Bengali gazetteer consistency; no PYQ claims; dynamic items dated | `cd EDTECH_BE && node --env-file=test/test.env --test test/india*.test.js` |
| Maps | Every entity's map feature exists; geometry provenance present; snapshot of feature ids | same |
| API | Routes, envelopes, progress auth, signed map-quiz | same |
| Regression | `test/topicSummaries`, `gk`, `books`, `security` (indexes) still as before (see known failures in memory) | `npm test` |
| Frontend | Route ranking (`/learn/gk/india` beats `/:chapter`), third tab + `?view=india`, accordion expand/collapse all, map keyboard selection, language switch, media rendering in PracticeArena | `cd EDTECH_FE && npm test` |
| Manual | Mobile 360 px, slow 3G, map labels checked against MHA/SoI map, every source link opens | checklist in P10 |

---

## 12. Phases and task checklist

### Phase 1 — Research and planning
- [x] P1-01 Audit existing GK section (BE + FE) — done 2026-12-22: §2 (two read-only audits, key claims re-checked by hand).
- [x] P1-02 Hub architecture proposal — done 2026-12-22: §3, §8.
- [x] P1-03 Content hierarchy — done 2026-12-22: §4, accepted with OD-4/OD-6.
- [x] P1-04 Authoritative sources list — done 2026-12-22: §5.1 (URLs to be checked on first use).
- [x] P1-05 Visual asset strategy — done 2026-12-22: §7 with OD-1…OD-3 answered.
- [x] P1-06 Create roadmap — this file, 2026-12-22.

### Phase 2 — Hub shell and data foundation (not blocked)
- [x] P2-01 `db/india/README.md` format spec + `names.json` (28 states + 8 UTs, Bengali spelt as in GEO-01) +
  `sections.js` (15 sections in 3 groups, kinds, book and practice links).
- [x] P2-02 `src/services/india.validate.js` + loader `src/services/india.js` + tests (`test/india.test.js`).
- [x] P2-03 `IndiaHubProgress` model (`india_hub_progress`, index mirrored in `db/indexes.mongo.js`) +
  `indiaProgress.service.js` + `src/routes/india.routes.js` at `/api/v1/india` (`GET /`, `GET /progress`,
  `PUT /progress/:section/:id`, `GET /:section`, `GET /:section/:id`) + API tests. BE `test/india.test.js` 14/14.
- [ ] P2-04 Taxonomy: new subtopics (defence_security, space_programme, science_institutions, infrastructure) —
  **moved to Phase 6**: a subtopic is only useful with questions behind it, and none exist yet.
- [x] P2-05 FE: `lib/indiaCopy.js`, `lib/indiaSource.js` (+ fixture source → `learnOffline`), `lib/indiaProgress.js`,
  `hooks/useIndiaProgress.js` (server when signed in, localStorage for guests), lazy routes in `App.jsx`,
  `pages/india/IndiaHubPage.jsx` (hero, continue card, group tile grids, quick learning).
- [x] P2-06 FE: GK dashboard third tab `?view=india` with `components/india/IndiaTeaser.jsx` + route-ranking test.
- [x] P2-07 FE: `components/india/` `HubAccordion` (open/close all, remembered), `FactRow` (data-year chip,
  numbered source links), `SourceList`, `LevelSwitch` (Level 1/2/3, remembered), `SectionTile`;
  `IndiaSectionPage` (search, kind filter, empty state) and `IndiaEntityPage` (studied/bookmark, exam corner, links,
  sources, prev/next). FE `src/test/india.test.jsx` 6/6; `vite build` OK (hub chunks 1.7 / 2.2 / 4.1 KB gzip).

### Phase 3 — India at a Glance
- [x] P3-01 Location, size, time and neighbours: `db/india/at_a_glance/location.json` (PUBLISHED, 6 groups,
  37 facts at Levels 1–3, a picture per group incl. two India maps, exam corner, links to GEO-01 and GK-GEO-001/002/021/024).
  21 quotes found word for word in NCERT kegy101 / kegy104 (2026-27 reprint) and NIOS 213 Lesson 9 by
  `scripts/content/checkIndiaQuotes.py`; 2 MAP claims (Tropic of Cancer's 8 states, 82°30' E's 5 states).
- [x] P3-07 Land borders and coastline (WBCS depth): `at_a_glance/borders_coast.json` (PUBLISHED, 3 groups, 29 facts):
  the seven neighbours' border lengths and states (MHA), states touching 2–3 countries (border-state map), the
  re-measured 11,098.81 km coastline state by state, old vs new (PIB, 4 Dec 2025; as_of dated). 15/15 quotes found.
- [ ] P3-06 Administrative facts (28 states, 8 UTs, capitals) from an official MHA / state source — GEO-01 has
  these without a citation, so they are not reused as is. (Coastline done in P3-07.)
- [ ] P3-02 Economic snapshot with FY, source, figure status.
- [ ] P3-03 National symbols gallery (V-05).
- [x] P3-04a Extent infographic (V-04): group pictures drawn by `components/india/visuals/` from sourced `visual.data`.
- [ ] P3-04b World locator (V-03) — needs the P4 map pipeline.
- [ ] P3-05 Practice: link existing questions; add sourced GK facts with questions where thin.

### Phase 4 — Map pipeline, then States and UTs
- [x] P4-01 Base map pipeline: `scripts/content/buildIndiaMap.js` → `db/india/maps/india.json` (Natural Earth 1:10m,
  India point of view + admin-1 + disputed areas for J&K/Ladakh, Lambert conic, 108 KB), `GET /api/v1/india/map`,
  `india_map` visual (highlight sets, lat/lon lines, points), MAP claims checked on the map; test: extremes match
  NCERT/NIOS, 36 states/UTs. See db/india/README.md.
- [ ] P4-02 `IndiaMap` component (select, highlight, zoom, keyboard, list alternative) + tests.
- [ ] P4-03 States wave 1: West Bengal + neighbours (Odisha, Jharkhand, Bihar, Sikkim, Assam) — sections A–F.
- [ ] P4-04 States wave 2: remaining eastern & north-eastern states.
- [ ] P4-05 States wave 3: northern & western states.
- [ ] P4-06 States wave 4: southern & central states.
- [ ] P4-07 8 Union Territories.
- [ ] P4-08 State locator maps (V-06) + state-wise exam special + practice per state.

### Phase 5 — Physical geography
- [ ] P5-01 Rivers: three Himalayan systems (route, tributaries, dams, cities) + V-07…V-10. — *pages done (2026-12-22);
  basin maps added; river courses need line data on the map (not yet in `maps/india.json`).*
- [ ] P5-02 Rivers: peninsular rivers + classification + lakes, wetlands, waterfalls, projects. — *rivers and projects
  done; lakes and waterfalls not yet.*
- [ ] P5-03 Mountains, hills, passes, glaciers, plateaus + V-11, V-12. — *13 pages done; V-11/V-12 relief views not yet.*
- [ ] P5-04 Minerals & energy + interactive mineral map (V-13). — *13 pages done with state maps and share bars;
  interactive map not yet.*
- [ ] P5-05 Agriculture, soil, climate (V-14, V-15). — *14 pages done with crop maps; rainfall/soil maps not yet.*
- [ ] P5-06 Parks, wildlife, biodiversity (V-16). — *14 pages done; park locator points not yet.*

### Phase 6 — Defence, space, science
- [ ] P6-01 Armed forces, Coast Guard (roles, HQs, commands, training institutions).
- [ ] P6-02 CAPFs and other agencies — clear comparison of roles.
- [ ] P6-03 Rank charts (V-17) with "equivalent rank ≠ same job" note.
- [ ] P6-04 Space programme: ISRO, centres, vehicles, missions by phase (V-20). — *15 pages done (ISRO, SAC, SDSC
  SHAR, URSC, VSSC, PSLV, GSLV, LVM3, SSLV, Chandrayaan-1/2/3, Mars Orbiter, Aditya-L1, AstroSat); V-20 timeline not yet.
  Owner to confirm: URSC book "ISRO – Genesis and Journey" (ursc.gov.in) accepted as OFFICIAL.*
- [ ] P6-05 Science institutions, scientists, achievements.

### Phase 7 — Economy and infrastructure
- [ ] P7-01 Economy terms and institutions (link Economy book) + charts (V-21).
- [ ] P7-02 Transport, ports, airports, waterways, corridors, power (V-22).

### Phase 8 — History, culture, constitution (index layer)
- [ ] P8-01 Timelines ancient / medieval / modern linking History book chapters (V-23).
- [ ] P8-02 Art & culture, heritage sites.
- [ ] P8-03 Constitution org charts & comparison tables linking Polity book (V-24).
- [ ] P8-04 Achievements (dated), firsts & records (reference year).

### Phase 9 — Examination and revision
- [ ] P9-01 Render `Question.media` in `PracticeArena` + `MockTestEngine`; presenter returns option media.
- [ ] P9-02 Map-based MCQs (`india-map:` media scheme).
- [ ] P9-03 Map-click quiz (signed token) + results into practice attempts / weak topics.
- [ ] P9-04 Hub mixed revision tests; hub revision dashboard (studied, bookmarked, due).

### Phase 10 — Final quality assurance
- [ ] P10-01 Fact verification pass (every claim against quote); Bengali review by owner's reviewer.
- [ ] P10-02 Map accuracy check against MHA/SoI map; SoI licence check before public launch.
- [ ] P10-03 Image licences and credits; no unrelated images.
- [ ] P10-04 Navigation, mobile 360 px, slow network, bundle budget.
- [ ] P10-05 Existing GK functionality unchanged (full BE + FE test runs).

### Optional improvements
- O-01 three.js scenes (OD-3). O-02 Offline (PWA) cache of map layers. O-03 Audio pronunciation of place names.
- O-04 Admin page for hub files (preview / publish), like `/admin/books`.

### Content tracker

| Section | Entities planned | Drafted | Verified | Bengali reviewed | Published |
|---|---|---|---|---|---|
| India at a Glance | 5 pages (location, borders & coast, administration, symbols, economy) | 2 | 2 | 0 | 2 |
| States & UTs | 36 | 0 | 0 | 0 | 0 |
| Rivers | ~25 | 12 | 12 | 0 | 12 |
| Mountains & plateaus | ~30 | 13 | 13 | 0 | 13 |
| Minerals & energy | ~25 | 13 | 13 | 0 | 13 |
| Agriculture, soil & climate | ~16 | 14 | 14 | 0 | 14 |
| Wildlife, forests & parks | ~16 | 14 | 14 | 0 | 14 |
| Defence & security | ~16 | 0 | 0 | 0 | 0 |
| Space & science | ~25 | 15 (space only) | 15 | 0 | 15 |

"Verified" = every claim's quote found in its saved source by `checkIndiaQuotes.py` and `validateIndia.js` clean
(2026-12-22). Re-checked independently of the writing agent: wildlife 434/434 and minerals 383/383 quotes; rivers,
mountains, agriculture and space by sample pages (ganga_system, himalayan_passes, monsoon, soil_types, chandrayaan_3),
the rest on the agents' own full runs. Thin pages (under 20 facts): mountains/eastern_ghats,
purvachal; minerals/mica; wildlife/kaziranga, natural_world_heritage, sundarbans.

---

## 13. Session log (latest first)

### 2026-12-23 — Session 4: empty sections filled, West Bengal section, WBCS levels
- **Owner asked:** complete the "coming soon" sections; levels must follow WBCS ("label must follow wbsc"); add any
  missing section; a student-perspective report (`docs/INDIA_HUB_STUDENT_REPORT_2026-12-23.md`).
- **Done (12 gk-researcher agents, brief `E:\EDTECH\india_sources\BRIEF.md`, sources saved in `E:\EDTECH\india_sources\<section>\`):**
  new 16th section `west_bengal` (group `bengal`, first on the hub; WBCS asked 73 WB questions 2015–2024);
  pages published: defence 14, science 8, economy 8, history 14, constitution 17, achievements 7, records 7,
  west_bengal 9. Level audit against `db/pyq/wbcs-prelims-20*.json` of all older sections (level 2 = WBCS-prelims
  type, 3 = harder); ~25 WBCS facts added with quotes.
- **States rewritten:** the 36 old state pages carried one generic claim ("28 States and 8 UTs") for every item and
  at least one wrong value (Odisha "no UNESCO site"; Konark is listed). All 36 rebuilt from quoted items only
  (558 → 317 items, levels 59/151/107). `scripts/content/generateIndiaStateEntities.js` still holds the old
  unsourced table: **do not rerun it** (it would overwrite the sourced pages).
- **Checked:** `validateIndia.js` no problems, 204 pages (all published); BE india + contentFiles 27/27; quotes
  re-run independently on constitution fundamental_rights 36/36, important_amendments 49/49, parliament 35/35,
  states/odisha 18/18; four image-only gazettes compared with the agents' transcriptions by eye (match); sample
  values read against quotes (odisha, west_bengal/rivers, defence/bsf; BSF HQ rests on a tender notice: weak).
- **Blocked / open:** source allow-list excludes icar.org.in, *.res.in, *.ac.in, PSU sites (6 science drafts
  `science/_draft_*.json` ready; WBIDC 1967, NHPC Dulhasti, NRRI Cuttack); WBBSE geography PDFs are scans (OCR
  needed for many WB facts); economy transport/power pages, Phalke, Jnanpith, rank chart, DST, Kalam, S.N. Bose,
  WB tribes/culture not written; Know India pages used via 2024 Internet Archive copies (live site unreachable).
  WBCS keys vs sources: WB vs Bihar density (2015 key), Telangana 1 vs 2 June 2014, Amarkantak, Damodar,
  manganese leader, coal 80% — pages follow the official sources. GK-GEO-018 (Bhakra 226 m) needs review.
- **Nothing committed.**

### 2026-12-22 — Session 3: WBCS depth, the India map, same content everywhere
- **Owner asked:** sources closed by default; a real India map "bojabar jonno, tobe to mone thakbe"; finish the rest
  without waiting; content at WBCS / higher-exam depth using our own knowledge of what is asked; and "sob system a
  same dekhabe" (D-12).
- **Implemented:** P4-01 (map pipeline, `india_map` visual, MAP claims), `bars` visual, P3-07 borders & coastline
  page, location page extended (lat/long extremes map, Tropic of Cancer / 82°30' E states map, Mirzapur, Indira
  Point, trade passes). Same content on every system: loaders reload changed files without a restart
  (`src/services/contentFiles.js`, books re-seed their questions), `GET /api/v1/content-status` + `scripts/contentReport.js`
  (fingerprint, hidden items with reasons, uncommitted files), public cache 60 s. Six section agents (rivers, mountains,
  agriculture, minerals, wildlife, space) writing WBCS-depth pages.
- **Files changed:** BE `scripts/content/{buildIndiaMap.js,checkIndiaQuotes.py}`, `scripts/contentReport.js`,
  `db/india/{README.md,maps/india.json,at_a_glance/*.json}`, `db/india/{rivers,mountains,minerals,agriculture,wildlife,
  space}/*.json` (new), `src/services/{india.js,india.validate.js,books.js,
  contentFiles.js,contentStatus.service.js}`, `src/db/bootstrap.js`, `src/routes/{index.js,india.routes.js,books.routes.js}`,
  `test/{india.test.js,contentFiles.test.js}`. FE `src/components/india/{SourceList.jsx,visuals/{BarsVisual,IndiaMapVisual,HubVisual}.jsx}`,
  `src/lib/{indiaSource.js,dataSource.js}`, `src/test/india.test.jsx`.
- **Tested:** BE india + contentFiles + books + security 47 (46 pass; the 1 fail was a section agent mid-write, valid
  on re-run); FE india + GK + book + structuredText 57/57; `vite build` OK (entity chunk 10.3 KB gzip). Maps checked
  by headless-Chrome screenshots (light, dark, English).
- **Section pages checked (later the same day):** 81 agent pages in six sections, all PUBLISHED: rivers 12, mountains
  13, minerals 13, agriculture 14, wildlife 14, space 15 (tracker in §12). `validateIndia.js` clean for all 83 hub
  pages; quotes re-checked as noted under the tracker; values spot-checked against their quotes (Sundarbans, coal).
  No summary names a source; no question is labelled PYQ. Agents left out wrong, undated or conflicting lines: K-12, K-13.
- **Visuals for the section pages:** the agents added none, so 43 group visuals were added from the pages' own facts
  (`india_map` basin / belt / crop / hazard maps, `bars` for state shares, basin shares, tiger counts, forest cover,
  energy mix, Chandrayaan-3 mass). Each visual's claims are the claims of the items it draws. Map labels moved for
  Haryana, Tamil Nadu, Kerala, Puducherry, Mizoram (`LABEL_AT` in `buildIndiaMap.js`; shapes unchanged). Checked by
  headless-Chrome screenshots, light and dark.
- **Tested (end of session):** BE india + contentFiles + books + security 47/47; FE `india.test.jsx` 11/11; live API
  served the new visuals without a restart; `contentReport.js`: all 153 book chapters and 83 hub pages shown, only
  `db/india/` uncommitted.
- **Incomplete:** Bengali review of all hub pages; GEO-01 / GK coastline figures (K-07); thin pages (tracker note);
  river course lines, park/centre points and the V-xx visuals listed in Phase 5–6; owner answer on the URSC book (P6-04).
  Nothing is committed yet: other computers show none of this until it is committed and pushed (D-12).
- **Exact next task:** commit BE and FE (owner approval), then P3-06 administration from an official source, P4-02
  interactive map (select a state), P4-03 West Bengal.

### 2026-12-22 — Session 2: hub shell (P2-01 … P2-07) and the first page (P3-01)
- **Implemented:** Phase 2 as ticked in §12: content format, validator, loader, API, progress (server + guest),
  hub / section / entity pages, GK third tab. First content page "ভারত: অবস্থান, আয়তন ও সময়" at
  `/learn/gk/india/at-a-glance/location`. Quote checker `scripts/content/checkIndiaQuotes.py`.
- **Files changed:** BE `db/india/{README.md,sections.js,names.json,at_a_glance/location.json}`,
  `src/services/{india.js,india.validate.js,indiaProgress.service.js}`, `src/models/IndiaHubProgress.js`,
  `src/models/index.js`, `db/indexes.mongo.js`, `src/routes/{india.routes.js,index.js}`, `test/india.test.js`,
  `scripts/content/checkIndiaQuotes.py`. FE `src/App.jsx`, `src/lib/{dataSource.js,gkCopy.js,indiaCopy.js,
  indiaSource.js,indiaProgress.js}`, `src/hooks/useIndiaProgress.js`, `src/pages/india/*`,
  `src/components/india/*`, `src/pages/learn/GkDashboardPage.jsx`, `src/test/india.test.jsx`.
- **Owner decisions:** OD-1 … OD-7 answered (§14.1).
- **Owner feedback on the first page (2026-12-22), applied:** (1) the summary must not say where facts come from —
  sources only at the bottom (validator rule `SOURCE_IN_SUMMARY`); (2) the page needs pictures — group visuals
  (`visual` in the entity format, 4 SVG types, data + claims checked by the validator); (3) a little colour, not too
  much, and some highlighting — coloured group icons, ★ on Level 1 facts, numbers/angles/hours coloured in values,
  a soft tricolour header; (4) the source list is long — it is now closed by default (a source number opens it).
- **Also fixed:** 🇮🇳 shows as the letters "IN" on Windows → 🧭 for the hub, 🌏 for India at a Glance; book links
  show the section heading, not the same chapter title three times; whole decimals ("৩.২৮") are highlighted.
- **Tested:** BE `india` + `security` + `books` + `gk*` 79/79 (`india` 16); FE `india` 8/8, GK + book +
  structuredText 54/54; full FE run 410 tests, 405 pass, 5 fail — all pre-existing (learn ×2 flaky in the full run,
  patterns ×1 known, vocabulary ×2 fail without this work too); `vite build` OK (entity chunk 7.9 KB gzip). Pictures
  checked by headless-Chrome screenshots in light, dark and English.
- **Found while checking sources:** K-06 … K-09 below.
- **Incomplete:** P2-04 (moved to Phase 6); guest progress is not merged into the account at sign-in (K-09);
  Bengali review of `location.json` pending.
- **Exact next task:** P4-01 — map pipeline: fetch Natural Earth v5 admin-0 India point-of-view outline + a state
  layer, simplify, check against the MHA / SoI political map, write `db/india/maps/*.json` with a
  build script and tests; then the world locator (V-03) and extent infographic (V-04) on the location page.

### 2026-12-22 — Session 1: audit and roadmap (P1-01 … P1-06)
- **Implemented:** read-only audit of the GK section (BE content stores, routes, models, tests; FE routes, dashboard,
  reusable components, language system, practice engines); map-data research (SoI, Natural Earth POV, DataMeet);
  this roadmap.
- **Files changed:** `EDTECH_BE/docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md` (new). No code changed.
- **Owner decisions:** none yet — OD-1 … OD-7 below are open.
- **Tested:** n/a (documentation). Baseline before hub work: BE `npm test` 742 tests, 732 pass, 10 fail (all
  pre-existing, unrelated: lessons/learnLinks/topicSummaries/patterns(reasoning)/mastery, fact bank, lexicon,
  englishGrading L2-14).
- **Incomplete / owner:** answer OD-1 … OD-7 in §14.
- **Exact next task:** P2-01 — write `EDTECH_BE/db/india/README.md` (entity format from §6, validation rules,
  source rules from §5) and `db/india/names.json` (Bengali spellings of states, UTs and major rivers, from
  WBBSE/NCERT), then P2-02 validator with tests. Phase 2 does not depend on OD-1 … OD-3; apply OD-4 and OD-5 answers
  if given.

---

## 14. Decisions

### 14.1 Owner decisions (answered 2026-12-22)

| # | Question | Owner's answer (2026-12-22, own words in brackets) | What it means in practice |
|---|---|---|---|
| OD-1 | Boundary data for interactive maps | Use verified sources, like government exam/school books ("verified source thake nao jamon government exam book") | Map lines only from a dataset checked line by line against the official MHA / Survey of India political map; facts only from official pages and NCERT/WBBSE books. Working choice: Natural Earth India point-of-view outline + a state layer, each checked; SoI licence before public launch |
| OD-2 | Drawn / generated visuals vs the 2026-11-20 "never generated or drawn by us" rule | Whatever is best; SVG drawn by us is wanted ("jeta best… svg tumi nije… generate korte paro amar best ta chai") | **For the hub, data-drawn SVG maps, diagrams and charts are allowed** (from sourced data, reviewed). The book rule stays for book figures. AI raster illustrations are not needed while SVG does the job |
| OD-3 | 3D | Fine as long as students understand ("studnet bujte parle hlo") | Pseudo-3D SVG (cross-sections, layered relief) in v1; no three.js |
| OD-4 | Hub language | Bengali first ("Bangla ta age kro") | Every text field needs `bn`; `en` is optional and added later (the UI shows Bengali with an "EN" badge in English mode) |
| OD-5 | Name and placement | OK; smart and modern ("stamrt and modern way") | Third GK tab + `/learn/gk/india`, name "ভারত জানো"; modern card/tile UI within the existing design system |
| OD-6 | History / Constitution sections | OK | Visual index (timelines, org charts) linking into the History and Polity books |
| OD-7 | UNESCO, Ramsar lists as sources | Allowed ("Cholbe") | Accept whc.unesco.org and ramsar.org pages as INSTITUTIONAL sources |

### 14.2 Architectural decisions

| # | Decision | Why |
|---|---|---|
| D-01 | Roadmap lives in `EDTECH_BE/docs/` | Same place and versioning as the English roadmap |
| D-02 | Hub = entity gazetteer that links to existing facts, books and questions; no parallel fact store | Avoid duplicate content and double maintenance |
| D-03 | Content as code in `db/india/` with a validator, loaded at start-up | Same pattern as books and lessons; reviewable in git |
| D-04 | New subtopics on existing cards, no new catalogue topics | Catalogue topics need concept sheets and syllabus citations (tests) |
| D-05 | No third-party tile maps; only our SVG from an approved boundary dataset | Official boundary depiction; speed; no API keys |
| D-06 | Hub route lazy-loaded; map geometry fetched on demand | Low-end phones |
| D-07 | Commits carry no AI co-author trailer; agents commit locally only when asked, the owner pushes via GitHub Desktop | Owner rule (same as English roadmap D-12) |
| D-08 | Hub text is Bengali-first: `bn` required, `en` optional | OD-4 |
| D-09 | Hub visuals may be SVG drawn by our code from sourced data; book figures keep the Commons-only rule | OD-2 |
| D-10 | No three.js in v1; pseudo-3D SVG only | OD-3 |
| D-11 | UNESCO and Ramsar official pages are allowed sources (INSTITUTIONAL) | OD-7 |
| D-12 | **Same content on every system.** What students see comes only from committed files (db/books, db/india) plus the admin's Publish/Unpublish in that system's database; a server picks up a pulled or edited file without a restart (`src/services/contentFiles.js`); compare `GET /api/v1/content-status` or `node --env-file=.env scripts/contentReport.js` between systems (one fingerprint); content is not done until it is committed and the owner has pushed it | Owner, 2026-12-22 ("sob system a dekha jai… arom jano na hoi") |

---

## 15. Known issues

| # | Issue | Where | Status |
|---|---|---|---|
| K-01 | `PracticeArena` and `MockTestEngine` ignore `question.media`; presenter drops option media | FE `components/practice/PracticeArena.jsx`, `components/mock/MockTestEngine.jsx`; BE `src/services/presenters.js` | Open → P9-01 |
| K-02 | `scripts/buildModelPapers.js` filters to questions **without** media | BE | Check before map questions enter model papers |
| K-03 | `db/books/README.md` and GK briefs refer to `docs/GEOGRAPHY_BOOK_PLAN.md` / `docs/HISTORY_BOOK_PLAN.md`, which do not exist | BE docs | Not part of this module; noted |
| K-04 | NCERT maps pre-date Telangana (2014) and the 2019 J&K/Ladakh change | `db/books/geography/figures.json` note | Any NCERT-based map must be checked/annotated |
| K-05 | Custom tests and mocks filter by topic only, not subtopic | BE `customTest.schemas.js`, `mock.schemas.js` | Hub mixes use `/practice/questions?subtopic=` until extended |
| K-06 | GEO-01 claim quotes c06, c07, c11 are not word for word (passages joined with "…", "—" stored as "�"); source s1 title also has "�". c16–c19, c23 (WBBSE, gess205) not checked | `db/books/geography/ch01-location-states.json` | Open: hub uses its own checked quotes; fix the book's quotes with `checkIndiaQuotes.py`-style check |
| K-07 | Coastline 6,100 / 7,517 km (NCERT) is superseded: re-measured 11,098.81 km (PIB, Ministry of Earth Sciences, 4 Dec 2025; MoPSW circular 29 Apr 2025) | GEO-01, GK facts | **Hub done** (borders_coast.json shows both, dated). GEO-01 and GK facts still give the old figure: update them with the date |
| K-08 | NCERT kegy101 box: "1 Statute mile = about 1.6 km (1.584 km)" — the true value is 1.609 km | NCERT; GEO-01 `claims[9].claim` repeats it (students see only "প্রায় ১.৬ কিমি") | Hub leaves it out; book claim text could drop "(1.584 km)" |
| K-09 | Guest hub progress (localStorage `edtech:india`) is not merged into the account at sign-in | FE `hooks/useIndiaProgress.js` | Open → P9-04 |
| K-11 | NIOS 213 Lesson 9 gives Indira Point as 6°4′ N (misprint; NCERT kegy101: 6°45′ N) and "28 states and 7 UTs" (before 2020) | location.json | Hub quotes NIOS only where it is right; check NIOS figures against NCERT |
| K-10 | The national flag and State Emblem are protected (Emblems and Names Act 1950; State Emblem of India Act 2005); flag emoji also render as "IN" on Windows | V-05 symbols gallery | Check usage rules before P3-03; no flag emoji in the UI |
| K-12 | Textbook lines the hub leaves out as wrong or outdated: kegy102 Arunachal Himalaya "southwest to the northwest" (should be northeast) and Minicoy "453 sq km"; "Potwar Plateau (Delhi Ridge)"; Sarda source "Milam glacier in Nepal" (Milam is in Uttarakhand); Atal Tunnel "world's longest highway tunnel"; legy203 Assam "53.2% of total cropped area" and RKVY printed without "Krishi"; El Niño line that reads reversed; jess105 Gaya (Bihar) inside a "Jharkhand" mica belt; legy205 monazite "in Palakkad", "coastal" J&K lignite, "Pandur, AP" coalfield, "COD" for CGD; wildlife books: biosphere reserves "declared under the 1972 Act", "twelve" reserves in the UNESCO network (now 13), "7% of world's mangroves", "black buck (chinkara)" | Hub page `verification.notes` name each one | Book chapters and GK facts may repeat them: check before the next book review |
| K-13 | Official sources that disagree (hub gives neither value): India-WRIS vs NCERT (Lohit/Dibang bank, Chenab length, Bhakra height 167.64 vs 226 m, "Dakshin Ganga" for Kaveri vs Godavari); PIB Keoladeo park date (10 Mar 1982 vs 26 Aug 1981) and Project Tiger first area (16,339 vs 18,278 sq km); PPAC FY2025-26 crude 27.9 vs 28.0 MMT and LNG 52.7 vs 53.5 MMTPA; IMYB puts the Mikir Hills (Assam) under Meghalaya; coal.gov.in coking-coal table does not add up; ISRO pages (Chandrayaan-1 MIP "2009", MOM date month/day swapped, LVM3 GTO 4,200 vs 4,000 kg, AstroSat 1513 vs 1515 kg); NCERT X vs XII on nuclear power (non-conventional vs conventional); manganese leaders legy205 (MP, Odisha) vs IMYB 2023-24 (MP, Maharashtra: hub uses IMYB, dated) | rivers, wildlife, minerals, space pages | Re-check when a newer edition or release appears |

### 2026-12-24 — Session 5

- "Asked in WBCS": `db/india/pyq_links.json` maps a page ("section/id") to official prelims questions ("<db/pyq file>#<question_no>"); `india.js` loadAsked resolves them (unknown page/question is a reported error) and `entityView` returns `asked` (question, options, official answer, our explanation, paper and key links). Frontend `components/india/AskedInExam.jsx`: tap to check. 109 pages, 456 links, matched by an agent reading each question against the page. Dropped for doubtful keys: 2016#141, 2015#51, 2021#150, 2016#38, 2018#194. Gaps: `india_sources/PYQ_MISSING_FACTS.md`.
- Whole-hub search: `GET /india/search?q=` (`searchView`), `components/india/HubSearch.jsx` on the hub home.
- Flashcards from facts (`factCards`): pages without written cards get up to 12 from level-2 then level-1 facts with values ≤140 chars; card id `f_<item id>`; claims kept.
- Hub home "My revision" (`revisionList` in lib/indiaProgress.js; hub data now carries `names`), print / save PDF on topic pages (print CSS in index.css, scoped by `#india-print-scope`).
- Photos: rivers, mountains, minerals, agriculture complete (one agent at a time, 6.5 s pacing, no 429).
- Map quiz (`components/india/MapQuiz.jsx`, on the map page): by name or by capital, 10 a round; TOO_SMALL ids left out.
- New visual types `compare` (cols 2–4, rows with a..d, one cell per column) and `timeline` (rows when/label/note/mark, 3–20): validator VISUALS + frontend CompareVisual/TimelineVisual. Content added only from facts already on the page.
- Removed weak photos: space/vssc (uploader-claimed CC0 on an ISRO picture), space/sac (signboard).
