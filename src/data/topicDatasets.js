// 專題資料集清單（太平洋戰場規劃 v3 階段 0）。專題是只涵蓋一段年份、以時期導覽的文明（例如二戰歐洲戰場），
// 每個專題的 index.js 匯出一份描述：civ、pageId、name、coordinateOrder、events、figures、battles、eras、
// eraBattleIds、battleTaxonomy、strictRules，可選 refFigures（已在其他資料包的人物，以參照放進本專題）。linkedHistoryCatalog.js、scripts/lib/app_views.mjs、
// scripts/build_data_packs.mjs、scripts/validate_history_data.mjs 都只讀這份清單；新增專題只要在這裡加一行。
// 清單順序就是資料集、搜尋與同期對照的順序，要和 src/civilizations/registry.js 的順序一致。
import { EUROPEWAR_TOPIC } from './europewar/index.js';
import { PACIFICWAR_TOPIC } from './pacificwar/index.js';

export const TOPIC_DATASETS = [EUROPEWAR_TOPIC, PACIFICWAR_TOPIC];
