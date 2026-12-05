// 二戰太平洋戰場的資料規則（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 4.1、4.3、7.1、9.6 節）。
// 小型設定，不含歷史內容。

// 座標順序：本模組一律 [lng, lat]，經度用標準的 -180 到 180。
export const PACIFICWAR_COORDINATE_ORDER = 'lngLat';

// 地圖主圖範圍（方案 B，2026-12-05 Ivan 核准 P5）：東經 90° 到西經 170°、南緯 25° 到北緯 46°。
// maxLng 超過 180 表示跨過換日線，負經度加 360 後比較（src/utils/equirectangularProjection.js 的 unwrapLng）。
// 所有座標，包括有 locationNote 的代表位置，都必須落在這個範圍內。
export const PACIFICWAR_MAP_BOUNDS = { minLng: 90, maxLng: 190, minLat: -25, maxLat: 46 };

// 戰場依地理分區，不依盟軍指揮體系（規劃 4.1，P4）。
export const PACIFICWAR_THEATERS = {
  central: '中太平洋',
  south: '南太平洋與西南太平洋',
  philippines: '菲律賓',
  southeastasia: '馬來亞與荷屬東印度',
  approaches: '日本外圍',
};
// 規模依主要來源對該戰役的稱呼（規劃 4.1）；作戰型態只標主要的作戰型態。
export const PACIFICWAR_SCALES = { campaign: '戰役群', operation: '行動', battle: '會戰' };
export const PACIFICWAR_MODES = { land: '地面', air: '空中', naval: '海上', amphibious: '兩棲登陸', siege: '圍城', evacuation: '撤退' };

// 只要不是「待考」或空值，就必須被至少一個來源的 claims 涵蓋的欄位（沿用二戰歐洲規劃 9.5）。
export const PACIFICWAR_CLAIM_FIELDS = {
  events: ['date', 'endDate'],
  battles: ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate',
    'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
  figures: ['birthDeathDisplay'],
};
