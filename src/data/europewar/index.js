// 二戰歐洲戰場資料彙整：時期、事件、戰役、人物。事件與戰役的時期一律由開始日期決定（規劃 v5 第三節），
// 不在資料正本手寫 eraId，避免和日期不一致。
import { EUROPEWAR_ERA_DEFS } from './eras.js';
import { EUROPEWAR_EVENTS } from './events.js';
import { EUROPEWAR_BATTLES as RAW_BATTLES } from './battles.js';
import { EUROPEWAR_FIGURE_RECORDS } from './figures.js';
import { eraForDate, erasOverlapping, startOf, dateSortKey, formatDateRange } from '../../utils/datedRecords.js';
import { EUROPEWAR_SCALES, EUROPEWAR_MODES, EUROPEWAR_THEATERS, EUROPEWAR_COORDINATE_ORDER, EUROPEWAR_MAP_BOUNDS, EUROPEWAR_CLAIM_FIELDS } from './rules.js';

export * from './rules.js';
export { EUROPEWAR_ERA_DEFS };

export const EUROPEWAR_PAGE_ID = 'europeWarAtlas';
const eraOf = (record) => eraForDate(startOf(record), EUROPEWAR_ERA_DEFS);
const byDate = (a, b) => (a.year - b.year) || dateSortKey(a).localeCompare(dateSortKey(b));

export const EUROPEWAR_ALL_EVENTS = EUROPEWAR_EVENTS.map((event) => {
  const era = eraOf(event);
  // 年表顯示的日期一律由 date／endDate 產生，資料正本不另寫 yearDisplay。
  return { ...event, yearDisplay: formatDateRange(event.date, event.endDate), eraId: era?.id, eraName: era?.name, period: EUROPEWAR_PAGE_ID, periodName: '二戰歐洲戰場' };
}).sort(byDate);

export const EUROPEWAR_ERAS = EUROPEWAR_ERA_DEFS.map((era) => ({ ...era, keyEvents: EUROPEWAR_ALL_EVENTS.filter((e) => e.eraId === era.id) }));

export const EUROPEWAR_BATTLES = RAW_BATTLES.map((battle) => {
  const era = eraOf(battle);
  return { ...battle, yearDisplay: formatDateRange(battle.startDate, battle.endDate), eraId: era?.id, eraName: era?.name, period: EUROPEWAR_PAGE_ID };
}).sort(byDate);

// 每個時期的地圖顯示進行中的全部戰役：戰役期間和時期有重疊就列入（交接手冊 v24 待辦 3-12，2026-11-27 Ivan 核准）。
// 戰役的 eraId（所屬時期）仍是開始時期，戰役錄分段、搜尋、網址開啟都照開始時期。
// 時期依先後排列，所以第一個含此戰役的時期就是開始時期。
export const EUROPEWAR_ERA_BATTLE_IDS = Object.fromEntries(EUROPEWAR_ERA_DEFS.map((era) => [era.id,
  EUROPEWAR_BATTLES.filter((b) => erasOverlapping(b, EUROPEWAR_ERA_DEFS).some((e) => e.id === era.id)).map((b) => b.id)]));

// 戰役彈窗與戰役錄顯示分類用的中文名稱；建置時放進本模組的資料包（battleTaxonomy）。
export const EUROPEWAR_BATTLE_TAXONOMY = { scales: EUROPEWAR_SCALES, modes: EUROPEWAR_MODES, theaters: EUROPEWAR_THEATERS };

// 人物（規劃 v6 第 9.4 節）；本模組人物沒有能力評分。
export const EUROPEWAR_FIGURES = EUROPEWAR_FIGURE_RECORDS;

// 本模組在專題資料集清單（src/data/topicDatasets.js）裡的描述。建置與驗證只經這份描述取用本模組，
// 不再逐檔寫死（太平洋戰場規劃 v3 階段 0）。strictRules 是只有專題適用的嚴格規則（規劃 v8 第四節與 9.5）。
export const EUROPEWAR_TOPIC = {
  civ: 'europewar', pageId: EUROPEWAR_PAGE_ID, name: '二戰歐洲戰場', coordinateOrder: EUROPEWAR_COORDINATE_ORDER,
  events: EUROPEWAR_ALL_EVENTS, figures: EUROPEWAR_FIGURES, battles: EUROPEWAR_BATTLES,
  eras: EUROPEWAR_ERAS, eraBattleIds: EUROPEWAR_ERA_BATTLE_IDS, battleTaxonomy: EUROPEWAR_BATTLE_TAXONOMY,
  strictRules: { eras: EUROPEWAR_ERA_DEFS, bounds: EUROPEWAR_MAP_BOUNDS, claimFields: EUROPEWAR_CLAIM_FIELDS,
    theaters: EUROPEWAR_THEATERS, scales: EUROPEWAR_SCALES, modes: EUROPEWAR_MODES },
};
