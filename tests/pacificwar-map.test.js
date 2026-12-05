// 二戰太平洋戰場地圖（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 4.5、7 節）：Natural Earth 錨點城市、
// 換日線兩側的投影方向、座標顛倒與經度正負號寫反的檢查、海岸線在換日線上沒有接縫、地圖資料體積。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { PACIFICWAR_MAP } from '../src/data/pacificwar/pacificWarMapGeoData.js';
import { PACIFICWAR_ALL_EVENTS, PACIFICWAR_BATTLES, PACIFICWAR_MAP_BOUNDS } from '../src/data/pacificwar/index.js';
import { createEquirectangularMapProjection } from '../src/utils/equirectangularProjection.js';
import { insideBounds } from '../scripts/lib/strict_rules.mjs';

const { cities } = JSON.parse(readFileSync(new URL('./fixtures/pacificwar_anchor_cities.json', import.meta.url), 'utf8'));
const city = (name) => cities.find((c) => c.name === name);
const project = createEquirectangularMapProjection(PACIFICWAR_MAP.projection);
const at = (name) => project([city(name).lng, city(name).lat]);
const records = [...PACIFICWAR_ALL_EVENTS, ...PACIFICWAR_BATTLES];
const inView = ([x, y]) => x >= 0 && x <= PACIFICWAR_MAP.width && y >= 0 && y <= PACIFICWAR_MAP.height;

test('anchor cities: every Natural Earth anchor is inside the bounds and the drawn map', () => {
  assert.ok(cities.length >= 5);
  for (const c of cities) {
    assert.ok(insideBounds([c.lng, c.lat], PACIFICWAR_MAP_BOUNDS), c.name);
    assert.ok(inView(project([c.lng, c.lat])), c.name);
  }
});

test('projection keeps compass directions: west is left, north is up', () => {
  assert.ok(at('Manila')[0] < at('Tokyo')[0], 'Manila west of Tokyo');
  assert.ok(at('Agana')[0] < at('Majuro')[0], 'Guam west of Majuro');
  assert.ok(at('Port Moresby')[0] < at('Honiara')[0], 'Port Moresby west of Honiara');
  assert.ok(at('Tokyo')[1] < at('Singapore')[1], 'Tokyo north of Singapore');
  assert.ok(at('Naha')[1] < at('Darwin')[1], 'Naha north of Darwin');
});

test('date line: Midway (west longitude) projects east of every anchor city; its mirror does not', () => {
  const midway = PACIFICWAR_BATTLES.find((b) => b.id === 'bat_pw_midway_1942');
  assert.deepEqual(midway.coordinates, [-177.35, 28.2]);
  const [x] = project(midway.coordinates);
  assert.ok(inView(project(midway.coordinates)));
  for (const c of cities) assert.ok(project([c.lng, c.lat])[0] < x, `${c.name} 應在中途島以西`);
  assert.ok(x > PACIFICWAR_MAP.width * 0.85, `中途島在地圖東側：${x}`);
  // 經度正負號寫反的 [177.35, 28.2] 會通過範圍檢查，但落在 Majuro（東經 171°）以西幾格，方向檢查要抓得到。
  const [mirrorX] = project([177.35, 28.2]);
  assert.ok(mirrorX < x && x - mirrorX > 40, `mirror ${mirrorX} vs ${x}`);
});

// 地點就在城市的紀錄（沒有 locationNote）與 Natural Earth 城市點（規劃 4.5）。
const ANCHORS = [
  ['bat_pw_singapore_1942', 'Singapore'],
  ['evt_pw_fall_of_singapore_1942', 'Singapore'],
  ['evt_pw_doolittle_raid_1942', 'Tokyo'],
  ['bat_pw_tarawa_1943', 'Tarawa'],
  ['evt_pw_tojo_cabinet_resigns_1944', 'Tokyo'],
  ['evt_pw_tokyo_air_raid_1945', 'Tokyo'],
  ['evt_pw_gyokuon_broadcast_1945', 'Tokyo'],
  ['evt_pw_hiroshima_1945', 'Hiroshima'],
  ['evt_pw_nagasaki_1945', 'Nagasaki'],
];
const byId = (id) => records.find((r) => r.id === id);
const offBy = ([lng, lat], c) => Math.hypot(lng - c.lng, lat - c.lat);

test('anchors: records placed at a city lie within 1° of its Natural Earth point', () => {
  for (const [id, name] of ANCHORS) {
    const r = byId(id);
    assert.ok(r, id);
    assert.equal(r.locationNote, undefined, id);
    assert.ok(offBy(r.coordinates, city(name)) <= 1, `${id} 離 ${name} 超過 1°`);
    assert.ok(offBy([r.coordinates[1], r.coordinates[0]], city(name)) > 1, `${id} 座標顛倒時要抓得到`);
  }
});

// 第 2 批的代表位置（有 locationNote）不在城市上，改查和鄰近錨點城市的距離與方向（規劃 4.5）。
test('batch 2: Solomons and New Guinea records sit beside their anchor cities', () => {
  const near = [
    ['bat_pw_guadalcanal_1942', 'Honiara', 0.5],
    ['bat_pw_kokoda_1942', 'Port Moresby', 1.5],
    ['bat_pw_bismarck_sea_1943', 'Port Moresby', 3],
  ];
  for (const [id, name, maxDeg] of near) {
    const r = byId(id);
    assert.ok(r, id);
    assert.ok(offBy(r.coordinates, city(name)) <= maxDeg, `${id} 離 ${name} 超過 ${maxDeg}°`);
    assert.ok(offBy([r.coordinates[1], r.coordinates[0]], city(name)) > maxDeg, `${id} 座標顛倒時要抓得到`);
  }
  const [kokodaX, kokodaY] = project(byId('bat_pw_kokoda_1942').coordinates);
  const [bismarckX, bismarckY] = project(byId('bat_pw_bismarck_sea_1943').coordinates);
  assert.ok(bismarckY < kokodaY, '俾斯麥海在科科達以北');
  assert.ok(project(byId('bat_pw_guadalcanal_1942').coordinates)[0] > Math.max(kokodaX, bismarckX), '瓜島在新幾內亞以東');
  // 山本座機殘骸在布干維爾島南部：Port Moresby 以東、Honiara 西北。
  const [yX, yY] = project(byId('evt_pw_yamamoto_shot_down_1943').coordinates);
  assert.ok(yX > at('Port Moresby')[0] && yX < at('Honiara')[0] && yY < at('Honiara')[1]);
});

// 第 3 批：中太平洋的島嶼沒有同名錨點城市，查和鄰近錨點的距離與方向。
test('batch 3: central Pacific islands sit beside their anchor cities', () => {
  const near = [
    ['bat_pw_saipan_1944', 'Agana', 2.5],
    ['bat_pw_kwajalein_1944', 'Majuro', 4.5],
  ];
  for (const [id, name, maxDeg] of near) {
    const r = byId(id);
    assert.ok(r, id);
    assert.ok(offBy(r.coordinates, city(name)) <= maxDeg, `${id} 離 ${name} 超過 ${maxDeg}°`);
    assert.ok(offBy([r.coordinates[1], r.coordinates[0]], city(name)) > maxDeg, `${id} 座標顛倒時要抓得到`);
  }
  const p = (id) => project(byId(id).coordinates);
  assert.ok(p('bat_pw_saipan_1944')[1] < at('Agana')[1], '塞班在關島以北');
  assert.ok(p('bat_pw_kwajalein_1944')[0] < at('Majuro')[0], '瓜加林在馬久羅以西');
  assert.ok(p('bat_pw_philippine_sea_1944')[0] < p('bat_pw_saipan_1944')[0], '菲律賓海海戰在塞班以西');
  const [pelX] = p('bat_pw_peleliu_1944');
  assert.ok(pelX > at('Davao')[0] && pelX < at('Agana')[0], '貝里琉在納卯以東、關島以西');
  // 開羅的代表位置在地圖西緣附近，不能被切掉一半。
  const [cairoX] = p('evt_pw_cairo_declaration_1943');
  assert.ok(cairoX > 10, `開羅代表位置離西緣太近：${cairoX}`);
});

// 第 4a 批：菲律賓與日本外圍，查和鄰近錨點的距離與方向。
test('batch 4a: Philippines and Japan approaches sit beside their anchor cities', () => {
  const near = [
    ['bat_pw_luzon_1945', 'Manila', 2],
    ['bat_pw_okinawa_1945', 'Naha', 1],
  ];
  for (const [id, name, maxDeg] of near) {
    const r = byId(id);
    assert.ok(r, id);
    assert.ok(offBy(r.coordinates, city(name)) <= maxDeg, `${id} 離 ${name} 超過 ${maxDeg}°`);
    assert.ok(offBy([r.coordinates[1], r.coordinates[0]], city(name)) > maxDeg, `${id} 座標顛倒時要抓得到`);
  }
  const p = (id) => project(byId(id).coordinates);
  for (const id of ['bat_pw_leyte_gulf_1944', 'bat_pw_leyte_1944']) {
    const [x, y] = p(id);
    assert.ok(x > at('Manila')[0], `${id} 在馬尼拉以東`);
    assert.ok(y > at('Manila')[1] && y < at('Davao')[1], `${id} 在馬尼拉與納卯之間`);
  }
  const [iwoX, iwoY] = p('bat_pw_iwo_jima_1945');
  assert.ok(iwoY > at('Tokyo')[1] && iwoY < at('Agana')[1], '硫磺島在東京以南、關島以北');
  assert.ok(iwoX > at('Naha')[0], '硫磺島在那霸以東');
});

// 第 4b 批：波茨坦與莫斯科的代表位置都在西北角，要在圖內、不被切掉，也不能互相重疊（規劃 4.3）。
test('batch 4b: Potsdam and Moscow representative positions stay inside the map and apart', () => {
  const [px, py] = project(byId('evt_pw_potsdam_declaration_1945').coordinates);
  const [mx, my] = project(byId('evt_pw_soviet_declares_war_1945').coordinates);
  for (const [x, y] of [[px, py], [mx, my]]) assert.ok(x > 10 && y > 10 && x < PACIFICWAR_MAP.width / 4 && y < PACIFICWAR_MAP.height / 4, `${x}, ${y}`);
  assert.ok(mx - px > 30, `莫斯科與波茨坦的標記太近：${mx - px}`);
  // 投降書在東京灣：東京以南。
  assert.ok(project(byId('evt_pw_surrender_missouri_1945').coordinates)[1] > at('Tokyo')[1]);
});

test('swapped coordinates ([lat, lng]) fail the bounds check', () => {
  for (const r of records) assert.equal(insideBounds([r.coordinates[1], r.coordinates[0]], PACIFICWAR_MAP_BOUNDS), false, r.id);
});

test('every module record and every corner of the bounds projects inside the drawn map', () => {
  for (const r of records) assert.ok(inView(project(r.coordinates)), r.id);
  const b = PACIFICWAR_MAP_BOUNDS;
  // 東界 190° 用標準經度 -170 表示。
  for (const corner of [[b.minLng, b.minLat], [b.minLng, b.maxLat], [b.maxLng - 360, b.minLat], [b.maxLng - 360, b.maxLat]]) {
    const [x, y] = project(corner);
    assert.ok(x >= -0.5 && x <= PACIFICWAR_MAP.width + 0.5 && y >= -0.5 && y <= PACIFICWAR_MAP.height + 0.5, `corner ${corner} → ${x}, ${y}`);
  }
});

// 路徑字串拆成線段：[[x1, y1, x2, y2], ...]，M 開新線、Z 回起點。
const segments = (d) => d.match(/[MLZ][^MLZ]*/g).reduce((acc, cmd) => {
  const nums = cmd.slice(1).trim().split(/[\s,]+/).filter(Boolean).map(Number);
  if (cmd[0] === 'M') { acc.start = nums; acc.prev = nums; }
  else {
    const next = cmd[0] === 'Z' ? acc.start : nums;
    acc.out.push([...acc.prev, ...next]); acc.prev = next;
  }
  return acc;
}, { out: [], start: null, prev: null }).out;

test('coastline: no segment jumps across the map, no vertical seam on the date line', () => {
  const coast = segments(PACIFICWAR_MAP.coastline);
  assert.ok(coast.length > 100);
  const [seamX] = project([180, 0]);
  for (const [x1, y1, x2, y2] of coast) {
    assert.ok(Math.abs(x2 - x1) < PACIFICWAR_MAP.width / 2, `${x1},${y1} → ${x2},${y2}`);
    const onSeam = Math.abs(x1 - seamX) < 0.2 && Math.abs(x2 - seamX) < 0.2 && Math.abs(y2 - y1) > 1;
    assert.ok(!onSeam, `換日線上的垂直線段 ${x1},${y1} → ${x2},${y2}`);
  }
  for (const [x1, , x2] of segments(PACIFICWAR_MAP.land)) assert.ok(Math.abs(x2 - x1) < PACIFICWAR_MAP.width / 2);
});

test('base map data: Natural Earth land and coastline only, under the 100 KB gzip budget', () => {
  const source = readFileSync(new URL('../src/data/pacificwar/pacificWarMapGeoData.js', import.meta.url));
  assert.ok(gzipSync(source).length < 100 * 1024, `${gzipSync(source).length} bytes`);
  assert.equal(PACIFICWAR_MAP.source.name, 'Natural Earth');
  assert.equal(PACIFICWAR_MAP.viewBox, `0 0 ${PACIFICWAR_MAP.width} ${PACIFICWAR_MAP.height}`);
  assert.ok(PACIFICWAR_MAP.land.startsWith('M') && PACIFICWAR_MAP.coastline.startsWith('M'));
  assert.equal('lakes' in PACIFICWAR_MAP, false);
});
