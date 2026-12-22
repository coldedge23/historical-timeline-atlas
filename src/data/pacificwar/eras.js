// 二戰太平洋戰場的 4 個時期（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第三節，2026-12-05 Ivan 核准 P2）。
// 依完整日期劃分、彼此不重疊；事件與戰役依開始日期歸入時期（src/utils/datedRecords.js）。日期是發生地的當地日期（第 4.2 節）。
// 劃分日期的查證（2026-12-05，美國海軍歷史與遺產司令部 NHHC）：
// - 1941-12-07 珍珠港事件：https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1941/pearl-harbor.html
// - 1942-06-03 中途島海戰開始：NHHC 記為 3–7 June 1942（6 月 3 日中途島起飛的美機攻擊日軍運輸船團）。
//   規劃原訂 06-04，依第三節的查證提醒改為 06-03，第一時期改到 06-02 結束。
//   https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html
// - 1943-11-20 塔拉瓦登陸：https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1943/tarawa.html
// - 1944-10-20 雷伊泰島登陸：NHHC〈Calmness, Courage, and Efficiency〉記 20 October 進入雷伊泰灣開始進攻雷伊泰島。
//   https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/battle-of-leyte-gulf/calmness-courage-and-efficiency.html
// - 1945-09-02 密蘇里號簽署投降書：https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/victory-in-pacific.html
export const PACIFICWAR_ERA_DEFS = [
  {
    id: 'pwar_expansion',
    name: '日軍南進與擴張',
    startDate: '1941-12-07',
    endDate: '1942-06-02',
    dateRangeDisplay: '1941 年 12 月 – 1942 年 6 月',
    shortEra: '1941–1942',
    tagline: '珍珠港・馬來亞・菲律賓',
    description: '從珍珠港事件到中途島海戰前夕。',
    highlightFigures: [],
  },
  {
    id: 'pwar_attrition',
    name: '中途島、所羅門與新幾內亞',
    startDate: '1942-06-03',
    endDate: '1943-11-19',
    dateRangeDisplay: '1942 年 6 月 – 1943 年 11 月',
    shortEra: '1942–1943',
    tagline: '中途島・瓜達康納爾・新幾內亞',
    description: '從中途島海戰到塔拉瓦登陸前夕。盟軍沿所羅門群島北進，在新幾內亞攻下萊城。',
    highlightFigures: [],
  },
  {
    id: 'pwar_advance',
    name: '跳島推進',
    startDate: '1943-11-20',
    endDate: '1944-10-19',
    dateRangeDisplay: '1943 年 11 月 – 1944 年 10 月',
    shortEra: '1943–1944',
    tagline: '塔拉瓦・馬里亞納・帛琉',
    description: '從塔拉瓦登陸到雷伊泰島登陸前夕。美軍在中太平洋攻下瓜加林與埃內韋塔克，並空襲特魯克。盟軍登陸新不列顛與阿德默勒爾蒂群島，孤立拉包爾；另一路沿新幾內亞北岸推進，以跳躍式登陸奪取荷蘭迪亞、比亞克島。',
    highlightFigures: [],
  },
  {
    id: 'pwar_endgame',
    name: '收復菲律賓與日本投降',
    startDate: '1944-10-20',
    endDate: '1945-09-02',
    dateRangeDisplay: '1944 年 10 月 – 1945 年 9 月',
    shortEra: '1944–1945',
    tagline: '雷伊泰・硫磺島・沖繩',
    description: '從雷伊泰島登陸到在東京灣簽署投降書。美軍收復菲律賓、攻佔硫磺島與沖繩，澳軍登陸婆羅洲；潛艦與水雷切斷日本的海上運輸。',
    highlightFigures: [],
  },
];
