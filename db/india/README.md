# India Knowledge Hub content (`db/india/`)

The hub ("ভারত জানো", `/learn/gk/india`) is a gazetteer: each **entity** (a state, a river, a mountain range, a
mineral, a force, a mission …) is one JSON file with sourced facts, grouped into sections that open and close.
Entities link to what already exists (GK facts, book chapters, practice) instead of repeating it.
Plan, decisions and progress: `docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md`.

Files are loaded at start-up by `src/services/india.js` and checked by `src/services/india.validate.js`. A file
that fails the check is reported and shown to no one. Only `PUBLISHED` + `VERIFIED` entities reach students.

## Layout

```
db/india/
  sections.js            the hub's table of contents: 15 sections, order, groups, kinds, default links
  names.json             Bengali/English spelling of every place name used by the hub (one spelling everywhere)
  <section>/<id>.json    one entity; file name = entity id (e.g. states/west_bengal.json)
  <section>/_*.json      reserved for section data (ignored by the entity loader)
```

## Entity format

```jsonc
{
  "id": "west_bengal",                       // slug: a–z, 0–9, _ ; equals the file name
  "section": "states",                       // equals the folder; a section id from sections.js
  "kind": "state",                           // one of the section's kinds
  "order": 28,                               // optional; otherwise sorted by Bengali name
  "status": "DRAFT",                         // DRAFT | PUBLISHED
  "name": { "bn": "পশ্চিমবঙ্গ", "en": "West Bengal" },   // must match names.json when the id is listed there
  "summary": { "bn": "এক-দুই লাইনে পরিচয়" },             // ≤ 300 characters
  "tags": ["east"],                          // optional slugs, used for filters
  "map": { "layer": "states", "feature": "west_bengal" }, // optional until the map layer exists
  "groups": [                                // the accordion sections (state pages: basic, geography,
    {                                        // resources, economy, places, exam)
      "id": "basic",
      "title": { "bn": "মৌলিক তথ্য" },
      "visual": {                            // optional picture at the top of the group (see "Pictures")
        "type": "compass", "claims": ["c01"],
        "alt": { "bn": "ছবি: …" }, "caption": { "bn": "দিক বোঝানোর নকশা, মানচিত্র নয়।" },
        "data": { "centre": { "bn": "পশ্চিমবঙ্গ" }, "n": { "bn": "…" }, "nw": { "bn": "…" }, "ne": { "bn": "…" }, "s": { "bn": "…" } }
      },
      "items": [
        { "id": "capital", "level": 1,
          "label": { "bn": "রাজধানী" }, "value": { "bn": "কলকাতা" },
          "claims": ["c01"] },
        { "id": "population", "level": 2,
          "label": { "bn": "জনসংখ্যা" }, "value": { "bn": "৯,১২,৭৬,১১৫" },
          "claims": ["c02"],
          "as_of": "2011", "figure_status": "final", "review_by": "2027-12-31" }
      ]
    }
  ],
  "exam": {                                  // optional
    "traps": [{ "bn": "…" }], "memory": { "bn": "…" }, "quick": [{ "bn": "…" }]
  },
  "links": {                                 // optional
    "book": [{ "book": "geography", "chapter": "GEO-11", "section": "location" }],
    "facts": ["GK-WBG-001"]
  },
  "practice": { "topic": "geography", "subtopic": "states_capitals" },  // optional; else the section's
  "claims": [{ "id": "c01", "source": "s1", "page": "p. 3", "quote": "verbatim words from the source" }],
  "sources": [{ "id": "s1", "title": "…", "publisher": "…", "publisher_type": "OFFICIAL",
                "url": "https://…gov.in/…", "accessed_at": "2026-12-22" }],
  "verification": { "status": "UNVERIFIED", "method": "SOURCE_QUOTE", "verified_at": null, "notes": "" },
  "bengali_review": { "status": "PENDING" }
}
```

### Rules (checked by the validator)

- **The summary says what the page is about, never where it comes from** (owner, 2026-12-22): sources are listed
  at the bottom of the page, closed until opened. The validator refuses "NCERT", "WBBSE", "পাঠ্যবই থেকে" in a summary.
- **Bengali first** (owner, 2026-12-22): every `name`, `summary`, group `title`, item `label` and `value`, and
  every exam line needs `bn` in Bengali script (`value` may be a number or code such as "NH-12"). `en` is optional.
- **Levels:** `1` basic understanding, `2` important exam facts, `3` advanced (WBCS level).
- **Every item has at least one claim; every claim has a source and a verbatim quote.** No claim, no fact.
- **Dynamic figures** (population, GDP, counts, office holders, records) carry `as_of` (`YYYY`, `YYYY-MM-DD` or
  `FY2024-25`), `figure_status` (`final`, `provisional`, `estimate`, `advance_estimate`) and `review_by`
  (`YYYY-MM-DD`). Population uses Census 2011 until a newer census is officially published.
- **Sources** are official only:
  - NCERT and WBBSE textbooks
  - Government of India and state government sites (`*.gov.in`, `*.nic.in`)
  - IGNOU, NIOS, e-PG Pathshala, RBI (the same list as the books)
  - UNESCO World Heritage (`whc.unesco.org`) and Ramsar (`ramsar.org`) pages (owner, 2026-12-22)

  Never Wikipedia, news or coaching sites. `publisher_type` is `OFFICIAL`, `TEXTBOOK` or `INSTITUTIONAL`.
- **Publishing:** `PUBLISHED` needs `verification.status: VERIFIED`, i.e. every claim checked against its quote.
- **Links:**
  - book links name a real book and chapter (`db/books/<book>/toc.js`)
  - fact codes look like `GK-GEO-012` (tests check they exist in `db/gk/*.jsonl`)
  - `practice` names a GK card topic and one of its subtopics (`src/services/gkTaxonomy.js`)
- **Questions are not written here.** Practice comes from the existing bank (GK facts, books, fact banks). The
  hub links to it. No hub text may call a question a PYQ.
- **Maps and diagrams** are SVG drawn by our code from sourced data (owner, 2026-12-22). India's boundary follows
  the official Survey of India / MHA political map.

## Pictures (group `visual`)

Each group may open with a picture: SVG drawn by the frontend (`EDTECH_FE/src/components/india/visuals/`) from the
`data` given here, so every word and number on it is content, backed by `claims`. `alt` (required) describes it for
screen readers; `caption` says what kind of picture it is (e.g. "a diagram, not a map"). "\n" in a label breaks the
line. Types (keys checked by `VISUALS` in `india.validate.js`):

| type | shows | data |
|---|---|---|
| `zones` | mainland bar, Tropic of Cancer, the two zones, southern boundary at sea | `north`, `south`, `mainland`?, `limit`, `line`, `upper`, `lower` |
| `extent` | N–S and E–W arrows in proportion, share of world land (10 × 10 grid), world rank | `north`, `south`, `east`, `west`, `ns`, `ew`, `note`, `share`, `rank_text`; numbers `ns_km`, `ew_km`, `share_percent`, `rank` |
| `clocks` | two example clocks with the difference, a ruler of equal steps to the standard meridian | `from_label`, `from_text`, `to_label`, `to_text`, `diff`, `ruler_start`, `ruler_end`, `ruler_step`; `from_time`, `to_time` ("HH:MM"); `steps` |
| `compass` | the place in the middle, what lies in each direction, island neighbours | `centre`, `n`, `nw`, `ne`, `s`; optional `se`, `sw`, `gap` |
| `bars` | a bar chart, longest = full width; an older figure as a pale bar behind (struck through in the text); starred rows | optional `unit`, `now_label`, `before_label`; `rows` (2–16): `label`, `value` (number), `value_text`, optional `before` (number), `before_text`, `note`, `mark` (true/false) |
| `india_map` | the hub's India map (below) with coloured sets of states, latitude/longitude lines and points | `highlight` (0–3): `label`, `states` (ids from names.json), `tone`?; `lines` (0–8): `lat` or `lon`, `label` (legend), `short`? (on the map), `tone`?; `points` (0–12): `lat`, `lon`, `label`. Tones: amber, sky, emerald, rose, violet |

A new type needs both a drawing in the frontend and a `VISUALS` entry; an unknown type draws nothing.

## The India map (`maps/india.json`)

Built by `node scripts/content/buildIndiaMap.js <ne_10m_admin_0_countries_ind.geojson> <ne_10m_admin_1_states_provinces.geojson> <ne_10m_admin_0_disputed_areas.geojson>`
from Natural Earth 1:10m (public domain, https://github.com/nvkelso/natural-earth-vector, `geojson/`). Do not edit
it by hand.

- **Boundaries as India claims them:** the admin-0 file is Natural Earth's "India point of view". Jammu & Kashmir
  gets Azad Kashmir, and Ladakh gets Gilgit-Baltistan, Aksai Chin, the Shaksgam valley and Siachen, so both are
  coloured whole, as on the Survey of India political map (2019). Their admin-1 edges (de facto lines) are never
  drawn. Captions still say "a learning map, not an official map".
- **Projection:** Lambert conformal conic (standard parallels 12° and 32° N, centre 22° N, 82°30' E), so the standard
  meridian is a vertical line. The file carries the projection numbers; the frontend projects lines and points with them.
- **Checked by a test** (`test/india.test.js`): India's extremes match NCERT/NIOS (37°6' N, 68°7' E, 97°25' E,
  Kanniyakumari 8°4' N, Indira Point 6°45' N), all 36 states/UTs are present, and the Tropic of Cancer and 82°30' E
  cross the expected states.
- Served at `GET /api/v1/india/map` (without the `bounds` used for checking).

## Facts measured on the map (MAP claims)

Which states a latitude or longitude crosses is rarely written in an allowed source, but the map shows it. Such a
fact uses a MAP claim instead of a quote:

```json
{ "id": "c22", "kind": "MAP", "check": { "lat": 23.5 }, "states": ["gujarat", "rajasthan", "madhya_pradesh", "chhattisgarh", "jharkhand", "west_bengal", "tripura", "mizoram"] }
```

The validator works out the crossing from the map (each polygon's bounds) and refuses a list that differs
(`MAP_MISMATCH`). The page lists it under the map as its source, as a measured sentence, not a quote.
`checkIndiaQuotes.py` skips MAP claims. Only lines and states: anything else still needs a quoted source.

## names.json

```json
{ "states": { "west_bengal": { "bn": "পশ্চিমবঙ্গ", "en": "West Bengal" } }, "union_territories": { … } }
```

Spellings follow the verified Geography book (`db/books/geography/ch01-location-states.json`, from WBBSE/NCERT).
When an entity's id is in names.json, its `name` must match it exactly.
