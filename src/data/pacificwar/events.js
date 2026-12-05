// 二戰太平洋戰場事件。座標一律 [lng, lat]（PACIFICWAR_COORDINATE_ORDER），經度用標準的 -180 到 180。
// 每個來源以 claims 列出它支持的欄位；日期是發生地的當地日期，外交事件用宣布或簽署地的日期
// （docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 4.2、9.6 節）。
// 地點在地圖範圍外的事件放在地圖邊緣、與實際地點約同緯度的代表位置，加 locationNote（第 4.3 節）。
const REVIEWED = { externalReviewed: true, reviewedAt: '2026-12-05' };

const NARA_DECLARATION = {
  title: 'National Archives: Joint Address to Congress Leading to a Declaration of War Against Japan (1941)',
  url: 'https://www.archives.gov/milestone-documents/joint-address-to-congress-declaration-of-war-against-japan', ...REVIEWED,
  claimScope: '1941-12-08 中午 12:30 羅斯福向國會聯席會議發表演說，國會隨即通過對日宣戰（參議院無異議，眾議院僅蘭金一票反對）；'
    + '同日下午 4 時羅斯福簽署宣戰書。前一日（12 月 7 日）日軍攻擊珍珠港，2 小時內造成超過 3,500 名美國人死傷',
  claims: ['date'],
};

export const PACIFICWAR_EVENTS = [
  {
    id: 'evt_pw_us_declares_war_on_japan_1941',
    year: 1941,
    date: '1941-12-08',
    title: '美國對日宣戰',
    summary: '珍珠港事件次日，羅斯福向國會聯席會議發表演說，國會隨即通過對日宣戰，羅斯福當天下午簽署宣戰書。',
    detail: '1941 年 12 月 8 日中午 12 時 30 分，羅斯福向國會聯席會議發表演說，並同時向全國廣播。參議院無異議通過，眾議院只有蒙大拿州的蘭金一票反對。下午 4 時羅斯福簽署宣戰書。',
    locationNameAncient: '華盛頓',
    locationNameModern: '美國華盛頓特區',
    coordinates: [-170, 38.9],
    locationNote: '實際地點在美國華盛頓特區，在地圖範圍外；標在地圖東緣、與華盛頓約同緯度的代表位置',
    faction: 'allies',
    figureIds: [],
    tags: ['羅斯福', '珍珠港事件'],
    sources: [NARA_DECLARATION],
  },
];
