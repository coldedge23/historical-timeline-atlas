// 二戰太平洋戰場資料彙整：時期、事件、戰役、人物。事件與戰役的時期一律由開始日期決定
// （docs/20261205_二戰太平洋戰場模組規劃_v3.md 第三節），不在資料正本手寫 eraId。結構比照 src/data/europewar/index.js。
import { PACIFICWAR_ERA_DEFS } from './eras.js';
import { PACIFICWAR_EVENTS } from './events.js';
import { PACIFICWAR_BATTLES as RAW_BATTLES } from './battles.js';
import { PACIFICWAR_FIGURE_RECORDS } from './figures.js';
import { eraForDate, erasOverlapping, startOf, dateSortKey, formatDateRange } from '../../utils/datedRecords.js';
import { PACIFICWAR_SCALES, PACIFICWAR_MODES, PACIFICWAR_THEATERS, PACIFICWAR_COORDINATE_ORDER, PACIFICWAR_MAP_BOUNDS, PACIFICWAR_CLAIM_FIELDS } from './rules.js';

export * from './rules.js';
export { PACIFICWAR_ERA_DEFS };

export const PACIFICWAR_PAGE_ID = 'pacificWarAtlas';
const eraOf = (record) => eraForDate(startOf(record), PACIFICWAR_ERA_DEFS);
const byDate = (a, b) => (a.year - b.year) || dateSortKey(a).localeCompare(dateSortKey(b));

export const PACIFICWAR_ALL_EVENTS = PACIFICWAR_EVENTS.map((event) => {
  const era = eraOf(event);
  // 年表顯示的日期一律由 date／endDate 產生，資料正本不另寫 yearDisplay。
  return { ...event, yearDisplay: formatDateRange(event.date, event.endDate), eraId: era?.id, eraName: era?.name, period: PACIFICWAR_PAGE_ID, periodName: '二戰太平洋戰場' };
}).sort(byDate);

export const PACIFICWAR_ERAS = PACIFICWAR_ERA_DEFS.map((era) => ({ ...era, keyEvents: PACIFICWAR_ALL_EVENTS.filter((e) => e.eraId === era.id) }));

export const PACIFICWAR_BATTLES = RAW_BATTLES.map((battle) => {
  const era = eraOf(battle);
  return { ...battle, yearDisplay: formatDateRange(battle.startDate, battle.endDate), eraId: era?.id, eraName: era?.name, period: PACIFICWAR_PAGE_ID };
}).sort(byDate);

// 每個時期的地圖顯示進行中的全部戰役（比照二戰歐洲規劃第十八節）；戰役的 eraId 仍是開始時期。
export const PACIFICWAR_ERA_BATTLE_IDS = Object.fromEntries(PACIFICWAR_ERA_DEFS.map((era) => [era.id,
  PACIFICWAR_BATTLES.filter((b) => erasOverlapping(b, PACIFICWAR_ERA_DEFS).some((e) => e.id === era.id)).map((b) => b.id)]));

export const PACIFICWAR_BATTLE_TAXONOMY = { scales: PACIFICWAR_SCALES, modes: PACIFICWAR_MODES, theaters: PACIFICWAR_THEATERS };

export const PACIFICWAR_FIGURES = PACIFICWAR_FIGURE_RECORDS;

// 已在其他文明的人物，以跨資料包參照放進本模組的人物清單（規劃第 5.2 節，P11）。datasetId 是人物的原資料包。
// faction 是參照副本在本頁顯示的陣營（本模組的陣營代號）；原資料包的陣營不變。
// 階段 1 試做山本五十六；階段 2 第 1 批補上規劃 9.5 的其餘 4 位（昭和天皇、東條英機、羅斯福、邱吉爾）。
export const PACIFICWAR_REF_FIGURES = [
  { datasetId: 'japanAtlas', id: 'fig_jp_showa_emperor', faction: 'axis' },
  { datasetId: 'japanAtlas', id: 'fig_jp_tojo_hideki', faction: 'axis' },
  { datasetId: 'japanAtlas', id: 'fig_jp_yamamoto_isoroku', faction: 'axis' },
  { datasetId: 'europeWarAtlas', id: 'fig_ew_roosevelt', faction: 'allies' },
  { datasetId: 'europeWarAtlas', id: 'fig_ew_churchill', faction: 'allies' },
  // 第四批 4b：莫斯黑德指揮澳軍第 1 軍，掛婆羅洲三場戰役。
  { datasetId: 'europeWarAtlas', id: 'fig_ew_morshead', faction: 'allies' },
  // 第四批 4c：李梅掛飢餓作戰與東京大轟炸。
  { datasetId: 'europeWarAtlas', id: 'fig_ew_lemay', faction: 'allies' },
];

// 本模組在專題資料集清單（src/data/topicDatasets.js）裡的描述。
export const PACIFICWAR_TOPIC = {
  civ: 'pacificwar', pageId: PACIFICWAR_PAGE_ID, name: '二戰太平洋戰場', coordinateOrder: PACIFICWAR_COORDINATE_ORDER,
  events: PACIFICWAR_ALL_EVENTS, figures: PACIFICWAR_FIGURES, battles: PACIFICWAR_BATTLES,
  eras: PACIFICWAR_ERAS, eraBattleIds: PACIFICWAR_ERA_BATTLE_IDS, battleTaxonomy: PACIFICWAR_BATTLE_TAXONOMY,
  refFigures: PACIFICWAR_REF_FIGURES,
  strictRules: { eras: PACIFICWAR_ERA_DEFS, bounds: PACIFICWAR_MAP_BOUNDS, claimFields: PACIFICWAR_CLAIM_FIELDS,
    theaters: PACIFICWAR_THEATERS, scales: PACIFICWAR_SCALES, modes: PACIFICWAR_MODES },
};
