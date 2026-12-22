'use strict';

/**
 * Builds the India Knowledge Hub base map, db/india/maps/india.json, from Natural Earth 1:10m data (public domain):
 *   - ne_10m_admin_0_countries_ind.geojson: countries as India sees its borders ("India point of view"), so
 *     Jammu & Kashmir, Ladakh and Arunachal Pradesh are drawn whole, as on Survey of India maps;
 *   - ne_10m_admin_1_states_provinces.geojson: the 36 states and union territories.
 *   - ne_10m_admin_0_disputed_areas.geojson: the parts of Jammu & Kashmir and Ladakh outside India's control
 *     (Azad Kashmir → J&K; Gilgit-Baltistan, Aksai Chin, the Shaksgam valley and Siachen → Ladakh), added to those
 *     two so they are coloured whole, as on the Survey of India's political map (2019).
 * All from https://github.com/nvkelso/natural-earth-vector (geojson/).
 *
 * Usage: node scripts/content/buildIndiaMap.js <admin0_ind.geojson> <admin1.geojson> <disputed_areas.geojson>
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

// ---- build -------------------------------------------------------------------------------------------------
function main([admin0File, admin1File, disputedFile]) {
  if (!admin0File || !admin1File || !disputedFile) {
    console.error('Usage: node scripts/content/buildIndiaMap.js <ne_10m_admin_0_countries_ind.geojson> <ne_10m_admin_1_states_provinces.geojson> <ne_10m_admin_0_disputed_areas.geojson>');
    process.exit(2);
  }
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
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `${JSON.stringify(map)}\n`);
  const kb = (fs.statSync(OUT).size / 1024).toFixed(1);
  console.log(`wrote ${path.relative(process.cwd(), OUT)}: ${WIDTH}×${HEIGHT}, ${states.length} states/UTs, ${neighbours.length} neighbours, ${kb} KB`);
  console.log('India extent (lon/lat):', map.extent);
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { lcc, PROJ };
