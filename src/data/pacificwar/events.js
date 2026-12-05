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

// 階段 2 第 1 批（2026-12-05 查閱）。
const AWM_SINGAPORE_FALL = {
  title: 'Australian War Memorial: Remembering the fall of Singapore (Lachlan Grant, 2021)',
  url: 'https://www.awm.gov.au/articles/blog/fall-of-singapore', ...REVIEWED,
  claimScope: '2 月 15 日英軍失去島上的水庫，馬來亞英軍司令白思華中將接受日方無條件投降的要求；投降在新加坡福特工廠簽字，130,000 名英軍（含澳洲第 8 師 15,000 人）成為戰俘',
  claims: ['date'],
};
const NHHC_DOOLITTLE = {
  title: 'Naval History and Heritage Command: Doolittle Raid',
  url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/halsey-doolittle-raid.html', ...REVIEWED,
  claimScope: '1942 年 4 月 18 日。杜立德中校率領 16 架 B-25 從大黃蜂號航艦起飛，由海爾賽中將的第 16 特遣艦隊護送；15 架在被佔領的中國境內墜毀，1 架降落海參崴。'
    + '日軍俘虜兩組機組員的倖存者，其中三人被處決；日軍對收容美國飛行員的中國民眾進行殘酷報復',
  claims: ['date'],
};
const WP_BATAAN = {
  title: 'Wikipedia (English): Bataan Death March',
  url: 'https://en.wikipedia.org/w/index.php?title=Bataan_Death_March&oldid=1389505411', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '資訊框日期 April 9–17, 1942；地點自巴丹的馬里韋萊斯與巴加克到打拉省卡帕斯；死亡 5,500 至 18,650 人；受害者為美菲戰俘',
  claims: ['date', 'endDate'],
};

// 階段 2 第 2 批（2026-12-05 查閱）。
const NHHC_VENGEANCE = {
  title: "Naval History and Heritage Command: H-Gram 018-2, Operation Vengeance—Admiral Yamamoto Shot Down, 18 April 1943 (Samuel J. Cox)",
  url: 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-018/h-018-2.html', ...REVIEWED,
  claimScope: '4 月 14 日美方截收並破譯日本海軍 JN-25D 密電，內有山本五十六 4 月 18 日飛往布干維爾島的行程。尼米茲決定擊落山本，交由南太平洋區域司令海爾賽中將執行；'
    + '從瓜島起飛的陸軍航空隊第 339 戰鬥機中隊 P-38 共 18 架執行任務。4 月 18 日兩架一式陸攻都被擊落，同機出發的參謀長宇垣纏是另一架的三名倖存者之一；美方損失 P-38 一架。'
    + '日方到 5 月 21 日才公布山本死訊',
  claims: ['date'],
};
const WP_VENGEANCE = {
  title: 'Wikipedia (English): Operation Vengeance',
  url: 'https://en.wikipedia.org/w/index.php?title=Operation_Vengeance&oldid=1381012560', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '山本座機殘骸位於布干維爾島叢林，距潘古納約 14 公里，座標 6.786°S 155.552°E；日方 20 人死亡（含山本）',
  claims: [],
};

// 階段 2 第 3 批（2026-12-05 查閱）。
const NDL_CAIRO = {
  title: 'National Diet Library (Japan), Birth of the Constitution of Japan: Cairo Communiqué, December 1, 1943',
  url: 'https://www.ndl.go.jp/constitution/e/shiryo/01/002_46shoshi.html', ...REVIEWED,
  claimScope: '解說：羅斯福、邱吉爾、蔣中正 11 月 22 日起在開羅會議討論對日政策，會後 12 月 1 日公布《開羅宣言》（白宮新聞稿訂於美東戰時時間 12 月 1 日晚 7 時 30 分發布）。'
    + '宣言要求日本無條件投降，剝奪日本自 1914 年以來奪取或佔領的太平洋島嶼，將滿洲、臺灣、澎湖歸還中華民國，並使朝鮮在適當時機自由獨立；其對日政策為盟國沿用並延續到《波茨坦宣言》。'
    + '原件為美國國家檔案館國務院檔案（RG59）',
  claims: ['date', 'endDate'],
};
const WP_CAIRO = {
  title: 'Wikipedia (English): Cairo Conference',
  url: 'https://en.wikipedia.org/w/index.php?title=Cairo_Conference&oldid=1388811224', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '資訊框日期 November 22–26, 1943，地點埃及開羅，與會者蔣中正、邱吉爾、羅斯福，成果為《開羅宣言》',
  claims: [],
};
const KANTEI_TOJO = {
  title: '首相官邸：歴代内閣 第40代 東條英機',
  url: 'https://www.kantei.go.jp/jp/rekidainaikaku/040.html', ...REVIEWED,
  claimScope: '在職期間 昭和16年10月18日～昭和19年7月22日（1941-10-18 至 1944-07-22，7 月 22 日小磯內閣成立）。頁面未寫總辭日期',
  claims: [],
};
const JAWP_TOJO_CABINET = {
  title: 'Wikipedia (日本語): 東條内閣',
  url: 'https://ja.wikipedia.org/w/index.php?title=%E6%9D%B1%E6%A2%9D%E5%86%85%E9%96%A3&oldid=111796475', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '1944 年 7 月 9 日塞班島失陷後，岸信介國務大臣主張講和並拒絕辭職，造成閣內不一致；東條內閣以承擔塞班島失陷責任的形式在 7 月 18 日總辭，由小磯國昭繼任',
  claims: ['date'],
};

export const PACIFICWAR_EVENTS = [
  {
    // 華夏（近現代中華）已有 evt_1943_cairo_conference「開羅會議宣告臺灣歸還中華民國」，依 P14 做法 B 另建；兩邊的時間與地點一致。
    id: 'evt_pw_cairo_declaration_1943',
    year: 1943,
    date: '1943-11-22',
    endDate: '1943-12-01',
    title: '開羅會議與開羅宣言',
    summary: '羅斯福、邱吉爾、蔣中正在開羅會議討論對日作戰與戰後處置，會後公布《開羅宣言》，要求日本無條件投降並歸還奪自中國的領土。',
    detail: '會議自 11 月 22 日起在埃及開羅舉行，《開羅宣言》於 12 月 1 日公布。宣言表示三國將剝奪日本自 1914 年第一次世界大戰開始以來奪取或佔領的太平洋島嶼，'
      + '使日本竊取於中國的領土，例如滿洲、臺灣、澎湖群島，歸還中華民國，並決定在適當時機使朝鮮自由獨立。宣言的對日政策後來由《波茨坦宣言》延續。',
    locationNameAncient: '開羅',
    locationNameModern: '埃及開羅',
    coordinates: [92, 30.04],
    locationNote: '實際地點在埃及開羅，在地圖範圍外；標在地圖西緣附近、與開羅約同緯度的代表位置',
    faction: 'allies',
    figureIds: ['fig_ew_roosevelt', 'fig_ew_churchill'],
    tags: ['羅斯福', '邱吉爾', '蔣中正', '開羅宣言'],
    sources: [NDL_CAIRO, WP_CAIRO],
  },
  {
    // 日本文明已有 evt_jp_saipan_tojo_resigns_1944「塞班島失守，東條內閣總辭」（7 月 18 日），依 P14 做法 B 另建；日期一致。
    id: 'evt_pw_tojo_cabinet_resigns_1944',
    year: 1944,
    date: '1944-07-18',
    title: '東條內閣總辭',
    summary: '塞班島失陷後，東條英機內閣因戰局惡化與閣內不一致而總辭，由小磯國昭繼任首相。',
    detail: '1944 年 7 月 9 日塞班島失陷，美軍得以從馬里亞納群島轟炸日本本土。國務大臣岸信介主張講和並拒絕東條要求他辭職，內閣因閣內不一致，以承擔塞班島失陷責任的形式在 7 月 18 日總辭。'
      + '首相官邸記東條的在職期間到 7 月 22 日，當天小磯國昭內閣成立。',
    locationNameAncient: '東京',
    locationNameModern: '日本東京',
    coordinates: [139.75, 35.69],
    faction: 'axis',
    figureIds: ['fig_jp_tojo_hideki'],
    tags: ['東條英機', '小磯國昭', '塞班島'],
    sources: [KANTEI_TOJO, JAWP_TOJO_CABINET],
  },
  {
    id: 'evt_pw_yamamoto_shot_down_1943',
    year: 1943,
    date: '1943-04-18',
    title: '山本五十六座機遭擊落',
    summary: '美方破譯日本海軍密電，得知聯合艦隊司令長官山本五十六的視察行程，派 P-38 戰鬥機在布干維爾島上空攔截，擊落山本的座機，山本身亡。',
    detail: '4 月 14 日美方截收並破譯日本海軍密電，內容包括山本 4 月 18 日飛往布干維爾島的時刻與護航架數。尼米茲決定擊落山本，交由南太平洋區域司令海爾賽執行，'
      + '由從瓜島起飛的陸軍航空隊第 339 戰鬥機中隊 P-38 共 18 架出擊。兩架一式陸攻都被擊落，參謀長宇垣纏所乘的另一架墜海，宇垣倖存；美方損失 P-38 一架。日方到 5 月 21 日才公布山本死訊。',
    locationNameAncient: '布干維爾島',
    locationNameModern: '巴布亞紐幾內亞布干維爾島',
    coordinates: [155.55, -6.79],
    locationNote: '地圖座標取座機殘骸所在地（維基百科），距潘古納約 14 公里',
    faction: 'allies',
    figureIds: ['fig_jp_yamamoto_isoroku', 'fig_pw_nimitz', 'fig_pw_halsey'],
    tags: ['山本五十六', '復仇行動', '尼米茲', '海爾賽', '密碼破譯'],
    sources: [NHHC_VENGEANCE, WP_VENGEANCE],
  },
  {
    id: 'evt_pw_fall_of_singapore_1942',
    year: 1942,
    date: '1942-02-15',
    title: '新加坡陷落',
    summary: '白思華接受日軍無條件投降的要求，約 13 萬名英軍成為戰俘。',
    detail: '投降在新加坡的福特工廠簽字。澳洲戰爭紀念館記載成為戰俘的英軍約 130,000 人，其中包括澳洲第 8 師 15,000 人。詳見戰役「新加坡戰役」。',
    locationNameAncient: '新加坡',
    locationNameModern: '新加坡',
    coordinates: [103.77, 1.35],
    faction: 'axis',
    figureIds: ['fig_pw_yamashita_tomoyuki', 'fig_pw_percival'],
    battleId: 'bat_pw_singapore_1942',
    tags: ['山下奉文', '白思華'],
    sources: [AWM_SINGAPORE_FALL],
  },
  {
    id: 'evt_pw_bataan_death_march_1942',
    year: 1942,
    date: '1942-04-09',
    endDate: '1942-04-17',
    title: '巴丹死亡行軍',
    summary: '巴丹失守後，日軍押送美菲戰俘從巴丹半島步行前往打拉省的戰俘營，沿途大量戰俘死亡。',
    detail: '路線自巴丹的馬里韋萊斯與巴加克到打拉省卡帕斯。死亡人數各家估計差異很大，維基百科資訊框列 5,500 至 18,650 人。',
    locationNameAncient: '巴丹半島',
    locationNameModern: '菲律賓巴丹省至打拉省',
    coordinates: [120.49, 14.43],
    locationNote: '行軍路線自巴丹半島南端的馬里韋萊斯向北；地圖座標取起點馬里韋萊斯',
    faction: 'axis',
    figureIds: [],
    // 地點和菲律賓戰役的代表位置（巴丹半島）幾乎重疊：掛在該戰役，地圖上由戰役標記進入。
    battleId: 'bat_pw_philippines_1941',
    tags: ['巴丹', '戰俘'],
    sources: [WP_BATAAN],
  },
  {
    id: 'evt_pw_doolittle_raid_1942',
    year: 1942,
    date: '1942-04-18',
    title: '杜立德空襲',
    summary: '美國陸軍航空隊的 16 架 B-25 轟炸機從航艦大黃蜂號起飛，轟炸東京等日本城市。',
    detail: '杜立德中校親自率隊，海爾賽中將的第 16 特遣艦隊負責護送。16 架飛機中 15 架在被日軍佔領的中國境內墜毀，1 架降落海參崴。日軍俘虜兩組機組員的倖存者，其中三人被處決，並對收容美國飛行員的中國民眾展開報復。',
    locationNameAncient: '東京',
    locationNameModern: '日本東京',
    coordinates: [139.75, 35.69],
    faction: 'allies',
    figureIds: ['fig_pw_halsey'],
    tags: ['杜立德', '海爾賽', '大黃蜂號'],
    sources: [NHHC_DOOLITTLE],
  },
  {
    id: 'evt_pw_us_declares_war_on_japan_1941',
    year: 1941,
    date: '1941-12-08',
    title: '美國對日宣戰',
    summary: '珍珠港事件次日，羅斯福向國會聯席會議發表演說，國會隨即通過對日宣戰，羅斯福當天下午簽署宣戰書。',
    detail: '1941 年 12 月 8 日中午 12 時 30 分，羅斯福向國會聯席會議發表演說，並同時向全國廣播。參議院無異議通過，眾議院只有蒙大拿州的蘭金一票反對。下午 4 時羅斯福簽署宣戰書。',
    locationNameAncient: '華盛頓',
    locationNameModern: '美國華盛頓特區',
    coordinates: [-172, 38.9],
    locationNote: '實際地點在美國華盛頓特區，在地圖範圍外；標在地圖東緣附近、與華盛頓約同緯度的代表位置',
    faction: 'allies',
    figureIds: [],
    tags: ['羅斯福', '珍珠港事件'],
    sources: [NARA_DECLARATION],
  },
];
