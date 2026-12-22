'use strict';

/**
 * Builds the India Knowledge Hub base map, db/india/maps/india.json, from Natural Earth 1:10m data (public domain):
 *   - ne_10m_admin_0_countries_ind.geojson: countries as India sees its borders ("India point of view"), so
 *     Jammu & Kashmir, Ladakh and Arunachal Pradesh are drawn whole, as on Survey of India maps;
 *   - ne_10m_admin_1_states_provinces.geojson: the 36 states and union territories.
 *   - ne_10m_admin_0_disputed_areas.geojson: the parts of Jammu & Kashmir and Ladakh outside India's control
 *     (Azad Kashmir → J&K; Gilgit-Baltistan, Aksai Chin, the Shaksgam valley and Siachen → Ladakh), added to those
 *     two so they are coloured whole, as on the Survey of India's political map (2019).
 *   - ne_10m_rivers_lake_centerlines.geojson: river courses (RIVERS), with source and mouth markers;
 *   - ne_10m_geography_regions_polys.geojson: mountain ranges, plateaus, plains, coasts (RANGES);
 *   - ne_10m_geography_regions_elevation_points.geojson: peak positions (PEAKS; heights come from the pages' facts).
 * All from https://github.com/nvkelso/natural-earth-vector (geojson/).
 *
 * Usage: node scripts/content/buildIndiaMap.js <folder holding those six files>
 *
 * The map is projected (Lambert conformal conic, 82°30' E in the middle, so the standard meridian is a straight
 * vertical line), clipped to a frame round South Asia, simplified and written as SVG path strings. The frontend
 * (components/india/visuals/IndiaMapVisual.jsx) draws it and projects lines and points with the same numbers.
 * Inside India only the outer boundary comes from admin-0: the de facto lines in Jammu & Kashmir and Ladakh in
 * admin-1 are never drawn (those two are filled, not stroked).
 */

const fs = require('node:fs');
const path = require('node:path');

const OUT = path.join(__dirname, '../../db/india/maps/india.json');
const NAMES = path.join(__dirname, '../../db/india/names.json');

const WIDTH = 600;
const FRAME = { west: 65.5, east: 99.5, south: 5, north: 38.2 };
const PROJ = { lat1: 12, lat2: 32, lat0: 22, lon0: 82.5 };
const TOLERANCE = 0.45; // simplification, in map units (1 unit ≈ 5.5 km)
const MIN_AREA = 1.5; // drop smaller islands, except India's own and the island neighbours'
const KEEP_SMALL = new Set(['IND', 'LKA', 'MDV']);

const NEIGHBOURS = {
  PAK: { id: 'pakistan', bn: 'পাকিস্তান', en: 'Pakistan', at: [68.6, 26.6] },
  AFG: { id: 'afghanistan', bn: 'আফগানিস্তান', en: 'Afghanistan', at: [68.2, 34.4] },
  CHN: { id: 'china', bn: 'চীন', en: 'China', at: [87.5, 33.2] },
  NPL: { id: 'nepal', bn: 'নেপাল', en: 'Nepal', at: [83.9, 28.35] },
  BTN: { id: 'bhutan', bn: 'ভুটান', en: 'Bhutan', at: [91.0, 27.55] },
  BGD: { id: 'bangladesh', bn: 'বাংলাদেশ', en: 'Bangladesh', at: [90.4, 22.0] },
  MMR: { id: 'myanmar', bn: 'মায়ানমার', en: 'Myanmar', at: [95.9, 21.3] },
  LKA: { id: 'sri_lanka', bn: 'শ্রীলঙ্কা', en: 'Sri Lanka', at: [81.6, 9.2] },
  MDV: { id: 'maldives', bn: 'মালদ্বীপ', en: 'Maldives', at: [73.4, 6.4] },
};
const SEAS = [
  { id: 'arabian_sea', bn: 'আরব সাগর', en: 'Arabian Sea', at: [68.6, 14.6] },
  { id: 'bay_of_bengal', bn: 'বঙ্গোপসাগর', en: 'Bay of Bengal', at: [88.2, 15.5] },
  { id: 'indian_ocean', bn: 'ভারত মহাসাগর', en: 'Indian Ocean', at: [77.6, 5.55] },
];
/** Natural Earth ISO 3166-2 code -> hub id (db/india/names.json). */
const ISO = {
  'IN-AP': 'andhra_pradesh', 'IN-AR': 'arunachal_pradesh', 'IN-AS': 'assam', 'IN-BR': 'bihar', 'IN-CT': 'chhattisgarh',
  'IN-GA': 'goa', 'IN-GJ': 'gujarat', 'IN-HR': 'haryana', 'IN-HP': 'himachal_pradesh', 'IN-JH': 'jharkhand',
  'IN-KA': 'karnataka', 'IN-KL': 'kerala', 'IN-MP': 'madhya_pradesh', 'IN-MH': 'maharashtra', 'IN-MN': 'manipur',
  'IN-ML': 'meghalaya', 'IN-MZ': 'mizoram', 'IN-NL': 'nagaland', 'IN-OR': 'odisha', 'IN-PB': 'punjab',
  'IN-RJ': 'rajasthan', 'IN-SK': 'sikkim', 'IN-TN': 'tamil_nadu', 'IN-TG': 'telangana', 'IN-TR': 'tripura',
  'IN-UP': 'uttar_pradesh', 'IN-UT': 'uttarakhand', 'IN-WB': 'west_bengal', 'IN-JK': 'jammu_kashmir', 'IN-LA': 'ladakh',
  'IN-CH': 'chandigarh', 'IN-DH': 'dnh_dd', 'IN-DL': 'delhi', 'IN-LD': 'lakshadweep', 'IN-PY': 'puducherry',
  'IN-AN': 'andaman_nicobar',
};
/** Natural Earth disputed-area names (BRK_NAME) that India counts as part of these UTs. */
const CLAIMED = {
  jammu_kashmir: ['Azad Kashmir'],
  ladakh: ['Gilgit-Baltistan', 'Aksai Chin', 'Shaksam Valley', 'Siachen Glacier'],
};
/** Label positions [lon, lat] where Natural Earth's own would collide with a neighbour's label. */
const LABEL_AT = {
  assam: [91.6, 26.25],
  nagaland: [94.75, 26.35],
  sikkim: [88.1, 27.8],
  jammu_kashmir: [74.6, 33.9],
  ladakh: [77.6, 34.6],
  haryana: [76.2, 29.6], // clear of Delhi
  tamil_nadu: [78.3, 10.8], // clear of Puducherry and Kerala
  kerala: [76.2, 9.75],
  puducherry: [81.0, 11.95], // in the sea, east of the town
  mizoram: [92.8, 22.95], // clear of Tripura
};
/** Never stroked: their admin-1 edges include de facto lines that India does not accept as borders. */
const FILL_ONLY = new Set(['jammu_kashmir', 'ladakh']);

/**
 * Rivers drawn from ne_10m_rivers_lake_centerlines (`ne`: its `name`s, joined). `source` and `mouth` are [lon, lat]
 * near the real source and mouth: the marker snaps to the nearest end of the drawn line when one is within
 * SNAP degrees, else stays where given (the Natural Earth line of the Indus and the Brahmaputra starts downstream
 * of the source). `label` places the name; otherwise it sits half-way along the longest piece.
 */
const SNAP = 0.6;
const RIVERS = [
  { id: 'ganga', ne: ['Ganges'], bn: 'গঙ্গা', en: 'Ganga', source: [79.84, 30.89], mouth: [90.39, 22.77], label: [81.2, 25.75] },
  { id: 'yamuna', ne: ['Yamuna'], bn: 'যমুনা', en: 'Yamuna', source: [78.34, 30.92], mouth: [81.9, 25.41], label: [78.6, 27.3] },
  { id: 'son', ne: ['Son'], bn: 'শোন', en: 'Son', source: [82.05, 22.71], mouth: [84.88, 25.71], label: [83.3, 24.3] },
  { id: 'chambal', ne: ['Chambal'], bn: 'চম্বল', en: 'Chambal', source: [75.67, 22.47], mouth: [79.24, 26.5], label: [76.6, 25.6] },
  { id: 'betwa', ne: ['Betwa'], bn: 'বেতোয়া', en: 'Betwa', source: [77.35, 23.24], mouth: [80.21, 25.92] },
  { id: 'ghaghara', ne: ['Ghäghara'], bn: 'ঘর্ঘরা', en: 'Ghaghara', source: [80.92, 30.55], mouth: [84.71, 25.74] },
  { id: 'gandak', ne: ['Gandak'], bn: 'গণ্ডক', en: 'Gandak', source: [83.96, 29.2], mouth: [85.18, 25.64] },
  { id: 'kosi', ne: ['Sapt'], bn: 'কোশি', en: 'Kosi', source: [85.75, 28.55], mouth: [87.76, 25.24] },
  { id: 'brahmaputra', ne: ['Yarlung', 'Dihang', 'Brahmaputra'], bn: 'ব্রহ্মপুত্র', en: 'Brahmaputra', source: [82.1, 30.4], mouth: [90.25, 23.46], label: [92.2, 26.55] },
  { id: 'tista', ne: ['Tista'], bn: 'তিস্তা', en: 'Tista', source: [88.59, 27.7], mouth: [89.7, 25.43] },
  { id: 'lohit', ne: ['Luhit'], bn: 'লোহিত', en: 'Lohit', source: [97.08, 28.53], mouth: [95.46, 27.84] },
  { id: 'indus', ne: ['Indus'], bn: 'সিন্ধু', en: 'Indus', source: [81.4, 31.2], mouth: [67.6, 24.0], label: [70.6, 28.4] },
  { id: 'jhelum', ne: ['Jhelum'], bn: 'ঝিলম', en: 'Jhelum', source: [75.37, 33.44], mouth: [72.14, 31.18] },
  { id: 'chenab', ne: ['Chenab'], bn: 'চেনাব', en: 'Chenab', source: [77.44, 32.29], mouth: [70.64, 29.04] },
  { id: 'ravi', ne: ['Ravi'], bn: 'রাভি', en: 'Ravi', source: [76.83, 32.33], mouth: [71.77, 30.61] },
  { id: 'beas', ne: ['Beas'], bn: 'বিপাশা', en: 'Beas', source: [77.2, 32.26], mouth: [75.0, 31.18] },
  { id: 'sutlej', ne: ['Sutlej'], bn: 'শতদ্রু', en: 'Sutlej', source: [81.38, 30.76], mouth: [71.02, 29.37] },
  { id: 'narmada', ne: ['Narmada'], bn: 'নর্মদা', en: 'Narmada', source: [81.57, 22.75], mouth: [73.13, 21.75], label: [77.2, 22.45] },
  { id: 'tapi', ne: ['Tapi'], bn: 'তাপী', en: 'Tapi', source: [78.13, 21.7], mouth: [72.73, 21.15], label: [75.2, 21.2] },
  { id: 'mahi', ne: ['Mahi'], bn: 'মাহি', en: 'Mahi', source: [74.97, 22.73], mouth: [72.91, 22.28] },
  { id: 'banas', ne: ['Banas'], bn: 'বনাস', en: 'Banas', source: [73.54, 24.87], mouth: [76.74, 25.93] },
  { id: 'godavari', ne: ['Godävari'], bn: 'গোদাবরী', en: 'Godavari', source: [73.65, 20.01], mouth: [82.34, 16.7], label: [77.4, 19.3] },
  { id: 'wainganga', ne: ['Wainganga'], bn: 'বৈনগঙ্গা', en: 'Wainganga', source: [79.53, 22.01], mouth: [79.92, 18.83] },
  { id: 'indravati', ne: ['Indravati'], bn: 'ইন্দ্রাবতী', en: 'Indravati', source: [82.96, 19.48], mouth: [80.27, 18.71] },
  { id: 'krishna', ne: ['Krishna'], bn: 'কৃষ্ণা', en: 'Krishna', source: [73.8, 17.99], mouth: [80.88, 16.01], label: [76.6, 16.55] },
  { id: 'bhima', ne: ['Bhima'], bn: 'ভীমা', en: 'Bhima', source: [73.69, 19.01], mouth: [77.28, 16.42] },
  { id: 'tungabhadra', ne: ['Tungabhadra'], bn: 'তুঙ্গভদ্রা', en: 'Tungabhadra', source: [75.32, 13.23], mouth: [78.24, 15.97] },
  { id: 'kaveri', ne: ['Cauvery', 'Kolidam'], bn: 'কাবেরী', en: 'Kaveri', source: [75.66, 12.34], mouth: [79.84, 10.91], label: [77.2, 12.55] },
  { id: 'mahanadi', ne: ['Mahäna Nadï'], bn: 'মহানদী', en: 'Mahanadi', source: [80.63, 20.6], mouth: [86.16, 20.14], label: [83.9, 21.0] },
  { id: 'brahmani', ne: ['Brahmani'], bn: 'ব্রাহ্মণী', en: 'Brahmani', source: [84.67, 22.27], mouth: [86.94, 20.7] },
  { id: 'penner', ne: ['Penner'], bn: 'পেন্নার', en: 'Penner', source: [77.57, 13.41], mouth: [80.15, 14.57] },
];
/** Ranges, plateaus, plains, coasts and deltas from ne_10m_geography_regions_polys (`ne`: its NAME). */
const RANGES = [
  { id: 'himalayas', ne: 'HIMALAYAS', kind: 'range', bn: 'হিমালয়', en: 'Himalayas', label: [80.6, 30.2] },
  { id: 'karakoram', ne: 'KARAKORAM RA.', kind: 'range', bn: 'কারাকোরাম', en: 'Karakoram', label: [76.6, 35.75] },
  { id: 'siwalik', ne: 'Siwalik Hills', kind: 'range', bn: 'শিবালিক', en: 'Shiwalik' },
  { id: 'kashmir_valley', ne: 'Vale of Kashmir', kind: 'valley', bn: 'কাশ্মীর উপত্যকা', en: 'Kashmir Valley' },
  { id: 'tibet_plateau', ne: 'PLATEAU OF TIBET', kind: 'plateau', bn: 'তিব্বত মালভূমি', en: 'Tibetan Plateau', label: [86.0, 31.6] },
  { id: 'aravalli', ne: 'Arvalli Ra.', kind: 'range', bn: 'আরাবল্লী', en: 'Aravalli' },
  { id: 'vindhya', ne: 'Vindhya Range', kind: 'range', bn: 'বিন্ধ্য', en: 'Vindhya' },
  { id: 'satpura', ne: 'Satpura Range', kind: 'range', bn: 'সাতপুরা', en: 'Satpura' },
  { id: 'western_ghats', ne: 'WESTERN GHATS', kind: 'range', bn: 'পশ্চিমঘাট', en: 'Western Ghats' },
  { id: 'southern_ghats', ne: 'Southern Ghats', kind: 'range', bn: 'আনাইমালাই-কার্ডামম', en: 'Anaimalai–Cardamom' },
  { id: 'eastern_ghats', ne: 'EASTERN GHATS', kind: 'range', bn: 'পূর্বঘাট', en: 'Eastern Ghats' },
  { id: 'naga_hills', ne: 'Naga Hills', kind: 'range', bn: 'নাগা পাহাড়', en: 'Naga Hills' },
  { id: 'khasi_hills', ne: 'Khasi Hills', kind: 'range', bn: 'খাসি পাহাড়', en: 'Khasi Hills' },
  { id: 'chin_hills', ne: 'Chin Hills', kind: 'range', bn: 'চিন পাহাড়', en: 'Chin Hills' },
  { id: 'sulaiman', ne: 'Sulaiman Ra.', kind: 'range', bn: 'সুলেমান', en: 'Sulaiman' },
  { id: 'kirthar', ne: 'Kirthar Ra.', kind: 'range', bn: 'কিরথার', en: 'Kirthar' },
  { id: 'chota_nagpur', ne: 'Chota Nägpur Plateau', kind: 'plateau', bn: 'ছোটনাগপুর মালভূমি', en: 'Chota Nagpur Plateau' },
  { id: 'deccan', ne: 'DECCAN PLATEAU', kind: 'plateau', bn: 'দাক্ষিণাত্য মালভূমি', en: 'Deccan Plateau' },
  { id: 'thar', ne: 'THAR DESERT', kind: 'desert', bn: 'থর মরুভূমি', en: 'Thar Desert' },
  { id: 'ganga_plain', ne: 'GANGES PLAIN', kind: 'plain', bn: 'গাঙ্গেয় সমভূমি', en: 'Ganga Plain' },
  { id: 'ganga_delta', ne: 'Ganges Delta', kind: 'delta', bn: 'গঙ্গা-ব্রহ্মপুত্র বদ্বীপ', en: 'Ganga–Brahmaputra Delta' },
  { id: 'sundarbans', ne: 'Sundarbans', kind: 'wetland', bn: 'সুন্দরবন', en: 'Sundarbans' },
  { id: 'kathiawar', ne: 'Kathiawar Pen.', kind: 'peninsula', bn: 'কাথিয়াওয়াড়', en: 'Kathiawar' },
  { id: 'malabar_coast', ne: 'Malabar Coast', kind: 'coast', bn: 'মালাবার উপকূল', en: 'Malabar Coast' },
  { id: 'coromandel_coast', ne: 'Coromandel Coast', kind: 'coast', bn: 'করমণ্ডল উপকূল', en: 'Coromandel Coast' },
];
/** Peaks from ne_10m_geography_regions_elevation_points (`ne`: its name). Only the position is used. */
const PEAKS = [
  { id: 'k2', ne: 'K2', bn: 'K2', en: 'K2' },
  { id: 'kanchenjunga', ne: 'Kanchenjunga', bn: 'কাঞ্চনজঙ্ঘা', en: 'Kanchenjunga' },
  { id: 'everest', ne: 'Mount Everest', bn: 'এভারেস্ট', en: 'Everest' },
  { id: 'nanda_devi', ne: 'Nanda Devi', bn: 'নন্দাদেবী', en: 'Nanda Devi' },
  { id: 'nanga_parbat', ne: 'Nanga Parbat', bn: 'নাঙ্গা পর্বত', en: 'Nanga Parbat' },
  { id: 'namcha_barwa', ne: 'Namcha Barwa', bn: 'নামচা বারওয়া', en: 'Namcha Barwa' },
  { id: 'dhaulagiri', ne: 'Dhaulagiri', bn: 'ধৌলাগিরি', en: 'Dhaulagiri' },
  { id: 'kailash', ne: 'Kailash', bn: 'কৈলাস', en: 'Kailash' },
  { id: 'nun', ne: 'Nun', bn: 'নুন', en: 'Nun' },
  { id: 'kangto', ne: 'Kangtö', bn: 'কাংতো', en: 'Kangto' },
  { id: 'saramati', ne: 'Saramati', bn: 'সারামতী', en: 'Saramati' },
  { id: 'guru_shikhar', ne: 'Guru Sikhar', bn: 'গুরুশিখর', en: 'Guru Shikhar' },
  { id: 'anai_mudi', ne: 'Anai Mudi', bn: 'আনাইমুদি', en: 'Anai Mudi' },
  { id: 'doda_betta', ne: 'Doda Betta', bn: 'দোদাবেট্টা', en: 'Doddabetta' },
  { id: 'mahendragiri', ne: 'Mahendra Giri', bn: 'মহেন্দ্রগিরি', en: 'Mahendragiri' },
  { id: 'salher', ne: 'Salher', bn: 'সালহের', en: 'Salher' },
];
const LINE_TOLERANCE = 0.3;

// ---- projection (spherical Lambert conformal conic) -------------------------------------------------------
const rad = (d) => (d * Math.PI) / 180;
function lcc({ lat1, lat2, lat0, lon0 }) {
  const t = (phi) => Math.tan(Math.PI / 4 + rad(phi) / 2);
  const n = Math.log(Math.cos(rad(lat1)) / Math.cos(rad(lat2))) / Math.log(t(lat2) / t(lat1));
  const F = (Math.cos(rad(lat1)) * t(lat1) ** n) / n;
  const rho0 = F / t(lat0) ** n;
  return { n, F, rho0, project: (lon, lat) => {
    const rho = F / t(lat) ** n;
    const a = n * rad(lon - lon0);
    return [rho * Math.sin(a), rho0 - rho * Math.cos(a)];
  } };
}
const cone = lcc(PROJ);

// Frame in projected units, scaled to WIDTH, y pointing down.
// Crop to the frame's box at the middle meridian; corners keep land, because features are taken with a margin.
const innerMinX = Math.max(cone.project(FRAME.west, FRAME.south)[0], cone.project(FRAME.west, FRAME.north)[0]);
const innerMaxX = Math.min(cone.project(FRAME.east, FRAME.south)[0], cone.project(FRAME.east, FRAME.north)[0]);
const innerMinY = Math.max(cone.project(FRAME.west, FRAME.south)[1], cone.project(FRAME.east, FRAME.south)[1]);
const innerMaxY = cone.project(PROJ.lon0, FRAME.north)[1];
const scale = WIDTH / (innerMaxX - innerMinX);
const HEIGHT = Math.round((innerMaxY - innerMinY) * scale);
const toMap = ([x, y]) => [(x - innerMinX) * scale, (innerMaxY - y) * scale];
const project = (lon, lat) => toMap(cone.project(lon, lat));

// ---- geometry helpers -------------------------------------------------------------------------------------
function clipRing(ring) {
  const edges = [
    (p) => p[0] >= 0, (p) => p[0] <= WIDTH, (p) => p[1] >= 0, (p) => p[1] <= HEIGHT,
  ];
  const cut = [
    (a, b) => { const t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (WIDTH - a[0]) / (b[0] - a[0]); return [WIDTH, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; },
    (a, b) => { const t = (HEIGHT - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), HEIGHT]; },
  ];
  let out = ring;
  for (let e = 0; e < 4 && out.length; e += 1) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i += 1) {
      const cur = input[i];
      const prev = input[(i + input.length - 1) % input.length];
      const inCur = edges[e](cur);
      const inPrev = edges[e](prev);
      if (inCur) {
        if (!inPrev) out.push(cut[e](prev, cur));
        out.push(cur);
      } else if (inPrev) out.push(cut[e](prev, cur));
    }
  }
  return out;
}

function segDist(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = dx * dx + dy * dy;
  let t = len ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

/** Douglas–Peucker on an open polyline, without recursion. */
function simplifyLine(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop();
    let best = -1;
    let at = -1;
    for (let i = s + 1; i < e; i += 1) {
      const d = segDist(pts[i], pts[s], pts[e]);
      if (d > best) { best = d; at = i; }
    }
    if (best > tol) {
      keep[at] = 1;
      stack.push([s, at], [at, e]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

function simplifyRing(ring, tol) {
  if (ring.length < 4) return ring;
  let far = 0;
  let best = -1;
  for (let i = 1; i < ring.length; i += 1) {
    const d = Math.hypot(ring[i][0] - ring[0][0], ring[i][1] - ring[0][1]);
    if (d > best) { best = d; far = i; }
  }
  const a = simplifyLine(ring.slice(0, far + 1), tol);
  const b = simplifyLine([...ring.slice(far), ring[0]], tol);
  return [...a, ...b.slice(1, -1)];
}

const area = (ring) => Math.abs(ring.reduce((s, p, i) => {
  const q = ring[(i + 1) % ring.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0)) / 2;

const r1 = (v) => Math.round(v * 10) / 10;

/** Projected, clipped, simplified rings of a GeoJSON geometry, as one SVG path string. */
function toPath(geometry, { keepSmall = false } = {}) {
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : [];
  const parts = [];
  for (const poly of polys) {
    for (const ring of poly) {
      let pts = ring.map(([lon, lat]) => project(lon, lat));
      if (pts.length > 1 && pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) pts.pop();
      pts = clipRing(pts);
      if (pts.length < 3) continue;
      const a = area(pts);
      if (a < (keepSmall ? 0.02 : MIN_AREA)) continue;
      pts = simplifyRing(pts, keepSmall && a < 4 ? TOLERANCE / 4 : TOLERANCE).map(([x, y]) => [r1(x), r1(y)]);
      pts = pts.filter((p, i) => i === 0 || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
      if (pts.length < 3) continue;
      parts.push(`M${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}Z`);
    }
  }
  return parts.join('');
}

/** Lon/lat extremes of a geometry, plus the southern tip of its largest polygon (the mainland). */
function extremes(geometry) {
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const all = polys.flatMap((p) => p[0]);
  const sizes = polys.map((p) => {
    const ring = p[0];
    return ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0);
  });
  const main = polys[sizes.map(Math.abs).indexOf(Math.max(...sizes.map(Math.abs)))][0];
  const r4 = (v) => Math.round(v * 1e4) / 1e4;
  return {
    north: r4(Math.max(...all.map((p) => p[1]))),
    south: r4(Math.min(...all.map((p) => p[1]))),
    east: r4(Math.max(...all.map((p) => p[0]))),
    west: r4(Math.min(...all.map((p) => p[0]))),
    mainland_south: r4(Math.min(...main.map((p) => p[1]))),
    mainland_west: r4(Math.min(...main.map((p) => p[0]))),
    mainland_east: r4(Math.max(...main.map((p) => p[0]))),
  };
}

const at = (lonlat) => project(...lonlat).map(r1);

/**
 * [west, south, east, north] of each polygon's outer ring, in degrees: enough to tell which latitude or longitude
 * lines cross a state (MAP claims, src/services/india.validate.js). Tiny islets (< ~1 km across) are left out.
 */
function partBounds(geometry) {
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const r3 = (v) => Math.round(v * 1000) / 1000;
  return polys
    .map((p) => {
      const ring = p[0];
      const lons = ring.map((q) => q[0]);
      const lats = ring.map((q) => q[1]);
      return [r3(Math.min(...lons)), r3(Math.min(...lats)), r3(Math.max(...lons)), r3(Math.max(...lats))];
    })
    .filter((b) => b[2] - b[0] > 0.01 || b[3] - b[1] > 0.01);
}

const inMap = ([x, y]) => x >= 0 && x <= WIDTH && y >= 0 && y <= HEIGHT;
const linesOf = (g) => (g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []);

/** Projected pieces of lines inside the picture, simplified, as one SVG path; also the raw projected pieces. */
function lineParts(lines) {
  const pieces = [];
  for (const line of lines) {
    let run = [];
    for (const [lon, lat] of line) {
      const p = project(lon, lat);
      if (inMap(p)) run.push(p);
      else if (run.length) { pieces.push(run); run = []; }
    }
    if (run.length > 1) pieces.push(run);
  }
  const d = pieces
    .map((pts) => simplifyLine(pts, LINE_TOLERANCE).map(([x, y]) => [r1(x), r1(y)]))
    .filter((pts) => pts.length > 1)
    .map((pts) => `M${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}`)
    .join('');
  return { d, pieces };
}

/** The end of any piece nearest to [lon, lat] when it is within SNAP degrees (~ on the map), else the point itself. */
function snapToEnd(pieces, lonlat) {
  const want = project(...lonlat);
  const unitsPerDegree = Math.hypot(...project(lonlat[0] + SNAP, lonlat[1]).map((v, i) => v - want[i])) / SNAP;
  let best = null;
  let bestD = Infinity;
  for (const pts of pieces) {
    for (const p of [pts[0], pts.at(-1)]) {
      const dist = Math.hypot(p[0] - want[0], p[1] - want[1]);
      if (dist < bestD) { bestD = dist; best = p; }
    }
  }
  const at = best && bestD <= SNAP * unitsPerDegree ? best : want;
  return at.map(r1);
}

/** Half-way along the longest piece (by length): where a river's name goes by default. */
function midOfLongest(pieces) {
  const len = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  const longest = pieces.reduce((a, b) => (len(b) > len(a) ? b : a));
  const half = len(longest) / 2;
  let run = 0;
  for (let i = 1; i < longest.length; i += 1) {
    run += Math.hypot(longest[i][0] - longest[i - 1][0], longest[i][1] - longest[i - 1][1]);
    if (run >= half) return longest[i].map(r1);
  }
  return longest[0].map(r1);
}

/** Centre of a projected path's box: a default label place for a region. */
function boxCentre(d) {
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0);
  const ys = nums.filter((_, i) => i % 2 === 1);
  return [r1((Math.min(...xs) + Math.max(...xs)) / 2), r1((Math.min(...ys) + Math.max(...ys)) / 2)];
}

/** Rivers, ranges/plateaus/plains and peaks from the physical Natural Earth layers. */
function physical(dir) {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).features;
  const riverFeatures = read('ne_10m_rivers_lake_centerlines.geojson');
  const rivers = RIVERS.map((r) => {
    const lines = riverFeatures.filter((f) => r.ne.includes(f.properties.name)).flatMap((f) => linesOf(f.geometry));
    if (!lines.length) throw new Error(`no river ${r.ne.join('/')} in ne_10m_rivers_lake_centerlines`);
    const { d, pieces } = lineParts(lines);
    return {
      id: r.id,
      name: { bn: r.bn, en: r.en },
      d,
      source: snapToEnd(pieces, r.source),
      mouth: snapToEnd(pieces, r.mouth),
      label: r.label ? at(r.label) : midOfLongest(pieces),
    };
  });

  const regionFeatures = read('ne_10m_geography_regions_polys.geojson');
  const ranges = RANGES.map((r) => {
    const f = regionFeatures.find((x) => x.properties.NAME === r.ne);
    if (!f) throw new Error(`no region ${r.ne} in ne_10m_geography_regions_polys`);
    const d = toPath(f.geometry, { keepSmall: true });
    if (!d) throw new Error(`region ${r.ne} is outside the map`);
    return { id: r.id, kind: r.kind, name: { bn: r.bn, en: r.en }, d, label: r.label ? at(r.label) : boxCentre(d) };
  });

  const peakFeatures = read('ne_10m_geography_regions_elevation_points.geojson');
  const peaks = PEAKS.map((p) => {
    const f = peakFeatures.find((x) => x.properties.name === p.ne);
    if (!f) throw new Error(`no peak ${p.ne} in ne_10m_geography_regions_elevation_points`);
    const [lon, lat] = f.geometry.coordinates;
    return { id: p.id, name: { bn: p.bn, en: p.en }, at: at([lon, lat]), lon: r1(lon * 10) / 10, lat: r1(lat * 10) / 10 };
  });
  return { rivers, ranges, peaks };
}

// ---- build -------------------------------------------------------------------------------------------------
const NE_FILES = {
  admin0: 'ne_10m_admin_0_countries_ind.geojson',
  admin1: 'ne_10m_admin_1_states_provinces.geojson',
  disputed: 'ne_10m_admin_0_disputed_areas.geojson',
};
function main([dir]) {
  const needed = [...Object.values(NE_FILES), 'ne_10m_rivers_lake_centerlines.geojson', 'ne_10m_geography_regions_polys.geojson', 'ne_10m_geography_regions_elevation_points.geojson'];
  if (!dir || needed.some((f) => !fs.existsSync(path.join(dir, f)))) {
    console.error(`Usage: node scripts/content/buildIndiaMap.js <folder>\nThe folder must hold these Natural Earth files (geojson/ in nvkelso/natural-earth-vector):\n  ${needed.join('\n  ')}`);
    process.exit(2);
  }
  const [admin0File, admin1File, disputedFile] = [NE_FILES.admin0, NE_FILES.admin1, NE_FILES.disputed].map((f) => path.join(dir, f));
  const disputed = JSON.parse(fs.readFileSync(disputedFile, 'utf8')).features;
  const claimedParts = (id) => (CLAIMED[id] || []).map((name) => {
    const f = disputed.find((x) => x.properties.BRK_NAME === name);
    if (!f) throw new Error(`no disputed area "${name}" in ${disputedFile}`);
    return f.geometry;
  });
  const asPolys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
  const names = JSON.parse(fs.readFileSync(NAMES, 'utf8'));
  const hubName = (id) => names.states?.[id] || names.union_territories?.[id];

  const admin0 = JSON.parse(fs.readFileSync(admin0File, 'utf8'));
  const inFrame = (f) => {
    const coords = JSON.stringify(f.geometry.coordinates).match(/-?\d+(\.\d+)?/g).map(Number);
    let hit = false;
    for (let i = 0; i < coords.length && !hit; i += 2) {
      const [lon, lat] = [coords[i], coords[i + 1]];
      hit = lon >= FRAME.west - 5 && lon <= FRAME.east + 5 && lat >= FRAME.south - 5 && lat <= FRAME.north + 5;
    }
    return hit;
  };
  let india = null;
  const neighbours = [];
  const land = [];
  for (const f of admin0.features) {
    const code = f.properties.ADM0_A3;
    if (code === 'IND') india = f;
    else if (NEIGHBOURS[code]) {
      const n = NEIGHBOURS[code];
      neighbours.push({ id: n.id, name: { bn: n.bn, en: n.en }, d: toPath(f.geometry, { keepSmall: KEEP_SMALL.has(code) }), label: at(n.at) });
    } else if (inFrame(f)) {
      const d = toPath(f.geometry);
      if (d) land.push(d);
    }
  }
  if (!india) throw new Error('no India (ADM0_A3 IND) in the admin-0 file');

  const admin1 = JSON.parse(fs.readFileSync(admin1File, 'utf8'));
  const states = [];
  for (const f of admin1.features) {
    if (f.properties.adm0_a3 !== 'IND') continue;
    const id = ISO[f.properties.iso_3166_2];
    if (!id) throw new Error(`unknown state code ${f.properties.iso_3166_2} (${f.properties.name})`);
    const name = hubName(id);
    if (!name) throw new Error(`${id} is not in db/india/names.json`);
    // J&K and Ladakh: their admin-1 shape plus the parts India claims (CLAIMED).
    const geometry = { type: 'MultiPolygon', coordinates: [f.geometry, ...claimedParts(id)].flatMap(asPolys) };
    states.push({
      id,
      name: { bn: name.bn, en: name.en },
      d: toPath(geometry, { keepSmall: true }),
      label: at(LABEL_AT[id] || [f.properties.longitude, f.properties.latitude]),
      bounds: partBounds(geometry),
      ...(FILL_ONLY.has(id) ? { stroke: false } : {}),
    });
  }
  const missing = Object.values(ISO).filter((id) => !states.some((s) => s.id === id));
  if (missing.length) throw new Error(`states missing from admin-1: ${missing.join(', ')}`);
  states.sort((a, b) => a.id.localeCompare(b.id));

  const map = {
    _note: 'Built by scripts/content/buildIndiaMap.js from Natural Earth 1:10m (public domain), admin-0 "India point of view" and admin-1. Do not edit by hand.',
    version: 1,
    width: WIDTH,
    height: HEIGHT,
    projection: { type: 'lcc', ...PROJ, n: cone.n, F: cone.F, rho0: cone.rho0, scale, x0: innerMinX, y0: innerMaxY },
    frame: FRAME,
    extent: extremes(india.geometry),
    india: toPath(india.geometry, { keepSmall: true }),
    land: land.join(''),
    neighbours,
    states,
    seas: SEAS.map((s) => ({ id: s.id, name: { bn: s.bn, en: s.en }, label: at(s.at) })),
    ...physical(dir),
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `${JSON.stringify(map)}\n`);
  const kb = (fs.statSync(OUT).size / 1024).toFixed(1);
  console.log(`wrote ${path.relative(process.cwd(), OUT)}: ${WIDTH}×${HEIGHT}, ${states.length} states/UTs, ${neighbours.length} neighbours, ${map.rivers.length} rivers, ${map.ranges.length} regions, ${map.peaks.length} peaks, ${kb} KB`);
  console.log('India extent (lon/lat):', map.extent);
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { lcc, PROJ };
