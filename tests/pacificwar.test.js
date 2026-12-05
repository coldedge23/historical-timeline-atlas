// 二戰太平洋戰場模組（docs/20261205_二戰太平洋戰場模組規劃_v3.md）階段 1：時期界線、嚴格資料規則、
// 換日線的地圖範圍、同期對照的年份範圍、資料包歸屬與跨資料包人物參照。
import test from 'node:test';
import assert from 'node:assert/strict';
import { eraForDate } from '../src/utils/datedRecords.js';
import { strictProblems, insideBounds } from '../scripts/lib/strict_rules.mjs';
import { PACIFICWAR_ERA_DEFS, PACIFICWAR_ALL_EVENTS, PACIFICWAR_BATTLES, PACIFICWAR_FIGURES, PACIFICWAR_CLAIM_FIELDS, PACIFICWAR_THEATERS,
  PACIFICWAR_SCALES, PACIFICWAR_MODES, PACIFICWAR_MAP_BOUNDS, PACIFICWAR_PAGE_ID, PACIFICWAR_REF_FIGURES } from '../src/data/pacificwar/index.js';
import { LINKED_TOPICS } from '../src/data/linkedHistoryCatalog.js';
import { contemporaryMatches } from '../src/utils/relationRules.js';
import { createDataPacks } from '../scripts/build_data_packs.mjs';
import { getFactionMeta } from '../src/data/factionConfig.js';

const STRICT = { eras: PACIFICWAR_ERA_DEFS, claimFields: PACIFICWAR_CLAIM_FIELDS, theaters: PACIFICWAR_THEATERS, scales: PACIFICWAR_SCALES, modes: PACIFICWAR_MODES };

test('eras: four contiguous eras from Pearl Harbor to the surrender signing', () => {
  assert.deepEqual(PACIFICWAR_ERA_DEFS.map((e) => e.id), ['pwar_expansion', 'pwar_attrition', 'pwar_advance', 'pwar_endgame']);
  assert.equal(PACIFICWAR_ERA_DEFS[0].startDate, '1941-12-07');
  assert.equal(PACIFICWAR_ERA_DEFS.at(-1).endDate, '1945-09-02');
  // 中途島海戰 NHHC 記 3–7 June：06-03 已是第二時期。
  assert.equal(eraForDate('1942-06-02', PACIFICWAR_ERA_DEFS).id, 'pwar_expansion');
  assert.equal(eraForDate('1942-06-03', PACIFICWAR_ERA_DEFS).id, 'pwar_attrition');
  assert.equal(eraForDate('1943-11-20', PACIFICWAR_ERA_DEFS).id, 'pwar_advance');
  assert.equal(eraForDate('1944-10-20', PACIFICWAR_ERA_DEFS).id, 'pwar_endgame');
  assert.equal(eraForDate('1941-12-06', PACIFICWAR_ERA_DEFS), null);
  assert.equal(eraForDate('1945-09-03', PACIFICWAR_ERA_DEFS), null);
});

test('strict rules: the module data has no problems, and every record has an era', () => {
  for (const evt of PACIFICWAR_ALL_EVENTS) { assert.deepEqual(strictProblems(STRICT, 'events', evt), [], evt.id); assert.ok(evt.eraId, evt.id); }
  for (const bat of PACIFICWAR_BATTLES) { assert.deepEqual(strictProblems(STRICT, 'battles', bat, PACIFICWAR_BATTLES), [], bat.id); assert.ok(bat.eraId, bat.id); }
  for (const fig of PACIFICWAR_FIGURES) assert.deepEqual(strictProblems(STRICT, 'figures', fig), [], fig.id);
});

test('map bounds across the date line: west longitudes east of 170°W are inside, the mirror point is too', () => {
  assert.equal(insideBounds([-177.35, 28.2], PACIFICWAR_MAP_BOUNDS), true, '中途島（西經）');
  // 經度正負號寫反的中途島 [177.35, 28.2] 仍在範圍內：範圍檢查抓不到，交給 tests/pacificwar-map.test.js 的錨點與方向檢查。
  assert.equal(insideBounds([177.35, 28.2], PACIFICWAR_MAP_BOUNDS), true);
  assert.equal(insideBounds([-169, 28.2], PACIFICWAR_MAP_BOUNDS), false, '西經 169° 在東界外');
  assert.equal(insideBounds([89, 10], PACIFICWAR_MAP_BOUNDS), false, '東經 89° 在西界外');
  assert.equal(insideBounds([140, 47], PACIFICWAR_MAP_BOUNDS), false, '北緯 47° 在北界外');
  for (const r of [...PACIFICWAR_ALL_EVENTS, ...PACIFICWAR_BATTLES]) assert.ok(insideBounds(r.coordinates, PACIFICWAR_MAP_BOUNDS), r.id);
});

test('topic year range: no WWII Pacific row outside 1941-1945', () => {
  const pools = { china: [], taiwan: [], japan: [], europewar: [], pacificwar: [{ id: 'p1942', year: 1942 }] };
  const civs = (evt, civ) => contemporaryMatches(evt, civ, pools).map((m) => m.civKey);
  assert.ok(civs({ year: 1942 }, 'japan').includes('pacificwar'));
  assert.ok(!civs({ year: 1940 }, 'japan').includes('pacificwar'));
  assert.ok(!civs({ year: 1946 }, 'china').includes('pacificwar'));
});

const built = createDataPacks();
const { catalog } = built;

test('built catalog: the pack is attributed to WWII Pacific and carries its eras and taxonomy', () => {
  assert.equal(catalog.packs[PACIFICWAR_PAGE_ID].civ, 'pacificwar');
  const pack = JSON.parse(built.files[catalog.packs[PACIFICWAR_PAGE_ID].file]);
  assert.ok(pack.battleTaxonomy);
  const search = JSON.parse(built.files[catalog.searchIndex.file]);
  const civAt = search.fields.indexOf('civ'), periodAt = search.fields.indexOf('periodId');
  const own = search.entries.filter((e) => e[periodAt] === PACIFICWAR_PAGE_ID);
  assert.ok(own.length > 0);
  assert.deepEqual([...new Set(own.map((e) => e[civAt]))], ['pacificwar']);
});

test('cross-pack figures: a reference copy pointing at the home pack, not a rebuilt record', () => {
  assert.deepEqual(PACIFICWAR_REF_FIGURES.map((r) => r.id), ['fig_jp_yamamoto_isoroku']);
  const linked = LINKED_TOPICS.pacificwar.figures.find((f) => f.id === 'fig_jp_yamamoto_isoroku');
  assert.equal(linked.datasetId, 'japanAtlas');
  const pack = JSON.parse(built.files[catalog.packs[PACIFICWAR_PAGE_ID].file]);
  const copy = pack.figures.find((f) => f.id === 'fig_jp_yamamoto_isoroku');
  assert.ok(copy?.ref, '參照副本要帶 ref');
  assert.ok(copy.ref.includes('japanAtlas'), copy.ref);
  // 參照副本在本頁顯示本模組的陣營；原資料包的人物本身不變，也不帶 ref。
  assert.equal(copy.faction, 'axis');
  assert.equal(getFactionMeta(copy.faction, PACIFICWAR_PAGE_ID).label, '軸心國');
  const japan = JSON.parse(built.files[catalog.packs.japanAtlas.file]);
  const home = japan.figures.find((f) => f.id === 'fig_jp_yamamoto_isoroku');
  assert.equal(home.ref, undefined);
  assert.equal(home.faction, 'taisho_prewar');
});
