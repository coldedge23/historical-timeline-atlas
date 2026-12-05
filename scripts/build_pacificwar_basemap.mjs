// Builds the WWII Pacific base map (plan docs/20261205_二戰太平洋戰場模組規劃_v3.md, sections 7.2 and 7.3) from
// Natural Earth (public domain). Downloads into .cache/naturalearth/ (not in git), checks each file's SHA-256, and:
//   1. clips land polygons and coastline lines to two boxes: east of 90°E up to 180°, and from 180° to the map's east
//      bound (-170°); only the second box's longitudes get +360, so nothing west of the map is folded onto it;
//   2. projects with src/utils/equirectangularProjection.js and simplifies;
//   3. writes land (filled, no stroke) and coastline (stroked lines) separately. Natural Earth cuts land polygons at
//      ±180°; the coastline lines carry no such cut edge, so no seam is drawn at the antimeridian.
// Output:
//   src/data/pacificwar/pacificWarMapGeoData.js   land and coastline paths plus the projection (class geo)
//   tests/fixtures/pacificwar_anchor_cities.json  Natural Earth city points for the coordinate anchor tests
// Run: node scripts/build_pacificwar_basemap.mjs
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { equirectangular } from '../src/utils/equirectangularProjection.js';
import { PACIFICWAR_MAP_BOUNDS as BOUNDS } from '../src/data/pacificwar/rules.js';
import { clipRing, clipLine, simplify, simplifyRing, area } from './lib/basemap_geometry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, '.cache', 'naturalearth');
const VERSION = 'v5.1.2';
const BASE_URL = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${VERSION}/geojson/`;
// Scale 1:50m (plan 7.3: small atolls are not chased with 1:10m). land and places are the files the WWII Europe map
// uses (same hashes); coastline recorded on 2026-12-05 at the first download.
const SOURCES = {
  land: { file: 'ne_50m_land.geojson', bytes: 1636166, sha256: 'e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b' },
  coastline: { file: 'ne_50m_coastline.geojson', bytes: 1640858, sha256: '271f1c4c1908312bac6b29d158ea1356544beafc129f260005300913aa5ea283' },
  places: { file: 'ne_50m_populated_places_simple.geojson', bytes: 850767, sha256: '8e70756b39fae9bcdc1e332bfc510c024c5edd3a13203ffd20092ee37b61d978' },
};
// Cities the anchor tests and the city labels may use, by Natural Earth name (the name field).
const ANCHOR_CITIES = ['Tokyo', 'Manila', 'Singapore', 'Jakarta', 'Port Moresby', 'Darwin', 'Naha', 'Hong Kong', 'Rabaul', 'Honiara',
  'Agana', 'Tarawa', 'Majuro', 'Taipei', 'Hiroshima', 'Nagasaki', 'Davao', 'Kuala Lumpur', 'Bangkok', 'Hanoi', 'Surabaya'];

// Projection: longitudes scaled by the cosine of the map's middle latitude; 1,000 px wide.
const PROJECTION = { lat0: (BOUNDS.minLat + BOUNDS.maxLat) / 2 };
const WIDTH = 1000, PAD = 12;
const TOLERANCE = 0.9; // px, Douglas-Peucker
const MIN_AREA = 6; // px², smaller islands are dropped (plan 7.3)

async function source(key) {
  const { file, sha256 } = SOURCES[key];
  const path = join(CACHE, file);
  if (!existsSync(path)) {
    mkdirSync(CACHE, { recursive: true });
    const response = await fetch(BASE_URL + file);
    if (!response.ok) throw new Error(`下載失敗 ${BASE_URL + file}：HTTP ${response.status}`);
    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
  }
  const body = readFileSync(path);
  const actual = createHash('sha256').update(body).digest('hex');
  if (actual !== sha256) throw new Error(`${file} 的 SHA-256 不符：預期 ${sha256}，實際 ${actual}`);
  return JSON.parse(body.toString('utf8'));
}

const raw = equirectangular(PROJECTION);
const [minX] = raw(BOUNDS.minLng, 0), [maxX] = raw(BOUNDS.maxLng, 0);
const scale = (WIDTH - 2 * PAD) / (maxX - minX);
const HEIGHT = Math.round((BOUNDS.maxLat - BOUNDS.minLat) * scale + 2 * PAD);
const params = { ...PROJECTION, bounds: BOUNDS, scale: +scale.toFixed(6), tx: +(PAD - minX * scale).toFixed(4), ty: +(PAD + BOUNDS.maxLat * scale).toFixed(4) };
// Input longitudes are already unwrapped (east box as is, west box +360).
const toPixel = ([lng, lat]) => { const [x, y] = raw(lng, lat); return [params.tx + params.scale * x, params.ty - params.scale * y]; };

// The two longitude boxes (plan 7.3 step 1). Only the second is shifted by +360.
const BOXES = [
  { box: { minA: BOUNDS.minLng, maxA: 180, minB: BOUNDS.minLat, maxB: BOUNDS.maxLat }, shift: 0 },
  { box: { minA: -180, maxA: BOUNDS.maxLng - 360, minB: BOUNDS.minLat, maxB: BOUNDS.maxLat }, shift: 360 },
];
const fmt = (n) => String(Math.round(n * 10) / 10);
const toD = (points, closed) => `M${points.map(p => `${fmt(p[0])} ${fmt(p[1])}`).join('L')}${closed ? 'Z' : ''}`;
const geometries = (geometry, polygonal) => {
  if (polygonal) return geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : [];
  return geometry.type === 'LineString' ? [geometry.coordinates] : geometry.type === 'MultiLineString' ? geometry.coordinates : [];
};

function landPath(geojson) {
  const parts = [];
  for (const feature of geojson.features) for (const polygon of geometries(feature.geometry, true)) for (const ring of polygon) {
    for (const { box, shift } of BOXES) {
      const geo = clipRing(ring.slice(0, -1), box);
      if (geo.length < 3) continue;
      const simple = simplifyRing(geo.map(([lng, lat]) => toPixel([lng + shift, lat])), TOLERANCE);
      if (simple.length < 3 || Math.abs(area(simple)) < MIN_AREA) continue;
      parts.push(toD(simple, true));
    }
  }
  return { d: parts.join(''), count: parts.length };
}

function coastlinePath(geojson) {
  const parts = [];
  for (const feature of geojson.features) for (const line of geometries(feature.geometry, false)) {
    // A closed line is a whole island: drop it when the island is too small, like its land polygon.
    const closed = line.length > 3 && line[0][0] === line[line.length - 1][0] && line[0][1] === line[line.length - 1][1];
    for (const { box, shift } of BOXES) for (const piece of clipLine(line, box)) {
      const pixel = piece.map(([lng, lat]) => toPixel([lng + shift, lat]));
      const whole = closed && piece.length === line.length;
      if (whole && Math.abs(area(pixel.slice(0, -1))) < MIN_AREA) continue;
      // A whole island starts and ends on the same point: simplify it as a ring (an open-line simplification would
      // measure every point against a zero-length base and drop them all), then close it again.
      const ring = whole ? simplifyRing(pixel.slice(0, -1), TOLERANCE) : null;
      if (whole && ring.length < 3) continue;
      const simple = whole ? [...ring, ring[0]] : simplify(pixel, TOLERANCE);
      const [xs, ys] = [simple.map(p => p[0]), simple.map(p => p[1])];
      if (Math.max(...xs) - Math.min(...xs) < 2 && Math.max(...ys) - Math.min(...ys) < 2) continue;
      parts.push(toD(simple, false));
    }
  }
  return { d: parts.join(''), count: parts.length };
}

const [land, coastline, places] = await Promise.all([source('land'), source('coastline'), source('places')]);
const landD = landPath(land), coastD = coastlinePath(coastline);

const header = `// 由 scripts/build_pacificwar_basemap.mjs 產生，不要手動修改。
// 來源：Natural Earth ${VERSION}（公有領域），1:50m ${SOURCES.land.file}、${SOURCES.coastline.file}；
// 下載網址 ${BASE_URL}；SHA-256 記錄在產生腳本。只有現代海岸線，不含國界（規劃 v3 第 7.3 節）。
// 陸地只填色不描邊，海岸線另外描邊，換日線上不會出現縫線。
`;
const map = { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, width: WIDTH, height: HEIGHT, projection: params,
  source: { name: 'Natural Earth', version: VERSION, scale: '1:50m', files: [SOURCES.land.file, SOURCES.coastline.file] },
  land: landD.d, coastline: coastD.d };
writeFileSync(join(ROOT, 'src', 'data', 'pacificwar', 'pacificWarMapGeoData.js'), `${header}export const PACIFICWAR_MAP = ${JSON.stringify(map)};\n`);

const cities = ANCHOR_CITIES.map((name) => {
  const f = places.features.find((feature) => feature.properties.name === name);
  if (!f) throw new Error(`Natural Earth 城市點位找不到：${name}`);
  return { name, lng: f.geometry.coordinates[0], lat: f.geometry.coordinates[1] };
});
writeFileSync(join(ROOT, 'tests', 'fixtures', 'pacificwar_anchor_cities.json'), `${JSON.stringify({
  source: `Natural Earth ${VERSION} ${SOURCES.places.file}`, sha256: SOURCES.places.sha256, cities }, null, 2)}\n`);

console.log(`底圖完成：${WIDTH}×${HEIGHT}；陸地 ${landD.count} 個環、海岸線 ${coastD.count} 段；路徑 ${(landD.d.length + coastD.d.length).toLocaleString()} 字元；錨點城市 ${cities.length} 個`);
