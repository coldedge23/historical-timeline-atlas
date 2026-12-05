// 二戰太平洋戰場地圖的城市標籤（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 7.3 節）。
// 點位取自 Natural Earth v5.1.2 ne_50m_populated_places_simple（公有領域），和 tests/fixtures/pacificwar_anchor_cities.json
// 同一份資料（scripts/build_pacificwar_basemap.mjs 下載並核對 SHA-256）；測試核對兩邊座標一致。
// 比照二戰歐洲（2026-11-08 Ivan 決定）：只收本模組戰役與事件已出現過的城市，名稱沿用本模組資料的譯名，
// 標示「本專案慣用譯名（沿用本模組戰役與事件資料的寫法），未對照官方譯名表」；用當時名稱，現代名稱不同時加括號。
// 每筆格式：{ neName, name, lng, lat, labelSide: 'left' | 'right', nameSource }。
// 階段 1 的紀錄（中途島海戰、美國對日宣戰）沒有地圖範圍內的城市，標籤在階段 2 補內容時加入。
export const PACIFICWAR_MAP_CITIES = [];
