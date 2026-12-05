// 二戰太平洋戰場地圖的等距圓柱投影與換日線處理（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 7.2 節）。
// 純函式，不含資料。scripts/build_pacificwar_basemap.mjs 用它投影底圖並把參數寫進地圖資料；地圖元件、驗證器與
// 測試用同一份參數投影紀錄座標。輸入一律是標準經度（-180 到 180）的 [lng, lat]。

const RAD = Math.PI / 180;

// 地圖範圍的 maxLng 超過 180 表示主圖跨過換日線（例如 { minLng: 90, maxLng: 190 } 是東經 90° 到西經 170°）：
// 負經度加 360 後才和範圍比較或投影。沒有跨線的範圍（例如二戰歐洲）原樣返回。
export const unwrapLng = (lng, bounds) => (bounds && bounds.maxLng > 180 && lng < 0 ? lng + 360 : lng);

// 投影本身的單位：經度依中心緯度 lat0 的餘弦縮放，緯度不變；y 朝北。lng 須已展開。
export const equirectangular = ({ lat0 }) => {
  const k = Math.cos(lat0 * RAD);
  return (lng, lat) => [lng * k, lat];
};

// 地圖像素：params 另含建置腳本算出的 { scale, tx, ty } 與地圖範圍 bounds；SVG 的 y 朝下。
export function createEquirectangularMapProjection(params) {
  const project = equirectangular(params);
  return ([lng, lat]) => {
    const [x, y] = project(unwrapLng(lng, params.bounds), lat);
    return [params.tx + params.scale * x, params.ty - params.scale * y];
  };
}
