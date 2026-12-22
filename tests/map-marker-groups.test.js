// 專題地圖的標記收合與點擊範圍（src/utils/mapMarkerGroups.js，交接手冊待辦 3-18）。
// 用 TopicMapView.jsx 同樣的規則挑出每個時期地圖上的標記，檢查兩張專題地圖的每個標記都點得到。
import test from 'node:test';
import assert from 'node:assert/strict';
import { groupMapMarkers, MARKER_GROUP_DISTANCE } from '../src/utils/mapMarkerGroups.js';
import { PACIFICWAR_MAP } from '../src/data/pacificwar/pacificWarMapGeoData.js';
import * as pacific from '../src/data/pacificwar/index.js';
import { createEquirectangularMapProjection } from '../src/utils/equirectangularProjection.js';
import { EUROPEWAR_MAP } from '../src/data/europewar/europeWarMapGeoData.js';
import * as europe from '../src/data/europewar/index.js';
import { createMapProjection } from '../src/utils/conicProjection.js';

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const marker = (id, x, y, kind = 'battle') => ({ kind, record: { id }, at: [x, y] });

// 與 TopicMapView.jsx 相同：戰役在前；已有戰役標記的事件不另外標。
const eraMarkers = ({ eras, eraBattleIds, battles, events }, project) => eras.map((era) => {
  const ids = new Set(eraBattleIds[era.id] || []);
  const markers = [
    ...battles.filter((b) => ids.has(b.id)).map((r) => ({ kind: 'battle', record: r })),
    ...events.filter((e) => e.eraId === era.id && !(e.battleId && ids.has(e.battleId))).map((r) => ({ kind: 'event', record: r })),
  ].filter((m) => Array.isArray(m.record.coordinates)).map((m) => ({ ...m, at: project(m.record.coordinates) }));
  return { era, markers, groups: groupMapMarkers(markers) };
});

const TOPICS = {
  pacificwar: eraMarkers({
    eras: pacific.PACIFICWAR_ERAS, eraBattleIds: pacific.PACIFICWAR_ERA_BATTLE_IDS,
    battles: pacific.PACIFICWAR_BATTLES, events: pacific.PACIFICWAR_ALL_EVENTS,
  }, createEquirectangularMapProjection(PACIFICWAR_MAP.projection)),
  europewar: eraMarkers({
    eras: europe.EUROPEWAR_ERAS, eraBattleIds: europe.EUROPEWAR_ERA_BATTLE_IDS,
    battles: europe.EUROPEWAR_BATTLES, events: europe.EUROPEWAR_ALL_EVENTS,
  }, createMapProjection(EUROPEWAR_MAP.projection)),
};

test('markers farther apart than the group distance stay single, with full hit areas', () => {
  const groups = groupMapMarkers([marker('a', 0, 0), marker('b', 100, 0)]);
  assert.deepEqual(groups.map((g) => g.members.length), [1, 1]);
  assert.deepEqual(groups.map((g) => g.hitRadius), [34, 34]);
  assert.deepEqual(groups[0].at, [0, 0]);
});

test('close markers collapse into one group placed at their mean position', () => {
  const groups = groupMapMarkers([marker('a', 0, 0), marker('b', 4, 0, 'event'), marker('c', 2, 6, 'event')]);
  assert.equal(groups.length, 1);
  assert.deepEqual(groups[0].members.map((m) => m.record.id), ['a', 'b', 'c']);
  assert.deepEqual(groups[0].at, [2, 2]);
  assert.equal(groups[0].key, 'a+b+c');
});

test('a long line of markers is not chained into a single group', () => {
  const line = Array.from({ length: 8 }, (_, i) => marker(`m${i}`, i * 15, 0));
  const groups = groupMapMarkers(line);
  assert.ok(groups.length > 1);
  assert.equal(groups.reduce((s, g) => s + g.members.length, 0), line.length);
});

for (const [topic, eras] of Object.entries(TOPICS)) {
  test(`${topic}: every map marker is in exactly one group and every group can be clicked`, () => {
    for (const { era, markers, groups } of eras) {
      const ids = groups.flatMap((g) => g.members.map((m) => m.record.id));
      assert.deepEqual([...ids].sort(), markers.map((m) => m.record.id).sort(), era.id);
      for (const g of groups) {
        assert.ok(g.hitRadius >= MARKER_GROUP_DISTANCE / 2, `${era.id} ${g.key} hit radius ${g.hitRadius}`);
        for (const o of groups) {
          if (o !== g) assert.ok(dist(g.at, o.at) >= g.hitRadius + o.hitRadius - 1e-9, `${era.id} ${g.key} overlaps ${o.key}`);
        }
      }
    }
  });
}

test('pacificwar: the known overlaps collapse into groups (handover item 3-18)', () => {
  const groupOf = (eraId, id) => TOPICS.pacificwar.find((e) => e.era.id === eraId).groups
    .find((g) => g.members.some((m) => m.record.id === id)).members.map((m) => m.record.id).sort();
  assert.deepEqual(groupOf('pwar_endgame', 'evt_pw_tokyo_air_raid_1945'),
    ['evt_pw_gyokuon_broadcast_1945', 'evt_pw_surrender_missouri_1945', 'evt_pw_tokyo_air_raid_1945']);
  assert.deepEqual(groupOf('pwar_endgame', 'bat_pw_leyte_1944'), ['bat_pw_leyte_1944', 'bat_pw_leyte_gulf_1944']);
  // 第二批 2a 的布納–戈納在科科達旁邊，併入同一組（太平洋規劃 v13 的 13.7）。
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_kokoda_1942'), ['bat_pw_bismarck_sea_1943', 'bat_pw_buna_gona_1942', 'bat_pw_kokoda_1942', 'bat_pw_lae_1943']);
  // 太平洋規劃 v14 第 13.7 節：薩沃島、瓜達康納爾海戰與瓜島戰役在同一位置收合；聖克魯斯群島距離較遠，自成一點。
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_guadalcanal_1942'), ['bat_pw_guadalcanal_1942', 'bat_pw_naval_guadalcanal_1942', 'bat_pw_savo_island_1942']);
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_santa_cruz_1942'), ['bat_pw_santa_cruz_1942']);
  // 太平洋規劃 v18 第 14.7 節（3a）：奧古斯塔皇后灣海戰、山本座機事件和布干維爾戰役收成一組；新喬治亞、拉包爾空襲各自一點。
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_bougainville_1943'), ['bat_pw_bougainville_1943', 'bat_pw_empress_augusta_bay_1943', 'evt_pw_yamamoto_shot_down_1943']);
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_new_georgia_1943'), ['bat_pw_new_georgia_1943']);
  assert.deepEqual(groupOf('pwar_attrition', 'bat_pw_rabaul_raids_1943'), ['bat_pw_rabaul_raids_1943']);
  // 第三批 3b：格洛斯特角與阿德默勒爾蒂群島相距約 3.6 度，各自獨立。
  assert.deepEqual(groupOf('pwar_advance', 'bat_pw_cape_gloucester_1943'), ['bat_pw_cape_gloucester_1943']);
  assert.deepEqual(groupOf('pwar_advance', 'bat_pw_admiralty_islands_1944'), ['bat_pw_admiralty_islands_1944']);
  // 規劃 13.7：關島、天寧島和塞班島在此比例尺下收成一組；馬尼拉和呂宋島戰役也收成一組。
  assert.deepEqual(groupOf('pwar_advance', 'bat_pw_saipan_1944'), ['bat_pw_guam_1944', 'bat_pw_saipan_1944', 'bat_pw_tinian_1944']);
  // 太平洋規劃 v21 第 15.7 節（4a）：四個新標記各自一點。
  for (const [eraId, id] of [['pwar_advance', 'bat_pw_truk_raid_1944'], ['pwar_advance', 'bat_pw_eniwetok_1944'], ['pwar_advance', 'evt_pw_yawata_raid_1944'], ['pwar_expansion', 'evt_pw_bombing_of_darwin_1942']]) {
    assert.deepEqual(groupOf(eraId, id), [id]);
  }
  // 太平洋規劃 v22 第 15.7 節（4b）：菲律賓南部與婆羅洲三場各自一點。
  for (const id of ['bat_pw_southern_philippines_1945', 'bat_pw_tarakan_1945', 'bat_pw_brunei_bay_1945', 'bat_pw_balikpapan_1945']) {
    assert.deepEqual(groupOf('pwar_endgame', id), [id]);
  }
  // 太平洋規劃 v23 第 15.7 節（4c）：潛艦破交戰在 4 個時期都各自一點；坊之岬一點；下關海峽與吳港和廣島、長崎收成一組。
  for (const { era } of TOPICS.pacificwar) assert.deepEqual(groupOf(era.id, 'bat_pw_submarine_campaign_1941'), ['bat_pw_submarine_campaign_1941']);
  assert.deepEqual(groupOf('pwar_endgame', 'bat_pw_bonomisaki_1945'), ['bat_pw_bonomisaki_1945']);
  assert.deepEqual(groupOf('pwar_endgame', 'evt_pw_kure_raids_1945'),
    ['evt_pw_hiroshima_1945', 'evt_pw_kure_raids_1945', 'evt_pw_nagasaki_1945', 'evt_pw_operation_starvation_1945']);
  assert.deepEqual(groupOf('pwar_endgame', 'bat_pw_manila_1945'), ['bat_pw_luzon_1945', 'bat_pw_manila_1945']);
  assert.deepEqual(groupOf('pwar_expansion', 'bat_pw_malaya_1941'), ['bat_pw_malaya_1941'], 'Malaya and Singapore stay apart');
});
