// 二戰太平洋戰場戰役。座標一律 [lng, lat]（PACIFICWAR_COORDINATE_ORDER），經度用標準的 -180 到 180。
// 欄位規格沿用二戰歐洲規劃第四節；每個來源以 claims 列出它支持的欄位，沒有來源支持的數值標「待考」
// （docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 9.6 節）。auxiliary: true 是輔助來源（百科）。
// 日期是發生地的當地日期（第 4.2 節）。
const REVIEWED = { externalReviewed: true, reviewedAt: '2026-12-05' };

const NHHC_MIDWAY = {
  title: 'Naval History and Heritage Command: Battle of Midway',
  url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html', ...REVIEWED,
  claimScope: '海戰期間 3–7 June 1942：6 月 3 日中途島起飛的美機攻擊日軍運輸船團，7 日約克鎮號沉沒。'
    + '日方：聯合艦隊司令長官山本五十六；機動部隊大型航艦 4 艘（赤城、加賀、蒼龍、飛龍），艦載機 229 架。'
    + '美方：太平洋艦隊總司令尼米茲；第 16 特遣艦隊（企業號、大黃蜂號）史普魯恩斯；第 17 特遣艦隊（約克鎮號）弗萊徹，兩隊會合後由弗萊徹任戰術指揮官；'
    + '3 艘航艦連同巡洋艦水上飛機共 234 架，中途島岸基飛機 110 架，潛艦 25 艘。'
    + '損失：日方航艦 4 艘、重巡洋艦三隈號沉沒，另損失百名以上熟練飛行員；美方約克鎮號航艦、漢曼號驅逐艦沉沒。頁面未列人員傷亡數字',
  claims: ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate',
    'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
// 英文維基百科資訊框，網址固定到查閱時的版本（oldid）。資訊框日期寫 4–7 June 1942，本模組採 NHHC 的 3–7 June。
const WP_MIDWAY = {
  title: 'Wikipedia (English): Battle of Midway',
  url: 'https://en.wikipedia.org/w/index.php?title=Battle_of_Midway&oldid=1389548176', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '資訊框的指揮官列日方山本五十六、近藤信竹、南雲忠一、山口多聞；損失列日方 3,057 人陣亡、37 人被俘，美方約 307 人陣亡（含 3 名被俘後遇害者）。'
    + '資訊框日期為 4–7 June 1942，和 NHHC 不同，本模組採 NHHC',
  claims: ['attacker.commanders', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};

export const PACIFICWAR_BATTLES = [
  {
    id: 'bat_pw_midway_1942',
    name: '中途島海戰',
    year: 1942,
    startDate: '1942-06-03',
    endDate: '1942-06-07',
    scale: 'battle',
    modes: ['naval', 'air'],
    theaters: ['central'],
    locationAncient: '中途島西北方海域',
    locationModern: '美國中途島環礁附近海域',
    coordinates: [-177.35, 28.2],
    locationNote: '航艦交戰在中途島西北方海域，地圖座標取中途島環礁作為代表位置',
    summary: '日本聯合艦隊以攻佔中途島引出美國太平洋艦隊並加以殲滅為目標發動作戰。美方事先由通訊情報判讀出日軍的目標與日期，'
      + '把三艘航艦部署在中途島東北方。6 月 3 日中途島起飛的美機首先攻擊日軍運輸船團，4 日雙方航艦交戰，日方四艘大型航艦全數被擊沉。'
      + '美方約克鎮號航艦遭日軍潛艦再次雷擊，於 7 日沉沒。',
    attacker: {
      factionName: '日本',
      faction: 'axis',
      commanders: [
        { name: '山本五十六', title: '聯合艦隊司令長官' },
        { name: '南雲忠一', title: '機動部隊（第一航艦打擊部隊）指揮官' },
      ],
      forcesEstimate: '機動部隊大型航艦 4 艘（赤城、加賀、蒼龍、飛龍），艦載機 229 架；另有主力部隊與攻略部隊',
      casualtiesEstimate: '3,057 人陣亡、37 人被俘；大型航艦 4 艘、重巡洋艦 1 艘（三隈號）沉沒',
    },
    defender: {
      factionName: '美國',
      faction: 'allies',
      commanders: [
        { name: '尼米茲', title: '太平洋艦隊總司令' },
        { name: '弗萊徹', title: '第 17 特遣艦隊司令，兩隊會合後的戰術指揮官' },
        { name: '史普魯恩斯', title: '第 16 特遣艦隊司令' },
      ],
      forcesEstimate: '航艦 3 艘（企業號、大黃蜂號、約克鎮號），艦載機與巡洋艦水上飛機共 234 架；中途島岸基飛機 110 架；潛艦 25 艘',
      casualtiesEstimate: '約 307 人陣亡；航艦 1 艘（約克鎮號）、驅逐艦 1 艘（漢曼號）沉沒',
    },
    participants: [
      { name: '日本', role: '進攻方', side: 'attacker' },
      { name: '美國', role: '防守方', side: 'defender' },
    ],
    parties: { invader: '日本', defender: '美國' },
    victor: 'defender',
    victorStatement: '日方四艘大型航艦全數沉沒，攻佔中途島的作戰中止',
    strategicOutcome: '日軍在太平洋的攻勢受挫，進攻新喀里多尼亞、斐濟、薩摩亞的計畫延後',
    significance: '日方失去四艘參加過珍珠港作戰的航艦與百名以上無法補充的熟練飛行員，太平洋的海上力量平衡開始轉變',
    relatedBattleIds: [],
    sources: [NHHC_MIDWAY, WP_MIDWAY],
  },
];
