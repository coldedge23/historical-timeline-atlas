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
// 美國戰略轟炸調查團 1946 年報告，NHHC 線上閱覽室全文轉載（補輔助來源第二批，2026-12-05）。
const NHHC_JAPANS_STRUGGLE = {
  title: "Naval History and Heritage Command: Japan's Struggle to End the War - 1946 (U.S. Strategic Bombing Survey)",
  url: 'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/j/japans-struggle-end-war-1946.html', ...REVIEWED,
  claimScope: '塞班島的勝利後十天，1944 年 7 月 18 日東條英機內閣垮台，該內閣自 1941 年 10 月 20 日起連續執政（原文 on 18 July 1944, the cabinet headed by Gen. Hideki Tojo fell）',
  claims: ['date'],
};
const JAWP_TOJO_CABINET = {
  title: 'Wikipedia (日本語): 東條内閣',
  url: 'https://ja.wikipedia.org/w/index.php?title=%E6%9D%B1%E6%A2%9D%E5%86%85%E9%96%A3&oldid=111796475', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '1944 年 7 月 9 日塞班島失陷後，岸信介國務大臣主張講和並拒絕辭職，造成閣內不一致；東條內閣以承擔塞班島失陷責任的形式在 7 月 18 日總辭，由小磯國昭繼任',
  claims: ['date'],
};

// 階段 2 第 4b 批（2026-12-05 查閱）。
const NHHC_VICTORY_URL = 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/victory-in-pacific.html';
const nhhcVictory = (claimScope, claims) => ({
  title: "Naval History and Heritage Command: Victory in the Pacific: Japan's Surrender and Aftermath (Carsten Fries)", url: NHHC_VICTORY_URL, ...REVIEWED, claimScope, claims,
});
const wpEvent = (article, oldid, claimScope) => ({
  title: `Wikipedia (English): ${article}`,
  url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(article.replace(/ /g, '_'))}&oldid=${oldid}`, ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope, claims: [],
});
const NDL_POTSDAM = {
  title: 'National Diet Library (Japan), Birth of the Constitution of Japan: Potsdam Declaration',
  url: 'https://www.ndl.go.jp/constitution/e/etc/c06.html', ...REVIEWED,
  claimScope: '標題：Proclamation Defining Terms for Japanese Surrender Issued, at Potsdam, July 26, 1945。由美國總統、中華民國國民政府主席、英國首相發表；'
    + '第 8 條規定《開羅宣言》的條款必須履行；最後一條要求日本政府立即宣布所有武裝部隊無條件投降，否則日本將遭到迅速而徹底的毀滅',
  claims: ['date'],
};
const NDL_CHRONOLOGY = {
  title: 'National Diet Library (Japan), Birth of the Constitution of Japan: Chronological Table',
  url: 'https://www.ndl.go.jp/constitution/e/etc/history.html', ...REVIEWED,
  claimScope: '1945 年 7 月 26 日美、英、中發表《波茨坦宣言》；8 月 15 日正午廣播終戰詔書（玉音放送）；9 月 2 日在密蘇里號甲板上簽署降伏文書',
  claims: ['date'],
};
const NDL_RESCRIPT = {
  title: 'National Diet Library (Japan), Birth of the Constitution of Japan: 1-7 Imperial Rescript of the Termination of the War, August 14, 1945',
  url: 'https://www.ndl.go.jp/constitution/e/shiryo/01/017shoshi.html', ...REVIEWED,
  claimScope: '終戰詔書表達天皇接受《波茨坦宣言》的意思，1945 年 8 月 14 日頒布，正式宣告戰爭結束；天皇當天錄音，次日 8 月 15 日正午向全國廣播。原件藏日本國立公文書館',
  claims: ['date'],
};
const NDL_SURRENDER = {
  title: 'National Diet Library (Japan), Birth of the Constitution of Japan: 1-10 Imperial Rescript on the Signing of the Instrument of Surrender, September 2, 1945',
  url: 'https://www.ndl.go.jp/constitution/e/shiryo/01/021shoshi.html', ...REVIEWED,
  claimScope: '1945 年 9 月 2 日在美國戰艦密蘇里號甲板上簽署降伏文書：日方由外務大臣重光葵、參謀總長梅津美治郎代表，同盟國由最高司令官麥克阿瑟代表，日本投降就此確定',
  claims: ['date'],
};
const NHHC_SAMAR = {
  title: 'Naval History and Heritage Command: The Battle off Samar: The Sacrifice of "Taffy 3"',
  url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/samar.html', ...REVIEWED,
  claimScope: '1944 年 10 月 25 日 7 時 40 分，護航航艦群 Taffy 1 遭新編成的「特別攻擊隊」（第一個正式的神風特攻部隊）6 架岸基飛機攻擊，桑提號被撞中起火；'
    + '同日聖羅號在薩馬島外海被神風特攻機撞中後爆炸',
  claims: ['date'],
};
const NHHC_ST_LO = {
  title: '"Calmness, Courage, and Efficiency": Remembering the Battle of Leyte Gulf (Martin Waldman), Naval History and Heritage Command',
  url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/battle-of-leyte-gulf/calmness-courage-and-efficiency.html', ...REVIEWED,
  claimScope: '聖羅號成為第一艘被神風特攻擊沉的艦艇',
  claims: [],
};
const HIROSHIMA_CITY = {
  title: '広島市：死者数',
  url: 'https://www.city.hiroshima.lg.jp/atomicbomb-peace/fukko/1026918/1020948.html', ...REVIEWED,
  claimScope: '原爆造成的死亡人數至今仍無法確知；廣島市推估到 1945 年 12 月底約 14 萬人死亡。8 月 6 日原爆投下時市內約有 35 萬人，包括日本人以外的朝鮮、臺灣、中國大陸人士、日裔美國人與美軍戰俘等',
  claims: [],
};
const NAGASAKI_CITY = {
  title: 'ながさきの平和（長崎市）：原爆の威力',
  url: 'https://nagasakipeace.jp/search/about_abm/scene/iryoku.html', ...REVIEWED,
  claimScope: '被害狀況：死者 73,884 人、重輕傷者 74,909 人，合計 148,793 人（長崎市原爆資料保存委員會 1950 年 7 月發表，為今日通說）',
  claims: [],
};

// 第四批 4a（2026-12-22 查閱；太平洋規劃 v21 第 15 節）。
const REVIEWED_1222 = { externalReviewed: true, reviewedAt: '2026-12-22' };
const wpEvent1222 = (article, oldid, claimScope) => ({ ...wpEvent(article, oldid, claimScope), ...REVIEWED_1222, accessedAt: '2026-12-22' });
const NAA_DARWIN = {
  title: 'National Archives of Australia: The bombing of Darwin (fact sheet)',
  url: 'https://www.naa.gov.au/help-your-research/fact-sheets/bombing-darwin', ...REVIEWED_1222,
  claimScope: '1942 年 2 月 19 日兩次空襲：第一次近 10 時開始，188 架飛機從帝汶海的 4 艘航艦起飛；第二次約 11 時 45 分，54 架陸基轟炸機。235 人死亡、300–400 人受傷，飛機 30 架、港內船 9 艘與港外 2 艘被毀，日方損失 4 架。'
    + '攻擊不是登陸的前奏，日軍準備進攻帝汶，要使達爾文無法作為反攻基地；北澳的空襲持續到 1943 年 11 月',
  claims: ['date'],
};
const AWM_DARWIN = {
  title: 'Australian War Memorial: Bombing Darwin 1942 (Thomas J. Rogers, Wartime 90, 2020)',
  url: 'https://wm.awm.gov.au/read/boming-darwin1942', ...REVIEWED_1222,
  claimScope: '1942 年 2 月 19 日，4 艘航艦的 188 架飛機與安汶、西里伯斯的 54 架飛機先後空襲；官方調查認定 243 名盟軍人員與平民死亡、300 人以上受傷。此後 20 個月北澳共遭 97 次空襲，最後一次在 1943 年 11 月 12 日',
  claims: ['date'],
};
const AWM_DARWIN_EVENT = {
  title: 'Australian War Memorial: Bombing of Darwin (E84294)',
  url: 'https://www.awm.gov.au/collection/E84294', ...REVIEWED_1222,
  claimScope: '1942 年 2 月 19 日兩次空襲，252 人死亡；達爾文到 1943 年 11 月 12 日共遭 64 次空襲',
  claims: ['date'],
};
const AF_SAUNDERS = {
  title: 'U.S. Air Force: Brigadier General LaVerne G. Saunders (biography)',
  url: 'https://www.af.mil/About-Us/Biographies/Display/Article/105711/laverne-g-saunders/', ...REVIEWED_1222,
  claimScope: '1944 年 6 月 15 日桑德斯率 68 架 B-29 攻擊日本八幡的鋼鐵廠。頁面用出擊地日期，不支持本筆的當地日期',
  claims: [],
};
const AFLCMC_YAWATA = {
  title: 'Air Force Life Cycle Management Center: This Week in AFLCMC History, June 12–18, 2023',
  url: 'https://www.aflcmc.af.mil/NEWS/Article-Display/Article/3426101/this-week-in-aflcmc-history-june-12-18-2023/', ...REVIEWED_1222,
  claimScope: '1944 年 6 月 15 日 B-29 攻擊九州八幡的製鐵所，是杜立德空襲後首次攻擊日本本土，也是對日戰略轟炸的開始；損害輕微，約 20 架因故未能轟炸目標。頁面用出擊地日期，不支持本筆的當地日期',
  claims: [],
};

// 第四批 4c（2026-12-22 查閱；太平洋規劃 v23 第 15 節）。
const HGRAM_053_1 = (claimScope, claims) => ({
  title: 'Naval History and Heritage Command: H-Gram 053-1, The End of the Imperial Japanese Navy (Samuel J. Cox)',
  url: 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-053/h-053-1.html', ...REVIEWED_1222, claimScope, claims,
});
const AF_FIRE_RAIDS = {
  title: 'U.S. Air Force (Hill Air Force Base / National Museum of the U.S. Air Force): Fire Bomb Raids',
  url: 'https://www.hill.af.mil/About-Us/Fact-Sheets/Display/Article/196201/fire-bomb-raids/', ...REVIEWED_1222,
  claimScope: '李梅 1945 年 1 月 20 日接掌第 21 轟炸機司令部，把日間高空精準轟炸改為夜間低空燃燒彈轟炸；第一個目標是東京，3 月 9 日至 10 日夜間出動 B-29 334 架，燒毀近 16 平方英里市區',
  claims: ['date', 'endDate'],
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
    sources: [KANTEI_TOJO, NHHC_JAPANS_STRUGGLE, JAWP_TOJO_CABINET],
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
  {
    id: 'evt_pw_first_kamikaze_1944',
    year: 1944,
    date: '1944-10-25',
    title: '神風特攻首次出擊',
    summary: '雷伊泰灣海戰期間，日本海軍第一個正式的神風特攻部隊以飛機衝撞美軍護航航艦，聖羅號成為第一艘被神風特攻擊沉的艦艇。',
    detail: 'NHHC 記載 10 月 25 日 7 時 40 分，新編成的「特別攻擊隊」6 架岸基飛機攻擊護航航艦群 Taffy 1，桑提號被撞中起火；同日在薩馬島外海，聖羅號被撞中後爆炸沉沒。'
      + '此後神風特攻成為日軍常用的戰法，在雷伊泰島與沖繩戰役中造成美國海軍重大損失。',
    locationNameAncient: '薩馬島外海',
    locationNameModern: '菲律賓薩馬島東方海域',
    coordinates: [125.355, 10.37],
    locationNote: '地點在薩馬島東方外海，和雷伊泰灣海戰的代表位置重疊：掛在該戰役，地圖上由戰役標記進入',
    faction: 'axis',
    figureIds: [],
    battleId: 'bat_pw_leyte_gulf_1944',
    tags: ['神風特攻', '雷伊泰灣海戰', '聖羅號'],
    sources: [NHHC_SAMAR, NHHC_ST_LO],
  },
  {
    // 日本文明已有 evt_jp_tokyo_air_raid_1945（3 月 10 日凌晨），依 P14 做法 B 另建；NHHC 記為 9 日至 10 日夜間，本模組照錄為起訖兩天。
    id: 'evt_pw_tokyo_air_raid_1945',
    year: 1945,
    date: '1945-03-09',
    endDate: '1945-03-10',
    title: '東京大轟炸',
    summary: '3 月 9 日夜間至 10 日，美軍 B-29 轟炸機對東京發動第一次燃燒彈轟炸，估計約 10 萬人死亡。',
    detail: 'NHHC 記這次是對東京的第一次燃燒彈轟炸，在 9 日至 10 日夜間進行，估計奪走約 100,000 人的生命；此後各大城市的工業與住宅混合區多被夷平。'
      + '維基百科資訊框記出動轟炸機 325 架（279 架飛抵目標），超過 100 萬人無家可歸。指揮第 21 轟炸機司令部的李梅把戰術改為夜間低空投擲燃燒彈，東京是第一個目標（美國空軍）。',
    locationNameAncient: '東京',
    locationNameModern: '日本東京',
    coordinates: [139.8, 35.7],
    faction: 'allies',
    figureIds: ['fig_ew_lemay'],
    tags: ['東京大轟炸', '李梅', 'B-29', '燃燒彈'],
    sources: [
      AF_FIRE_RAIDS,
      nhhcVictory('對東京的第一次燃燒彈轟炸在 1945 年 3 月 9 日至 10 日夜間進行，估計奪走約 100,000 人的生命', ['date', 'endDate']),
      wpEvent('Bombing of Tokyo (10 March 1945)', 1382017037, '資訊框日期 9/10 March 1945；座標 35.699°N 139.796°E；美方轟炸機 325 架（279 架飛抵目標），損失 14 架；日方 90,000 至 100,000 人死亡（最常見的估計），超過 100 萬人無家可歸'),
    ],
  },
  {
    id: 'evt_pw_potsdam_declaration_1945',
    year: 1945,
    date: '1945-07-26',
    title: '波茨坦宣言',
    summary: '美國、英國、中國在波茨坦發表宣言，提出日本投降的條件，要求日本立即宣布所有武裝部隊無條件投降，否則將遭到迅速而徹底的毀滅。',
    detail: '宣言由美國總統、中華民國國民政府主席、英國首相發表，規定《開羅宣言》的條款必須履行。NHHC 記日本在 7 月 27 日拒絕宣言條件，杜魯門已在 25 日批准使用原子彈的時程。'
      + '8 月 14 日頒布的終戰詔書表達日本接受宣言。',
    locationNameAncient: '波茨坦',
    locationNameModern: '德國波茨坦',
    coordinates: [92, 44],
    locationNote: '實際地點在德國波茨坦，在地圖範圍外；緯度超出地圖北界，標在地圖西北角的代表位置',
    faction: 'allies',
    figureIds: ['fig_pw_truman'],
    tags: ['波茨坦宣言', '杜魯門', '無條件投降', '開羅宣言'],
    sources: [NDL_POTSDAM, NDL_CHRONOLOGY,
      nhhcVictory('7 月 17 日至 8 月 2 日波茨坦會議；7 月 27 日日本拒絕《波茨坦宣言》的條件；杜魯門已在 7 月 25 日批准使用原子彈的時程', [])],
  },
  {
    // 日本文明已有 evt_jp_hiroshima_1945，依 P14 做法 B 另建；日期一致，死亡人數同為廣島市推估的約 14 萬人。
    id: 'evt_pw_hiroshima_1945',
    year: 1945,
    date: '1945-08-06',
    title: '廣島原子彈轟炸',
    summary: '美軍在廣島投下第一顆原子彈，廣島市推估到 1945 年底約 14 萬人死亡。',
    detail: 'NHHC 記這是美國的第一顆原子彈，投在本州西部的工業中心廣島；日本領導層認為美國只剩一兩顆，決定繼續作戰。'
      + '廣島市說明原爆死亡人數至今無法確知，推估到 1945 年 12 月底約 14 萬人；投彈時市內約有 35 萬人，包括朝鮮、臺灣、中國大陸人士與美軍戰俘。NHHC 的估計是 90,000 至 120,000 人。',
    locationNameAncient: '廣島',
    locationNameModern: '日本廣島縣廣島市',
    coordinates: [132.45, 34.39],
    faction: 'allies',
    figureIds: ['fig_pw_truman'],
    tags: ['廣島原子彈', '杜魯門', '原子彈'],
    sources: [nhhcVictory('8 月 6 日美國第一顆原子彈投在本州西部的工業中心廣島，估計 90,000 至 120,000 人死亡；日本領導層估計美國只剩一兩顆，決定繼續作戰', ['date']),
      HIROSHIMA_CITY,
      wpEvent('Atomic bombings of Hiroshima and Nagasaki', 1388332727, '資訊框座標：廣島 34.395°N 132.455°E，長崎 32.774°N 129.863°E；日期 6 and 9 August 1945')],
  },
  {
    id: 'evt_pw_soviet_declares_war_1945',
    year: 1945,
    date: '1945-08-08',
    title: '蘇聯對日宣戰',
    summary: '蘇聯對日宣戰，次日出兵攻入滿洲。',
    detail: 'NHHC 記蘇聯在 8 月 8 日對日宣戰，次日攻入滿洲。日本原本希望透過仍屬中立的蘇聯斡旋和談，蘇聯只是敷衍日本外交官，沒有具體回應。'
      + '日期依規劃採莫斯科的當地日期；日本與臺灣常記為 8 月 9 日，是因為越境進攻在滿洲當地 9 日開始。蘇聯在滿洲的戰役不在本模組範圍。',
    locationNameAncient: '莫斯科',
    locationNameModern: '俄羅斯莫斯科',
    coordinates: [97, 44],
    locationNote: '實際地點在蘇聯莫斯科，在地圖範圍外；緯度超出地圖北界，標在地圖西北角附近，比波茨坦宣言的代表位置往東移 5 度，避免兩個標記重疊',
    faction: 'allies',
    figureIds: [],
    tags: ['蘇聯對日宣戰', '滿洲'],
    sources: [nhhcVictory('8 月 8 日蘇聯對日宣戰，次日攻入滿洲；此前日本請蘇聯居中斡旋，蘇聯只是敷衍日本外交官，沒有具體回應', ['date']),
      wpEvent('Soviet–Japanese War', 1389416853, '資訊框日期 8 August – 2 September 1945；地點中國東北、內蒙古、庫頁島、千島群島與朝鮮北部')],
  },
  {
    // 日本文明把長崎原子彈與蘇聯參戰合成 evt_jp_nagasaki_soviet_1945，本模組拆成兩筆（規劃 9.4）；死亡人數同為約 7 萬人（長崎市 73,884 人）。
    id: 'evt_pw_nagasaki_1945',
    year: 1945,
    date: '1945-08-09',
    title: '長崎原子彈轟炸',
    summary: '美軍在長崎投下第二顆原子彈，長崎市的通說是死者 73,884 人。',
    detail: '長崎市「ながさきの平和」引用長崎市原爆資料保存委員會 1950 年 7 月的報告：死者 73,884 人、重輕傷者 74,909 人，這是今日的通說。'
      + 'NHHC 記這之後日本最高戰爭指導會議與內閣仍無法一致同意接受《波茨坦宣言》，昭和天皇召開御前會議，10 日決定投降。',
    locationNameAncient: '長崎',
    locationNameModern: '日本長崎縣長崎市',
    coordinates: [129.86, 32.77],
    faction: 'allies',
    figureIds: ['fig_jp_showa_emperor'],
    tags: ['長崎原子彈', '原子彈', '昭和天皇'],
    sources: [nhhcVictory('8 月 9 日美國第二顆原子彈投在九州的港口城市長崎；最高戰爭指導會議與內閣仍無法一致同意接受《波茨坦宣言》，天皇召開御前會議，8 月 10 日決定投降。'
      + '頁面記長崎死亡 129,000 至 226,000 人，和長崎市的數字差距很大，本模組不採用', ['date']), NAGASAKI_CITY,
      wpEvent('Atomic bombings of Hiroshima and Nagasaki', 1388332727, '資訊框座標：長崎 32.774°N 129.863°E；長崎死亡 60,000 至 80,000 人')],
  },
  {
    // 日本文明已有 evt_jp_gyokuon_broadcast_1945，依 P14 做法 B 另建；日期一致。
    id: 'evt_pw_gyokuon_broadcast_1945',
    year: 1945,
    date: '1945-08-15',
    title: '玉音放送',
    summary: '昭和天皇宣讀的終戰詔書在 8 月 15 日正午向全國廣播，宣告日本接受《波茨坦宣言》。',
    detail: '終戰詔書在 8 月 14 日頒布，表達天皇接受《波茨坦宣言》的意思，天皇當天錄音，次日正午廣播。NHHC 記錄音後有激進軍人企圖在最後一刻發動政變，廣播仍照常播出。'
      + '鈴木貫太郎是當時的首相。',
    locationNameAncient: '東京',
    locationNameModern: '日本東京',
    coordinates: [139.75, 35.69],
    faction: 'axis',
    figureIds: ['fig_jp_showa_emperor', 'fig_pw_suzuki_kantaro'],
    tags: ['玉音放送', '終戰詔書', '昭和天皇', '鈴木貫太郎', '波茨坦宣言'],
    sources: [NDL_RESCRIPT, NDL_CHRONOLOGY,
      nhhcVictory('8 月 14 日錄下天皇向國民宣布投降的談話，激進軍人企圖在最後一刻發動政變，廣播仍照常播出', [])],
  },
  {
    // 日本文明已有 evt_jp_surrender_missouri_1945，依 P14 做法 B 另建；日期與簽署人一致。
    id: 'evt_pw_surrender_missouri_1945',
    year: 1945,
    date: '1945-09-02',
    title: '密蘇里號簽署投降書',
    summary: '日本代表在東京灣的美國戰艦密蘇里號甲板上簽署降伏文書，日本投降就此確定。',
    detail: '日方由外務大臣重光葵、參謀總長梅津美治郎代表簽署，同盟國由最高司令官麥克阿瑟代表。',
    locationNameAncient: '東京灣',
    locationNameModern: '日本東京灣',
    coordinates: [139.76, 35.35],
    locationNote: '地圖座標取維基百科條目的位置（東京灣）',
    faction: 'allies',
    figureIds: ['fig_pw_macarthur'],
    tags: ['密蘇里號', '降伏文書', '麥克阿瑟', '重光葵', '梅津美治郎'],
    sources: [NDL_SURRENDER, NDL_CHRONOLOGY,
      nhhcVictory('9 月 2 日同盟國與日本政府代表在東京灣的密蘇里號上簽署投降書', ['date']),
      wpEvent('Japanese Instrument of Surrender', 1382009788, '資訊框：1945 年 9 月 2 日在東京灣簽署；座標 35.355°N 139.76°E')],
  },
  // 第四批 4a（2026-12-22）。
  {
    id: 'evt_pw_bombing_of_darwin_1942',
    year: 1942,
    date: '1942-02-19',
    title: '達爾文空襲',
    summary: '日軍艦載機與陸基轟炸機先後兩次空襲澳洲北部的達爾文，這是澳洲本土首次遭到攻擊。',
    detail: '第一次空襲由 4 艘航艦的 188 架飛機進行，第二次由 54 架陸基轟炸機轟炸空軍基地。死亡人數各來源不同：澳洲國家檔案館 235 人，官方調查 243 人，澳洲戰爭紀念館館藏頁 252 人。'
      + '日軍的目的是在進攻帝汶前使達爾文無法作為盟軍反攻基地，不是準備登陸澳洲。此後北澳持續遭到空襲，直到 1943 年 11 月。',
    locationNameAncient: '澳洲北領地達爾文',
    locationNameModern: '澳洲北領地達爾文',
    coordinates: [130.85, -12.475],
    faction: 'axis',
    figureIds: ['fig_pw_nagumo_chuichi'],
    tags: ['達爾文', '南雲忠一', '澳洲'],
    sources: [NAA_DARWIN, AWM_DARWIN, AWM_DARWIN_EVENT,
      wpEvent1222('Bombing of Darwin', 1391867743, '資訊框：19 February 1942；座標 12.475°S 130.85°E；日方指揮官南雲忠一、淵田美津雄；飛機 242 架；盟軍 236 人死亡')],
  },
  {
    id: 'evt_pw_yawata_raid_1944',
    year: 1944,
    date: '1944-06-16',
    title: 'B-29 首次轟炸日本本土',
    summary: '美軍 B-29 從中國成都一帶的基地出擊，凌晨轟炸九州八幡的製鐵所，對日本本土的戰略轟炸由此開始。',
    detail: '桑德斯准將率第 58 轟炸聯隊 6 月 15 日下午起飛，日本時間 6 月 16 日 0 時 38 分起抵達八幡上空，本筆依發生地記為 6 月 16 日；美國空軍資料用出擊地日期 6 月 15 日。'
      + '出擊架數各來源不同：美國空軍傳記 68 架，維基百科 75 架，其中 47 架轟炸八幡一帶。製鐵所損害輕微，美方損失 7 架（維基百科）。這是 1942 年杜立德空襲後美軍首次攻擊日本本土。',
    locationNameAncient: '福岡縣八幡市',
    locationNameModern: '日本福岡縣北九州市',
    coordinates: [130.883, 33.883],
    locationNote: '地圖座標取維基百科資訊框的位置（八幡）',
    faction: 'allies',
    figureIds: [],
    tags: ['B-29', '戰略轟炸', '八幡製鐵所'],
    sources: [AF_SAUNDERS, AFLCMC_YAWATA,
      { ...wpEvent1222('Bombing of Yawata (June 1944)', 1375716268, '資訊框：15–16 June 1944，33.883°N 130.883°E；75 架出擊，47 架轟炸目標一帶；6 月 15 日 16:16 起飛，日本時間 0:38 起抵達八幡；損失 7 架，機組員 57 人與記者 1 人死亡'), claims: ['date'] },
      { ...wpEvent1222('Bombing of Yawata (June 1944)', 1375716268, '1944 年 6 月 16 日未明，75 架出擊、47 架轟炸八幡市等地；北九州五市 270 人以上死亡'), title: 'Wikipedia (日本語): 八幡空襲', url: `https://ja.wikipedia.org/w/index.php?title=${encodeURIComponent('八幡空襲')}&oldid=111498789`, claims: ['date'] }],
  },
  // 第四批 4c（2026-12-22）。
  {
    id: 'evt_pw_operation_starvation_1945',
    year: 1945,
    date: '1945-03-27',
    endDate: '1945-08-15',
    title: '飢餓作戰（水雷封鎖日本）',
    summary: '美軍 B-29 在下關海峽與日本主要港口外空投水雷，切斷海上運輸，行動從 3 月 27 日夜間持續到戰爭結束。',
    detail: '尼米茲大力主張這項作戰，李梅投入第 313 轟炸聯隊執行。3 月 27 日夜間首次出動 102 架 B-29 布雷下關海峽，之後擴及東京、名古屋、神戶、大阪與日本海側港口，7 月 9 日起進入「全面封鎖」階段。'
      + '全程出動 1,529 架次、布下水雷 12,135 枚，日本船隻約 670 艘沉沒或重創，美方損失 B-29 15 架、機組員 103 人。戰爭最後六個月，水雷擊沉的日本船隻比其他原因的總和還多（NHHC）。',
    locationNameAncient: '下關海峽與日本各主要港口',
    locationNameModern: '日本山口縣下關市與福岡縣北九州市之間的關門海峽',
    coordinates: [130.93, 33.95],
    locationNote: '布雷範圍遍及日本沿海；地圖座標取首次布雷的下關海峽作代表位置',
    faction: 'allies',
    figureIds: ['fig_pw_nimitz', 'fig_ew_lemay'],
    tags: ['飢餓作戰', '尼米茲', '李梅', '水雷', 'B-29'],
    sources: [HGRAM_053_1('飢餓作戰一節：尼米茲大力主張，李梅支持並擴大規模；3 月 27 日夜第 313 聯隊 102 架 B-29 布雷下關海峽，損失 3 架；5 月 3 日起擴及東京、名古屋、神戶、大阪；7 月 9 日起到戰爭結束為「全面封鎖」。1,529 架次、46 次任務、12,135 枚水雷，損失 B-29 15 架、機組員 103 人；約 670 艘船沉沒或重創（近 500 艘沉沒），超過 125 萬噸', ['date', 'endDate']),
      wpEvent1222('Operation Starvation', 1377736010, '尼米茲堅持推動，阿諾德指派李梅執行；3 月 27 日開始布雷；15 架飛機損失，670 艘船沉沒或受損'),
      { ...wpEvent1222('Operation Starvation', 1377736010, '1945 年 3 月 27 日夜間首次在關門海峽投下水雷。只供核對日本當地日期'), title: 'Wikipedia (日本語): 飢餓作戦', url: `https://ja.wikipedia.org/w/index.php?title=${encodeURIComponent('飢餓作戦')}&oldid=111935457` }],
  },
  {
    id: 'evt_pw_kure_raids_1945',
    year: 1945,
    date: '1945-07-24',
    endDate: '1945-07-28',
    title: '吳港空襲',
    summary: '美軍航艦部隊兩度大舉空襲吳港與瀨戶內海，日本海軍殘存的大型軍艦幾乎全部沉沒或重創。',
    detail: '海爾賽奉尼米茲的命令，以第 38 特遣艦隊在 7 月 24 日出動 1,363 架次、28 日出動 1,602 架次。日艦因缺乏燃料停泊港內，戰艦伊勢、日向、榛名號坐底，航艦天城號 29 日傾覆坐底。'
      + '美國海軍損失飛機 101 架、88 人死亡（NHHC）；英文維基百科記盟軍 102 人死亡、飛機 133 架。英國航艦部隊被排除在吳港攻擊之外，改攻大阪一帶。美軍航艦 3 月 19 日已空襲過吳港，英文維基百科記當時沒有日艦沉沒。',
    locationNameAncient: '廣島縣吳市吳軍港',
    locationNameModern: '日本廣島縣吳市',
    coordinates: [132.55, 34.23],
    locationNote: '地圖座標取維基百科資訊框的位置',
    faction: 'allies',
    figureIds: ['fig_pw_halsey', 'fig_pw_nimitz'],
    tags: ['吳港', '海爾賽', '尼米茲', '航空母艦'],
    sources: [HGRAM_053_1('吳港與瀨戶內海空襲一節（標題寫 24–28 July 1945）：海爾賽奉尼米茲命令攻擊；7 月 24 日 1,363 架次、28 日 1,602 架次；伊勢、日向、榛名號坐底，天城號 7 月 29 日坐底；美國海軍損失飛機 101 架、88 人死亡；英國第 37 特遣艦隊改攻大阪一帶；3 月 19 日第 58 特遣艦隊約 240 架曾空襲吳港', ['date', 'endDate']),
      wpEvent1222('Attacks on Kure and the Seto Inland Sea', 1375594690, '資訊框：24–28 July 1945；座標 34.23°N 132.55°E；盟軍 102 人死亡、飛機 133 架；3 月 19 日的空襲沒有日艦沉沒')],
  },
];
