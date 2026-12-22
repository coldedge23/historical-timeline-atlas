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

// 階段 2 第 1 批（日軍南進與擴張，2026-12-05 查閱）。
const NHHC = 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/';
const nhhc = (title, path, claimScope, claims) => ({ title: `Naval History and Heritage Command: ${title}`, url: NHHC + path, ...REVIEWED, claimScope, claims });
// 英文維基百科資訊框（輔助來源），網址固定到查閱時的版本（oldid）。
const wikipedia = (article, oldid, claimScope, claims) => ({
  title: `Wikipedia (English): ${article}`,
  url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(article.replace(/ /g, '_'))}&oldid=${oldid}`, ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope, claims,
});
const AWM_SINGAPORE = {
  title: 'Australian War Memorial: Remembering the fall of Singapore (Lachlan Grant, 2021)',
  url: 'https://www.awm.gov.au/articles/blog/fall-of-singapore', ...REVIEWED,
  claimScope: '日軍 1941 年 12 月 8 日在馬來半島登陸；最後一批大英國協部隊 1 月 31 日撤過長堤退入新加坡；新加坡島的戰鬥始於 2 月 8 日至 9 日夜間日軍在島的西北部登陸，'
    + '2 月 15 日馬來亞英軍司令白思華中將接受無條件投降，130,000 名英軍成為戰俘。整個戰役澳洲 1,789 人陣亡、1,306 人受傷（只計澳洲部隊）',
  claims: ['startDate', 'endDate', 'defender.commanders', 'defender.casualtiesEstimate'],
};

const NHHC_PEARL = nhhc('Pearl Harbor Attack', '1941/pearl-harbor.html',
  '1941 年 12 月 7 日（夏威夷當地日期）六艘航艦的 353 架飛機分兩波攻擊珍珠港。美方 5 艘戰艦沉沒、3 艘受損，另有靶艦與 3 艘驅逐艦沉沒，188 架飛機被毀；'
  + '死亡或失蹤：海軍 2,008、陸戰隊 109、陸軍 218、平民 68；受傷：海軍 710、陸戰隊 69、陸軍 364、平民 35。日方損失不到 100 人、29 架飛機',
  ['startDate', 'endDate', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_PEARL = wikipedia('Attack on Pearl Harbor', 1389278661,
  '資訊框指揮官：美方金梅爾（Husband E. Kimmel）、蕭特（Walter Short）；日方山本五十六、南雲忠一。美方兵力：戰艦 8、巡洋艦 8、驅逐艦 30、潛艦 4、其他艦艇 73 艘，飛機 390 架',
  ['attacker.commanders', 'defender.commanders', 'defender.forcesEstimate']);

// 這篇澳洲戰爭紀念館文章從 12 月 8 日登陸寫到 2 月 15 日新加坡投降，起訖日都以它為主要來源（補輔助來源第二批，2026-12-05）。
const AWM_MALAYA = { ...AWM_SINGAPORE, claims: ['startDate', 'endDate'] };
const WP_MALAYA = wikipedia('Malayan campaign', 1389451535,
  '資訊框日期 8 December 1941 – 15 February 1942。指揮官列英方白思華（Arthur Percival）等、日方山下奉文等。兵力：英方 130,246 人、飛機 253 架、火砲 810 門；'
  + '日方 125,408 人、飛機 799 架、火砲 440 門以上、戰車 265 輛。損失：英方 130,246–138,708 人傷亡，其中約 12 萬人以上被俘或失蹤；日方 9,657–14,768 人傷亡（陣亡 3,507–5,240 人）',
  ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_PHILIPPINES = nhhc('Attacks on the Philippines, Guam, and Wake', '1941/philippines.html',
  '1941 年 12 月 8 日日軍空襲菲律賓的美軍與菲軍基地，作為多處兩棲登陸的前奏', ['startDate']);
const NHHC_BATAAN = nhhc('Bataan and Corregidor', '1942/bataan-corregidor.html',
  '標題期間 December 1941–May 1942；科雷希多 5 月 6 日向日軍投降', []);
// 美國陸軍軍事史中心的戰役簡介（補輔助來源第二批，Ivan 決定結束日改採 5 月 6 日，2026-12-05）。
const CMH_ASIATIC_PACIFIC = {
  title: 'U.S. Army Center of Military History: World War II - Asiatic-Pacific Theater (Brief Summaries of the Named Campaigns)',
  url: 'https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/World-War-II/World-War-II-Asiatic-Pacific-Theater/', ...REVIEWED,
  claimScope: '巴丹守軍 1942 年 4 月 9 日投降；溫萊特 1942 年 5 月 6 日交出科雷希多與菲律賓其他地方的其餘美軍（原文 General Wainwright surrendered the remainder of the American forces on Corregidor and elsewhere in the Philippines on 6 May 1942）。'
    + '頁首的戰役期間（Philippine Islands 7 December 1941 – 10 May 1942）是陸軍參戰紀錄用的期間，不採用',
  claims: ['endDate'],
};
const WP_PHILIPPINES = wikipedia('Philippines campaign (1941–1942)', 1389451584,
  '資訊框日期 8 December 1941 – 8 May 1942（本模組結束日改採 CMH 的 5 月 6 日）。指揮官列日方本間雅晴（Masaharu Homma）等、美方麥克阿瑟（Douglas MacArthur）、溫萊特（Jonathan Wainwright）等。'
  + '兵力：日方 129,435 人、戰車 90 輛、飛機 541 架；美菲 151,000 人、戰車 108 輛、飛機 277 架。'
  + '損失：日方資料 11,225 人（陣亡 4,130、失蹤 287、受傷 6,808），美方估計 17,000–19,000 人；美菲陣亡 25,000 人、受傷 21,000 人、被俘 100,000 人',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_WAKE = nhhc('The Forsaken Defenders of Wake Island', '1941/philippines/defenders-of-wake.html',
  '12 月 8 日（威克島當地日期）日機空襲；12 月 11 日梶岡定道少將指揮的攻略部隊以約 450 名特別陸戰隊進攻失敗，日方陣亡 200 人以上、驅逐艦 2 艘沉沒；'
  + '12 月 23 日日軍登陸 1,500 人，坎寧安中校下令投降。守軍：陸戰隊第 1 防禦營官兵 449 人（德弗羅少校指揮）與 VMF-211 戰鬥機中隊、海軍 68 人、陸軍 5 人，另有平民 1,216 人（泛美航空 70 人、承包商員工 1,146 人）。'
  + '損失：陸戰隊 49 人陣亡、32 人受傷，海軍 3 人陣亡、5 人受傷，陸軍無損失，平民 70 人死亡、20 人受傷；受傷合計 37 人和維基百科資訊框的 49 人不同，美方損失欄只供核對（Ivan 決定維持資訊框數字、簡介並列，2026-12-11）',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate']);
const WP_WAKE = wikipedia('Battle of Wake Island', 1389451713,
  '資訊框損失：美方 52 人陣亡、49 人受傷、2 人失蹤、433 人被俘；平民 70 人死亡、1,104 人被拘留。日方第二次登陸約 600 人傷亡',
  ['attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const WP_SINGAPORE = wikipedia('Battle of Singapore', 1388020015,
  '資訊框（條目現名 Fall of Singapore）日期 8–15 February 1942。兵力：英方 85,000 人、火砲 300 門；日方 36,000 人、火砲 440 門。'
  + '損失：英方約 5,000 人死傷、約 80,000 人被俘；日方陣亡 1,713–1,714 人、受傷 2,772–3,378 人',
  ['attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const WP_DEI = wikipedia('Dutch East Indies campaign', 1389451926,
  '資訊框日期 January 11 – March 9, 1942。指揮官列今村均（Hitoshi Imamura）、多爾曼（Karel Doorman）等。'
  + '兵力：盟軍 148,000 人（當地部隊 100,000、荷蘭正規軍 40,000、英美正規軍 8,000）、軍艦 33 艘、潛艦 41 艘、飛機 234 架；日方 107,800 人、軍艦 52 艘、潛艦 18 艘、飛機 609 架。'
  + '損失：盟軍 2,384 人陣亡、100,000 人以上被俘、艦艇 24 艘沉沒；日方 671 人陣亡。本模組找不到可線上閱讀的荷蘭官方戰史，起日另見 NHHC 的 ONI 戰鬥敘述',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
// 美國海軍情報局（ONI）戰時編寫的戰鬥敘述，NHHC 線上閱覽室全文轉載（補輔助來源第二批，2026-12-05）。
const NHHC_JAVA_SEA_CAMPAIGN = {
  title: 'Naval History and Heritage Command: Java Sea Campaign (ONI Combat Narrative)',
  url: 'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/j/java-sea-campaign.html', ...REVIEWED,
  claimScope: '日軍從達沃與和樂島出發，1 月 11 日攻佔婆羅洲的打拉根與西里伯斯的萬鴉老（原文 had taken Tarakan (Borneo) and Menado (Celebes) on January 11th）。頁面沒有寫荷屬東印度投降的日期',
  claims: ['startDate'],
};

const NHHC_JAVA = nhhc('Battles of Java Sea and Sunda Strait', '1942/java-sunda.html',
  '爪哇海海戰期間 27–28 February 1942：盟軍（ABDA）打擊部隊殘部攔截進犯爪哇的日軍船團，因缺乏空中掩護與通訊困難而失敗', ['startDate', 'endDate']);
const WP_JAVA = wikipedia('Battle of the Java Sea', 1389195787,
  '資訊框日期 27 February 1942（本模組採 NHHC 的 27–28 日）。指揮官：盟軍多爾曼（戰死）、日方高木武雄。兵力：盟軍重巡洋艦 2、輕巡洋艦 3、驅逐艦 9 艘；'
  + '日方重巡洋艦 2、輕巡洋艦 2、驅逐艦 14 艘、運輸船 10 艘。損失：盟軍 2,300 人陣亡、輕巡洋艦 2 艘、驅逐艦 3 艘沉沒；日方 36 人陣亡、驅逐艦 3 艘受損',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_CORAL = nhhc('Battle of the Coral Sea', '1942/battle-of-coral-sea.html',
  '標題期間 29 April–8 May 1942：4 月 29 日至 5 月 4 日日軍攻佔圖拉吉，5 月 7 日起雙方航艦互相空襲。日方擊沉列星頓號航艦、辛斯號驅逐艦、尼奧肖號油輪並重創約克鎮號；'
  + '日方損失輕航艦祥鳳號，翔鶴號重創。日方戰術勝利，但莫士比港仍在盟軍手中',
  ['startDate', 'endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_CORAL = wikipedia('Battle of the Coral Sea', 1389460980,
  '資訊框日期 4–8 May 1942（本模組採 NHHC 的 4 月 29 日起）。指揮官列美方弗萊徹（Frank Jack Fletcher）、克雷斯（John Gregory Crace）等，日方井上成美、高木武雄等。'
  + '兵力：美澳艦隊航艦 2、巡洋艦 8、驅逐艦 14 艘，艦載機 128 架；日方艦隊航艦 2、輕航艦 1、巡洋艦 9、驅逐艦 15 艘、運輸船 12 艘，艦載機 139 架。'
  + '損失：美方 715 人陣亡、飛機 69 架；日方 966 人陣亡、飛機 69–97 架',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

// 階段 2 第 2 批（中途島、所羅門與新幾內亞，2026-12-05 查閱）。
// 澳洲退伍軍人事務部 Anzac Portal 是澳洲政府的官方網站，列為主要來源。
const DVA = 'https://anzacportal.dva.gov.au/wars-and-missions/ww2/where/swpa/png/';
const dva = (title, path, claimScope, claims) => ({ title: `Anzac Portal (Australian Department of Veterans' Affairs): ${title}`, url: DVA + path, ...REVIEWED, claimScope, claims });

const NHHC_GUADALCANAL = nhhc('The Solomons Campaign: Guadalcanal', '1942/guadalcanal.html',
  '標題期間 August 1942–February 1943：1942 年 8 月 7 日至 8 日陸戰隊第 1 師登陸瓜達康納爾島與圖拉吉，是美國海軍在太平洋的第一次兩棲攻勢，隨後演變成長達六個月的拉鋸戰。'
  + '頁首照片說明范德格里夫特少將為陸戰隊第 1 師師長', ['startDate', 'attacker.commanders']);
const NHHC_GUADALCANAL_END = nhhc('Japanese Withdrawal, February 1943', '1942/guadalcanal/japanese-withdrawal.html',
  '日軍撤離行動（ケ號作戰）1943 年 1 月下旬開始，最後一批日軍在 2 月 7 日夜間由驅逐艦部隊撤出。整個戰役美軍約 7,100 人死亡、近 8,000 人受傷；日軍至少 19,200 人死亡，受傷人數不明。'
  + '連同中途島海戰，瓜島的勝利可能是太平洋戰爭的轉捩點，日本自此轉入守勢',
  ['endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_GUADALCANAL = wikipedia('Guadalcanal campaign', 1389485151,
  '資訊框日期 7 August 1942 – 9 February 1943（本模組採 NHHC：最後一批日軍 2 月 7 日夜間撤出）。指揮官列美方尼米茲、戈姆利、海爾賽、特納、弗萊徹、范德格里夫特、帕奇等，日方山本五十六、今村均、百武晴吉等。'
  + '兵力（地面部隊）：盟軍 60,000 人以上，日方 36,200 人。損失：盟軍 7,100 人陣亡、7,789 人以上受傷、4 人被俘，艦艇 29 艘、飛機 615 架；'
  + '日方 19,200 人死亡（其中 8,500 人戰死）、1,000 人被俘，艦艇 38 艘、飛機 683 架，10,652 人撤出',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const DVA_KOKODA = dva('Australians in the Kokoda Track Campaign 21 July to 16 November 1942', 'kokoda-1942',
  '頁面標題的期間 21 July to 16 November 1942。日軍橫山與助大佐的先遣部隊 1942 年 7 月 21 日在戈納以東的巴沙布亞登陸，7 月 23 日在阿瓦拉發生戰役的第一次交戰；日軍南海支隊由堀井富太郎指揮，上級為第 17 軍司令官百武晴吉。'
  + '澳方由第 7 師師長艾倫少將兼任馬魯布拉部隊指揮官，之後由瓦西接任；麥克阿瑟與布雷米曾施壓要求加速推進。澳軍 11 月 2 日收復科科達，11 月 10 日在奧伊維—戈拉里獲勝，日軍放棄攻取莫士比港，退守布納—戈納',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders']);
const AWM_KOKODA = {
  title: 'Australian War Memorial: Kokoda (encyclopedia)',
  url: 'https://www.awm.gov.au/articles/encyclopedia/kokoda', ...REVIEWED,
  claimScope: '科科達可說是澳洲在第二次世界大戰最重要的戰役：在巴布亞七個月的戰鬥中死亡的澳洲人比其他戰役都多，日軍也在這裡最接近澳洲',
  claims: [],
};
const WP_KOKODA = wikipedia('Kokoda Track campaign', 1388151442,
  '資訊框日期 21 July – 16 November 1942。指揮官列盟軍麥克阿瑟、莫里斯、布雷米、羅威爾、赫林、艾倫、瓦西，日方百武晴吉、堀井富太郎。兵力：盟軍 30,000 人，日方 13,500 人。'
  + '損失：盟軍 625 人陣亡、1,055 人受傷、4,000 人以上患病；日方約 2,050 人，含患病約 4,500 人',
  ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const DVA_BISMARCK = dva('Battle of Bismarck Sea 1943', 'bismarck-sea-1943',
  '1943 年 2 月 28 日午夜日軍船團 8 艘運輸船自拉包爾出發，載第 51 師團約 7,000 人與約 400 名海軍陸戰隊，由木村昌福少將指揮的 8 艘驅逐艦護航，另有約 100 架戰鬥機掩護。'
  + '肯尼將軍指揮的盟軍航空部隊有戰鬥機 154 架、輕轟炸機 34 架、中型轟炸機 41 架、重轟炸機 39 架。3 月 2 日至 4 日盟軍擊沉運輸船 8 艘、驅逐艦 4 艘，另 4 艘重創，擊落零戰約 50 至 60 架；'
  + '日方約 2,890 人陣亡或溺斃，約 3,800 人獲救。盟軍約 13 名機組員陣亡、飛機 6 架損失。戰後盟軍飛機奉命搜索海面消滅日軍救生艇與木筏上的倖存者',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_BISMARCK = wikipedia('Battle of the Bismarck Sea', 1382437639,
  '資訊框日期 2–4 March 1943，地點萊城附近的俾斯麥海。兵力：盟軍重轟炸機 39、中型轟炸機 41、輕轟炸機 34、戰鬥機 54 架（和 Anzac Portal 的 154 架不同，本模組採 Anzac Portal），魚雷艇 10 艘。'
  + '損失：日方運輸船 8 艘、驅逐艦 4 艘沉沒，戰鬥機 15 架（和 Anzac Portal 的約 50 至 60 架不同，兩說並列），2,890 人以上死亡；盟軍轟炸機 2 架、戰鬥機 4 架，13 人陣亡',
  ['defender.casualtiesEstimate']);

// 階段 2 第 3 批（跳島推進，2026-12-05 查閱）。NHHC 的 H-Gram 是 NHHC 主任撰寫的官方史稿，列為主要來源。
const HGRAM = 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/';
const hgram = (title, path, claimScope, claims) => ({ title: `Naval History and Heritage Command: ${title}`, url: HGRAM + path, ...REVIEWED, claimScope, claims });

const NHHC_TARAWA = nhhc('Tarawa: Breaking into the Gilberts', '1943/tarawa.html',
  '陸戰隊第 2 師 11 月 20 日在貝提歐島北岸（潟湖側）登陸，潮水使後續登陸艇擱淺在礁盤外；23 日島上有組織的抵抗結束，環礁其他島嶼 28 日肅清。'
  + '戰鬥中陸戰隊 1,009 人陣亡、2,101 人受傷；護航航艦利斯康灣號遭日軍潛艦擊沉，646 人死亡。日軍守備部隊 4,690 人死亡，17 名士兵與 129 名勞工被俘',
  ['startDate', 'endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_TARAWA_LANDINGS = nhhc('Tarawa Landings and Combat Operations, 20–23 November 1943', '1943/tarawa/tarawa-landings.html',
  '照片說明：第 5 兩棲部隊地面部隊指揮官霍蘭·史密斯少將與陸戰隊第 2 師師長朱利安·史密斯少將視察貝提歐島', ['attacker.commanders']);
// 日方兵力各來源不一：維持維基百科資訊框，簡介並列 H-Gram 的總數（Ivan 決定，2026-12-11）。
const HGRAM_GALVANIC = hgram('H-Gram 025-1, Operation Galvanic—Tarawa and Makin (Samuel J. Cox)', 'h-gram-025/h-025-1.html',
  '塔拉瓦環礁由超過 4,500 名日軍防守，主要在有機場的貝提歐島，由柴崎惠次少將指揮（原文 defended by over 4,500 Japanese troops）。未分守軍與勞工，也沒有戰車數，只供核對日方兵力',
  []);
const WP_TARAWA = wikipedia('Battle of Tarawa', 1388964706,
  '資訊框日期 20–23 November 1943。指揮官列美方史普魯恩斯、特納、霍蘭·史密斯、朱利安·史密斯等，日方柴崎惠次（戰死）。'
  + '兵力：美方 35,000 人（陸戰隊 18,000 人）；日方守軍 2,636 人與建設勞工 2,200 人（朝鮮人 1,200、日本人 1,000）、戰車 14 輛。損失：美國海軍 687 人死亡',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);

const HGRAM_KWAJALEIN = hgram('H-Gram 026-1, Operation Flintlock—The Invasion of Kwajalein, 31 January 1944 (Samuel J. Cox)', 'h-gram-026/h-026-1.html',
  '1944 年 1 月 31 日北部攻擊部隊開始讓陸戰隊第 4 師（哈利·施密特少將）登陸羅伊—那慕爾，2 月 2 日羅伊—那慕爾肅清；南部陸軍第 7 步兵師 2 月 1 日登陸瓜加林島，激戰持續到 2 月 6 日。'
  + '兩棲部隊由特納指揮。整個作戰美軍 372 人陣亡（羅伊—那慕爾 195、南部 177）；羅伊—那慕爾的日軍守軍 3,563 人只有 91 人被俘，南部守軍 5,112 人只有 174 人被俘',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.casualtiesEstimate', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const WP_KWAJALEIN = wikipedia('Battle of Kwajalein', 1389575431,
  '資訊框日期 31 January – 3 February 1944（本模組採 NHHC：瓜加林島的戰鬥持續到 2 月 6 日）。指揮官列美方特納、霍蘭·史密斯、哈利·施密特、科利特等，日方秋山門造（戰死）等。'
  + '兵力：美方 46,670 人；日方瓜加林約 5,000、羅伊—那慕爾約 3,000 人。損失：美方瓜加林 142 人陣亡、羅伊—那慕爾 206 人陣亡；日方瓜加林 4,300 人、羅伊—那慕爾 3,500 人陣亡',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.casualtiesEstimate']);

const NHHC_SAIPAN = nhhc('Operation Forager: The Battle of Saipan', '1944/saipan.html',
  '標題期間 15 June–9 July 1944：6 月 15 日陸戰隊第 2、第 4 師登陸，7 月 9 日宣告塞班島肅清。日軍原有約 15,000 人，再增援 13,000 人。'
  + '第 5 兩棲部隊指揮官霍蘭·史密斯中將、第 5 艦隊司令史普魯恩斯、兩棲與攻擊部隊指揮官特納共同決策。美軍傷亡 26,000 人，其中 5,000 人死亡；'
  + '22,000 名日本、沖繩、朝鮮、查莫羅等平民死於屠殺、自殺或交戰。日本的「絕對國防圈」被突破，B-29 可由此轟炸東京。'
  + '註腳引 Heinrichs 與 Gallicchio《Implacable Foes》：塞班島日軍 31,629 人，其中海軍戰鬥人員 6,160 人（補輔助來源第三批，2026-12-05）',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.casualtiesEstimate', 'defender.forcesEstimate']);
const HGRAM_FORAGER = hgram('H-Gram 032-1, Operation Forager and the Battle of Philippine Sea (Samuel J. Cox)', 'h-gram-032/h-032-1.html',
  '南雲忠一被調任以塞班島為基地的中部太平洋方面艦隊司令長官，成為島上最資深的日本軍官；萬歲衝鋒當天，日軍指揮官齋藤中將自殺，南雲中將前一天已自殺（補輔助來源第三批，2026-12-05）',
  ['defender.commanders']);
const WP_SAIPAN = wikipedia('Battle of Saipan', 1385748477,
  '資訊框日期 15 June – 9 July 1944。指揮官列美方尼米茲、史普魯恩斯、特納、霍蘭·史密斯，日方小畑英良、齋藤義次（自殺）、南雲忠一（自殺）。'
  + '兵力：美方攻擊部隊 71,034 人；日方陸軍 25,469、海軍 6,160，共 31,629 人。損失：日方 25,144 人以上死亡（至 8 月 15 日掩埋）、1,810 人被俘；平民死亡 8,000 至 10,000 人',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);

const NHHC_PHILIPPINE_SEA = nhhc('The Battle of the Philippine Sea', '1944/battle-philippine-sea.html',
  '標題期間 19–20 June 1944：美國第 58 特遣艦隊（快速航艦部隊）與日本航艦部隊在塞班島以西數百海里的海域交戰，主要是空戰；20 日晚日本海軍航空兵力與聯合艦隊航艦部隊遭到摧毀',
  ['startDate', 'endDate']);
const NHHC_TURKEY_SHOOT = nhhc('"The Great Marianas Turkey Shoot" (Guy J. Nasuti)', '1944/battle-philippine-sea/turkey-shoot.html',
  '小澤治三郎中將奉命執行「阿號作戰」，9 艘航艦搭載 440 架飛機、兵力 30,000 人；史普魯恩斯麾下由米契爾中將指揮的第 58 特遣艦隊有 15 艘航艦、905 架飛機、近 100,000 人。'
  + '旗艦大鳳號遭潛艦雷擊後爆炸沉沒，1,650 人隨艦喪生；翔鶴號被美國潛艦 Cavalla 號擊沉；20 日傍晚美機攻擊，飛鷹號沉沒、250 人喪生，瑞鶴、隼鷹、千代田重創。'
  + '美方損失 123 架飛機、109 人死亡；戰艦南達科他號被炸，損傷不大（補輔助來源第三批，2026-12-05）',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_PHILIPPINE_SEA = wikipedia('Battle of the Philippine Sea', 1383071459,
  '資訊框日期 19–20 June 1944。損失：美方戰艦 1 艘受損、飛機 123 架、109 人死亡；日方艦隊航艦 2 艘、輕航艦 1 艘、油輪 2 艘沉沒，飛機 550–645 架，估計 2,987 人死亡',
  ['attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_PELELIU = nhhc('Operation Stalemate II: The Battle of Peleliu', '1944/peleliu.html',
  '標題期間 15 September–27 November 1944：陸戰隊第 1 師（師長魯珀特斯少將）9 月 15 日登陸，陸軍第 81 步兵師支援，10 月 20 日接替陸戰隊，11 月 27 日宣告肅清。'
  + '美軍 1,544 人陣亡、6,843 人受傷；日軍近 11,000 人死亡，只有 301 人被俘。日軍改採縱深防禦，以烏穆爾布羅戈山區的坑道陣地拖延並大量殺傷美軍',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_PELELIU = wikipedia('Battle of Peleliu', 1386484018,
  '資訊框日期 15 September – 27 November 1944。指揮官列美方魯珀特斯、蓋格等，日方井上貞衛、中川州男（自殺）等。兵力：美方 47,561 人；日方南帛琉群島 12,393 人，其中貝里琉與恩格塞布斯約 10,900 人',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);

// 階段 2 第 4a 批（收復菲律賓與日本外圍，2026-12-05 查閱）。
const NHHC_LEYTE_GULF = nhhc('The Battle of Leyte Gulf', '1944/battle-of-leyte-gulf.html',
  '標題期間 23–26 October 1944：日本海軍發動「捷號作戰」，北方部隊（航艦主力）把海爾賽的第 3 艦隊誘離雷伊泰灣；南方部隊在蘇里高海峽被金凱德第 7 艦隊的砲擊與火力支援群擊潰；'
  + '中央部隊（第一游擊部隊）23 日在巴拉望水道遭潛艦攻擊、24 日在錫布延海遭空襲，25 日穿過聖貝納迪諾海峽，在薩馬島外海只遇上第 7 艦隊的護航航艦群，最後撤退。26 日捷號作戰被擊退，日本海軍的戰略威脅就此消失',
  ['startDate', 'endDate', 'defender.commanders']);
const NHHC_LEYTE_GULF_WALDMAN = nhhc('"Calmness, Courage, and Efficiency": Remembering the Battle of Leyte Gulf (Martin Waldman)', '1944/battle-of-leyte-gulf/calmness-courage-and-efficiency.html',
  '雷伊泰灣海戰（23–26 October 1944）是史上最大的海戰之一，雙方近 200,000 人、282 艘艦艇，在 100,000 平方英里海域分四場交戰。'
  + '日方：航艦主力由小澤治三郎中將率領，第一游擊部隊（中央部隊）由栗田健男中將率領，西村祥治中將率分遣隊經蘇里高海峽，志摩清英中將的第二游擊部隊隨後跟進。'
  + '10 月 20 日金凱德、麥克阿瑟與第 7 艦隊進入雷伊泰灣，開始登陸雷伊泰島。武藏號 24 日中彈 20 至 30 枚後沉沒，1,100 人隨艦喪生；蘇里高海峽一戰扶桑、山城兩艘戰艦共 3,500 人沉沒',
  ['attacker.commanders']);
const WP_LEYTE_GULF = wikipedia('Battle of Leyte Gulf', 1389548294,
  '資訊框日期 23–26 October 1944。兵力：盟軍約 300 艘艦艇（艦隊航艦 8、輕航艦 9、護航航艦 18、戰艦 12）、飛機約 1,500 架；日方約 70 艘艦艇（艦隊航艦 1、輕航艦 3、戰艦 7 等）、飛機 300 架以上（含岸基）。'
  + '損失：盟軍約 3,000 人死亡，11 艘艦艇沉沒（輕航艦 1、護航航艦 2 等），飛機 255 架；日方約 12,000 人死亡，26 艘艦艇沉沒（艦隊航艦 1、輕航艦 3、戰艦 3、重巡洋艦 6、輕巡洋艦 4、驅逐艦 9），飛機約 300 架',
  ['attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_LEYTE_LANDING = { ...NHHC_LEYTE_GULF_WALDMAN, claims: ['startDate'] };
const HGRAM_LEYTE = hgram('H-Gram 040-2, Leyte, Ormoc Bay, and Mindoro (Samuel J. Cox)', 'h-gram-040/h-040-2.html',
  '雷伊泰灣海戰後島上的戰鬥仍未結束，確保雷伊泰花了兩個月（1944 年 10 月至 12 月）；這段期間被神風特攻擊中、擊沉與受損的美國艦艇比雷伊泰灣海戰本身還多。'
  + '日軍在菲律賓的陸軍司令官山下奉文，被東京的大本營推翻原判斷，下令增援雷伊泰，海軍以驅逐艦把部隊從呂宋運到雷伊泰西岸的奧爾莫克灣',
  ['defender.commanders']);
const WP_LEYTE = wikipedia('Battle of Leyte', 1381229724,
  '資訊框日期 17 October – 26 December 1944（第 6 軍團負責的初期階段；第 8 軍團的掃蕩持續到 1945 年 3 月）。17 日是外圍小島的先期登陸，本模組起日採雷伊泰島本島登陸的 10 月 20 日。'
  + '指揮官列美方麥克阿瑟、克呂格等，日方寺內壽一、山下奉文、鈴木宗作等。兵力：美方第 6 軍團約 200,000 人、空中與海上部隊約 120,000 人；日方 70,100 人（含增援）。'
  + '損失：美方 3,504 人陣亡、11,991 人受傷、183 人失蹤；日方 65,000 人死亡、714–828 人被俘',
  ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

// 結束日各來源不一：維持維基百科的 12 月 26 日，簡介並列 NHHC 的 12 月 20 日（Ivan 決定，2026-12-05）。
const NHHC_COMMUNIQUES_LEYTE = {
  title: 'Naval History and Heritage Command: Navy Department Communiques 301 to 600',
  url: 'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/n/navy-depart-communiques-301-600.html', ...REVIEWED,
  claimScope: '年表 1944 年 12 月 20 日條：麥克阿瑟在雷伊泰的司令部宣布島上有組織的抵抗已經結束（原文 20 December Organized resistance on Leyte has ended）。只供核對結束日',
  claims: [],
};
const CMH_LEYTE = {
  title: 'U.S. Army Center of Military History: Leyte: The Return to the Philippines (M. Hamlin Cannon, CMH Pub 5-9) 出版目錄頁',
  url: 'https://history.army.mil/Publications/Publications-Catalog/Leyte/', ...REVIEWED,
  claimScope: '目錄簡介：美軍登陸雷伊泰並成功結束這場戰役，使日本本土與其南方帝國之間被切斷。只用於戰役意義，未讀全書',
  claims: [],
};
const HGRAM_LINGAYEN = hgram('H-Gram 040-3, The Invasion of Luzon—Battle of Lingayen Gulf, January 1945 (Samuel J. Cox)', 'h-gram-040/h-040-3.html',
  '呂宋登陸在 1945 年 1 月 9 日照預定進行，第 6 軍團首日 68,000 人在仁牙因灣南端上岸，數日內超過 200,000 人，全部由麥克阿瑟統一指揮；第 6 軍團司令克呂格。'
  + '日軍指揮官山下奉文決定不在灘頭防守，退到內陸山區作戰，所以登陸幾乎沒有遭遇抵抗。收復菲律賓最後讓美國陸軍超過 16,000 人死亡或失蹤（指整個菲律賓，不只呂宋）',
  ['startDate', 'attacker.commanders', 'defender.commanders']);
const WP_LUZON = wikipedia('Battle of Luzon', 1389548318,
  '資訊框日期 January 9 – August 15, 1945。指揮官列美方麥克阿瑟、克呂格、艾克爾柏格等，日方山下奉文、武藤章、橫山靜雄等。'
  + '兵力：美方第 6 軍團 1945 年 2 月 12 日在編 232,925 人；日方依美國陸軍官方戰史 275,685 人（含 23,500 名平民）。'
  + '損失：美國陸軍 8,436 人陣亡與失蹤、32,129 人受傷；日方依美方估計 192,561 人死亡、9,656 人被俘',
  ['endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);

const NHHC_IWO_JIMA = nhhc('Battle of Iwo Jima', '1945/battle-of-iwo-jima.html',
  '標題期間 19 February–26 March 1945（分離行動）：第 5 艦隊（史普魯恩斯上將）負責運輸、砲火與空中支援，遠征部隊（第 56 特遣部隊）由霍蘭·史密斯將軍指揮，主力是哈利·施密特少將的第 5 兩棲軍（陸戰隊第 3、4、5 師）。'
  + '約 60,000 名美軍對約 21,000 名日軍。日軍指揮官栗林忠道記取貝里琉的教訓，以坑道與碉堡逐步消耗美軍，3 月 23 日在指揮所自殺。3 月 14 日宣布佔領，26 日宣告「安全」。'
  + '美軍 6,871 人陣亡、19,217 人受傷；日軍約 21,000 名守軍中只有 216 人被俘',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_IWO_JIMA = wikipedia('Battle of Iwo Jima', 1389485248,
  '資訊框日期 19 February – 26 March 1945。兵力：美方 110,000 人（各軍種）、艦艇 500 艘以上；日方 20,933 人（陸軍 13,586、海軍 7,347）。'
  + '損失：美方主要戰鬥階段 6,821 人死亡、19,217 人受傷；日方 17,845–18,375 人陣亡或失蹤、216 人被俘（和 NHHC 的美軍陣亡數略有不同，本模組採 NHHC）',
  []);

const NHHC_OKINAWA = nhhc('Battle of Okinawa', '1945/battle-of-okinawa.html',
  '標題期間 1 April–22 June 1945：第 5 艦隊司令史普魯恩斯與米契爾的第 58 特遣艦隊前往琉球，1,600 艘以上艦艇與 350,000 名海軍人員組成二戰最大的兩棲攻擊部隊，4 月 1 日美軍地面部隊登陸。'
  + '美軍傷亡 49,151 人，其中 12,520 人陣亡或失蹤',
  ['startDate', 'endDate', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate']);
const NHHC_OKINAWA_OVERVIEW = nhhc('Battle of Okinawa: Historic Overview & Importance (Richard Hulver, Martin R. Waldman)', '1945/battle-of-okinawa/okinawa-historic-overview-importance.html',
  '巴克納中將的第 10 軍團（陸軍第 7、96 師與陸戰隊第 1、6 師）4 月 1 日在沖繩西岸登陸，未遇抵抗；之後在首里防線傷亡慘重。'
  + '大和號率輕巡洋艦矢矧與 8 艘驅逐艦 6 日出擊，7 日遭米契爾的艦載機攻擊沉沒。海軍因神風特攻有近 5,000 人死亡、同數受傷，36 艘艦艇沉沒、350 艘以上受損，是海軍在二戰中代價最高的一戰',
  ['attacker.commanders', 'attacker.casualtiesEstimate']);
// 日方兵力與損失各來源不一：維持維基百科資訊框，簡介並列 H-Gram 的數字（Ivan 決定，2026-12-11）。
const HGRAM_OKINAWA_BACKGROUND = hgram('H-Gram 044-1, Background to Okinawa (Samuel J. Cox)', 'h-gram-044/h-044-1.html',
  '沖繩約有 77,000 名日軍，另有 20,000 名被徵用的沖繩人，全部由牛島滿中將指揮（原文 about 77,000 troops on Okinawa, and another 20,000 native Okinawans pressed into service）。只供核對日方兵力',
  []);
const HGRAM_OKINAWA_VICTORY = hgram('H-Gram 049-1, Victory at Okinawa (Samuel J. Cox)', 'h-gram-049/h-049-1.html',
  '沖繩日軍指揮官牛島滿中將 1945 年 6 月 19 日發出訣別電，6 月 22 日與參謀長自殺。頁面另記多達 110,000 名日軍與沖繩輔助人員戰死、最後只有 106 名日軍與 238 名沖繩輔助人員投降、多達 150,000 名沖繩平民死亡，和本戰役現有的日方損失不同，只供核對（補輔助來源第三批，2026-12-05；Ivan 決定維持資訊框數字、簡介並列，2026-12-11）',
  ['defender.commanders']);
const WP_OKINAWA = wikipedia('Battle of Okinawa', 1389461024,
  '資訊框日期 1 April – 22 June 1945。指揮官列美方尼米茲、巴克納（陣亡）、史普魯恩斯、米契爾等，日方第 32 軍牛島滿（自殺）、長勇、八原博通等。兵力：美方第 10 軍團約 541,000 人（戰鬥部隊約 183,000 人，增至約 250,000 人）；'
  + '日方約 76,000 名以上士兵與約 40,000 名以上沖繩徵召人員與防衛隊。損失：日方 94,136 名軍人死亡（各種原因），7,401 人被俘（至 6 月 30 日）；平民 40,000–150,000 人死亡',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);

// 待辦 3-19：荷屬東印度、呂宋島的歷史意義（2026-12-05 以內建瀏覽器查閱；直接抓取被 CMH 以 403 拒絕）。
const HGRAM_ABDA = hgram('H-Gram 003-2, Japanese Offensive and Navy Response (Samuel J. Cox)', 'h-gram-003/h-003-2.html',
  'ABDA（美英荷澳）聯合司令部的短暫混亂，連同最後的爪哇海海戰失敗（1942 年 2 月），是聯軍作戰中一切可能出錯、以及從未共同訓練的聯軍可能遭遇災難的教科書案例'
  + '（原文 a textbook case of everything that can go wrong in coalition warfare）。ABDA 司令部是盟軍為防守新加坡與荷屬東印度而設。只用於戰役意義',
  []);
// CMH 只提供 PDF（在瀏覽器開啟會觸發下載），目錄頁只有內容範圍；結論章的文字取自 HyperWar（ibiblio）的 HTML 轉載，非官方網站，列為輔助來源。
const CMH_TRIUMPH = {
  title: 'U.S. Army Center of Military History: Triumph in the Philippines (Robert Ross Smith, CMH Pub 5-10) 出版目錄頁',
  url: 'https://history.army.mil/Publications/Publications-Catalog/Triumph-in-the-Philippines/', ...REVIEWED,
  claimScope: '目錄簡介：收復菲律賓群島（雷伊泰除外）的經過，詳述第 6、第 8 軍團在呂宋的作戰與第 8 軍團收復菲律賓南部。目錄頁沒有評價，只用來確認書目；戰役意義的文字見 HyperWar 轉載',
  claims: [],
};
const HYPERWAR_TRIUMPH = {
  title: 'HyperWar (ibiblio): Triumph in the Philippines, Part Eight: Conclusion（CMH Pub 5-10 的 HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Triumph/USA-P-Triumph-33.html', ...REVIEWED, auxiliary: true, accessedAt: '2026-12-05',
  claimScope: '結論章：菲律賓最主要的戰略目標是呂宋的中部平原與馬尼拉灣一帶，在戰爭結束前五個半月的 3 月初就已確保；'
    + '4 月底美軍已握有進攻日本本土所需的幾乎全部基地。轉載網站不是官方，列為輔助來源。只用於戰役意義',
  claims: [],
};

// 第二批 2a：新幾內亞北岸（太平洋規劃 v13 第十三節，2026-12-11 以內建瀏覽器查閱）。
const REVIEWED_1211 = { externalReviewed: true, reviewedAt: '2026-12-11' };
const wikipedia1211 = (article, oldid, claimScope, claims) => ({ ...wikipedia(article, oldid, claimScope, claims), ...REVIEWED_1211, accessedAt: '2026-12-11' });
const jaWikipedia1211 = (article, oldid, claimScope) => ({
  title: `Wikipedia (日本語): ${article}`,
  url: `https://ja.wikipedia.org/w/index.php?title=${encodeURIComponent(article)}&oldid=${oldid}`, ...REVIEWED_1211, auxiliary: true, accessedAt: '2026-12-11',
  claimScope, claims: [],
});
const CMH_PAPUA = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1211,
  claimScope: 'Papua 一段：11 月中旬日軍被逐回北岸的布納、戈納、薩納南達，獲拉包爾增援後固守灘頭；盟軍投入兩個澳洲師、一個美國陸軍師與另一個美國陸軍團，'
    + '戈納 12 月 9 日、布納 1943 年 1 月 2 日、薩納南達 1 月 23 日失守；以空運補給地面部隊是本戰役的突出成就。頁首的 Papua 期間（23 July 1942 – 23 January 1943）是陸軍參戰紀錄期間',
  claims: ['endDate'],
};
const DVA_BEACHHEADS = { ...dva('Australians at the Battle of the Beachheads 1942 to 1943', 'beachheads-1942-1943',
  '布納、戈納、薩納南達之戰又稱灘頭陣地之戰，從 1942 年 11 月中旬打到 1943 年 1 月最後一週。澳軍 11 月 22 日開始進攻戈納，12 月 8 日再攻，次日日軍據點幾無生還者；美軍 12 月 14 日進入布納村，1943 年 1 月 2 日盟軍攻佔布納一帶；'
  + '薩納南達村 1 月 18 日落入澳軍手中，最後的抵抗在 1 月 21 日瓦解。約 9,500 名日軍死亡，6,400 名以上盟軍陣亡或受傷，其中澳洲約 3,400 人。勝利結束日本在巴布亞的作戰，也結束日本攻取莫士比港的企圖，盟軍得以在新幾內亞轉守為攻',
  ['attacker.casualtiesEstimate', 'defender.casualtiesEstimate']), ...REVIEWED_1211 };
const WP_BUNA_GONA = wikipedia1211('Battle of Buna–Gona', 1377091130,
  '資訊框日期 16 November 1942 – 22 January 1943（本模組結束日採 CMH 的 1 月 23 日）。指揮官列盟軍赫林（Edmund Herring）、瓦西（George Vasey）、哈丁（Edwin F. Harding）、艾克爾柏格（Robert L. Eichelberger），'
  + '日方橫山與助（Yosuke Yokoyama）、安田義達、12 月 6 日起 Tsuyuo Yamagata（漢字未核對）。兵力：盟軍總計 20,000 人以上；日方最初 5,500–6,500 人，總計 11,000–12,000 人。'
  + '損失：盟軍 1,991 人陣亡、12,300 人以上受傷或患病；日方 7,000 人死亡（戰死 4,000 人，其餘死於疾病）、1,200 名傷患後送、250 人以上被俘',
  ['startDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_YASUDA = jaWikipedia1211('安田義達', 111664012, '開戰時任橫須賀鎮守府第五特別陸戰隊司令，之後守備新幾內亞東部的布納；1943 年 1 月 2 日戰死，追晉海軍中將。只供核對日方指揮官的職務');

const CMH_NEW_GUINEA = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1211,
  claimScope: 'Approach to the Philippines 一段：麥克阿瑟越過韋瓦克、漢薩灣的日軍集結，4 月 22 日陸軍在塔納梅拉灣、艾塔佩、洪堡灣登陸，四天內奪下三處灘頭的機場，在荷屬新幾內亞的荷蘭迪亞建立大型基地，進度比預定提前兩個月；'
    + '5 月 27 日另一支兩棲部隊登陸比亞克島，日軍拚死固守，第 6 軍團司令克呂格到 1944 年 8 月 20 日才宣布作戰結束；日本為增援比亞克，把卡羅林與馬里亞納約一半的岸基飛機調到新幾內亞西部，隨即得知美軍艦隊出現在馬里亞納。'
    + '第 8 軍團 1944 年 9 月 7 日在荷蘭迪亞由艾克爾柏格接掌',
  claims: [],
};
const CMH_HOLLANDIA = { ...CMH_NEW_GUINEA, claims: ['startDate'] };
const CMH_BIAK = { ...CMH_NEW_GUINEA, claims: ['startDate', 'endDate', 'attacker.commanders'] };
const WP_HOLLANDIA = wikipedia1211('Battle of Hollandia', 1379710086,
  '資訊框日期 22 April – 6 June 1944，地點荷屬新幾內亞荷蘭迪亞。指揮官列美方麥克阿瑟、艾克爾柏格、巴比（Daniel Barbey），日方 Fusatarō Teshima（漢字未核對）、稻田正純（Masazumi Inada）。'
  + '兵力：美方約 30,000 人，日方 11,000 人。損失：美方 152 人陣亡、1,057 人受傷；日方 3,300 人陣亡、300 人被俘',
  ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_INADA = jaWikipedia1211('稲田正純', 110850029, '1944 年 4 月任第 6 飛行師團長心得（代理），駐荷蘭迪亞時遭美軍奇襲登陸，師團向西約 230 公里撤到薩爾米；同年 8 月停職。只供核對日方指揮官的職務');
const WP_BIAK = wikipedia1211('Battle of Biak', 1385686289,
  '資訊框日期 27 May – 17 August 1944（本模組結束日採 CMH 的 8 月 20 日）。指揮官列美方富勒（Horace H. Fuller）、艾克爾柏格、費克特勒（William Fechteler）、肯尼（George C. Kenney），日方葛目直幸、千田貞敏（皆死於此役）。'
  + '兵力：美方地面步兵 12,000 人、火砲 29 門、戰車 12 輛，海上第 77.2 任務群，空中第 5、第 13 航空軍；日方地面 11,400 人與輕戰車一個中隊，海上戰艦 1、巡洋艦 4、驅逐艦 8，飛機最初 18 架、增至 166 架。'
  + '損失：美方地面 438 人陣亡、2,361 人受傷、7,234 人非戰鬥減員，海軍 22 人陣亡、14 人失蹤、68 人受傷；日方約 4,700 人陣亡、約 200 人被俘，受傷人數不明',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_KUZUME = jaWikipedia1211('葛目直幸', 111510867, '1941 年 7 月任步兵第 222 聯隊長；參加比亞克島之戰，激戰一個多月後於 1944 年 7 月放棄繼續作戰自決，追晉陸軍中將。只供核對日方指揮官的職務');
const JAWP_SENDA = jaWikipedia1211('千田貞敏', 111511894, '1944 年 5 月 1 日任第 28 根據地隊司令官，在比亞克島迎擊美軍，壕內交戰一個多月後戰死，追晉海軍中將。只供核對日方指揮官的職務');

// 第二批 2b：瓜達康納爾島周邊海戰（太平洋規劃 v14 第十三節，2026-12-12 以內建瀏覽器查閱）。
const REVIEWED_1212 = { externalReviewed: true, reviewedAt: '2026-12-12' };
const wikipedia1212 = (article, oldid, claimScope, claims) => ({ ...wikipedia(article, oldid, claimScope, claims), ...REVIEWED_1212, accessedAt: '2026-12-12' });
const jaWikipedia1212 = (article, oldid, claimScope) => ({ ...jaWikipedia1211(article, oldid, claimScope), ...REVIEWED_1212, accessedAt: '2026-12-12' });
const nhhc1212 = (title, path, claimScope, claims) => ({ ...nhhc(title, path, claimScope, claims), ...REVIEWED_1212 });

const NHHC_SAVO = nhhc1212('Battle of Savo Island', '1942/guadalcanal/battle-of-savo-island.html',
  '頁名日期 9 August 1942：日本海軍為反擊盟軍在所羅門群島東部的登陸，以巡洋艦 7 艘、驅逐艦 1 艘從新不列顛的拉包爾與新愛爾蘭的卡維恩沿新喬治亞海峽（「狹道」）南下，夜襲掩護登陸部隊的盟軍艦艇。'
  + '盟軍水面部隊措手不及而潰敗，損失澳洲巡洋艦 1 艘、美國巡洋艦 3 艘，1,023 人死亡、709 人受傷；日方只受輕傷。'
  + '這場海戰被視為美國海軍單一艦隊交戰中最慘重的失敗。日方指揮官三川軍一中將若在返航前也擊毀盟軍運輸船，瓜島戰役以至太平洋戰爭的下一階段可能有不同發展',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_SAVO_OOB = nhhc1212('Battle of Savo Island Allied and Japanese Orders of Battle', '1942/guadalcanal/battle-of-savo-island/savo-island-oobs.html',
  '薩沃島海戰（又稱第一次薩沃島海戰）發生於 1942 年 8 月 8–9 日，是瓜島戰役的第一場主要海戰。日方第 8 艦隊巡洋艦 7 艘、驅逐艦 1 艘由三川軍一中將指揮；'
  + '盟軍兩棲艦隊的警戒部隊由英國海軍少將克拉奇利（Victor A. C. Crutchley）指揮，有巡洋艦 8 艘、驅逐艦 15 艘，實際參戰的只有巡洋艦 5 艘、驅逐艦 7 艘。盟軍損失重巡洋艦 4 艘（美國 3 艘沉沒，澳洲 1 艘自沉）',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);
const WP_SAVO = wikipedia1212('Battle of Savo Island', 1390187790,
  '資訊框日期 8–9 August 1942（本模組採 NHHC 戰役頁的 8 月 9 日）。指揮官列日方三川軍一，盟軍特納（Richmond Turner）、克拉奇利（Victor Crutchley）。'
  + '兵力：日方重巡洋艦 5、輕巡洋艦 2、驅逐艦 1；盟軍重巡洋艦 6、輕巡洋艦 2、驅逐艦 15。'
  + '損失：日方 58 人死亡、重巡洋艦 2 艘與輕巡洋艦 1 艘受損；盟軍 1,077 人死亡、重巡洋艦 4 艘沉沒、重巡洋艦 1 艘與驅逐艦 2 艘受損',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_MIKAWA = jaWikipedia1212('三川軍一', 110782806, '1942 年 7 月 14 日親補第 8 艦隊司令長官；英文維基百科條目對應的日文條目「第一次ソロモン海戦」即薩沃島海戰。只供核對日方指揮官的職務');

const NHHC_SANTA_CRUZ = nhhc1212('Battle of Santa Cruz Islands', '1942/guadalcanal/battle-of-santa-cruz-islands.html',
  '頁名日期 26 October 1942：為支援日本陸軍的大規模地面攻勢，日本把航艦與其他大型艦艇部署在所羅門群島南部附近，企圖誘出並決定性擊敗盟軍艦隊。'
  + '日本陸軍進攻瓜島亨德森機場的同時，美日艦艇與飛機 10 月 26 日上午在聖克魯斯群島北方交戰，雙方艦載機互相攻擊後美艦被迫撤出戰區。'
  + '美方損失航艦 1 艘沉沒、另 1 艘重創，驅逐艦 1 艘沉沒、2 艘重創，飛機 81 架；日方損失飛機 99 架，2 艘航艦、重巡洋艦 1 艘、輕巡洋艦 1 艘嚴重受損，也必須撤退。'
  + '日方雖可稱戰術勝利，卻無法補充老練飛行員，有助於盟軍取得較長期的戰略優勢，日本航艦部隊此後也不再大規模參與瓜島戰役',
  ['startDate', 'endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_ONI_SANTA_CRUZ = {
  title: 'Naval History and Heritage Command: Combat Narratives — Solomon Islands Campaign IV–V (Battle of Cape Esperance; Battle of Santa Cruz Islands)',
  url: 'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/s/solomon-islands-campaign-iv-battle-of-cape-esperance.html', ...REVIEWED_1212,
  claimScope: '美國海軍情報局戰鬥紀錄第 V 部分（聖克魯斯群島海戰，26 October 1942）：美方以企業號與新戰艦南達科他號為核心的一群由金凱德少將指揮，以大黃蜂號為核心的一群由默里少將指揮；'
    + '金凱德奉南太平洋區域司令部命令統一指揮兩群，稱 Task Force KING',
  claims: ['defender.commanders'],
};
const WP_SANTA_CRUZ = wikipedia1212('Battle of the Santa Cruz Islands', 1390525942,
  '資訊框日期 25–27 October 1942（本模組採 NHHC 的 10 月 26 日）。指揮官列美方海爾賽、金凱德、默里（George Murray）、梅森（Charles P. Mason），日方近藤信竹、南雲忠一、阿部弘毅、角田覺治（Kakuji Kakuta）。'
  + '兵力：美方艦隊航艦 2、戰艦 1、重巡洋艦 3、輕巡洋艦 3、驅逐艦 14、飛機 136 架；日方艦隊航艦 3、輕航艦 1、戰艦 4、重巡洋艦 8、輕巡洋艦 2、驅逐艦 24、飛機 199 架。'
  + '損失：美方 266 人死亡（飛行人員 22 人死亡、4 人被俘），艦隊航艦 1 艘與驅逐艦 1 艘沉沒，飛機 81 架；日方 400–500 人死亡（飛行人員 148 人死亡），艦隊航艦 1 艘與輕航艦 1 艘重創，飛機 99 架',
  ['attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_KONDO = jaWikipedia1212('近藤信竹', 111174452, '1941 年 9 月 1 日就任第 2 艦隊司令長官（以重巡洋艦與金剛型戰艦為主力），1942 年 10 月參加南太平洋海戰、11 月參加第三次所羅門海戰，1943 年 2 月上旬仍率第 2 艦隊參與瓜島撤收作戰。只供核對日方指揮官的職務');
const JAWP_NAGUMO = jaWikipedia1212('南雲忠一', 110896350, '1942 年 7 月 14 日就任第 3 艦隊司令長官；10 月 26 日第 3 艦隊遭敵偵察機轟炸，南太平洋海戰爆發；11 月 11 日轉任佐世保鎮守府司令長官。只供核對日方指揮官的職務');

const NHHC_NBG = nhhc1212('Naval Battle of Guadalcanal, 12–15 November 1942', '1942/guadalcanal/naval-battle-of-guadalcanal.html',
  '頁名日期 12–15 November 1942：瓜達康納爾海戰由多階段的空戰與海戰組成，起因是日本 11 月上旬組織運輸船團，載運 7,000 名部隊與裝備增援瓜島，並派海軍部隊砲擊亨德森機場。'
  + '美國海軍阻止了砲擊並擊沉大部分運輸船。卡拉漢（Daniel J. Callaghan）、斯科特（Norman Scott）兩位少將陣亡，是二戰中唯二在水面交戰陣亡的美國海軍將官。'
  + '美方損失輕巡洋艦 2 艘、驅逐艦 4 艘、飛機 35 架，驅逐艦 3 艘受損；日方損失戰艦 2 艘、重巡洋艦 1 艘、驅逐艦 3 艘、運輸船 11 艘、飛機 64 架。這次失敗也結束日本驅逐所羅門群島東部盟軍的最後一次重大嘗試',
  ['startDate', 'endDate', 'defender.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_NBG_OOB = nhhc1212('Naval Battle of Guadalcanal, 12–15 November 1942, Order of Battle', '1942/guadalcanal/naval-battle-of-guadalcanal/testtest.html',
  '美方：南太平洋部隊海爾賽中將（在努美阿）；第 67 特遣艦隊特納少將；第 67.4 支援群卡拉漢少將；第 64 特遣艦隊威利斯·李少將（Willis A. Lee Jr.）。日方：挺身攻擊隊（第 11 戰隊）阿部弘毅中將',
  ['attacker.commanders', 'defender.commanders']);
const NHHC_NBG_SUMMARY = nhhc1212('Historical Summary of the Naval Battle of Guadalcanal', '1942/guadalcanal/naval-battle-of-guadalcanal/guadalcanal-historical-summary.html',
  '卡拉漢的第 67.4 支援群（重巡洋艦 2、輕巡洋艦 3、驅逐艦 8）遭遇阿部弘毅中將含戰艦 2 艘、正要砲擊亨德森機場的部隊，第 67.4 支援群受到重創，卡拉漢與斯科特分別在旗艦舊金山號與輕巡洋艦亞特蘭大號上陣亡，兩人都追授榮譽勳章；'
  + '其後威利斯·李以戰艦華盛頓號、南達科他號與驅逐艦 4 艘臨時編成的第 64 特遣艦隊，在薩沃島周邊巡弋迎擊日艦',
  []);
const WP_NBG = wikipedia1212('Naval Battle of Guadalcanal', 1390719074,
  '資訊框日期 12–15 November 1942。指揮官列美方海爾賽、卡拉漢（陣亡）、斯科特（陣亡）、威利斯·李，日方山本五十六、阿部弘毅（負傷）、近藤信竹、田中賴三、角田覺治、三川軍一。'
  + '兵力：美方艦隊航艦 1、戰艦 2、重巡洋艦 2、輕巡洋艦 3、驅逐艦 13（第一夜重巡洋艦 2、輕巡洋艦 3、驅逐艦 8；第二夜戰艦 2、驅逐艦 4）；日方戰艦 2、重巡洋艦 6、輕巡洋艦 4、驅逐艦 22、運輸船 11。'
  + '損失：美方第一階段輕巡洋艦 2 艘、驅逐艦 4 艘沉沒，第二階段驅逐艦 3 艘沉沒，另有飛機 36 架，共 1,732 人死亡；日方戰艦 2 艘、重巡洋艦 1 艘、驅逐艦 3 艘沉沒，運輸船 11 艘損失，飛機 64 架，共 1,900 人死亡（不含運輸船損失）',
  ['attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_ABE = jaWikipedia1212('阿部弘毅', 110628977, '1942 年 11 月 1 日晉升海軍中將，11 月 12–15 日第三次所羅門海戰率以第 11 戰隊為中心的挺身攻擊隊，所屬戰艦 2 艘沉沒，被追究責任編入預備役。只供核對日方指揮官的職務');
const JAWP_TANAKA = jaWikipedia1212('田中頼三', 111235080, '1941 年 9 月 15 日起任第 2 水雷戰隊司令官，瓜島戰役期間指揮增援部隊，第三次所羅門海戰中指揮運輸作戰。只供核對日方指揮官的職務');

// 第二批 2c：馬里亞納與馬尼拉（太平洋規劃 v15 第十三節，2026-12-12 以內建瀏覽器查閱）。
const NHHC_GUAM_TINIAN_PAGE = ['Operation Forager Continued: Landings on Guam and Tinian', '1944/guam-tinian.html'];
const NHHC_GUAM = nhhc1212(...NHHC_GUAM_TINIAN_PAGE,
  '頁名日期 21 and 24 July 1944。關島一段：1941 年 12 月 7 日被日軍佔領的美國屬地關島，收復登陸原定 1944 年 6 月 18 日，因菲律賓海海戰與塞班島的激烈抵抗延後一個多月。'
  + '登陸部隊為蓋格少將（Roy S. Geiger）指揮的第 3 兩棲軍（陸戰隊第 3 師、第 1 臨時旅，加上陸軍第 77 步兵師），第 53 特遣艦隊（第 5 艦隊南方攻擊部隊）由 Richard L. Connolly 少將指揮。'
  + '守軍約 19,000 人。7 月 21 日陸戰隊第 3 師在阿桑、第 1 臨時旅在阿加特登陸；7 月 25 日夜日軍最後一次萬歲衝鋒被擊退，28 日奧羅特半島肅清；7 月 31 日美軍開始最後攻勢，'
  + '8 月 7–8 日攻下聖羅莎山，兩天後蓋格宣布關島的有組織抵抗結束。少數日軍在叢林中躲到日本投降後；關島隨後成為支援收復菲律賓的大型後勤基地',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.forcesEstimate']);
const NHHC_TINIAN = nhhc1212(...NHHC_GUAM_TINIAN_PAGE,
  '天寧島一段：天寧島在塞班島西南不到 6 英里，登陸部隊（陸戰隊兩個師與陸軍一個團級戰鬥隊）從已在塞班島作戰的部隊抽調；第 51 特遣艦隊（聯合遠征部隊）指揮官特納中將（Richmond K. Turner）決定在西北的白色海灘登陸。'
  + '7 月 24 日陸戰隊第 2 師在天寧鎮外海佯攻，第 4 師在白色海灘登陸，駐塞班島的陸軍第 24 軍重砲隔海支援。美軍損失 389 人陣亡、1,816 人受傷；約 9,000 名日軍大多戰死或自殺，俘虜很少，平民自殺遠少於塞班島。'
  + '1944 年 8 月 1 日宣布天寧島肅清。常被稱為太平洋戰爭中「完美」的兩棲作戰；1944 年 12 月起成為戰略轟炸日本本土的主要基地，執行兩次原子彈任務的第 509 混合大隊 1945 年 5 月進駐北機場',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.forcesEstimate', 'attacker.casualtiesEstimate']);
const CMH_MARIANAS = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: 'Western Pacific 一段：兩棲攻擊在塞班島 6 月 15 日、關島 7 月 20 日、天寧島 7 月 23 日（1944 年）發起。關島、天寧島的日期比 NHHC 與英文維基百科早一天，本模組採 NHHC',
  claims: [],
};
const WP_GUAM = wikipedia1212('Battle of Guam (1944)', 1388516584,
  '資訊框日期 21 July – 10 August 1944。指揮官列美方 Richard L. Conolly（NHHC 拼作 Connolly）、蓋格（Roy Geiger）、特內奇（Allen H. Turnage）、布魯斯（Andrew D. Bruce）、謝潑德（Lemuel C. Shepherd Jr.），日方高品彪（戰死）、小畑英良。'
  + '兵力：美方海軍與陸戰隊 37,292 人、陸軍 19,245 人，資訊框寫總計 65,787 人（前兩項相加為 56,537 人，和總計不符）；日方陸軍 11,500 人、海軍 5,000 人、航空 2,000 人，共 18,500 人。'
  + '損失：美方陸戰隊 1,567 人死亡、5,308 人受傷，陸軍 177 人死亡、662 人受傷，海軍 16 人死亡、42 人受傷，合計 1,760 人死亡、6,012 人受傷（至 1944 年 8 月 10 日）；日方 18,377 人死亡、1,250 人被俘（至 1945 年 8 月 31 日）；平民 600 人以上死亡',
  ['defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_OBATA = jaWikipedia1212('小畑英良', 109975026, '1944 年 2 月 25 日任第 31 軍司令官；塞班陷落後第 31 軍司令部在關島重編負責防守，最後在又木山戰鬥司令部壕自決。只供核對日方指揮官的職務');
const JAWP_TAKASHINA = jaWikipedia1212('高品彪', 111116357, '1943 年 10 月任第 29 師團長，1944 年師團派往關島防守；關島之戰中指揮作戰，7 月 28 日脫出師團司令部壕時中彈戰死。只供核對日方指揮官的職務');
const WP_TINIAN = wikipedia1212('Battle of Tinian', 1386830584,
  '資訊框日期 24 July – 1 August 1944，地點座標北緯 15 度、東經 145.63 度。指揮官列美方哈利·施密特（Harry Schmidt）、華生（Thomas E. Watson）、凱茨（Clifton B. Cates），日方 Kiyochi Ogata（漢字未核對）、角田覺治、Goichi Oie（漢字未核對）。'
  + '兵力：美方 40,000 人；日方 9,000 人。損失：美方岸上 290 人死亡、1,515 人受傷、24 人失蹤，海上 63 人死亡、177 人受傷；日方 5,745 人死亡、404 人被俘；平民 2,610 人死亡',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_KAKUTA = jaWikipedia1212('角田覚治', 108154556, '1943 年 7 月就任重新編成為基地航空部隊的第 1 航空艦隊司令長官；1944 年 8 月 2 日在天寧島戰死。只供核對日方指揮官的職務');

const CMH_MANILA = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: 'Luzon 一段：日軍指揮官山下奉文不打算防守中部平原與馬尼拉灣一帶，只想牽制麥克阿瑟的主力以拖延盟軍進逼日本；但以海軍為主的強大日軍不顧山下的計畫固守馬尼拉，馬尼拉在苦戰一個月後於 3 月陷落',
  claims: [],
};
const HYPERWAR_TRIUMPH_MANILA = {
  title: 'HyperWar (ibiblio): Triumph in the Philippines, Chapter XIII〈Manila: The Defenders and the Defenses〉、Chapter XVI〈Manila: The Last Resistance〉（CMH Pub 5-10 的 HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Triumph/USA-P-Triumph-16.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '第 13 章：Okochi（漢字未核對）把馬尼拉的海軍編成馬尼拉海軍防衛部隊，由第 31 特別根據地隊司令官岩淵三次指揮，之後增至近 16,000 名海軍部隊；Okochi 離開時把作戰指揮權交給橫山靜雄中將與振武集團。'
    + '第 16 章：第 14 軍軍長格里斯沃爾德 3 月 3 日晚間向克呂格回報馬尼拉地區有組織的抵抗已經停止；第 1 騎兵師最先進入馬尼拉，第 37 步兵師肅清城內最後的抵抗。'
    + '第 14 軍從 2 月 3 日到 3 月 3 日在市區傷亡：陣亡 1,010 人、受傷 5,565 人（表 5）；日軍在馬尼拉及周邊約 16,000 人戰死，其中岩淵 17,000 人守軍的馬尼拉海軍防衛部隊至少 12,500 人，其餘渡馬里基納河逃脫。'
    + '估計約 100,000 名菲律賓平民在戰鬥中喪生；王城區（Intramuros）幾乎夷平。轉載網站不是官方，列為輔助來源（書目見 CMH 出版目錄頁）',
  claims: ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
const WP_MANILA = wikipedia1212('Battle of Manila (1945)', 1389604208,
  '資訊框日期 February 3rd – March 3rd 1945。指揮官列美方麥克阿瑟、格里斯沃爾德（Oscar Griswold）、拜特勒（Robert S. Beightler）、史溫（Joseph M. Swing）等，日方山下奉文、武藤章、橫山靜雄、岩淵三次（自殺）等。'
  + '兵力：美軍 35,000 人、菲律賓游擊隊 3,000 人；日方海軍與陸戰隊 12,500 人、陸軍 4,500 人。'
  + '損失：美方 1,010 人陣亡、5,565 人受傷；日方 16,000 人戰死（馬尼拉海軍防衛部隊至少 12,500 人）；平民 100,000 人以上死亡，總傷亡 250,000 人',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_IWABUCHI = jaWikipedia1212('岩淵三次', 111124213, '指揮為防衛馬尼拉組織的根據地隊；第 14 方面軍司令官山下奉文的方針是把馬尼拉當作不設防城市，岩淵強烈反對，市民因此捲入戰鬥。1945 年 2 月 26 日在司令部自殺，特進海軍中將。只供核對日方指揮官的職務');
const JAWP_YOKOYAMA = jaWikipedia1212('横山静雄', 111034013, '1944 年 12 月派往菲律賓，1945 年 3 月兼任第 41 軍司令官；戰後在馬尼拉法庭被判死刑，後減刑。只供核對日方指揮官的漢字');

// 蓋格補進貝里琉、沖繩的指揮官欄（2026-12-12，Ivan 同意；太平洋規劃 v17 第 13.14 節）。
const USMCU_GEIGER = {
  title: 'Marine Corps University: General Roy Stanley Geiger',
  url: 'https://www.usmcu.edu/Research/Marine-Corps-History-Division/People/Whos-Who-in-Marine-Corps-History/Gagnon-Ingram/General-Roy-Stanley-Geiger/', ...REVIEWED_1212,
  claimScope: '美國陸戰隊歷史處人物簡歷：1944 年 4 月第 1 兩棲軍改稱第 3 兩棲軍，蓋格率領該軍在 7、8 月收復關島，9、10 月攻佔帛琉群島南部；'
    + '沖繩戰役中指揮第 3 兩棲軍，第 10 軍團司令巴克納中將陣亡後接掌第 10 軍團直到作戰成功結束，是第一位指揮軍團規模部隊的陸戰隊將領',
  claims: ['attacker.commanders'],
};

// 第三批 3a：所羅門群島北進與拉包爾（2026-12-12；太平洋規劃 v18 第 14 節）。
const hgram1212 = (title, path, claimScope, claims) => ({ ...hgram(title, path, claimScope, claims), ...REVIEWED_1212 });
const HGRAM_CENTRAL_SOLOMONS = hgram1212('H-Gram 020-2, Central Solomons Campaign (Samuel J. Cox)', 'h-gram-020/h-020-2-central-solomons-campaign.html',
  '1943 年 6 月 30 日陸軍與陸戰隊在新喬治亞島多處登陸，主要目標是蒙達機場，同日數千名陸軍在新喬治亞島南方的倫多瓦島登陸，特納的兩棲部隊旗艦麥考利號（McCawley）當天遭魚雷擊沉。'
  + '新喬治亞島日軍指揮官佐佐木登少將（NHHC 拼作 Noburo Sasaki）在全島節節抵抗、造成美軍重大傷亡，之後殘部乘駁船渡過庫拉灣撤往科隆班加拉島，部分日軍在新喬治亞島抵抗到 10 月。'
  + '本頁把庫拉灣、科隆班加拉、維拉灣等海戰都寫成中所羅門戰役的一部分',
  ['startDate', 'defender.commanders']);
const HGRAM_VELLA_LAVELLA = hgram1212('H-Gram 022-5, Battle of Vella Lavella—The Last Japanese Victory, 6–7 October 1943 (Samuel J. Cox)', 'h-gram-022/h-022-5.html',
  '新喬治亞島戰鬥後日軍撤往科隆班加拉島，海爾賽越過科隆班加拉改攻防守較弱的維拉拉維拉島；日軍從科隆班加拉成功撤出約 9,000 人（大部分兵力）。'
  + '10 月初維拉拉維拉島日軍剩不到 600 人，伊集院松治少將奉命撤出最後的部隊，6–7 日夜間爆發維拉拉維拉海戰，NHHC 稱這是中所羅門戰役最後一場主要戰鬥',
  ['endDate']);
const HYPERWAR_CARTWHEEL_NG = {
  title: 'HyperWar (ibiblio): Cartwheel: The Reduction of Rabaul, Chapter X〈The Conquest of New Georgia: Vella Lavella and Kolombangara〉（美國陸軍官方戰史，John Miller Jr. 著，HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Rabaul/USA-P-Rabaul-10.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '第 6 章記 D 日為 6 月 30 日。第 10 章：日軍在 9 月 28–29 日與 10 月 1–3 日夜間撤出科隆班加拉；最後一戰是 10 月 6–7 日夜間的維拉拉維拉海戰；日方指揮官為佐佐木將軍。'
    + '表 2 美軍在新喬治亞的傷亡：陣亡與傷重死亡 1,094 人、受傷 3,873 人。轉載網站不是官方，列為輔助來源',
  claims: ['endDate', 'attacker.casualtiesEstimate'],
};
const CMH_NEW_GEORGIA = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: 'Northern Solomons 一段：6 月 20 日陸戰隊、次日陸軍在新喬治亞島塞吉角先期登陸；蒙達 8 月 5 日、拜羅科 8 月 25 日失守。'
    + '同一段把主攻寫成「began on 10 June 1943 ... with a landing on Rendova Island」，和前文 6 月 20 日先期登陸矛盾，本模組不採，倫多瓦登陸日期依 NHHC（6 月 30 日）',
  claims: [],
};
const WP_NEW_GEORGIA = wikipedia1212('New Georgia campaign', 1389455102,
  '資訊框日期 30 June – 7 October 1943，座標南緯 8.5 度、東經 157.333 度。指揮官列盟軍麥克阿瑟、海爾賽、特納、威爾金森、梅里爾、格里斯沃爾德、赫斯特等，日方草鹿任一、今村均、Minoru Sasaki（佐佐木登）等。'
  + '兵力：盟軍約 43,000 人；日方 10,500 人。損失：盟軍 1,195 人死亡、3,873 人受傷、飛機 93 架；日方 1,671 人死亡、飛機 358 架',
  ['attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const JAWP_SASAKI = jaWikipedia1212('佐々木登', 112000440, '南東支隊長任內指揮新喬治亞島防衛；條目引美國陸軍官方戰史，稱日軍在劣勢下讓 9,400 名士兵成功撤退。只供核對日方指揮官的漢字與職務');

const HGRAM_CHERRYBLOSSOM_PAGE = ['H-Gram 024-1, Operation Cherryblossom—The Invasion of Bougainville and Victory in the Solomon Islands (Samuel J. Cox)', 'h-gram-024/h-024-1.html'];
const HGRAM_BOUGAINVILLE = hgram1212(...HGRAM_CHERRYBLOSSOM_PAGE,
  '車輪作戰（Operation Cartwheel）不直接攻佔拉包爾，改在周邊建立據點加以孤立；在布干維爾島建機場可讓戰鬥機與戰術轟炸機航程涵蓋拉包爾。島上與鄰近小島有第 17 軍約 40,000 名戰鬥部隊與 20,000 名建設部隊，集中在南北兩端的機場。'
  + '作戰屬麥克阿瑟的西南太平洋戰區，由海爾賽（第 3 艦隊司令）負責規劃與作戰，戰術指揮由第 3 艦隊兩棲部隊指揮官威爾金森少將負責，他指揮整個作戰到 11 月 16 日；岸上部隊由第 1 兩棲軍軍長范德格里夫特少將指揮（陸戰隊第 3 師、陸軍第 37 步兵師等）。'
  + '登陸點選在奧古斯塔皇后灣的托羅基納角附近，守軍只有約 2,000 至 3,000 人。11 月 1 日拂曉 12 艘運輸船與貨船載陸戰隊第 3 師 14,000 人與海軍工兵 400 多人上岸。'
  + '聖喬治角海戰：11 月 24–25 日夜間日方 5 艘驅逐艦從拉包爾運兵 920 人到布卡，伯克（Arleigh Burke）的驅逐艦攔截。12 月 17 日起盟軍陸基戰鬥機與戰術轟炸機頻繁空襲拉包爾。'
  + '1944 年 3 月日軍穿越山區對奧古斯塔皇后灣的灘頭與機場發動大反攻，結果慘敗；之後澳軍接手布干維爾的佔領，並對殘餘日軍發動攻勢直到戰爭結束',
  ['startDate', 'attacker.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);
const HGRAM_EMPRESS_AUGUSTA = hgram1212(...HGRAM_CHERRYBLOSSOM_PAGE,
  '奧古斯塔皇后灣海戰一段（標題 1–2 November 1943）：大森仙太郎少將率重巡洋艦 2 艘等從拉包爾出擊，原本奉命會合 5 艘載約 1,000 名日軍的運兵驅逐艦準備逆登陸，途中建議運兵驅逐艦返回、其餘艦艇繼續攻擊美軍運輸船，獲准。'
  + '梅里爾少將的第 39 特遣艦隊迎擊；美方驅逐艦福特號（Foote）艦尾被魚雷炸斷，18 人死亡、17 人受傷；日方輕巡洋艦 Sendai 與驅逐艦 Hatsukaze 沉沒（Hatsukaze 240 人全員罹難），日方人員死亡各說 198 至 658 人（Morison 估 320 人）；'
  + '天亮後約 100 架日機空襲，約 25 架被擊落。大森作戰失敗後被解職（艦名漢字未核對）',
  ['attacker.commanders', 'defender.commanders', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const HGRAM_RABAUL = hgram1212(...HGRAM_CHERRYBLOSSOM_PAGE,
  '奧古斯塔皇后灣海戰後，肯尼的第 5 航空隊空襲拉包爾，損失轟炸機與戰鬥機 18 架。古賀峯一從特魯克派栗田健男的重巡洋艦部隊進駐拉包爾，準備攻擊美軍登陸與支援部隊；'
  + '海爾賽（第 3 艦隊司令）命謝爾曼少將的第 38 特遣艦隊（薩拉托加號、普林斯頓號）在 11 月 5 日空襲，出動 97 架飛機；拉包爾原估有 150 架以上戰鬥機防守，日方航艦飛行隊 11 月 1 日進駐後實際更多。'
  + '港內 7 艘日本巡洋艦 6 艘受損、4 艘重創，日方取消巡洋艦部隊的反擊；NHHC 寫明這次空襲達成保護布干維爾灘頭、不受強大日本水面部隊攻擊的目的。美方損失戰鬥機 5 架、轟炸機 5 架，飛行員 7 人、機組員 8 人陣亡或失蹤（含操作損失共 13 架）。'
  + '11 月 11 日第二次艦載機空襲由兩支航艦大隊（艦隊航艦 3 艘、輕航艦 2 艘）執行，日方驅逐艦 Suzunami 沉沒，輕巡洋艦 Agano、驅逐艦 Naganami 重創；日機反擊美方航艦約 35 架被擊落，美方航艦未被命中，損失復仇者式 6 架、地獄貓式 8 架。'
  + '之後古賀把Zuikaku、Shokaku 飛行隊殘部撤回特魯克。本頁並指出，自珍珠港事件以來雙方都不曾以航艦攻擊如此防守嚴密的主要基地（艦名漢字未核對）',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_EMPRESS_AUGUSTA = nhhc1212('Battle of Empress Augusta Bay', '1943/beyond-guadalcanal/empress-augusta-bay.html',
  'On 1–2 November 1943，梅里爾少將（A. Stanton Merrill）的特遣艦隊擊退日方，確保布干維爾的初期灘頭。美方第 39 特遣艦隊：第 12 巡洋艦分隊輕巡洋艦 4 艘（蒙彼利埃、克里夫蘭、哥倫比亞、丹佛）與第 45、46 驅逐艦分隊。'
  + '日方大森仙太郎的托羅基納攔截部隊：重巡洋艦 Myoko、Haguro，輕巡洋艦 Sendai、Agano，驅逐艦 Shigure、Samidare、Shiratsuyu、Naganami、Hatsukaze、Wakatsuki（艦名漢字未核對）。'
  + '結果日方輕巡洋艦與驅逐艦各 1 艘沉沒，重巡洋艦 2 艘、驅逐艦 2 艘重創；美方 7 艘受損，無艦沉沒，人員傷亡相對輕微；之後的空襲日方損失飛機 17 架',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_EMPRESS_AUGUSTA = wikipedia1212('Battle of Empress Augusta Bay', 1383486320,
  '資訊框日期 1–2 November 1943。指揮官列美方梅里爾、Arleigh Burke，日方大森仙太郎、伊集院松治。兵力：美方輕巡洋艦 4、驅逐艦 8；日方重巡洋艦 2、輕巡洋艦 2、驅逐艦 6、飛機 100 架。'
  + '損失：美方輕巡洋艦 1 艘、驅逐艦 2 艘受損，19 人死亡；日方輕巡洋艦 1 艘、驅逐艦 1 艘沉沒，其他艦受損，飛機 25 架被擊落，198–658 人死亡',
  ['attacker.forcesEstimate', 'attacker.casualtiesEstimate']);
const JAWP_EMPRESS_AUGUSTA = jaWikipedia1212('ブーゲンビル島沖海戦', 106878942, '日方稱「ブーゲンビル島沖海戦」，1943 年 11 月 2 日；連合襲擊部隊指揮官大森仙太郎（第 5 戰隊司令官），上級為南東方面艦隊司令長官草鹿任一；美方稱 Battle of Empress Augusta Bay。只供核對日方名稱與指揮官漢字');
const JAWP_OMORI = jaWikipedia1212('大森仙太郎', 110290681, '1942 年 11 月任第 5 戰隊司令官，1943 年 11 月參加布干維爾島沖海戰慘敗後解職。只供核對日方指揮官的漢字與職務');

const CMH_BOUGAINVILLE = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: 'Northern Solomons 一段：特雷熱里群島 10 月 25–27 日登陸；11 月 1 日陸戰隊在布干維爾島奧古斯塔皇后灣登陸，11 月下旬灘頭穩固；1944 年 2 月 14 日攻佔綠島；1944 年 3 月日軍大反攻失敗，「Success at Bougainville isolated all Japanese forces left in the Solomons」',
  claims: ['endDate'],
};
const HYPERWAR_CARTWHEEL_BOUG = {
  title: 'HyperWar (ibiblio): Cartwheel: The Reduction of Rabaul, Chapter XIII〈Bougainville: The Landings〉、Chapter XVII〈Bougainville: The Japanese Counteroffensive〉（美國陸軍官方戰史，John Miller Jr. 著，HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Rabaul/USA-P-Rabaul-17.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '第 13 章注 14：第 1 兩棲軍在奧古斯塔皇后灣到 12 月 15 日的傷亡為陣亡 293 人、受傷 1,071 人、失蹤 95 人；陸戰隊第 3 師清點日軍屍體 2,100 具。'
    + '第 17 章：日軍反攻在 3 月 27 日結束並開始撤退；反攻中日軍陣亡超過 5,000 人、受傷超過 3,000 人，第 14 軍陣亡 263 人。轉載網站不是官方，列為輔助來源',
  claims: ['endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
const WP_BOUGAINVILLE = wikipedia1212('Bougainville campaign', 1389460875,
  '資訊框日期 1 November 1943 – 21 August 1945（整個戰役，含澳軍階段；本模組只採美軍主要作戰階段，資訊框的總兵力與總損失口徑不同，不採）。'
  + '內文：登陸由威爾金森指揮，第 1 兩棲軍（范德格里夫特）登陸兵力 14,321 人；蓋格 11 月 9 日接掌第 1 兩棲軍；格里斯沃爾德的第 14 軍 12 月 15 日接替第 1 兩棲軍。'
  + '日方百武晴吉的第 17 軍約 40,000 人，草鹿任一指揮南東方面艦隊，日軍兵力估計 45,000 至 65,000 人。3 月 9 日日軍開始反攻，3 月 27 日 Americal 師把日軍逐出 260 高地，戰鬥結束',
  ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);

const NHHC_RABAUL_STRIKES = nhhc1212('Rabaul Strikes Imagery', '1943/beyond-guadalcanal/rabaul-strikes.html',
  '照片圖庫頁，頁首 Air Strikes on Rabaul 2–11 November 1943；圖說有 11 月 2 日陸軍航空隊第 3 轟炸大隊攻擊拉包爾港內（Simpson Harbor）的日本艦艇（前一夜在奧古斯塔皇后灣海戰受損的重巡洋艦 Haguro 也在港內），11 月 5 日薩拉托加號艦載機攻擊',
  ['startDate', 'endDate']);
const WP_RABAUL = wikipedia1212('Bombing of Rabaul (November 1943)', 1382438263,
  '資訊框日期 2–11 November 1943，座標南緯 4.199 度、東經 152.168 度。指揮官列盟軍肯尼、海爾賽、謝爾曼，日方古賀峯一、草鹿任一。'
  + '兵力：盟軍艦隊航艦 3、輕航艦 2，艦載機 282 架、陸基飛機 349 架；日方巡洋艦 10、驅逐艦 11、飛機 200 架。'
  + '損失：盟軍艦載機 10 架、陸基飛機 19 架（11 月 2 日）；日方驅逐艦 1 艘沉沒、巡洋艦 4 艘重創、2 艘輕傷，飛機 52 架',
  ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);
const JAWP_KUSAKA = jaWikipedia1212('草鹿任一', 111165009, '1942 年 12 月 24 日任南東方面艦隊司令長官（兼第 11 航空艦隊司令長官）直到終戰，以拉包爾為根據地展開航空戰。只供核對日方指揮官的漢字與職務');
const JAWP_HYAKUTAKE = jaWikipedia1212('百武晴吉', 111499116, '1942 年 5 月 18 日任第 17 軍司令官；同年 11 月第 8 方面軍新設後，第 17 軍只負責所羅門方面。只供核對日方指揮官的漢字與職務');

// 第三批 3b：萊城、新不列顛與阿德默勒爾蒂群島（2026-12-12；太平洋規劃 v19 第 14 節）。
const AWM_LAE = {
  title: 'Australian War Memorial: Capture of Lae',
  url: 'https://www.awm.gov.au/collection/E84347', ...REVIEWED_1212,
  claimScope: '澳洲戰爭紀念館戰役條目：攻取萊城採鉗形攻勢，第 9 師 9 月 4 日在萊城以東登陸；美軍第 503 傘兵團 9 月 5 日空降奪取馬卡姆河谷的納扎布機場，9 月 7 日起運輸機把第 7 師運進納扎布；'
    + '兩師 9 月 16 日都抵達萊城，第 7 師先進城。日軍約 1,500 人陣亡、約 2,000 人被俘，近 6,500 人突圍逃脫；第 9 師陣亡 150 人，第 7 師戰鬥中陣亡 38 人，另有 59 人（第 2/33 營）在莫士比港的飛機事故中喪生',
  claims: ['startDate', 'endDate', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
const CMH_LAE = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: '新幾內亞相關段落：第 9 澳洲師與美國陸軍工兵特種旅 1943 年 9 月 4 日在萊城以東登陸；次日美國陸軍傘兵從莫士比港起飛，空降奪取萊城西北的納扎布，CMH 稱這是美軍在太平洋的第一次空降作戰，之後第 7 澳洲師空運進納扎布；'
    + '第 7、第 9 澳洲師協同進攻，9 月 16 日攻下萊城。第 5 澳洲師與美國陸軍一個團 9 月 11 日攻下薩拉馬瓦。萊城成為前進海軍基地，納扎布成為主要空軍基地',
  claims: ['startDate', 'endDate'],
};
const WP_LAE = wikipedia1212('Landing at Lae', 1385685412,
  '資訊框日期 4–16 September 1943，座標南緯 6.733 度、東經 147 度。指揮官列盟軍伍滕（George Wootten）、巴比（Daniel Barbey），日方安達二十三、Ryoichi Shoge（漢字未核對）。'
  + '參戰單位：澳軍第 1 軍、第 9 師，美軍第 7 兩棲部隊；日軍第 18 軍、第 51 師團、Shoge 支隊。內文：第 7 師 9 月 16 日先進入萊城，第 9 師次日進城',
  ['attacker.commanders', 'defender.commanders']);
const WP_SALAMAUA_LAE = wikipedia1212('Salamaua–Lae campaign', 1389460903,
  '資訊框日期 22 April – 16 September 1943（整個薩拉馬瓦—萊城戰役，口徑大於本筆，總兵力與總損失不採）。指揮官列盟軍麥克阿瑟、布雷米、赫林、伍滕、瓦西（George Vasey）等，日方安達二十三、中野英光（Hidemitsu Nakano）',
  ['attacker.commanders', 'defender.commanders']);
const JAWP_ADACHI = jaWikipedia1212('安達二十三', 105209378, '1942 年 11 月 9 日任第 18 軍司令官，負責東部新幾內亞。只供核對日方指揮官的漢字與職務');
const JAWP_NAKANO = jaWikipedia1212('中野英光', 109422308, '1941 年 11 月任第 51 師團長，1942 年 11 月編入第 18 軍，在萊城、薩拉馬瓦之戰失利後翻越山區撤退（サラワケット越え）。只供核對日方指揮官的漢字與職務');

const NHHC_CAPE_GLOUCESTER = nhhc1212('On to New Britain: The Cape Gloucester Landings 26 December 1943–16 January 1944', '1943/beyond-guadalcanal/cape-gloucester.html',
  '照片圖庫頁，頁首標題的期間 26 December 1943–16 January 1944；圖說記第一波登陸格洛斯特角在 1943 年 12 月 26 日',
  ['startDate', 'endDate']);
const CMH_NEW_BRITAIN = {
  ...CMH_ASIATIC_PACIFIC, ...REVIEWED_1212,
  claimScope: '新不列顛與阿德默勒爾蒂群島相關段落：奪取新不列顛島西部從 1943 年 12 月 15 日陸軍在阿拉維登陸開始，12 月 26 日陸戰隊在格洛斯特角登陸；1944 年 2 月中旬紐西蘭部隊攻佔綠島，2 月底麥克阿瑟的部隊登陸阿德默勒爾蒂群島。'
    + '阿德默勒爾蒂群島提供兩座重轟炸機機場與兩座航艦機型機場，錫阿德勒港（Seeadler Harbor）成為太平洋最大的海軍基地之一；之後三個月完成包圍，孤立拉包爾約 10 萬名日軍守備部隊，CMH 稱這奠定此後「蛙跳」（leap-frog）的模式',
  claims: [],
};
const HYPERWAR_GREEN_INFERNO = {
  title: 'HyperWar (ibiblio): Cape Gloucester: The Green Inferno（美國陸戰隊二戰紀念專刊，Bernard C. Nalty 著，HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USMC/USMC-C-Gloucester/index.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '1943 年 12 月 26 日清晨魯珀特斯（William H. Rupertus）的陸戰隊第 1 師在格洛斯特角附近的 YELLOW 海灘登陸，主要目標是格洛斯特角北端的兩座機場。'
    + '新不列顛西部守軍是松田巌少將的松田部隊（第 4 船舶團司令部提供參謀），今村均把松田部隊編入酒井康中將的第 17 師團；松田估計上岸的陸戰隊約 2,500 人，只有實際人數的一成。'
    + '陸戰隊攻佔機場後，1 月在阿奧吉里嶺（Aogiri Ridge）與 660 高地擊退日軍反擊。陸戰隊第 1 師在整個西新不列顛作戰陣亡 310 人、受傷 1,083 人，約為日方估計傷亡的四分之一。轉載網站不是官方，列為輔助來源',
  claims: ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
const HYPERWAR_CARTWHEEL_GLOUCESTER = {
  title: 'HyperWar (ibiblio): Cartwheel: The Reduction of Rabaul, Chapter XIV〈Crossing the Straits〉（美國陸軍官方戰史，John Miller Jr. 著，HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Rabaul/USA-P-Rabaul-14.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '魯珀特斯的 BACKHANDER 特遣部隊以陸戰隊第 1 師兩個團級戰鬥隊與第 12 陸戰隊防禦營等為突擊部隊；格洛斯特角日軍主力是松田的第 65 旅團與第 4 船舶團，第 17 師團長酒井康取得作戰指揮權。'
    + '2 月 23 日今村均命酒井的全部部隊撤回拉包爾。陸戰隊第 1 師以陣亡 310 人、受傷 1,083 人的代價取得戰術勝利；格洛斯特角始終沒有成為重要的空軍基地，本章評估阿拉維與格洛斯特角的作戰對削弱拉包爾或推進菲律賓大概不是必要的。轉載網站不是官方，列為輔助來源',
  claims: ['attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate'],
};
const WP_CAPE_GLOUCESTER = wikipedia1212('Battle of Cape Gloucester', 1385748167,
  '資訊框日期 26 December 1943 – 16 January 1944，座標南緯 5.45 度、東經 148.417 度。指揮官列美方魯珀特斯、William J. Whaling、Julian N. Frisbie，日方酒井康（Yasushi Sakai）、松田巌（Iwao Matsuda）。'
  + '損失：美方 310 人死亡、1,083 人受傷（和美國陸軍官方戰史整個西新不列顛作戰的數字相同，口徑可能大於資訊框日期）；日方 2,000 人死亡',
  ['attacker.commanders', 'defender.commanders', 'defender.casualtiesEstimate']);
const JAWP_SAKAI = jaWikipedia1212('酒井康 (陸軍軍人)', 110915611, '第 17 師團長，參加新不列顛島之戰（ニューブリテン島の戦い）。只供核對日方指揮官的漢字與職務');
const JAWP_MATSUDA = jaWikipedia1212('松田巌 (陸軍軍人)', 110332619, '1943 年 2 月任第 4 船舶團長赴新不列顛島，同年 10 月任第 65 旅團長，指揮格洛斯特角一帶的作戰（日方稱ツルブの戦い），之後轉進拉包爾。只供核對日方指揮官的漢字與職務');

const CMH_ADMIRALTIES_BOOK = {
  title: 'U.S. Army Center of Military History: The Admiralties: Operations of the 1st Cavalry Division, 29 February – 18 May 1944（American Forces in Action，1946 年初版，PDF）',
  url: 'https://history.army.mil/portals/143/Images/Publications/catalog/100-3.pdf', ...REVIEWED_1212,
  claimScope: '美國陸軍軍事史中心出版的官方專書，書名的作戰期間為 1944 年 2 月 29 日到 5 月 18 日；本模組只核對到書名，內文未逐頁查閱',
  claims: ['startDate', 'endDate'],
};
const HYPERWAR_CARTWHEEL_ADMIRALTIES = {
  title: 'HyperWar (ibiblio): Cartwheel: The Reduction of Rabaul, Chapter XVI〈Action in the Admiralties〉（美國陸軍官方戰史，John Miller Jr. 著，HTML 轉載）',
  url: 'https://www.ibiblio.org/hyperwar/USA/USA-P-Rabaul/USA-P-Rabaul-16.html', ...REVIEWED_1212, auxiliary: true, accessedAt: '2026-12-12',
  claimScope: '麥克阿瑟原訂約 4 月 1 日攻取馬努斯島與卡維恩，空軍偵察認為阿德默勒爾蒂群島守軍薄弱後，改為不晚於 2 月 29 日派騎兵第 1 師在洛斯內格羅斯島的莫莫特機場附近「武力偵察」。'
    + '分配給克呂格阿拉莫部隊的阿德默勒爾蒂作戰兵力共 45,110 人，騎兵第 1 師師長斯威夫特（Innis P. Swift），首波 BREWER 偵察部隊由騎兵第 1 旅旅長蔡斯（William C. Chase）指揮，約 1,000 人。'
    + '2 月初守軍有 2 個步兵大隊、第 51 運輸聯隊與數個海軍分遣隊，由兼任第 51 運輸聯隊長的 Yoshio Ezaki 大佐（漢字未核對）指揮。洛斯內格羅斯 3 月底肅清，克呂格 5 月 18 日正式宣布作戰結束。'
    + '整個作戰（含 4 月攻佔外圍島嶼）騎兵第 1 師陣亡 326 人、受傷 1,189 人、失蹤 4 人，回報埋葬日軍 3,280 人、俘虜 75 人，克呂格估計日軍另自行處理約 1,100 具屍體。轉載網站不是官方，列為輔助來源',
  claims: ['endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate'],
};
const WP_ADMIRALTIES = wikipedia1212('Admiralty Islands campaign', 1385686077,
  '資訊框日期 29 February – 18 May 1944，座標南緯 2.033 度、東經 147.267 度。指揮官列盟軍麥克阿瑟、斯威夫特、蔡斯、Verne D. Mudge，日方今村均、Yoshio Ezaki（漢字未核對，資訊框標示陣亡）。'
  + '兵力：盟軍 35,000 人，日方 4,000 人。損失：盟軍 326 人陣亡、1,189 人受傷、4 人失蹤；日方 3,280 人陣亡、75 人被俘',
  ['startDate', 'endDate', 'attacker.commanders', 'defender.commanders', 'attacker.forcesEstimate', 'defender.forcesEstimate']);

// 第四批 4a（2026-12-22；太平洋規劃 v21 第 15 節）。
const REVIEWED_1222 = { externalReviewed: true, reviewedAt: '2026-12-22' };
const wikipedia1222 = (article, oldid, claimScope, claims) => ({ ...wikipedia(article, oldid, claimScope, claims), ...REVIEWED_1222, accessedAt: '2026-12-22' });
const jaWikipedia1222 = (article, oldid, claimScope) => ({ ...jaWikipedia1211(article, oldid, claimScope), ...REVIEWED_1222, accessedAt: '2026-12-22' });
const hgram1222 = (title, path, claimScope, claims) => ({ ...hgram(title, path, claimScope, claims), ...REVIEWED_1222 });
const HGRAM_TRUK = hgram1222('H-Gram 026-3, Operation Hailstone—Carrier Raid on Truk Island, 17–18 February 1944 (Samuel J. Cox)', 'h-gram-026/H-026-3.html',
  '1944 年 2 月 17–18 日，配合埃內韋塔克登陸。史普魯恩斯親自指揮第 50 特遣艦隊（旗艦新澤西號），米契爾指揮第 58 特遣艦隊，謝爾曼指揮其中的 TG 58.3；艦隊航艦 5、輕航艦 4、飛機 500 架以上、戰艦 6、巡洋艦 10、驅逐艦 28。'
  + '特魯克當時有輕巡洋艦 2、驅逐艦 8、其他船艦約 50 艘，飛機約 365 架，守軍約 7,500 人與海軍後勤人員 3,000–4,000 人。出動 1,250 架次。日方損失飛機 250–275 架、島上 75% 補給，輕巡洋艦 2、驅逐艦 4 與多艘輔助艦、運輸船、油輪；'
  + '美方航艦 1 艘受損、戰艦 1 艘輕傷、飛機 25 架、40 人死亡。日軍此後不再把特魯克當作主要艦隊錨地；3 月 12 日尼米茲決定繞過特魯克',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const WP_TRUK = wikipedia1222('Operation Hailstone', 1382433105,
  '資訊框：17–18 February 1944；座標 7.3393°N 151.8846°E；指揮官米契爾、Masami Kobayashi；美方艦隊航艦 5、輕航艦 4、戰艦 6、巡洋艦 10、驅逐艦 28、潛艦 10、飛機 560；'
  + '日方巡洋艦 5、驅逐艦 8、其他軍艦 5、商船 50、飛機 350；日方死亡 4,500 人以上、商船 32 艘沉沒、飛機 250 架以上', ['defender.commanders']);
const JAWP_TRUK = jaWikipedia1222('トラック島空襲', 112013520, '連合艦隊司令長官離開後，特魯克地區的最高負責人是第 4 艦隊司令長官小林仁中將。只供核對日方指揮官的漢字與職務');
const HGRAM_ENIWETOK = hgram1222('H-Gram 026-2, Operation Catchpole—The Invasion of Eniwetok, 17 February 1944 (Samuel J. Cox)', 'h-gram-026/H-026-2.html',
  '1944 年 2 月 17 日 D 日；希爾指揮埃內韋塔克遠征群（TG 51.11），地面部隊為第 22 陸戰團與第 106 團級戰鬥隊的兩個營。18 日攻下恩格比島，19–21 日攻下埃內韋塔克島，22 日登陸帕里島並在當天結束前控制全島。'
  + '守軍恩格比約 750 人、埃內韋塔克約 800 人、帕里約 1,350 人。美方：恩格比 85 死 166 傷、埃內韋塔克 37 死 94 傷、帕里 73 死或失蹤 261 傷；日方：恩格比 1,276 死 16 俘、埃內韋塔克 800 死 23 俘、帕里約 1,330 人中 105 俘、其餘戰死（含西田少將）。沒有日軍艦艇、潛艦或飛機抵抗登陸',
  ['startDate', 'attacker.commanders', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const HYPERWAR_MARSHALLS = {
  title: 'HyperWar: USMC Monograph—The Marshalls: Increasing the Tempo, Chapter 8',
  url: 'https://www.ibiblio.org/hyperwar/USMC/USMC-M-Marshalls/USMC-M-Marshalls-8.html', ...REVIEWED_1222,
  claimScope: '美國海軍陸戰隊官方專書（HyperWar 全文轉載）：突擊部隊陸戰隊 5,820 人、陸軍 4,556 人，合計 10,376 人；沃森與希爾同在旗艦坎布里亞號。2 月 22 日 19:30 沃克回報攻下帕里島，沃森隨即宣布取得整個環礁；22–23 日夜間仍有零星日軍。'
    + '陸戰隊 254 死 555 傷，第 106 團級戰鬥隊（缺一個營）94 死 311 傷；約 3,400 名日軍被掩埋',
  claims: ['attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate'],
};
const WP_ENIWETOK = wikipedia1222('Battle of Eniwetok', 1373065109,
  '資訊框：17–23 February 1944；座標 11.465°N 162.189°E；指揮官 Harry W. Hill、John T. Walker、Thomas E. Watson、Yoshimi Nishida（戰死）；日軍 3,500 人；美方 313 死、77 失蹤、879 傷；日方 3,380 死、144 俘',
  ['endDate', 'defender.commanders']);
const JAWP_NISHIDA = jaWikipedia1222('西田祥実', 109422438, '1943 年任海上機動第 1 旅團長，該旅團是埃內韋塔克環礁的主要守備部隊；1944 年 2 月戰死。條目寫戰死於埃內韋塔克島，和 NHHC 的帕里島不同。只供核對日方指揮官的漢字與職務');

// 第四批 4b（2026-12-22；太平洋規劃 v22 第 15 節）。HyperWar 轉載網站不是官方，沿用前例列為輔助來源。
const page1222 = (title, url, claimScope, claims, auxiliary = false) => ({ title, url, ...REVIEWED_1222, ...(auxiliary ? { auxiliary: true, accessedAt: '2026-12-22' } : {}), claimScope, claims });
const HYPERWAR_SPHIL = page1222('HyperWar (ibiblio): Southern Philippines, 27 February–4 July 1945（CMH Pub 72-40 的 HTML 轉載，Stephen J. Lofgren）',
  'https://www.ibiblio.org/hyperwar/USA/USA-C-SPhilippines/index.html',
  '2 月 28 日上午首波部隊在巴拉望島公主港登陸，艾克爾柏格在 B-17 上觀看。美國陸軍認定戰役結束於 7 月 4 日，實際持續到日本投降的消息傳來；東民答那峨的傷亡計到 8 月 15 日。'
  + '第 8 軍團約 2,100 人死亡、6,990 人受傷。日軍不在灘頭防守，改在內陸縱深長期抵抗；菲律賓游擊隊在登陸前騷擾日軍、提供情報，登陸後與美軍並肩作戰',
  ['startDate', 'attacker.commanders', 'attacker.casualtiesEstimate'], true);
const HYPERWAR_TRIUMPH_SOUTH = page1222('HyperWar (ibiblio): Triumph in the Philippines, Chapter XXX 與 Appendix H（CMH Pub 5-10 的 HTML 轉載）',
  'https://www.ibiblio.org/hyperwar/USA/USA-P-Triumph/USA-P-Triumph-H.html',
  '第 30 章：第 8 軍團可用的主要部隊為第 10 軍軍部、亞美利加師、第 24、31、40、41 步兵師與第 503 傘兵團級戰鬥隊；南部島嶼的日軍屬鈴木宗作的第 35 軍，計劃以第 30、100 師團在民答那峨中東部長期固守，山下奉文無意也無力增援。'
  + '附錄 H 菲律賓中部與南部小計（含民都洛與維薩亞斯航道，不含雷伊泰與薩馬主體）：美軍 2,070 人死亡、6,990 人受傷；日方原有 105,865 人（含平民約 14,780 人），被俘 2,695 人，8 月 15 日後投降 52,910 人，死亡 50,260 人（含病死、餓死）',
  ['attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.commanders', 'defender.forcesEstimate', 'defender.casualtiesEstimate'], true);
const WP_MINDANAO = wikipedia1222('Battle of Mindanao', 1389575729,
  '資訊框：March 10 – August 15, 1945；美方指揮官艾克爾柏格等。只用於民答那峨的起迄日，本筆的結束日取此', ['endDate']);
const WP_PALAWAN = wikipedia1222('Invasion of Palawan', 1370624069, '資訊框：28 February – 22 April 1945；指揮官艾克爾柏格、金凱德等，日方鈴木宗作', ['startDate']);
const WP_VISAYAS = wikipedia1222('Battle of the Visayas', 1389548342, '資訊框：March 18 – August 15, 1945；美方指揮官艾克爾柏格等，日方鈴木宗作等', ['endDate']);
const JAWP_SUZUKI_SOSAKU = jaWikipedia1222('鈴木宗作', 110915321, '第 35 軍司令官，1945 年 4 月 19 日戰死。只供核對漢字與職務');
const JAWP_MOROZUMI = jaWikipedia1222('両角業作', 110816222, '第 30 師團長，駐民答那峨。只供核對漢字與職務');
const JAWP_HARADA = jaWikipedia1222('原田次郎', 111037560, '第 100 師團長，駐民答那峨，統一指揮當地海軍部隊。只供核對漢字與職務');
const AWM_OBOE = page1222('Australian War Memorial: Australia’s OBOE operations (Allies in adversity)', 'https://www.awm.gov.au/visit/exhibitions/alliesinadversity/australia/oboe',
  '麥克阿瑟 1944 年底開始規劃 OBOE 系列作戰，由澳軍第 7、第 9 師執行，最後只進行 1、2、6 號。5 月 1 日第 26 步兵旅登陸打拉根，兩個月後第 7 師進攻巴厘巴板；布萊梅反對巴厘巴板作戰。整個系列近 600 名澳洲人死亡，當時與事後都被批評為不必要的犧牲', ['startDate']);
const AWM_MORSHEAD = page1222('Australian War Memorial: Lieutenant General Leslie James Morshead (P10676535)', 'https://www.awm.gov.au/collection/P10676535',
  '莫斯黑德 1944 年 5 月接掌第 1 軍，率該軍打完婆羅洲的最後幾場戰役', ['attacker.commanders']);
const AWM_TARAKAN = page1222('Australian War Memorial: Tarakan (PL1939)', 'https://www.awm.gov.au/collection/PL1939',
  '以第 9 師第 26 旅為基礎的旅級部隊 1945 年 5 月 1 日登陸；戰鬥持續到 8 月；機場與石油設施到戰爭結束仍未恢復運作。澳軍 225 人死亡，日軍 1,500 人以上死亡；以兵力比例計是 OBOE 系列中代價最高的一場',
  ['startDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const ANZAC_BORNEO = page1222('Anzac Portal (Department of Veterans’ Affairs): Borneo 1942–1945', 'https://anzacportal.dva.gov.au/resources/borneo-1942-1945',
  '打拉根登陸部隊為第 9 師第 26 旅級戰鬥群，旅長懷特黑德准將；原以為兩週內可攻下，最後的抵抗又過六週才結束。6 月 10 日第 9 師其餘部隊在汶萊灣一帶登陸，奪取納閩並解放汶萊。巴厘巴板約 230 名澳洲人死亡，作戰缺乏戰略目的',
  ['startDate', 'attacker.commanders']);
const WP_TARAKAN = wikipedia1222('Battle of Tarakan (1945)', 1370590565,
  '資訊框：1 May – 21 June 1945；指揮官 David Whitehead、Tadao Tokoi；15,532 人對 2,200 人；盟軍 251 人以上死亡、669 人以上受傷；日軍 1,540 人死亡、252 人被俘（8 月 15 日前）。內文：6 月 19 日遭遇最後的有組織抵抗，21 日懷特黑德宣布全島已確保；日方守軍主力為第 455 獨立步兵大隊與第 2 警備隊。日方指揮官的漢字未能以日文維基百科核對，不寫進指揮官欄',
  ['endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const AWM_NORTH_BORNEO = page1222('Australian War Memorial: North Borneo (PL1929)', 'https://www.awm.gov.au/collection/PL1929',
  'OBOE 6：1945 年 6 月 10 日第 24 旅登陸納閩、第 20 旅登陸汶萊，登陸幾乎未遇抵抗；直接目的是取得汶萊灣供英國太平洋艦隊使用。澳軍作戰到 8 月 15 日戰爭結束，114 名澳洲人死亡，日軍約 1,400 人死亡；第 9 師 7 月起重建當地民生設施',
  ['startDate', 'endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const WP_NORTH_BORNEO = wikipedia1222('Battle of North Borneo', 1383061179,
  '資訊框：10 June – 15 August 1945；指揮官 George Wootten 等，日方 Masao Baba 等；盟軍投入 29,000–30,000 人，情報估計北婆羅洲日軍約 8,800 人；澳軍 114 人死亡、221 人受傷；日軍至少 1,234 人死亡、130 人被俘',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.commanders', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const WP_LABUAN = wikipedia1222('Battle of Labuan', 1382218661, '資訊框座標 5.3203°N 115.2111°E；10–21 June 1945。只用於地圖位置與納閩的日期', ['startDate']);
const JAWP_BABA = jaWikipedia1222('馬場正郎', 111548326, '1944 年 12 月起任第 37 軍司令官。只供核對漢字與職務');
const AWM_BALIKPAPAN = page1222('Australian War Memorial: Balikpapan (PL1913)', 'https://www.awm.gov.au/collection/PL1913',
  'OBOE 2，1945 年 7 月 1 日第 7 師登陸，是二戰澳軍最後一次大型地面作戰；有組織的抵抗持續三週，之後到戰爭結束每天仍有接觸。澳軍 229 人死亡，日軍約 1,800 人死亡；布萊梅建議撤回支持，政府支持麥克阿瑟',
  ['startDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const ADB_MILFORD = page1222('Australian Dictionary of Biography: Edward James Milford (S. N. Gower)', 'https://adb.anu.edu.au/biography/milford-edward-james-11121',
  '1944 年 7 月接掌第 7 師，1945 年 5 月到莫羅泰完成巴厘巴板登陸的最後規劃，作戰 7 月 1 日開始，是澳洲部隊最大規模的兩棲攻擊', ['startDate', 'attacker.commanders']);
const WP_BALIKPAPAN = wikipedia1222('Battle of Balikpapan (1945)', 1379245881,
  '資訊框：1–21 July 1945；座標 1.2768°S 116.8277°E；指揮官 Edward Milford、Michiaki Kamada；盟軍 33,000 人；日方 8,400–10,000 人，其中戰鬥人員 3,100–3,900 人；澳軍 229 人死亡、634 人受傷；日軍 2,032 人死亡、63 人被俘',
  ['endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.commanders', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const JAWP_KAMADA = jaWikipedia1222('鎌田道章', 110170319, '1944 年 8 月任第 22 特別根據地隊司令官，1945 年 5 月升海軍中將，指揮巴厘巴板的日軍（含陸軍部隊）。只供核對漢字與職務');
const WP_BORNEO = wikipedia1222('Borneo campaign (1945)', 1389548276, '資訊框指揮官：麥克阿瑟、莫斯黑德、金凱德，日方鎌田道章、馬場正郎', ['attacker.commanders']);

// 第四批 4c（2026-12-22；太平洋規劃 v23 第 15 節）：封鎖與日本海軍的終結。
const NHHC_LIB = 'https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/';
const NHHC_WDR58 = page1222('Naval History and Heritage Command: Submarine Report, War Damage Report No. 58 (Bureau of Ships, U.S. Navy)', `${NHHC_LIB}w/war-damage-reports/submarine-report-vol1-war-damage-report-no58.html`,
  '統計期間 1941 年 12 月 7 日到 1945 年 8 月 15 日（美國日期）；海軍軍令部長 12 月 7 日下令對日無限制潛艦戰。陸海軍聯合評估委員會的統計：美國潛艦擊沉的噸位占美軍擊沉日本軍艦與商船總噸位的 54.6%，'
  + '計軍艦 201 艘、540,192 噸，500 總噸以上商船 1,113 艘、4,779,902 總噸。各種原因損失潛艦 52 艘。這是損害統計報告，不是戰役專頁',
  ['startDate', 'endDate', 'attacker.casualtiesEstimate', 'defender.casualtiesEstimate']);
const NHHC_SUB_LOSSES = page1222('Naval History and Heritage Command: United States Submarine Losses, World War II—Introduction', `${NHHC_LIB}u/united-states-submarine-losses/introduction.html`,
  '共損失潛艦 52 艘、軍官 374 人與士兵 3,131 人；其中 2 艘在大西洋，1 艘在巴拿馬外海碰撞沉沒，1 艘在珍珠港訓練時失事，其餘 48 艘直接或間接因敵方行動或作戰中觸礁而損失', ['attacker.casualtiesEstimate']);
const NHHC_NAVY_AT_WAR = page1222('Naval History and Heritage Command: U.S. Navy at War, 1941–1945: Official Reports (Fleet Admiral Ernest J. King)', 'https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/u/us-navy-at-war-final-official-report.html',
  '太平洋艦隊潛艦部隊 1943 年 2 月起由洛克伍德中將指揮；第 7 艦隊的潛艦由另一名指揮官統率，包括一些英國、荷蘭潛艦', ['attacker.commanders']);
const WP_PACIFIC_SUBMARINES = wikipedia1222('Allied submarines in the Pacific War', 1386863530,
  '資訊框：1941 – 1945。英國、荷蘭潛艦也參戰，數量比美國少；戰爭初期魚雷故障，Mark 14 魚雷的問題 1943 年 9 月才解決；稱對航運的作戰是日本經濟崩潰最具決定性的單一因素', []);
const HGRAM_YAMATO = hgram1222('H-Gram 044-3, “Operation Heaven Number One” (Ten-ichi-go)—the Death of Yamato, 7 April 1945 (Samuel J. Cox)', 'h-gram-044/h-044-3.html',
  '第 2 艦隊司令長官伊藤整一率大和號、輕巡洋艦矢矧號與 8 艘驅逐艦 1945 年 4 月 6 日出擊，計劃 8 日抵達沖繩西南外海。美軍截獲並破譯命令。米契爾指揮第 58 特遣艦隊攻擊，謝爾曼指揮 TG 58.3；投入艦載機 390 架。矢矧號 14 時 05 分、大和號 14 時 30 分沉沒，地點在沖繩以北 300 海里以上。'
  + '大和號 3,332 人中 3,055 人死亡，日方合計約 4,242 人死亡；美方損失飛機 10 架、12 人。伊藤與艦長隨艦沉沒',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.commanders', 'defender.forcesEstimate', 'defender.casualtiesEstimate']);
const WP_YAMATO = wikipedia1222('Operation Kikusui I', 1392551725,
  '資訊框：7 April 1945；座標 30.367°N 128.067°E；美方飛機 386 架；美方 97 人死亡、122 人受傷，含同日神風特攻擊中漢考克號等艦的損失；日方 4,137 人死亡，大和號、矢矧號與驅逐艦 4 艘沉沒',
  ['startDate', 'endDate', 'attacker.commanders', 'attacker.forcesEstimate', 'attacker.casualtiesEstimate', 'defender.commanders', 'defender.casualtiesEstimate']);
const JAWP_YAMATO = jaWikipedia1222('坊ノ岬沖海戦', 110673699, '名稱「坊ノ岬沖海戦」；屬天一號作戰；指揮官伊藤整一（戰死）、古村啓蔵；日方戰死 4,044 人。只供核對名稱與日方指揮官的漢字');
const JAWP_KOMURA = jaWikipedia1222('古村啓蔵', 111762931, '1945 年 1 月任第 2 水雷戰隊司令官，搭乘矢矧號參加坊之岬海戰，艦沉後獲救。只供核對漢字與職務');

const side =(factionName, faction, commanders, forcesEstimate, casualtiesEstimate) => ({ factionName, faction, commanders, forcesEstimate, casualtiesEstimate });
const cmd = (name, title) => ({ name, title });
const pair = (attacker, defender) => ({
  participants: [{ name: attacker, role: '進攻方', side: 'attacker' }, { name: defender, role: '防守方', side: 'defender' }],
  parties: { invader: attacker, defender },
});

export const PACIFICWAR_BATTLES = [
  {
    id: 'bat_pw_pearl_harbor_1941', name: '珍珠港事件', year: 1941, startDate: '1941-12-07', endDate: '1941-12-07',
    scale: 'operation', modes: ['air', 'naval'], theaters: ['central'],
    locationAncient: '夏威夷歐胡島珍珠港', locationModern: '美國夏威夷州歐胡島珍珠港',
    coordinates: [-172, 21.4],
    locationNote: '實際地點在夏威夷歐胡島珍珠港（約西經 158°），在地圖範圍外；標在地圖東緣、與珍珠港約同緯度的代表位置',
    summary: '日本海軍六艘航艦的艦載機分兩波奇襲珍珠港的美國太平洋艦隊與附近機場。美方戰艦五艘沉沒、三艘受損，太平洋戰爭由此開始。',
    attacker: side('日本', 'axis', [cmd('山本五十六', '聯合艦隊司令長官'), cmd('南雲忠一', '第一航空艦隊司令長官（機動部隊指揮官）')],
      '航艦 6 艘，艦載機 353 架分兩波攻擊', '不到 100 人；飛機 29 架'),
    defender: side('美國', 'allies', [cmd('金梅爾', '美國太平洋艦隊總司令'), cmd('蕭特', '美國陸軍夏威夷軍區司令')],
      '戰艦 8 艘、巡洋艦 8 艘、驅逐艦 30 艘、潛艦 4 艘、其他艦艇 73 艘；飛機 390 架',
      '死亡或失蹤 2,403 人（海軍 2,008、陸戰隊 109、陸軍 218、平民 68），受傷 1,178 人；戰艦 5 艘沉沒、3 艘受損，飛機 188 架被毀'),
    ...pair('日本', '美國'),
    victor: 'attacker', victorStatement: '美國太平洋艦隊的戰艦部隊遭重創，日方損失輕微',
    strategicOutcome: '美國次日對日宣戰',
    significance: '太平洋戰爭開始，美國正式參戰',
    relatedBattleIds: [], sources: [NHHC_PEARL, WP_PEARL],
  },
  {
    id: 'bat_pw_malaya_1941', name: '馬來亞戰役', year: 1941, startDate: '1941-12-08', endDate: '1942-02-15',
    scale: 'campaign', modes: ['land', 'amphibious'], theaters: ['southeastasia'],
    locationAncient: '馬來半島', locationModern: '馬來西亞半島與新加坡',
    coordinates: [102.24, 6.13],
    locationNote: '戰役範圍是整個馬來半島；地圖座標取日軍首次登陸的哥打巴魯作為代表位置',
    summary: '日軍在珍珠港事件同一天（馬來亞當地日期 12 月 8 日）登陸馬來半島，沿半島南下，英軍節節後撤，1 月 31 日退入新加坡島，2 月 15 日新加坡投降，戰役結束。',
    attacker: side('日本', 'axis', [cmd('山下奉文', '第 25 軍司令官')],
      '125,408 人、飛機 799 架、火砲 440 門以上、戰車 265 輛', '9,657–14,768 人傷亡（陣亡 3,507–5,240 人）'),
    defender: side('大英國協', 'allies', [cmd('白思華', '馬來亞英軍司令')],
      '130,246 人、飛機 253 架、火砲 810 門',
      '130,246–138,708 人傷亡，其中約 12 萬人以上被俘或失蹤（含新加坡戰役）；澳洲部隊 1,789 人陣亡、1,306 人受傷'),
    ...pair('日本', '大英國協'),
    victor: 'attacker', victorStatement: '日軍佔領馬來半島與新加坡',
    strategicOutcome: '英國在東南亞的主要基地新加坡失守，日軍得以南下荷屬東印度',
    significance: '連同新加坡，大英國協部隊約 13 萬人被俘（澳洲戰爭紀念館）',
    relatedBattleIds: ['bat_pw_singapore_1942'], sources: [AWM_MALAYA, WP_MALAYA],
  },
  {
    id: 'bat_pw_philippines_1941', name: '菲律賓戰役（1941–1942）', year: 1941, startDate: '1941-12-08', endDate: '1942-05-06',
    scale: 'campaign', modes: ['land', 'amphibious', 'siege'], theaters: ['philippines'],
    locationAncient: '菲律賓群島', locationModern: '菲律賓',
    coordinates: [120.48, 14.63],
    locationNote: '戰役範圍是菲律賓群島；地圖座標取主要戰場巴丹半島作為代表位置',
    summary: '日軍空襲菲律賓的美軍基地後在呂宋島等地登陸。美菲軍退守巴丹半島與科雷希多島，巴丹 4 月 9 日失守，5 月 6 日溫萊特交出科雷希多與菲律賓其他地方的其餘美軍（美國陸軍軍事史中心）；英文維基百科資訊框記戰役到 5 月 8 日。',
    attacker: side('日本', 'axis', [cmd('本間雅晴', '第 14 軍司令官')],
      '129,435 人、戰車 90 輛、飛機 541 架', '日方資料 11,225 人（陣亡 4,130、失蹤 287、受傷 6,808）；美方估計 17,000–19,000 人'),
    defender: side('美國、菲律賓', 'allies', [cmd('麥克阿瑟', '美國遠東陸軍司令'), cmd('溫萊特', '麥克阿瑟撤離後的駐菲美軍指揮官')],
      '151,000 人、戰車 108 輛、飛機 277 架', '陣亡 25,000 人、受傷 21,000 人、被俘 100,000 人'),
    ...pair('日本', '美國、菲律賓'),
    victor: 'attacker', victorStatement: '美菲軍投降，日軍佔領菲律賓',
    strategicOutcome: '美國在西太平洋的主要基地失守',
    significance: '被俘的美菲官兵隨後經歷巴丹死亡行軍',
    relatedBattleIds: [], sources: [NHHC_PHILIPPINES, NHHC_BATAAN, CMH_ASIATIC_PACIFIC, WP_PHILIPPINES],
  },
  {
    // 島上最高指揮官 Winfield S. Cunningham 不列入指揮官欄：中文譯名「坎寧安」會以名稱誤連到二戰歐洲的英國海軍將領坎寧安（同名誤連風險，比照歐洲前例）。
    id: 'bat_pw_wake_1941', name: '威克島戰役', year: 1941, startDate: '1941-12-08', endDate: '1941-12-23',
    scale: 'battle', modes: ['amphibious'], theaters: ['central'],
    locationAncient: '威克島', locationModern: '美國威克島',
    coordinates: [166.63, 19.29],
    summary: '日機在 12 月 8 日（威克島當地日期）空襲威克島。12 月 11 日日軍首次登陸被岸砲與戰機擊退，損失兩艘驅逐艦；12 月 23 日日軍再度登陸，守軍投降。'
      + '美方損失各來源不一：NHHC 記陸戰隊 49 人陣亡、32 人受傷，海軍 3 人陣亡、5 人受傷（受傷合計 37 人）；英文維基百科資訊框記受傷 49 人。',
    attacker: side('日本', 'axis', [cmd('梶岡定道', '攻略部隊指揮官')],
      '首次登陸（12 月 11 日）特別陸戰隊約 450 人；12 月 23 日登陸 1,500 人',
      '12 月 11 日陣亡 200 人以上、驅逐艦 2 艘沉沒；第二次登陸約 600 人傷亡'),
    defender: side('美國', 'allies', [cmd('德弗羅', '陸戰隊第 1 防禦營分遣隊指揮官')],
      '陸戰隊官兵 449 人（第 1 防禦營分遣隊與 VMF-211 戰鬥機中隊）、海軍 68 人、陸軍 5 人；另有平民 1,216 人',
      '52 人陣亡、49 人受傷、2 人失蹤、433 人被俘；平民 70 人死亡、1,104 人被拘留'),
    ...pair('日本', '美國'),
    victor: 'attacker', victorStatement: '守軍投降，日軍佔領威克島',
    strategicOutcome: '日軍取得中太平洋的前進據點，佔領到 1945 年 9 月 4 日',
    significance: '12 月 11 日是二戰中兩棲登陸被岸防砲火擊退的少數例子',
    relatedBattleIds: [], sources: [NHHC_WAKE, WP_WAKE],
  },
  {
    id: 'bat_pw_singapore_1942', name: '新加坡戰役', year: 1942, startDate: '1942-02-08', endDate: '1942-02-15',
    scale: 'battle', modes: ['land', 'siege'], theaters: ['southeastasia'],
    locationAncient: '新加坡島', locationModern: '新加坡',
    coordinates: [103.77, 1.35],
    summary: '日軍在 2 月 8 日至 9 日夜間登陸新加坡島西北部，2 月 15 日英軍失去島上的水庫，白思華接受無條件投降。',
    attacker: side('日本', 'axis', [cmd('山下奉文', '第 25 軍司令官')], '36,000 人、火砲 440 門', '陣亡 1,713–1,714 人、受傷 2,772–3,378 人'),
    defender: side('大英國協', 'allies', [cmd('白思華', '馬來亞英軍司令')], '85,000 人、火砲 300 門',
      '約 5,000 人死傷；被俘約 80,000 人（維基百科資訊框）至 130,000 人（澳洲戰爭紀念館，含馬來亞撤入的部隊）'),
    ...pair('日本', '大英國協'),
    victor: 'attacker', victorStatement: '英軍無條件投降',
    strategicOutcome: '日軍佔領新加坡，馬來亞戰役結束',
    significance: '澳洲戰爭紀念館稱之為英國史上最大的挫敗之一；戰前英國以新加坡為亞洲防衛核心的「新加坡戰略」隨之失敗',
    relatedBattleIds: ['bat_pw_malaya_1941'], sources: [AWM_SINGAPORE, WP_SINGAPORE],
  },
  {
    id: 'bat_pw_dutch_east_indies_1942', name: '荷屬東印度戰役', year: 1942, startDate: '1942-01-11', endDate: '1942-03-09',
    scale: 'campaign', modes: ['land', 'naval', 'amphibious'], theaters: ['southeastasia'],
    locationAncient: '荷屬東印度', locationModern: '印尼',
    coordinates: [106.83, -6.17],
    locationNote: '戰役範圍是荷屬東印度全境；地圖座標取首府巴達維亞（今雅加達）作為代表位置',
    summary: '日軍進攻荷屬東印度，盟軍（ABDA 司令部）艦隊在爪哇海海戰中敗北，荷屬東印度 3 月 9 日落入日軍之手。',
    attacker: side('日本', 'axis', [cmd('今村均', '第 16 軍司令官')],
      '107,800 人、軍艦 52 艘、潛艦 18 艘、飛機 609 架', '671 人陣亡'),
    defender: side('荷蘭、英國、美國、澳洲', 'allies', [cmd('多爾曼', '盟軍（ABDA）打擊部隊指揮官，爪哇海海戰中戰死')],
      '148,000 人（當地部隊 100,000、荷蘭正規軍 40,000、英美正規軍 8,000）、軍艦 33 艘、潛艦 41 艘、飛機 234 架',
      '2,384 人陣亡、100,000 人以上被俘；艦艇 24 艘沉沒'),
    ...pair('日本', '荷蘭、英國、美國、澳洲'),
    victor: 'attacker', victorStatement: '荷屬東印度軍投降，日軍佔領荷屬東印度',
    strategicOutcome: '日軍佔領荷屬東印度',
    significance: 'NHHC 認為盟軍 ABDA 聯合司令部的短暫混亂與最後的爪哇海海戰失敗，是聯軍作戰中一切可能出錯的教科書案例（H-Gram 003-2）',
    relatedBattleIds: ['bat_pw_java_sea_1942'], sources: [WP_DEI, NHHC_JAVA_SEA_CAMPAIGN, HGRAM_ABDA],
  },
  {
    id: 'bat_pw_java_sea_1942', name: '爪哇海戰', year: 1942, startDate: '1942-02-27', endDate: '1942-02-28',
    scale: 'battle', modes: ['naval'], theaters: ['southeastasia'],
    locationAncient: '爪哇海', locationModern: '印尼爪哇島北方的爪哇海',
    coordinates: [111, -5],
    locationNote: '交戰海域在爪哇島北方的爪哇海，地圖座標取維基百科資訊框的位置',
    summary: '盟軍打擊部隊殘部在爪哇海攔截進犯爪哇的日軍船團。缺乏空中掩護與通訊困難的盟軍艦隊落敗，指揮官多爾曼戰死。',
    attacker: side('日本', 'axis', [cmd('高木武雄', '日方艦隊指揮官')],
      '重巡洋艦 2 艘、輕巡洋艦 2 艘、驅逐艦 14 艘；運輸船 10 艘', '36 人陣亡；驅逐艦 3 艘受損'),
    defender: side('荷蘭、美國、英國、澳洲', 'allies', [cmd('多爾曼', '盟軍（ABDA）打擊部隊指揮官，戰死')],
      '重巡洋艦 2 艘、輕巡洋艦 3 艘、驅逐艦 9 艘', '2,300 人陣亡；輕巡洋艦 2 艘、驅逐艦 3 艘沉沒'),
    ...pair('日本', '荷蘭、美國、英國、澳洲'),
    victor: 'attacker', victorStatement: '盟軍艦隊落敗，未能阻止日軍登陸爪哇',
    strategicOutcome: '盟軍在荷屬東印度的海上力量瓦解',
    significance: '一戰日德蘭海戰以來規模最大的水面艦隊交戰（NHHC）',
    relatedBattleIds: ['bat_pw_dutch_east_indies_1942'], sources: [NHHC_JAVA, WP_JAVA],
  },
  {
    id: 'bat_pw_coral_sea_1942', name: '珊瑚海海戰', year: 1942, startDate: '1942-04-29', endDate: '1942-05-08',
    scale: 'battle', modes: ['naval', 'air'], theaters: ['south'],
    locationAncient: '珊瑚海北部', locationModern: '珊瑚海北部（澳洲東北方海域）',
    coordinates: [155, -15],
    locationNote: '航艦交戰在珊瑚海北部，地圖座標是代表位置',
    summary: '日軍為攻佔莫士比港先佔領圖拉吉，5 月 7 日起雙方航艦互相空襲。這是史上第一場雙方艦艇從未互相目視或直接砲擊的海戰。',
    attacker: side('日本', 'axis', [cmd('井上成美', '第四艦隊司令長官'), cmd('高木武雄', '機動部隊指揮官')],
      '艦隊航艦 2 艘、輕航艦 1 艘、巡洋艦 9 艘、驅逐艦 15 艘、運輸船 12 艘，艦載機 139 架',
      '966 人陣亡、飛機 69–97 架；輕航艦祥鳳號沉沒，航艦翔鶴號重創'),
    defender: side('美國、澳洲', 'allies', [cmd('弗萊徹', '第 17 特遣艦隊司令'), cmd('克雷斯', '美澳巡洋艦支隊指揮官')],
      '艦隊航艦 2 艘、巡洋艦 8 艘、驅逐艦 14 艘，艦載機 128 架',
      '715 人陣亡、飛機 69 架；航艦列星頓號、驅逐艦辛斯號、油輪尼奧肖號沉沒，約克鎮號受損'),
    ...pair('日本', '美國、澳洲'),
    victorStatement: '日方戰術勝利，但攻佔莫士比港的作戰中止（NHHC）',
    strategicOutcome: '日軍自珍珠港事件以來的攻勢首次受阻；翔鶴號重創，無法參加中途島海戰（NHHC）',
    significance: '美國海軍對日本的第一場大型艦隊交戰',
    relatedBattleIds: [], sources: [NHHC_CORAL, WP_CORAL],
  },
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
  {
    // 日本文明也有本戰役（bat_jp_guadalcanal_1942）：攻方美國、指揮官范德格里夫特，守方指揮官百武晴吉，兵力與損失「待確認」，只有年份。
    // 兩邊各自保留（規劃第 5.1 節）；本筆的日期與數字來自 NHHC 與維基百科，和日本頁沒有矛盾。
    id: 'bat_pw_guadalcanal_1942', name: '瓜達康納爾島戰役', year: 1942, startDate: '1942-08-07', endDate: '1943-02-07',
    scale: 'campaign', modes: ['land', 'naval', 'air', 'amphibious'], theaters: ['south'],
    locationAncient: '英屬所羅門群島瓜達康納爾島', locationModern: '索羅門群島瓜達康納爾島',
    coordinates: [160.02, -9.45],
    locationNote: '戰役範圍包括瓜島與周邊海域；地圖座標取維基百科資訊框的位置（瓜島北岸）',
    summary: '1942 年 8 月 7 日陸戰隊第 1 師登陸瓜達康納爾島與圖拉吉，這是美國海軍在太平洋的第一次兩棲攻勢。雙方在島上與周邊海域反覆爭奪六個月，'
      + '日軍多次增援與奪回機場的行動都失敗，1943 年 2 月 7 日夜間最後一批日軍撤離。',
    attacker: side('美國、澳洲、紐西蘭等', 'allies', [cmd('范德格里夫特', '陸戰隊第 1 師師長'), cmd('海爾賽', '南太平洋區域司令')],
      '地面部隊 60,000 人以上',
      '約 7,100 人死亡、近 8,000 人受傷（NHHC）；艦艇 29 艘、飛機 615 架損失（維基百科資訊框）'),
    defender: side('日本', 'axis', [cmd('百武晴吉', '第 17 軍司令官')],
      '地面部隊 36,200 人',
      '至少 19,200 人死亡（維基百科資訊框：其中約 8,500 人戰死）、1,000 人被俘；艦艇 38 艘、飛機 683 架損失；10,652 人撤出'),
    ...pair('美國、澳洲、紐西蘭等', '日本'),
    victor: 'attacker', victorStatement: '日軍撤出瓜達康納爾島',
    strategicOutcome: '日本在南太平洋轉入守勢（NHHC）',
    significance: 'NHHC 認為連同中途島海戰，瓜島的勝利可能是太平洋戰爭的轉捩點',
    relatedBattleIds: ['bat_pw_savo_island_1942', 'bat_pw_santa_cruz_1942', 'bat_pw_naval_guadalcanal_1942'], sources: [NHHC_GUADALCANAL, NHHC_GUADALCANAL_END, WP_GUADALCANAL],
  },
  {
    id: 'bat_pw_savo_island_1942', name: '薩沃島海戰', year: 1942, startDate: '1942-08-09', endDate: '1942-08-09',
    scale: 'battle', modes: ['naval'], theaters: ['south'],
    locationAncient: '英屬所羅門群島薩沃島附近海域', locationModern: '索羅門群島薩沃島附近海域',
    coordinates: [159.817, -9.133],
    locationNote: '交戰海域在瓜達康納爾島西北的薩沃島附近，地圖座標取維基百科資訊框的位置',
    summary: '盟軍登陸瓜達康納爾島後，日本海軍第 8 艦隊以巡洋艦 7 艘、驅逐艦 1 艘從拉包爾與卡維恩沿「狹道」南下，夜襲掩護登陸部隊的盟軍艦艇。'
      + '盟軍措手不及，美國巡洋艦 3 艘沉沒、澳洲巡洋艦 1 艘自沉，日方只受輕傷，三川軍一沒有攻擊盟軍運輸船即返航。日方稱「第一次所羅門海戰」。'
      + '日期：NHHC 戰役頁記 8 月 9 日，NHHC 戰鬥序列頁與英文維基百科資訊框記 8 月 8–9 日。',
    attacker: side('日本', 'axis', [cmd('三川軍一', '第 8 艦隊司令長官')],
      'NHHC：巡洋艦 7 艘、驅逐艦 1 艘（英文維基百科：重巡洋艦 5、輕巡洋艦 2、驅逐艦 1）',
      'NHHC：只受輕傷；英文維基百科：58 人死亡，重巡洋艦 2 艘與輕巡洋艦 1 艘受損'),
    defender: side('美國、澳洲', 'allies', [cmd('克拉奇利', '盟軍警戒部隊指揮官（英國海軍）'), cmd('特納', '兩棲部隊指揮官')],
      'NHHC：警戒部隊巡洋艦 8 艘、驅逐艦 15 艘，實際參戰巡洋艦 5 艘、驅逐艦 7 艘（英文維基百科：重巡洋艦 6、輕巡洋艦 2、驅逐艦 15）',
      'NHHC：1,023 人死亡、709 人受傷，巡洋艦 4 艘損失（美國 3 艘、澳洲 1 艘）；英文維基百科：1,077 人死亡'),
    ...pair('日本', '美國、澳洲'),
    victor: 'attacker', victorStatement: '盟軍巡洋艦 4 艘損失，日方只受輕傷（NHHC）',
    strategicOutcome: '日艦沒有攻擊盟軍運輸船即返航；NHHC 認為若運輸船也被擊毀，瓜島戰役與太平洋戰爭的下一階段可能有不同發展',
    significance: 'NHHC 稱這是美國海軍單一艦隊交戰中最慘重的失敗',
    relatedBattleIds: ['bat_pw_guadalcanal_1942'], sources: [NHHC_SAVO, NHHC_SAVO_OOB, WP_SAVO, JAWP_MIKAWA],
  },
  {
    id: 'bat_pw_santa_cruz_1942', name: '聖克魯斯群島海戰', year: 1942, startDate: '1942-10-26', endDate: '1942-10-26',
    scale: 'battle', modes: ['naval', 'air'], theaters: ['south'],
    locationAncient: '英屬所羅門群島聖克魯斯群島北方海域', locationModern: '索羅門群島聖克魯斯群島北方海域',
    coordinates: [164, -8],
    locationNote: '交戰海域在聖克魯斯群島北方（NHHC），地圖座標取維基百科資訊框的概略位置',
    summary: '日本陸軍進攻瓜島亨德森機場時，日本海軍把航艦與其他大型艦艇部署在所羅門群島南部附近，企圖誘出並擊敗盟軍艦隊。10 月 26 日上午雙方在聖克魯斯群島北方以艦載機互相攻擊，'
      + '美方航艦 1 艘沉沒、1 艘重創後撤出戰區；日方 2 艘航艦也嚴重受損、損失飛機 99 架，同樣撤退。日方稱「南太平洋海戰」。'
      + '日期：NHHC 記 10 月 26 日，英文維基百科資訊框記 10 月 25–27 日。',
    attacker: side('日本', 'axis', [cmd('近藤信竹', '第 2 艦隊司令長官'), cmd('南雲忠一', '第 3 艦隊司令長官')],
      '英文維基百科：艦隊航艦 3、輕航艦 1、戰艦 4、重巡洋艦 8、輕巡洋艦 2、驅逐艦 24、飛機 199 架',
      'NHHC：飛機 99 架，2 艘航艦、重巡洋艦 1 艘、輕巡洋艦 1 艘嚴重受損；英文維基百科：400–500 人死亡'),
    defender: side('美國', 'allies', [cmd('金凱德', '兩支航艦部隊的統一指揮官'), cmd('默里', '大黃蜂號航艦群指揮官')],
      '英文維基百科：艦隊航艦 2、戰艦 1、重巡洋艦 3、輕巡洋艦 3、驅逐艦 14、飛機 136 架',
      'NHHC：航艦 1 艘沉沒、1 艘重創，驅逐艦 1 艘沉沒、2 艘重創，飛機 81 架；英文維基百科：266 人死亡'),
    ...pair('日本', '美國'),
    victor: 'attacker', victorStatement: '美艦被迫撤出戰區，日方取得戰術勝利（NHHC）',
    strategicOutcome: '日本無法補充損失的老練飛行員，航艦部隊此後不再大規模參與瓜島戰役（NHHC）',
    significance: 'NHHC 認為日方飛行員的損失有助於盟軍取得較長期的戰略優勢',
    relatedBattleIds: ['bat_pw_guadalcanal_1942'], sources: [NHHC_SANTA_CRUZ, NHHC_ONI_SANTA_CRUZ, WP_SANTA_CRUZ, JAWP_KONDO, JAWP_NAGUMO],
  },
  {
    id: 'bat_pw_naval_guadalcanal_1942', name: '瓜達康納爾海戰', year: 1942, startDate: '1942-11-12', endDate: '1942-11-15',
    scale: 'battle', modes: ['naval', 'air'], theaters: ['south'],
    locationAncient: '英屬所羅門群島瓜達康納爾島附近海域', locationModern: '索羅門群島瓜達康納爾島附近海域',
    coordinates: [159.895, -9.186],
    locationNote: '交戰海域在瓜達康納爾島周邊，地圖座標取維基百科資訊框的位置',
    summary: '11 月上旬日本組織運輸船團，載運 7,000 名部隊與裝備增援瓜達康納爾島，並派海軍部隊砲擊亨德森機場。第一夜，卡拉漢的支援群遭遇阿部弘毅含戰艦 2 艘的砲擊部隊，'
      + '美艦受到重創，卡拉漢、斯科特陣亡；之後威利斯·李以戰艦 2 艘、驅逐艦 4 艘臨時編成的特遣艦隊在薩沃島周邊迎擊日艦。美國海軍阻止了砲擊，並擊沉大部分運輸船。日方稱「第三次所羅門海戰」。',
    attacker: side('日本', 'axis', [cmd('阿部弘毅', '挺身攻擊隊（第 11 戰隊）指揮官，負傷'), cmd('近藤信竹', '第 2 艦隊司令長官'), cmd('田中賴三', '第 2 水雷戰隊司令官，指揮運輸作戰')],
      'NHHC：運輸船團載運部隊 7,000 人；英文維基百科：戰艦 2、重巡洋艦 6、輕巡洋艦 4、驅逐艦 22、運輸船 11',
      'NHHC：戰艦 2 艘、重巡洋艦 1 艘、驅逐艦 3 艘、運輸船 11 艘、飛機 64 架；英文維基百科：1,900 人死亡（不含運輸船損失）'),
    defender: side('美國', 'allies', [cmd('卡拉漢', '第 67.4 支援群指揮官，陣亡'), cmd('斯科特', '少將，在亞特蘭大號上陣亡'), cmd('威利斯·李', '第 64 特遣艦隊指揮官')],
      '英文維基百科：艦隊航艦 1、戰艦 2、重巡洋艦 2、輕巡洋艦 3、驅逐艦 13（第一夜重巡洋艦 2、輕巡洋艦 3、驅逐艦 8；第二夜戰艦 2、驅逐艦 4）',
      'NHHC：輕巡洋艦 2 艘、驅逐艦 4 艘、飛機 35 架，另有驅逐艦 3 艘受損；英文維基百科：第一階段輕巡洋艦 2 艘、驅逐艦 4 艘沉沒，第二階段驅逐艦 3 艘沉沒，飛機 36 架，共 1,732 人死亡'),
    ...pair('日本', '美國'),
    victor: 'defender', victorStatement: '美國海軍阻止日軍砲擊亨德森機場，並擊沉大部分運輸船（NHHC）',
    strategicOutcome: '日本驅逐所羅門群島東部盟軍的最後一次重大嘗試失敗（NHHC）',
    significance: '卡拉漢、斯科特是二戰中唯二在水面交戰陣亡的美國海軍將官（NHHC）',
    relatedBattleIds: ['bat_pw_guadalcanal_1942'], sources: [NHHC_NBG, NHHC_NBG_OOB, NHHC_NBG_SUMMARY, WP_NBG, JAWP_ABE, JAWP_KONDO, JAWP_TANAKA],
  },
  {
    id: 'bat_pw_kokoda_1942', name: '科科達小徑戰役', year: 1942, startDate: '1942-07-21', endDate: '1942-11-16',
    scale: 'campaign', modes: ['land'], theaters: ['south'],
    locationAncient: '巴布亞領地科科達小徑', locationModern: '巴布亞紐幾內亞科科達小徑',
    coordinates: [147.74, -8.88],
    locationNote: '戰役沿翻越歐文史坦利山脈的科科達小徑展開；地圖座標取科科達村（維基百科資訊框的位置）',
    summary: '珊瑚海海戰後，日軍改由陸路進攻莫士比港，7 月 21 日在巴布亞北岸登陸，沿科科達小徑翻越歐文史坦利山脈南下，一路擊退澳軍。'
      + '日軍其後奉命後撤，澳軍從伊奧里拜瓦一路追擊，11 月 2 日收復科科達，11 月 10 日在奧伊維—戈拉里獲勝，日軍退回北岸的布納—戈納。',
    attacker: side('日本', 'axis', [cmd('堀井富太郎', '南海支隊長'), cmd('百武晴吉', '第 17 軍司令官')],
      '13,500 人', '約 2,050 人，含患病約 4,500 人'),
    defender: side('澳洲、美國', 'allies', [cmd('布雷米', '澳洲陸軍總司令、盟軍西南太平洋地面部隊總司令'), cmd('艾倫', '澳洲第 7 師師長'), cmd('瓦西', '收復科科達時的第 7 師師長與馬魯布拉部隊指揮官')],
      '30,000 人', '625 人陣亡、1,055 人受傷、4,000 人以上患病'),
    ...pair('日本', '澳洲、美國'),
    victor: 'defender', victorStatement: '日軍由陸路奪取莫士比港的攻勢失敗，退回巴布亞北岸（Anzac Portal）',
    strategicOutcome: '日軍放棄攻取莫士比港，轉為固守布納—戈納（Anzac Portal）',
    significance: '澳洲戰爭紀念館稱之為澳洲在二戰中可說最重要的戰役：澳洲人在此死亡最多，日軍也在此最接近澳洲',
    relatedBattleIds: ['bat_pw_buna_gona_1942'], sources: [DVA_KOKODA, AWM_KOKODA, WP_KOKODA],
  },
  {
    id: 'bat_pw_buna_gona_1942', name: '布納–戈納戰役', year: 1942, startDate: '1942-11-16', endDate: '1943-01-23',
    scale: 'battle', modes: ['land'], theaters: ['south'],
    locationAncient: '巴布亞領地北岸布納、戈納、薩納南達', locationModern: '巴布亞紐幾內亞北岸布納、戈納、薩納南達',
    coordinates: [148.35, -8.65],
    locationNote: '戰場是巴布亞北岸布納到戈納一帶的海岸據點群；地圖座標取維基百科資訊框的位置',
    summary: '科科達小徑戰役後，日軍退到巴布亞北岸的布納、戈納、薩納南達構築據點，並由拉包爾增援固守。澳軍與美軍從 11 月中旬起反覆強攻，戈納 12 月 9 日、布納 1943 年 1 月 2 日、薩納南達 1 月 23 日失守（美國陸軍軍事史中心）。'
      + '澳洲稱之為「灘頭陣地之戰」。結束日各來源不一：美國陸軍軍事史中心記薩納南達 1 月 23 日失守，Anzac Portal 記最後的抵抗在 1 月 21 日瓦解，英文維基百科資訊框記 1 月 22 日。',
    attacker: side('澳洲、美國', 'allies', [cmd('赫林', '新幾內亞部隊指揮官'), cmd('瓦西', '澳洲第 7 師師長'), cmd('艾克爾柏格', '美國第 1 軍軍長')],
      '總計 20,000 人以上',
      'Anzac Portal：6,400 人以上陣亡或受傷（其中澳洲約 3,400 人）；英文維基百科：1,991 人陣亡、12,300 人以上受傷或患病'),
    defender: side('日本', 'axis', [cmd('安田義達', '海軍陸戰隊指揮官，戰死')],
      '最初 5,500–6,500 人，總計 11,000–12,000 人',
      'Anzac Portal：約 9,500 人死亡；英文維基百科：約 7,000 人死亡（戰死約 4,000 人，其餘死於疾病）、1,200 名傷患後送、250 人以上被俘'),
    ...pair('澳洲、美國', '日本'),
    victor: 'attacker', victorStatement: '盟軍攻佔布納、戈納與薩納南達，日本在巴布亞的作戰結束（Anzac Portal）',
    strategicOutcome: '日本攻取莫士比港的企圖終結，盟軍得以在新幾內亞轉守為攻（Anzac Portal）',
    significance: '美國陸軍軍事史中心稱以空運補給地面部隊是這場戰役的突出成就；Anzac Portal 指出此後澳洲人感到新幾內亞的主動權已轉到盟軍手上',
    relatedBattleIds: ['bat_pw_kokoda_1942'], sources: [CMH_PAPUA, DVA_BEACHHEADS, WP_BUNA_GONA, JAWP_YASUDA],
  },
  {
    id: 'bat_pw_bismarck_sea_1943', name: '俾斯麥海海戰', year: 1943, startDate: '1943-03-02', endDate: '1943-03-04',
    scale: 'battle', modes: ['air', 'naval'], theaters: ['south'],
    locationAncient: '俾斯麥海（新幾內亞萊城附近）', locationModern: '巴布亞紐幾內亞萊城附近海域',
    coordinates: [148.25, -7.25],
    locationNote: '交戰海域在新幾內亞萊城附近，地圖座標取維基百科條目的位置',
    summary: '日軍從拉包爾派出運輸船團增援新幾內亞的萊城。盟軍事先截獲情報，美澳航空部隊以低空掠海轟炸等戰術連續攻擊三天，8 艘運輸船全數沉沒。'
      + '戰後盟軍飛機奉命搜索海面，攻擊日軍救生艇與木筏上的倖存者。',
    attacker: side('美國、澳洲', 'allies', [cmd('肯尼', '盟軍西南太平洋航空部隊司令')],
      '戰鬥機 154 架、輕轟炸機 34 架、中型轟炸機 41 架、重轟炸機 39 架（Anzac Portal）',
      '約 13 名機組員陣亡、飛機 6 架損失'),
    defender: side('日本', 'axis', [cmd('木村昌福', '護航驅逐艦部隊指揮官')],
      '運輸船 8 艘、驅逐艦 8 艘，載陸軍約 7,000 人與海軍陸戰隊約 400 人；戰鬥機約 100 架掩護',
      '運輸船 8 艘、驅逐艦 4 艘沉沒，另 4 艘重創；約 2,890 人陣亡或溺斃，約 3,800 人獲救；戰鬥機損失 Anzac Portal 記約 50 至 60 架，維基百科資訊框記 15 架'),
    ...pair('美國、澳洲', '日本'),
    victor: 'attacker', victorStatement: '日軍運輸船 8 艘全數沉沒（Anzac Portal）',
    strategicOutcome: '日軍從拉包爾經海路增援萊城的船團遭殲滅',
    significance: '麥克阿瑟稱之為「決定性的空中交戰」；Anzac Portal 稱之為西南太平洋區域的關鍵戰役之一',
    relatedBattleIds: [], sources: [DVA_BISMARCK, WP_BISMARCK],
  },
  {
    id: 'bat_pw_new_georgia_1943', name: '新喬治亞戰役', year: 1943, startDate: '1943-06-30', endDate: '1943-10-07',
    scale: 'campaign', modes: ['amphibious', 'land', 'naval'], theaters: ['south'],
    locationAncient: '英屬所羅門群島新喬治亞群島', locationModern: '索羅門群島新喬治亞群島',
    coordinates: [157.333, -8.5],
    locationNote: '範圍含新喬治亞島、倫多瓦島、科隆班加拉島與維拉拉維拉島；地圖座標取維基百科資訊框的位置（新喬治亞島）',
    summary: '盟軍沿所羅門群島北上，目標是新喬治亞島的蒙達機場。6 月 20、21 日陸戰隊與陸軍先在塞吉角登陸，6 月 30 日主力在新喬治亞島多處與南方的倫多瓦島登陸。'
      + '日軍指揮官佐佐木登節節抵抗，蒙達 8 月 5 日、拜羅科 8 月 25 日失守，殘部渡過庫拉灣撤往科隆班加拉島。海爾賽越過科隆班加拉，改攻防守較弱的維拉拉維拉島；'
      + '日軍 9 月底到 10 月初撤出科隆班加拉，10 月 6–7 日夜間撤出維拉拉維拉最後的部隊，同夜爆發維拉拉維拉海戰。期間的庫拉灣、科隆班加拉、維拉灣等海戰不另立條目。'
      + '範圍：本筆採新喬治亞群島整體（英文維基百科資訊框 6 月 30 日到 10 月 7 日）；NHHC 稱這一段為中所羅門戰役。',
    attacker: side('盟軍', 'allies', [cmd('特納', '兩棲部隊指揮官（登陸時）'), cmd('格里斯沃爾德', '第 14 軍軍長')],
      '英文維基百科：約 43,000 人',
      '美國陸軍官方戰史（轉載）：美軍在新喬治亞陣亡與傷重死亡 1,094 人、受傷 3,873 人；英文維基百科：盟軍 1,195 人死亡、3,873 人受傷、飛機 93 架'),
    defender: side('日本', 'axis', [cmd('佐佐木登', '南東支隊長，新喬治亞島日軍指揮官')],
      '英文維基百科：10,500 人；NHHC：日軍從科隆班加拉撤出約 9,000 人',
      '英文維基百科：1,671 人死亡、飛機 358 架'),
    ...pair('盟軍', '日本'),
    victor: 'attacker', victorStatement: '盟軍攻下蒙達機場（CMH），日軍撤出科隆班加拉與維拉拉維拉（NHHC）',
    strategicOutcome: '盟軍取得新喬治亞群島的機場，海爾賽越過日軍兵力較多的科隆班加拉、改攻維拉拉維拉（NHHC）',
    significance: 'NHHC 指出 10 月 6–7 日的維拉拉維拉海戰是中所羅門戰役最後一場主要戰鬥，也是日方在這場戰爭中最後一次重大勝利',
    relatedBattleIds: [], sources: [HGRAM_CENTRAL_SOLOMONS, HGRAM_VELLA_LAVELLA, CMH_NEW_GEORGIA, HYPERWAR_CARTWHEEL_NG, WP_NEW_GEORGIA, JAWP_SASAKI],
  },
  {
    id: 'bat_pw_bougainville_1943', name: '布干維爾戰役', year: 1943, startDate: '1943-11-01', endDate: '1944-03-27',
    scale: 'campaign', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '布干維爾島奧古斯塔皇后灣托羅基納角', locationModern: '巴布亞紐幾內亞布干維爾島',
    coordinates: [155.1, -6.02],
    locationNote: '美軍灘頭在布干維爾島中部西岸的奧古斯塔皇后灣；地圖座標取維基百科資訊框的位置',
    summary: '車輪作戰不直接攻佔拉包爾，改在周邊建立據點加以孤立；在布干維爾島建機場，可讓戰鬥機與戰術轟炸機的航程涵蓋拉包爾。島上日軍集中在南北兩端的機場，美軍選在中部西岸奧古斯塔皇后灣的托羅基納角登陸，那裡守軍只有約 2,000 至 3,000 人。'
      + '登陸前盟軍先在 10 月 25–27 日佔領東南方的特雷熱里群島。11 月 1 日陸戰隊第 3 師約 14,000 人上岸，當夜出擊的日本艦隊被擊退（奧古斯塔皇后灣海戰），11 月 5 日、11 日美軍航艦空襲拉包爾，日方取消以巡洋艦部隊反擊灘頭的計畫。'
      + '11 月 24–25 日夜間美軍驅逐艦攔截日方運兵驅逐艦（聖喬治角海戰，不另立條目）；12 月 15 日陸軍第 14 軍接替第 1 兩棲軍；1944 年 2 月 14 日盟軍攻佔綠島。'
      + '1944 年 3 月日軍穿越山區對灘頭與機場發動大反攻，3 月 27 日反攻結束、日軍開始撤退。之後澳軍接手布干維爾的佔領，並對殘餘日軍發動攻勢直到戰爭結束（NHHC），這一段不併入本筆的日期與數字。',
    attacker: side('美國', 'allies', [cmd('海爾賽', '第 3 艦隊司令，負責規劃與作戰'), cmd('威爾金森', '第 3 艦隊兩棲部隊指揮官，指揮整個作戰到 11 月 16 日'),
      cmd('范德格里夫特', '第 1 兩棲軍軍長（登陸時）'), cmd('蓋格', '11 月 9 日接掌第 1 兩棲軍'), cmd('格里斯沃爾德', '第 14 軍軍長，12 月 15 日接替第 1 兩棲軍')],
      'NHHC：11 月 1 日登陸陸戰隊第 3 師 14,000 人與海軍工兵 400 多人（英文維基百科：登陸兵力 14,321 人）',
      '美國陸軍官方戰史（轉載）：第 1 兩棲軍到 12 月 15 日陣亡 293 人、受傷 1,071 人、失蹤 95 人；1944 年 3 月日軍反攻期間第 14 軍陣亡 263 人'),
    defender: side('日本', 'axis', [cmd('百武晴吉', '第 17 軍司令官'), cmd('草鹿任一', '南東方面艦隊司令長官')],
      'NHHC：布干維爾島與鄰近小島有第 17 軍約 40,000 名戰鬥部隊與 20,000 名建設部隊，登陸點附近守軍約 2,000 至 3,000 人；英文維基百科：估計 45,000 至 65,000 人',
      '美國陸軍官方戰史（轉載）：到 12 月 15 日陸戰隊第 3 師清點日軍屍體 2,100 具；1944 年 3 月反攻中陣亡超過 5,000 人、受傷超過 3,000 人'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍守住托羅基納灘頭與機場，1944 年 3 月日軍大反攻失敗（CMH）',
    strategicOutcome: 'CMH 指出布干維爾的勝利孤立了所羅門群島剩餘的日軍；12 月 17 日起盟軍陸基戰鬥機與戰術轟炸機頻繁空襲拉包爾（NHHC）',
    significance: '布干維爾的機場讓拉包爾進入盟軍陸基戰鬥機與戰術轟炸機的航程，是車輪作戰孤立拉包爾的關鍵（NHHC）',
    relatedBattleIds: ['bat_pw_empress_augusta_bay_1943', 'bat_pw_rabaul_raids_1943'],
    sources: [HGRAM_BOUGAINVILLE, CMH_BOUGAINVILLE, HYPERWAR_CARTWHEEL_BOUG, WP_BOUGAINVILLE, JAWP_HYAKUTAKE, JAWP_KUSAKA],
  },
  {
    id: 'bat_pw_empress_augusta_bay_1943', name: '奧古斯塔皇后灣海戰', year: 1943, startDate: '1943-11-01', endDate: '1943-11-02',
    scale: 'battle', modes: ['naval'], theaters: ['south'],
    locationAncient: '布干維爾島奧古斯塔皇后灣外海', locationModern: '巴布亞紐幾內亞布干維爾島奧古斯塔皇后灣外海',
    coordinates: [155.15, -6.4],
    locationNote: '梅里爾把攔截點選在奧古斯塔皇后灣以西（NHHC）；地圖座標取維基百科資訊框的位置',
    summary: '美軍登陸布干維爾島當天，大森仙太郎率重巡洋艦 2 艘等從拉包爾出擊，原本要護送運兵驅逐艦逆登陸，途中改為只以艦隊攻擊奧古斯塔皇后灣的美軍運輸船。'
      + '梅里爾事先由偵察機掌握日艦動向，11 月 2 日凌晨率第 39 特遣艦隊在灣口以西攔截。日方輕巡洋艦與驅逐艦各 1 艘沉沒、另 4 艘重創；美方驅逐艦福特號艦尾被魚雷炸斷，但無艦沉沒，灘頭得以確保。'
      + '日方稱「布干維爾島沖海戰」。',
    attacker: side('日本', 'axis', [cmd('大森仙太郎', '第 5 戰隊司令官，托羅基納攔截部隊指揮官')],
      'NHHC：重巡洋艦 2、輕巡洋艦 2、驅逐艦 6（英文維基百科同，另列飛機 100 架）',
      'NHHC：輕巡洋艦 1 艘、驅逐艦 1 艘沉沒，重巡洋艦 2 艘、驅逐艦 2 艘重創；人員死亡各說 198 至 658 人（NHHC H-Gram，Morison 估 320 人）；天亮後的空襲損失飛機約 25 架（H-Gram；NHHC 戰役頁記 17 架）'),
    defender: side('美國', 'allies', [cmd('梅里爾', '第 39 特遣艦隊指揮官')],
      'NHHC：輕巡洋艦 4 艘與 2 個驅逐艦分隊（英文維基百科：驅逐艦 8 艘）',
      'NHHC：7 艘受損，無艦沉沒；驅逐艦福特號 18 人死亡、17 人受傷（H-Gram）；英文維基百科：19 人死亡'),
    ...pair('日本', '美國'),
    victor: 'defender', victorStatement: '日艦被擊退，布干維爾的初期灘頭得以確保（NHHC）',
    strategicOutcome: '日艦沒能攻擊奧古斯塔皇后灣的登陸部隊，大森作戰失敗後被解職（NHHC H-Gram）',
    significance: 'NHHC 指出大森原想重演三川軍一在薩沃島的夜襲，結果被事先掌握日艦動向的梅里爾攔截',
    relatedBattleIds: ['bat_pw_bougainville_1943'],
    sources: [NHHC_EMPRESS_AUGUSTA, HGRAM_EMPRESS_AUGUSTA, WP_EMPRESS_AUGUSTA, JAWP_EMPRESS_AUGUSTA, JAWP_OMORI],
  },
  {
    id: 'bat_pw_rabaul_raids_1943', name: '拉包爾空襲', year: 1943, startDate: '1943-11-02', endDate: '1943-11-11',
    scale: 'battle', modes: ['air'], theaters: ['south'],
    locationAncient: '新不列顛島拉包爾', locationModern: '巴布亞紐幾內亞新不列顛島拉包爾',
    coordinates: [152.168, -4.199],
    locationNote: '空襲目標是拉包爾港內（Simpson Harbor）的日本艦艇與周邊機場；地圖座標取維基百科資訊框的位置',
    summary: '本筆指 1943 年 11 月 2–11 日盟軍為掩護布干維爾登陸對拉包爾的一組空襲。11 月 2 日肯尼的第 5 航空隊轟炸拉包爾港內的日本艦艇。日方從特魯克派栗田健男的重巡洋艦部隊進駐拉包爾，準備攻擊布干維爾的登陸部隊；'
      + '海爾賽手上沒有可以對抗的重巡洋艦，命謝爾曼的航艦部隊在 11 月 5 日空襲拉包爾，港內 7 艘巡洋艦 6 艘受損，日方取消反擊。11 月 11 日美軍再以 5 艘航艦空襲，擊沉驅逐艦 1 艘，並擊退日機對航艦的反擊。'
      + '12 月 17 日起盟軍陸基飛機從布干維爾頻繁空襲拉包爾（NHHC），不併入本筆。',
    attacker: side('美國', 'allies', [cmd('海爾賽', '第 3 艦隊司令'), cmd('謝爾曼', '第 38 特遣艦隊指揮官'), cmd('肯尼', '第 5 航空隊司令')],
      'NHHC H-Gram：11 月 5 日航艦 2 艘（薩拉托加號、普林斯頓號）出動飛機 97 架；11 月 11 日艦隊航艦 3 艘、輕航艦 2 艘；英文維基百科：艦載機 282 架、陸基飛機 349 架',
      'NHHC H-Gram：11 月 2 日第 5 航空隊損失轟炸機與戰鬥機 18 架；11 月 5 日損失戰鬥機 5 架、轟炸機 5 架（含操作損失共 13 架），飛行員與機組員 15 人陣亡或失蹤；11 月 11 日日機反擊時損失復仇者式 6 架、地獄貓式 8 架，航艦未被命中'),
    defender: side('日本', 'axis', [cmd('草鹿任一', '南東方面艦隊司令長官'), cmd('栗田健男', '重巡洋艦部隊指揮官')],
      'NHHC H-Gram：11 月 5 日港內巡洋艦 7 艘，防空戰鬥機原估 150 架以上，航艦飛行隊 11 月 1 日進駐後實際更多；英文維基百科：巡洋艦 10、驅逐艦 11、飛機 200 架',
      'NHHC H-Gram：11 月 5 日巡洋艦 6 艘受損、其中 4 艘重創；11 月 11 日驅逐艦 1 艘沉沒，輕巡洋艦與驅逐艦各 1 艘重創，反擊美方航艦的日機約 35 架被擊落；英文維基百科：驅逐艦 1 艘沉沒、巡洋艦 4 艘重創、2 艘輕傷，飛機 52 架'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '日方巡洋艦部隊重創，取消反擊布干維爾登陸部隊（NHHC H-Gram）',
    strategicOutcome: 'NHHC 寫明空襲達成保護布干維爾灘頭、不受強大日本水面部隊攻擊的目的；日方航艦飛行隊損失慘重，殘部撤回特魯克',
    significance: 'NHHC 指出這是珍珠港事件以來雙方第一次以航艦攻擊防守如此嚴密的主要基地',
    relatedBattleIds: ['bat_pw_bougainville_1943'], sources: [NHHC_RABAUL_STRIKES, HGRAM_RABAUL, WP_RABAUL, JAWP_KUSAKA],
  },
  {
    id: 'bat_pw_lae_1943', name: '萊城戰役', year: 1943, startDate: '1943-09-04', endDate: '1943-09-16',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '澳洲託管新幾內亞領地胡昂灣萊城', locationModern: '巴布亞紐幾內亞莫羅貝省萊城',
    coordinates: [147.0, -6.733],
    locationNote: '登陸灘頭在萊城以東，空降點納扎布在萊城西北的馬卡姆河谷；地圖座標取維基百科資訊框的位置',
    summary: '盟軍以鉗形攻勢攻取日軍在胡昂灣的基地萊城。9 月 4 日伍滕的澳軍第 9 師由巴比的美軍第 7 兩棲部隊載運，在萊城以東登陸；'
      + '9 月 5 日美軍第 503 傘兵團從莫士比港起飛，空降奪取萊城西北馬卡姆河谷的納扎布機場，CMH 稱這是美軍在太平洋的第一次空降作戰；9 月 7 日起運輸機把瓦西的澳軍第 7 師運進納扎布。'
      + '兩師從東、西兩面夾擊，9 月 16 日都抵達萊城，第 7 師先進城（AWM）。當地日軍屬安達二十三的第 18 軍，主力是中野英光的第 51 師團，近 6,500 人翻山突圍。'
      + '南方的薩拉馬瓦 9 月 11 日由澳軍第 5 師與美軍一個團攻下（CMH），不併入本筆。萊城之後成為盟軍的前進海軍基地，納扎布成為主要空軍基地（CMH）。',
    attacker: side('盟軍', 'allies', [cmd('伍滕', '澳軍第 9 師師長'), cmd('瓦西', '澳軍第 7 師師長'), cmd('巴比', '美軍第 7 兩棲部隊指揮官')],
      'AWM：澳軍第 9 師（海上登陸）、第 7 師（空運進納扎布）與美軍第 503 傘兵團；總人數待考',
      'AWM：澳軍第 9 師陣亡 150 人，第 7 師戰鬥中陣亡 38 人，另有 59 人在莫士比港的飛機事故中喪生'),
    defender: side('日本', 'axis', [cmd('安達二十三', '第 18 軍司令官'), cmd('中野英光', '第 51 師團長')],
      '待考',
      'AWM：約 1,500 人陣亡、約 2,000 人被俘，近 6,500 人突圍逃脫'),
    ...pair('盟軍', '日本'),
    victor: 'attacker', victorStatement: '澳軍第 7、第 9 師 9 月 16 日攻下萊城（CMH、AWM）',
    strategicOutcome: '萊城成為盟軍的前進海軍基地，納扎布成為主要空軍基地（CMH）；AWM 指出近 6,500 名日軍突圍逃脫',
    significance: 'CMH 稱納扎布空降是美軍在太平洋的第一次空降作戰',
    relatedBattleIds: [], sources: [AWM_LAE, CMH_LAE, WP_LAE, WP_SALAMAUA_LAE, JAWP_ADACHI, JAWP_NAKANO],
  },
  {
    id: 'bat_pw_cape_gloucester_1943', name: '格洛斯特角戰役', year: 1943, startDate: '1943-12-26', endDate: '1944-01-16',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '澳洲託管新幾內亞領地新不列顛島格洛斯特角', locationModern: '巴布亞紐幾內亞新不列顛島格洛斯特角',
    coordinates: [148.417, -5.45],
    locationNote: '登陸海灘在格洛斯特角東側，目標是岬角北端的兩座機場；地圖座標取維基百科資訊框的位置',
    summary: '盟軍在新不列顛島西部建立據點，控制新幾內亞與新不列顛之間的海峽。12 月 15 日美國陸軍先在南岸的阿拉維登陸（CMH），不併入本筆。'
      + '12 月 26 日魯珀特斯的陸戰隊第 1 師在格洛斯特角東側的海灘登陸，目標是岬角北端的兩座機場；守軍是松田巌的第 65 旅團等部，上級為第 17 師團長酒井康。'
      + '陸戰隊攻佔機場後，1 月在阿奧吉里嶺（Aogiri Ridge）與 660 高地擊退日軍反擊，NHHC 記這段登陸作戰到 1944 年 1 月 16 日。'
      + '1944 年 2 月 23 日今村均命酒井的部隊撤回拉包爾，陸戰隊之後沿北岸推進到塔拉西亞（美國陸軍官方戰史），不併入本筆的日期與數字。',
    attacker: side('美國', 'allies', [cmd('魯珀特斯', '陸戰隊第 1 師師長')],
      '美國陸軍官方戰史（轉載）：突擊部隊為陸戰隊第 1 師兩個團級戰鬥隊與第 12 陸戰隊防禦營等；陸戰隊專刊（轉載）：松田巌估計上岸的陸戰隊約 2,500 人，只有實際人數的一成',
      '美國陸軍官方戰史與陸戰隊專刊（轉載）：陸戰隊第 1 師在整個西新不列顛作戰陣亡 310 人、受傷 1,083 人（含 1 月 16 日以後；英文維基百科資訊框同列這組數字），本筆日期範圍內的數字待考'),
    defender: side('日本', 'axis', [cmd('松田巌', '第 65 旅團長，格洛斯特角日軍指揮官'), cmd('酒井康', '第 17 師團長')],
      '待考',
      '英文維基百科：2,000 人死亡；陸戰隊專刊（轉載）：陸戰隊第 1 師的傷亡約為日方估計傷亡的四分之一'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '陸戰隊攻佔格洛斯特角機場，日軍反擊失敗（陸戰隊專刊）',
    strategicOutcome: '盟軍取得新不列顛島西部，突破新幾內亞與新不列顛之間的海峽；美國陸軍官方戰史指出格洛斯特角始終沒有成為重要的空軍基地',
    significance: 'CMH 把阿拉維、格洛斯特角與阿德默勒爾蒂群島寫成包圍、孤立拉包爾的一環；美國陸軍官方戰史評估這兩次登陸的戰略重要性低於車輪作戰的其他行動',
    relatedBattleIds: [], sources: [NHHC_CAPE_GLOUCESTER, CMH_NEW_BRITAIN, HYPERWAR_GREEN_INFERNO, HYPERWAR_CARTWHEEL_GLOUCESTER, WP_CAPE_GLOUCESTER, JAWP_SAKAI, JAWP_MATSUDA],
  },
  {
    id: 'bat_pw_admiralty_islands_1944', name: '阿德默勒爾蒂群島戰役', year: 1944, startDate: '1944-02-29', endDate: '1944-05-18',
    scale: 'campaign', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '澳洲託管新幾內亞領地阿德默勒爾蒂群島', locationModern: '巴布亞紐幾內亞馬努斯省',
    coordinates: [147.267, -2.033],
    locationNote: '首波登陸在洛斯內格羅斯島東岸的莫莫特機場附近，之後擴及馬努斯島與外圍島嶼；地圖座標取維基百科資訊框的位置',
    summary: '群島英文為 Admiralty Islands，又譯海軍部群島，在新不列顛島西北。麥克阿瑟原訂 4 月 1 日左右進攻，空軍偵察認為守軍薄弱後，改為立即「武力偵察」。'
      + '2 月 29 日蔡斯率騎兵第 1 師約 1,000 人在洛斯內格羅斯島登陸，奪取莫莫特機場附近的陣地；Yoshio Ezaki 大佐（漢字未核對）指揮的守軍兵力占優，連夜反擊，但沒有突破美軍防線。'
      + '騎兵第 1 師（師長斯威夫特）陸續增援，之後登陸馬努斯島、攻下洛倫高機場；洛斯內格羅斯 3 月底肅清，外圍島嶼 4 月攻佔，克呂格 5 月 18 日正式宣布作戰結束（美國陸軍官方戰史）。'
      + '群島的錫阿德勒港成為太平洋最大的海軍基地之一，配合新不列顛的據點完成對拉包爾的包圍（CMH）。',
    attacker: side('美國', 'allies', [cmd('克呂格', '阿拉莫部隊指揮官'), cmd('斯威夫特', '騎兵第 1 師師長'), cmd('蔡斯', '騎兵第 1 旅旅長，首波登陸部隊指揮官')],
      '美國陸軍官方戰史（轉載）：分配給阿德默勒爾蒂作戰的兵力共 45,110 人，2 月 29 日首波約 1,000 人；英文維基百科：35,000 人',
      '美國陸軍官方戰史（轉載）：整個作戰騎兵第 1 師陣亡 326 人、受傷 1,189 人、失蹤 4 人'),
    defender: side('日本', 'axis', [cmd('Yoshio Ezaki（漢字未核對）', '大佐，第 51 運輸聯隊長，阿德默勒爾蒂群島守軍指揮官')],
      '美國陸軍官方戰史（轉載）：2 月初守軍有 2 個步兵大隊、第 51 運輸聯隊與數個海軍分遣隊；英文維基百科：4,000 人',
      '美國陸軍官方戰史（轉載）：騎兵第 1 師回報埋葬日軍 3,280 人、俘虜 75 人，克呂格估計日軍另自行處理約 1,100 具屍體'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '騎兵第 1 師佔領莫莫特、洛倫高機場與錫阿德勒港（美國陸軍官方戰史）',
    strategicOutcome: '群島提供兩座重轟炸機機場與兩座航艦機型機場，錫阿德勒港成為太平洋最大的海軍基地之一；之後三個月完成包圍，孤立拉包爾約 10 萬名日軍（CMH）',
    significance: 'CMH 稱孤立拉包爾的作戰奠定此後「蛙跳」（leap-frog）的模式',
    relatedBattleIds: [], sources: [CMH_ADMIRALTIES_BOOK, CMH_NEW_BRITAIN, HYPERWAR_CARTWHEEL_ADMIRALTIES, WP_ADMIRALTIES],
  },
  {
    id: 'bat_pw_tarawa_1943', name: '塔拉瓦戰役', year: 1943, startDate: '1943-11-20', endDate: '1943-11-23',
    scale: 'battle', modes: ['amphibious'], theaters: ['central'],
    locationAncient: '吉爾伯特群島塔拉瓦環礁貝提歐島', locationModern: '吉里巴斯塔拉瓦環礁貝提歐島',
    coordinates: [172.93, 1.35],
    summary: '美軍進攻吉爾伯特群島（電流行動），陸戰隊第 2 師在塔拉瓦環礁的貝提歐島登陸。潮水使後續登陸艇擱淺在礁盤外，官兵只能涉水數百碼上岸，傷亡慘重。'
      + '激戰三天後，島上有組織的抵抗在 11 月 23 日結束，日軍守備部隊幾乎全數戰死。'
      + '日方兵力各來源不一：英文維基百科資訊框記守軍 2,636 人與建設勞工 2,200 人；NHHC H-Gram 025-1 記超過 4,500 名日軍。',
    attacker: side('美國', 'allies', [cmd('霍蘭·史密斯', '第 5 兩棲部隊地面部隊指揮官'), cmd('朱利安·史密斯', '陸戰隊第 2 師師長')],
      '35,000 人（陸戰隊 18,000 人）',
      '陸戰隊 1,009 人陣亡、2,101 人受傷；護航航艦利斯康灣號遭潛艦擊沉，646 人死亡'),
    defender: side('日本', 'axis', [cmd('柴崎惠次', '塔拉瓦守備部隊指揮官，戰死')],
      '守軍 2,636 人與建設勞工 2,200 人（朝鮮人 1,200、日本人 1,000）；戰車 14 輛',
      '4,690 人死亡（含勞工）；17 名士兵與 129 名朝鮮勞工被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍攻佔貝提歐島，日軍守備部隊幾乎全滅',
    strategicOutcome: '美軍取得進攻馬紹爾群島的跳板，並確保與夏威夷之間的交通線（NHHC）',
    significance: '美軍傷亡之高出乎官兵與美國民眾意料（NHHC）；尼米茲下令全面檢討，教訓用在之後的瓜加林登陸（H-Gram 026-1）',
    relatedBattleIds: [], sources: [NHHC_TARAWA, NHHC_TARAWA_LANDINGS, { ...HGRAM_KWAJALEIN, claims: [] }, HGRAM_GALVANIC, WP_TARAWA],
  },
  {
    id: 'bat_pw_kwajalein_1944', name: '瓜加林戰役', year: 1944, startDate: '1944-01-31', endDate: '1944-02-06',
    scale: 'battle', modes: ['amphibious'], theaters: ['central'],
    locationAncient: '馬紹爾群島瓜加林環礁', locationModern: '馬紹爾群島瓜加林環礁',
    coordinates: [167.73, 8.72],
    locationNote: '戰鬥分在環礁北端的羅伊—那慕爾與南端的瓜加林島，地圖座標取維基百科資訊框的位置',
    summary: '美軍進攻馬紹爾群島（燧發槍行動），同時攻擊瓜加林環礁南北兩端：陸戰隊第 4 師登陸北端的羅伊—那慕爾，陸軍第 7 步兵師登陸南端的瓜加林島。'
      + '美軍運用塔拉瓦的教訓，先由水下爆破隊偵察海灘、以兩棲車越過礁盤，傷亡遠低於塔拉瓦。',
    attacker: side('美國', 'allies', [cmd('特納', '兩棲部隊指揮官'), cmd('霍蘭·史密斯', '第 5 兩棲部隊地面部隊指揮官'), cmd('哈利·施密特', '陸戰隊第 4 師師長')],
      '46,670 人', '372 人陣亡（羅伊—那慕爾 195、南部 177）'),
    defender: side('日本', 'axis', [cmd('秋山門造', '瓜加林守備部隊指揮官，戰死')],
      '羅伊—那慕爾 3,563 人、南部 5,112 人（NHHC）',
      '羅伊—那慕爾只有 91 人、南部只有 174 人被俘，其餘幾乎全數戰死（維基百科資訊框：陣亡約 7,800 人）'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍攻佔瓜加林環礁',
    strategicOutcome: '美軍取得馬紹爾群島的主要基地，繼續向中太平洋推進',
    significance: 'H-Gram 026-1 認為塔拉瓦的教訓在此付諸實行，證明尼米茲直取瓜加林的決定正確；日軍也因此改採內陸坑道防禦',
    relatedBattleIds: [], sources: [HGRAM_KWAJALEIN, WP_KWAJALEIN],
  },
  {
    id: 'bat_pw_hollandia_1944', name: '荷蘭迪亞戰役', year: 1944, startDate: '1944-04-22', endDate: '1944-06-06',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '荷屬新幾內亞荷蘭迪亞', locationModern: '印尼巴布亞省查亞普拉',
    coordinates: [140.717, -2.533],
    locationNote: '荷蘭迪亞即今查亞普拉；地圖座標取維基百科條目的位置',
    summary: '麥克阿瑟越過日軍在韋瓦克、漢薩灣的重兵集結，4 月 22 日在荷蘭迪亞的塔納梅拉灣、洪堡灣登陸（雷克利斯行動），四天內奪下機場，荷蘭迪亞隨即成為盟軍的大型基地（美國陸軍軍事史中心）。'
      + '同日東方的艾塔佩另有一路登陸，本筆的日期、兵力與傷亡只計荷蘭迪亞。日軍第 6 飛行師團向西撤往薩爾米。',
    attacker: side('美國', 'allies', [cmd('麥克阿瑟', '西南太平洋戰區總司令'), cmd('艾克爾柏格', '美國第 1 軍軍長')],
      '約 30,000 人', '152 人陣亡、1,057 人受傷'),
    defender: side('日本', 'axis', [cmd('稻田正純', '第 6 飛行師團長代理')],
      '11,000 人', '3,300 人陣亡、300 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍奪下荷蘭迪亞的機場，建立大型基地（美國陸軍軍事史中心）',
    strategicOutcome: '盟軍一次躍進新幾內亞北岸，進度比預定提前兩個月（美國陸軍軍事史中心）',
    significance: '繞過日軍重兵據點的跳躍式登陸；荷蘭迪亞成為之後向比亞克推進的空中掩護基地，第 8 軍團 1944 年 9 月也在此設司令部（美國陸軍軍事史中心）',
    relatedBattleIds: [], sources: [CMH_HOLLANDIA, WP_HOLLANDIA, JAWP_INADA],
  },
  {
    id: 'bat_pw_biak_1944', name: '比亞克島戰役', year: 1944, startDate: '1944-05-27', endDate: '1944-08-20',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['south'],
    locationAncient: '荷屬新幾內亞海爾芬克灣比亞克島', locationModern: '印尼巴布亞省比亞克島',
    coordinates: [136, -1],
    locationNote: '地圖座標取維基百科條目的位置（全島的概略位置）',
    summary: '美軍 5 月 27 日登陸比亞克島，日軍拚死固守，日本也一度集結海空兵力試圖增援。美國第 6 軍團司令克呂格到 8 月 20 日才宣布作戰結束（美國陸軍軍事史中心）；英文維基百科資訊框記 8 月 17 日。'
      + '日方守將葛目直幸 7 月自決，海軍的千田貞敏也戰死。',
    attacker: side('美國', 'allies', [cmd('克呂格', '第 6 軍團司令'), cmd('富勒', '第 41 步兵師師長'), cmd('艾克爾柏格', '美國第 1 軍軍長')],
      '地面步兵 12,000 人、火砲 29 門、戰車 12 輛；另有海軍第 77.2 任務群與第 5、第 13 航空軍',
      '地面 438 人陣亡、2,361 人受傷、7,234 人非戰鬥減員；海軍 22 人陣亡、14 人失蹤、68 人受傷'),
    defender: side('日本', 'axis', [cmd('葛目直幸', '步兵第 222 聯隊長，自決'), cmd('千田貞敏', '第 28 根據地隊司令官，戰死')],
      '地面 11,400 人與輕戰車一個中隊；海上戰艦 1、巡洋艦 4、驅逐艦 8；飛機最初 18 架，增至 166 架',
      '約 4,700 人陣亡、約 200 人被俘，受傷人數不明'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍佔領比亞克島（美國陸軍軍事史中心）',
    strategicOutcome: '日本為增援比亞克，把卡羅林與馬里亞納約一半的岸基飛機調到新幾內亞西部，隨即得知美軍艦隊出現在馬里亞納（美國陸軍軍事史中心）',
    significance: '日軍拚死固守，作戰拖到 8 月才宣布結束；比亞克的爭奪牽動了日本在馬里亞納作戰前的海空兵力部署（美國陸軍軍事史中心）',
    relatedBattleIds: [], sources: [CMH_BIAK, WP_BIAK, JAWP_KUZUME, JAWP_SENDA],
  },
  {
    id: 'bat_pw_saipan_1944', name: '塞班島戰役', year: 1944, startDate: '1944-06-15', endDate: '1944-07-09',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['central'],
    locationAncient: '馬里亞納群島塞班島', locationModern: '美國北馬里亞納群島塞班島',
    coordinates: [145.75, 15.18],
    summary: '美軍進攻馬里亞納群島（征糧者行動），6 月 15 日陸戰隊第 2、第 4 師在塞班島登陸，日軍守備部隊頑強抵抗，7 月 9 日美軍宣告肅清全島。'
      + '島上大量平民死於交戰、日軍殺害或自殺，NHHC 記約 22,000 人，維基百科資訊框記 8,000 至 10,000 人。',
    attacker: side('美國', 'allies', [cmd('史普魯恩斯', '第 5 艦隊司令'), cmd('特納', '兩棲與攻擊部隊指揮官'), cmd('霍蘭·史密斯', '第 5 兩棲部隊指揮官')],
      '攻擊部隊 71,034 人', '傷亡 26,000 人，其中 5,000 人死亡'),
    defender: side('日本', 'axis', [cmd('齋藤義次', '塞班島陸軍守備部隊指揮官，自殺'), cmd('南雲忠一', '中部太平洋方面艦隊司令長官，自殺')],
      '陸軍 25,469 人、海軍 6,160 人，共 31,629 人',
      '25,144 人以上死亡（至 8 月 15 日掩埋）、1,810 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍佔領塞班島',
    strategicOutcome: '日本的「絕對國防圈」被突破，B-29 轟炸機可由此轟炸東京（NHHC）；東條內閣隨後總辭',
    significance: 'NHHC 稱之為當時美國對日作戰中最大膽、也最令人不安的行動',
    relatedBattleIds: ['bat_pw_philippine_sea_1944', 'bat_pw_guam_1944', 'bat_pw_tinian_1944'], sources: [NHHC_SAIPAN, HGRAM_FORAGER, WP_SAIPAN],
  },
  {
    id: 'bat_pw_guam_1944', name: '關島戰役（1944）', year: 1944, startDate: '1944-07-21', endDate: '1944-08-10',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['central'],
    locationAncient: '馬里亞納群島關島（日軍佔領下的美國屬地）', locationModern: '美國關島',
    coordinates: [144.6631, 13.4028],
    locationNote: '登陸灘頭在關島西岸的阿桑與阿加特；地圖座標取維基百科資訊框的位置',
    summary: '征糧者行動的一環。收復關島的登陸原定 6 月 18 日，因菲律賓海海戰與塞班島的激烈抵抗延後一個多月；7 月 21 日陸戰隊第 3 師在阿桑、第 1 臨時旅在阿加特登陸，陸軍第 77 步兵師隨後投入。'
      + '日軍反覆逆襲，7 月 25 日夜最後一次萬歲衝鋒被擊退，28 日奧羅特半島肅清；美軍向北推進，8 月 10 日蓋格宣布有組織的抵抗結束，少數日軍在叢林中躲到日本投降後。'
      + '名稱加年份，以區別 1941 年 12 月日軍佔領關島之戰（本模組未收）。登陸日期：NHHC 與英文維基百科記 7 月 21 日，美國陸軍軍事史中心戰役簡介記 7 月 20 日。',
    attacker: side('美國', 'allies', [cmd('蓋格', '第 3 兩棲軍軍長'), cmd('康諾利', '第 53 特遣艦隊（南方攻擊部隊）指揮官')],
      '英文維基百科：總計 65,787 人（另列海軍與陸戰隊 37,292 人、陸軍 19,245 人，兩項相加和總計不符）',
      '英文維基百科：1,760 人死亡、6,012 人受傷（至 1944 年 8 月 10 日）'),
    defender: side('日本', 'axis', [cmd('高品彪', '第 29 師團長，戰死'), cmd('小畑英良', '第 31 軍司令官，自殺')],
      'NHHC：約 19,000 人；英文維基百科：陸軍 11,500 人、海軍 5,000 人、航空 2,000 人，共 18,500 人',
      '英文維基百科：18,377 人死亡、1,250 人被俘（至 1945 年 8 月 31 日）；平民 600 人以上死亡'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍收復關島，蓋格 8 月 10 日宣布有組織的抵抗結束（NHHC）',
    strategicOutcome: '關島成為支援收復菲律賓的大型後勤基地（NHHC）',
    significance: 'NHHC 指出這是收復並解放 1941 年 12 月 7 日被日軍佔領的美國屬地',
    relatedBattleIds: ['bat_pw_saipan_1944', 'bat_pw_tinian_1944'], sources: [NHHC_GUAM, CMH_MARIANAS, WP_GUAM, JAWP_TAKASHINA, JAWP_OBATA],
  },
  {
    id: 'bat_pw_tinian_1944', name: '天寧島戰役', year: 1944, startDate: '1944-07-24', endDate: '1944-08-01',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['central'],
    locationAncient: '馬里亞納群島天寧島', locationModern: '美國北馬里亞納群島天寧島',
    coordinates: [145.633, 15],
    locationNote: '天寧島在塞班島西南不到 6 英里（NHHC）；地圖座標取維基百科條目的位置',
    summary: '天寧島在塞班島西南不到 6 英里，美軍抽調在塞班島作戰的部隊直接渡海進攻。7 月 24 日陸戰隊第 2 師在天寧鎮外海佯攻，第 4 師在西北的白色海灘登陸，駐塞班島的陸軍重砲隔海支援。'
      + '美軍穩定南進，8 月 1 日宣布肅清全島；約 9,000 名日軍大多戰死或自殺，平民自殺遠少於塞班島。之後天寧島成為轟炸日本本土的主要基地，投下原子彈的部隊也從這裡出發。'
      + '登陸日期：NHHC 與英文維基百科記 7 月 24 日，美國陸軍軍事史中心戰役簡介記 7 月 23 日。',
    attacker: side('美國', 'allies', [cmd('哈利·施密特', '第 5 兩棲軍軍長'), cmd('特納', '第 51 特遣艦隊（聯合遠征部隊）指揮官')],
      '英文維基百科：40,000 人',
      'NHHC：389 人陣亡、1,816 人受傷；英文維基百科：岸上 290 人死亡、1,515 人受傷、24 人失蹤，海上 63 人死亡、177 人受傷'),
    defender: side('日本', 'axis', [cmd('角田覺治', '第 1 航空艦隊司令長官，戰死')],
      'NHHC：約 9,000 人（英文維基百科同）',
      'NHHC：大多戰死或自殺，俘虜很少；英文維基百科：5,745 人死亡、404 人被俘；平民 2,610 人死亡'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '1944 年 8 月 1 日宣布天寧島肅清（NHHC）',
    strategicOutcome: '天寧島 1944 年 12 月起成為戰略轟炸日本本土的主要基地，執行兩次原子彈任務的第 509 混合大隊 1945 年 5 月進駐北機場（NHHC）',
    significance: 'NHHC 指出天寧島常被稱為太平洋戰爭中「完美」的兩棲作戰',
    relatedBattleIds: ['bat_pw_saipan_1944', 'bat_pw_guam_1944'], sources: [NHHC_TINIAN, CMH_MARIANAS, WP_TINIAN, JAWP_KAKUTA],
  },
  {
    id: 'bat_pw_philippine_sea_1944', name: '菲律賓海海戰', year: 1944, startDate: '1944-06-19', endDate: '1944-06-20',
    scale: 'battle', modes: ['naval', 'air'], theaters: ['central'],
    locationAncient: '菲律賓海（塞班島以西）', locationModern: '菲律賓海',
    coordinates: [130, 20],
    locationNote: '交戰海域在塞班島以西數百海里，地圖座標取維基百科條目的位置',
    summary: '美軍登陸塞班島後，日本海軍發動「阿號作戰」，以第一機動艦隊尋求艦隊決戰。19 日日機分四波攻擊美國第 58 特遣艦隊，多被擊落（「馬里亞納獵火雞」），'
      + '航艦大鳳號、翔鶴號也被美國潛艦擊沉；20 日傍晚美機反擊，擊沉飛鷹號。日本航艦航空兵力從此一蹶不振。日本稱馬里亞納海戰。',
    attacker: side('日本', 'axis', [cmd('小澤治三郎', '第一機動艦隊司令長官')],
      '航艦 9 艘、艦載機 440 架，兵力 30,000 人（NHHC）；另有岸基飛機約 300 架（維基百科資訊框）',
      '艦隊航艦 2 艘（大鳳、翔鶴）、輕航艦 1 艘（飛鷹）、油輪 2 艘沉沒；飛機 550–645 架；估計 2,987 人死亡'),
    defender: side('美國', 'allies', [cmd('史普魯恩斯', '第 5 艦隊司令'), cmd('米契爾', '第 58 特遣艦隊司令')],
      '航艦 15 艘、飛機 905 架，兵力近 100,000 人',
      '戰艦 1 艘受損、飛機 123 架、109 人死亡'),
    ...pair('日本', '美國'),
    victor: 'defender', victorStatement: '日本航艦部隊與海軍航空兵力遭到摧毀（NHHC）',
    strategicOutcome: '日本無法阻止美軍佔領馬里亞納群島',
    significance: 'NHHC 認為此役摧毀了日本海軍航空兵力的骨幹',
    relatedBattleIds: ['bat_pw_saipan_1944'], sources: [NHHC_PHILIPPINE_SEA, NHHC_TURKEY_SHOOT, WP_PHILIPPINE_SEA],
  },
  {
    id: 'bat_pw_peleliu_1944', name: '貝里琉戰役', year: 1944, startDate: '1944-09-15', endDate: '1944-11-27',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['central'],
    locationAncient: '帛琉群島貝里琉島', locationModern: '帛琉貝里琉島',
    coordinates: [134.25, 7],
    summary: '為掩護麥克阿瑟進攻菲律賓的右翼，美軍進攻帛琉群島（僵局二號行動）。陸戰隊第 1 師 9 月 15 日登陸貝里琉，師長預言四天可以拿下，'
      + '但日軍改採縱深防禦，以烏穆爾布羅戈山區的坑道陣地頑抗。陸軍第 81 步兵師 10 月 20 日接替陸戰隊，11 月 27 日才宣告肅清。',
    attacker: side('美國', 'allies', [cmd('魯珀特斯', '陸戰隊第 1 師師長'), cmd('蓋格', '第 3 兩棲軍軍長')],
      '47,561 人', '1,544 人陣亡、6,843 人受傷'),
    defender: side('日本', 'axis', [cmd('井上貞衛', '第 14 師團長'), cmd('中川州男', '貝里琉守備部隊指揮官，自殺')],
      '南帛琉群島 12,393 人，其中貝里琉與恩格塞布斯約 10,900 人',
      '近 11,000 人死亡，只有 301 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍佔領貝里琉島',
    strategicOutcome: '美軍取得帛琉南部，確保進攻雷伊泰的側翼（NHHC）',
    significance: '日軍放棄灘頭決戰、改以坑道縱深防禦的轉變，在此戰中充分展現（NHHC）',
    relatedBattleIds: [], sources: [NHHC_PELELIU, WP_PELELIU, USMCU_GEIGER],
  },
  {
    id: 'bat_pw_leyte_gulf_1944', name: '雷伊泰灣海戰', year: 1944, startDate: '1944-10-23', endDate: '1944-10-26',
    scale: 'battle', modes: ['naval', 'air'], theaters: ['philippines'],
    locationAncient: '菲律賓雷伊泰灣及周邊海域', locationModern: '菲律賓雷伊泰灣、錫布延海、蘇里高海峽、薩馬島外海、恩加尼奧角外海',
    coordinates: [125.355, 10.37],
    locationNote: '四場交戰分散在菲律賓中部與東北方約 100,000 平方英里的海域，地圖座標取維基百科資訊框的位置（雷伊泰灣）',
    summary: '美軍登陸雷伊泰島後，日本海軍發動「捷號作戰」，兵分三路：小澤治三郎的航艦主力從北方誘敵，把海爾賽的第 3 艦隊引開；西村祥治的部隊在蘇里高海峽被第 7 艦隊擊潰；'
      + '栗田健男的中央部隊在錫布延海損失戰艦武藏號，穿過聖貝納迪諾海峽後在薩馬島外海只遇上護航航艦群，最後撤退。NHHC 記雙方近 200,000 人、282 艘艦艇參戰，是史上最大的海戰之一。',
    attacker: side('日本', 'axis', [cmd('栗田健男', '中央部隊指揮官'), cmd('小澤治三郎', '北方部隊（航艦主力）指揮官'), cmd('西村祥治', '南方分遣隊指揮官')],
      '約 70 艘艦艇（艦隊航艦 1、輕航艦 3、戰艦 7 等）、飛機 300 架以上（含岸基）',
      '約 12,000 人死亡；26 艘艦艇沉沒（艦隊航艦 1、輕航艦 3、戰艦 3、重巡洋艦 6、輕巡洋艦 4、驅逐艦 9），飛機約 300 架'),
    defender: side('美國', 'allies', [cmd('海爾賽', '第 3 艦隊司令'), cmd('金凱德', '第 7 艦隊司令')],
      '約 300 艘艦艇（艦隊航艦 8、輕航艦 9、護航航艦 18、戰艦 12 等）、飛機約 1,500 架',
      '約 3,000 人死亡；11 艘艦艇沉沒（輕航艦 1、護航航艦 2 等），飛機 255 架'),
    ...pair('日本', '美國'),
    victor: 'defender', victorStatement: '捷號作戰被擊退，日本海軍的戰略威脅就此消失（NHHC）',
    strategicOutcome: '美軍繼續收復菲律賓，日本海軍不再能以艦隊阻止盟軍登陸',
    significance: 'NHHC 稱之為美國海軍史上最重要、也最具爭議的海戰之一',
    relatedBattleIds: ['bat_pw_leyte_1944'], sources: [NHHC_LEYTE_GULF, NHHC_LEYTE_GULF_WALDMAN, WP_LEYTE_GULF],
  },
  // 美國第 6 軍團司令 Walter Krueger 譯「克呂格」：戰役以指揮官名稱的子字串連到人物卡，譯「克魯格」會誤連二戰歐洲的德軍元帥克魯格（fig_ew_kluge）。
  {
    id: 'bat_pw_leyte_1944', name: '雷伊泰島戰役', year: 1944, startDate: '1944-10-20', endDate: '1944-12-26',
    scale: 'campaign', modes: ['land', 'amphibious'], theaters: ['philippines'],
    locationAncient: '菲律賓雷伊泰島', locationModern: '菲律賓雷伊泰島',
    coordinates: [125.01, 11.17],
    summary: '美國第 6 軍團 10 月 20 日登陸雷伊泰島，麥克阿瑟隨部隊涉水上岸。日軍大本營推翻山下奉文的判斷，下令增援雷伊泰，以驅逐艦把部隊運到西岸的奧爾莫克灣。'
      + '惡劣天氣與泥濘使機場建設一再延誤，神風特攻日增，這兩個月被擊中、擊沉與受損的美國艦艇比雷伊泰灣海戰本身還多。12 月 26 日初期階段結束，第 8 軍團的掃蕩持續到 1945 年 3 月。'
      + '結束日各來源不一：英文維基百科記第 6 軍團的初期階段到 12 月 26 日；NHHC 收錄的海軍公報年表記麥克阿瑟司令部 12 月 20 日宣布有組織的抵抗結束。',
    attacker: side('美國', 'allies', [cmd('麥克阿瑟', '西南太平洋戰區總司令'), cmd('克呂格', '第 6 軍團司令')],
      '第 6 軍團約 200,000 人；空中與海上部隊約 120,000 人',
      '3,504 人陣亡、11,991 人受傷、183 人失蹤'),
    defender: side('日本', 'axis', [cmd('山下奉文', '日軍在菲律賓的陸軍司令官'), cmd('鈴木宗作', '第 35 軍司令官')],
      '70,100 人（含增援）', '65,000 人死亡、714–828 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍控制雷伊泰島',
    strategicOutcome: '美軍在菲律賓中部取得立足點，接著登陸民都洛島，再進攻呂宋（H-Gram 040-2、040-3）',
    significance: '美國陸軍官方戰史稱這場戰役使日本本土與南方佔領地之間被切斷（CMH 出版目錄簡介）',
    relatedBattleIds: ['bat_pw_leyte_gulf_1944'], sources: [NHHC_LEYTE_LANDING, HGRAM_LEYTE, CMH_LEYTE, NHHC_COMMUNIQUES_LEYTE, WP_LEYTE],
  },
  {
    id: 'bat_pw_luzon_1945', name: '呂宋島戰役', year: 1945, startDate: '1945-01-09', endDate: '1945-08-15',
    scale: 'campaign', modes: ['land', 'amphibious'], theaters: ['philippines'],
    locationAncient: '菲律賓呂宋島', locationModern: '菲律賓呂宋島',
    coordinates: [121, 16],
    locationNote: '戰鬥遍及呂宋全島（仁牙因灣登陸、馬尼拉、北部山區），地圖座標取維基百科資訊框的位置',
    summary: '美國第 6 軍團 1945 年 1 月 9 日在仁牙因灣登陸，首日 68,000 人上岸，數日內超過 200,000 人。山下奉文放棄灘頭防守，退到內陸山區持久作戰，'
      + '所以登陸幾乎沒有遭遇抵抗，但之後的內陸戰鬥代價慘重。7 月起由第 8 軍團接手，戰役持續到 8 月 15 日日本宣布投降。',
    attacker: side('美國', 'allies', [cmd('麥克阿瑟', '西南太平洋戰區總司令'), cmd('克呂格', '第 6 軍團司令'), cmd('艾克爾柏格', '第 8 軍團司令')],
      '第 6 軍團 1945 年 2 月 12 日在編 232,925 人；登陸首日 68,000 人（H-Gram 040-3）',
      '美國陸軍 8,436 人陣亡與失蹤、32,129 人受傷'),
    defender: side('日本', 'axis', [cmd('山下奉文', '日軍在菲律賓的陸軍司令官')],
      '275,685 人（美國陸軍官方戰史，含 23,500 名平民）',
      '依美方估計 192,561 人死亡、9,656 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍收復呂宋島',
    strategicOutcome: '美軍收復呂宋島與菲律賓首都馬尼拉（麥克阿瑟的首要目標，H-Gram 040-3）',
    significance: '美國陸軍官方戰史稱呂宋中部平原與馬尼拉灣是菲律賓最主要的戰略目標，1945 年 3 月初即已確保；4 月底美軍已握有進攻日本本土所需的幾乎全部基地'
      + '（Smith《Triumph in the Philippines》結論，HyperWar 轉載）',
    relatedBattleIds: ['bat_pw_manila_1945'], sources: [HGRAM_LINGAYEN, CMH_TRIUMPH, HYPERWAR_TRIUMPH, WP_LUZON],
  },
  {
    id: 'bat_pw_manila_1945', name: '馬尼拉戰役', year: 1945, startDate: '1945-02-03', endDate: '1945-03-03',
    scale: 'battle', modes: ['land', 'siege'], theaters: ['philippines'],
    locationAncient: '菲律賓馬尼拉', locationModern: '菲律賓馬尼拉',
    coordinates: [120.967, 14.583],
    locationNote: '戰鬥遍及馬尼拉市區，最後集中在王城區（Intramuros）；地圖座標取維基百科資訊框的位置',
    summary: '呂宋島戰役的一部分。美軍在仁牙因灣登陸後南下，2 月 3 日起第 1 騎兵師率先進入馬尼拉。山下奉文原本不打算防守馬尼拉，但以海軍為主、由岩淵三次指揮的馬尼拉海軍防衛部隊不顧此計畫在城內固守（美國陸軍軍事史中心）。'
      + '美軍逐區巷戰，最後攻入王城區，3 月 3 日晚間格里斯沃爾德回報馬尼拉地區有組織的抵抗停止。城市大半被毀，美國陸軍官方戰史估計約 100,000 名菲律賓平民喪生；岩淵三次 2 月 26 日在司令部自殺（日文維基百科）。',
    attacker: side('美國、菲律賓', 'allies', [cmd('格里斯沃爾德', '第 14 軍軍長'), cmd('麥克阿瑟', '西南太平洋戰區總司令')],
      '英文維基百科：美軍 35,000 人、菲律賓游擊隊 3,000 人',
      '美國陸軍官方戰史（HyperWar 轉載）與英文維基百科：1,010 人陣亡、5,565 人受傷'),
    defender: side('日本', 'axis', [cmd('岩淵三次', '馬尼拉海軍防衛部隊指揮官，自殺'), cmd('橫山靜雄', '振武集團指揮官')],
      '美國陸軍官方戰史（HyperWar 轉載）：馬尼拉海軍防衛部隊近 16,000 人（傷亡段落記岩淵守軍 17,000 人）；英文維基百科：海軍與陸戰隊 12,500 人、陸軍 4,500 人',
      '美國陸軍官方戰史（HyperWar 轉載）與英文維基百科：約 16,000 人戰死，其中馬尼拉海軍防衛部隊至少 12,500 人；平民約 100,000 人死亡'),
    ...pair('美國、菲律賓', '日本'),
    victor: 'attacker', victorStatement: '馬尼拉在苦戰一個月後於 3 月陷落（美國陸軍軍事史中心）',
    strategicOutcome: '美軍收復菲律賓首都馬尼拉',
    significance: '美國陸軍官方戰史估計約 100,000 名菲律賓平民在戰鬥中喪生，王城區幾乎夷平，馬尼拉的經濟、政治與社會生活幾乎必須從頭開始（HyperWar 轉載）',
    relatedBattleIds: ['bat_pw_luzon_1945'], sources: [CMH_MANILA, CMH_TRIUMPH, HYPERWAR_TRIUMPH_MANILA, WP_MANILA, JAWP_IWABUCHI, JAWP_YOKOYAMA],
  },
  {
    id: 'bat_pw_iwo_jima_1945', name: '硫磺島戰役', year: 1945, startDate: '1945-02-19', endDate: '1945-03-26',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['approaches'],
    locationAncient: '硫磺島', locationModern: '日本火山列島硫磺島',
    coordinates: [141.32, 24.78],
    summary: '美軍進攻火山列島的硫磺島（分離行動），目的是取得護航戰鬥機與受損 B-29 轟炸機緊急降落用的機場。陸戰隊 2 月 19 日登陸，23 日在摺鉢山升起國旗。'
      + '栗林忠道記取貝里琉的教訓，以坑道與碉堡逐步消耗美軍，美軍進展以碼計算。3 月 26 日美軍宣告硫磺島「安全」，日軍守備部隊幾乎全數戰死。',
    attacker: side('美國', 'allies', [cmd('史普魯恩斯', '第 5 艦隊司令'), cmd('霍蘭·史密斯', '遠征部隊（第 56 特遣部隊）指揮官'), cmd('哈利·施密特', '第 5 兩棲軍軍長')],
      '突擊部隊約 60,000 人', '6,871 人陣亡、19,217 人受傷'),
    defender: side('日本', 'axis', [cmd('栗林忠道', '硫磺島守備部隊指揮官，自殺')],
      '約 21,000 人', '約 21,000 名守軍中只有 216 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍佔領硫磺島',
    strategicOutcome: '美軍取得硫磺島機場；NHHC 指出戰後才發現原先對日軍早期預警能力的判斷並不正確，機場的戰略價值也已被其他戰局發展抵銷',
    significance: 'NHHC 指出此役的高昂代價是否值得至今仍有爭論；尼米茲說「非凡的英勇是共同的美德」',
    relatedBattleIds: [], sources: [NHHC_IWO_JIMA, WP_IWO_JIMA],
  },
  {
    id: 'bat_pw_okinawa_1945', name: '沖繩戰役', year: 1945, startDate: '1945-04-01', endDate: '1945-06-22',
    scale: 'battle', modes: ['amphibious', 'land', 'naval', 'air'], theaters: ['approaches'],
    locationAncient: '琉球群島沖繩本島', locationModern: '日本沖繩縣沖繩本島',
    coordinates: [128, 26.5],
    locationNote: '地圖座標取維基百科資訊框的位置',
    summary: '美軍進攻琉球群島的沖繩本島（冰山行動），1,600 艘以上艦艇組成二戰最大的兩棲攻擊部隊。第 10 軍團 4 月 1 日在西岸登陸未遇抵抗，之後在首里防線傷亡慘重。'
      + '海上的艦隊長期承受神風特攻，戰艦大和號 4 月 7 日出擊途中被擊沉。6 月 22 日戰鬥結束，大量沖繩平民死於戰火。'
      + '日方兵力與損失各來源不一：英文維基百科資訊框記約 76,000 名以上士兵與約 40,000 名以上沖繩徵召人員，94,136 名軍人死亡、7,401 人被俘；'
      + 'NHHC H-Gram 044-1 記約 77,000 名日軍與 20,000 名被徵用的沖繩人，H-Gram 049-1 記多達 110,000 名日軍與沖繩輔助人員戰死，最後只有 106 名日軍與 238 名沖繩輔助人員投降。',
    attacker: side('美國', 'allies', [cmd('史普魯恩斯', '第 5 艦隊司令'), cmd('巴克納', '第 10 軍團司令，陣亡'), cmd('蓋格', '第 3 兩棲軍軍長，巴克納陣亡後接掌第 10 軍團'), cmd('米契爾', '第 58 特遣艦隊司令')],
      '艦艇 1,600 艘以上、海軍人員 350,000 人（NHHC）；第 10 軍團約 541,000 人（維基百科資訊框）',
      '傷亡 49,151 人，其中 12,520 人陣亡或失蹤；海軍 36 艘艦艇沉沒、350 艘以上受損'),
    defender: side('日本', 'axis', [cmd('牛島滿', '第 32 軍司令官，自殺')],
      '約 76,000 名以上士兵與約 40,000 名以上沖繩徵召人員與防衛隊',
      '94,136 名軍人死亡（各種原因），7,401 人被俘（至 6 月 30 日）；另有平民 40,000–150,000 人死亡'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍佔領沖繩本島',
    strategicOutcome: '美軍取得進攻日本本土的前進基地，可以對日本本土進行戰略轟炸與封鎖（NHHC）',
    significance: 'NHHC 稱之為二戰最慘烈的戰役之一，也是美國海軍在二戰中代價最高的一戰；海軍陣亡人數首次超過受傷人數',
    relatedBattleIds: ['bat_pw_bonomisaki_1945'], sources: [NHHC_OKINAWA, NHHC_OKINAWA_OVERVIEW, HGRAM_OKINAWA_BACKGROUND, HGRAM_OKINAWA_VICTORY, WP_OKINAWA, USMCU_GEIGER],
  },
  // 第四批 4a（2026-12-22）：中太平洋推進。
  {
    id: 'bat_pw_truk_raid_1944', name: '特魯克空襲', year: 1944, startDate: '1944-02-17', endDate: '1944-02-18',
    scale: 'battle', modes: ['air', 'naval'], theaters: ['central'],
    locationAncient: '加羅林群島特魯克環礁', locationModern: '密克羅尼西亞聯邦丘克環礁',
    coordinates: [151.8846, 7.3393],
    locationNote: '特魯克即今丘克；地圖座標取維基百科資訊框的位置',
    summary: '特魯克是日本聯合艦隊開戰頭兩年的主要前進基地。為配合埃內韋塔克登陸，美軍航艦部隊在 1944 年 2 月 17–18 日連續兩天空襲（冰雹行動）。日軍 2 月 4 日發現美軍偵察機後，已把聯合艦隊主力撤走，港內多為輕巡洋艦、驅逐艦與商船。'
      + '首波 72 架戰鬥機先奪取制空權，17 日下午起已沒有日軍戰鬥機升空迎戰；史普魯恩斯另率戰艦、巡洋艦繞行環礁，攔截逃出的日艦。17 日夜間美軍航艦首次對船艦進行夜間轟炸（NHHC）。',
    attacker: side('美國', 'allies', [cmd('史普魯恩斯', '第 5 艦隊司令，親自指揮第 50 特遣艦隊'), cmd('米契爾', '第 58 特遣艦隊司令'), cmd('謝爾曼', '第 58.3 特遣支隊指揮官')],
      '艦隊航艦 5、輕航艦 4、戰艦 6、巡洋艦 10、驅逐艦 28，飛機 500 架以上（NHHC）；英文維基百科另列潛艦 10 艘、飛機 560 架',
      '40 人死亡，飛機 25 架損失，航艦 1 艘受損、戰艦 1 艘輕傷（NHHC）'),
    defender: side('日本', 'axis', [cmd('小林仁', '第 4 艦隊司令長官')],
      '輕巡洋艦 2、驅逐艦 8、其他船艦約 50 艘，飛機約 365 架，守軍約 7,500 人與海軍後勤人員 3,000–4,000 人（NHHC）',
      '飛機損失 250–275 架，輕巡洋艦 2、驅逐艦 4 與多艘輔助艦、運輸船、油輪沉沒，島上 75% 補給被毀（NHHC）；英文維基百科：死亡 4,500 人以上、商船 32 艘沉沒'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍重創特魯克的日軍航空兵力與船運',
    strategicOutcome: '日軍此後不再把特魯克當作主要艦隊錨地；1944 年 3 月 12 日尼米茲決定繞過特魯克，不登陸攻佔（NHHC）',
    significance: 'NHHC 引述莫里森的評價：這次空襲顯示航空母艦已成為未來的主力艦',
    relatedBattleIds: ['bat_pw_eniwetok_1944'], sources: [HGRAM_TRUK, WP_TRUK, JAWP_TRUK],
  },
  {
    id: 'bat_pw_eniwetok_1944', name: '埃內韋塔克戰役', year: 1944, startDate: '1944-02-17', endDate: '1944-02-23',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['central'],
    locationAncient: '馬紹爾群島埃內韋塔克環礁', locationModern: '馬紹爾群島埃內韋塔克環礁',
    coordinates: [162.189, 11.465],
    locationNote: '戰鬥分在環礁北端的恩格比島與南端的帕里島、埃內韋塔克島；地圖座標取維基百科資訊框的位置',
    summary: '瓜加林攻佔順利，美軍把沒有用上的預備隊提前投入埃內韋塔克環礁（Catchpole 行動）。2 月 17 日艦隊進入潟湖，18 日陸戰隊攻下設有機場的恩格比島，19–21 日陸軍與陸戰隊攻下埃內韋塔克島，22 日陸戰隊登陸守軍最多的帕里島，當晚宣布攻下。'
      + '同時進行的特魯克空襲使日軍無法從特魯克干擾登陸（NHHC）。結束日各來源不同：陸戰隊官方專書記 22 日 19:30 取得環礁、夜間仍有零星戰鬥，本筆依英文維基百科取 23 日。',
    attacker: side('美國', 'allies', [cmd('希爾', '埃內韋塔克遠征群（第 51.11 特遣支隊）指揮官'), cmd('沃森', '登陸部隊指揮官，陸戰隊准將')],
      '突擊部隊 10,376 人：陸戰隊 5,820 人、陸軍 4,556 人（陸戰隊官方專書）',
      '陸戰隊官方專書：陸戰隊 254 人死亡、555 人受傷，陸軍第 106 團級戰鬥隊 94 人死亡、311 人受傷；NHHC 分島合計 195 人死亡或失蹤、521 人受傷；英文維基百科：313 人死亡、77 人失蹤、879 人受傷'),
    defender: side('日本', 'axis', [cmd('西田祥實', '海上機動第 1 旅團長，戰死')],
      'NHHC：恩格比約 750 人、埃內韋塔克約 800 人、帕里約 1,350 人；英文維基百科：3,500 人',
      'NHHC：恩格比 1,276 人死亡、16 人被俘，埃內韋塔克 800 人死亡、23 人被俘，帕里約 1,330 人中 105 人被俘、其餘戰死；英文維基百科：3,380 人死亡、144 人被俘'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍攻佔埃內韋塔克環礁',
    strategicOutcome: '美軍取得馬朱羅、瓜加林與埃內韋塔克後，已有支持中太平洋推進所需的島嶼，其餘日軍據點被繞過（NHHC）',
    significance: 'NHHC 指出日軍 1944 年 1 月才增援此地趕築工事，若再延後一週進攻，代價會更高',
    relatedBattleIds: ['bat_pw_truk_raid_1944'], sources: [HGRAM_ENIWETOK, HYPERWAR_MARSHALLS, WP_ENIWETOK, JAWP_NISHIDA],
  },
  // 第四批 4b（2026-12-22）：南方戰線。
  {
    id: 'bat_pw_southern_philippines_1945', name: '菲律賓南部戰役', year: 1945, startDate: '1945-02-28', endDate: '1945-08-15',
    scale: 'campaign', modes: ['amphibious', 'land'], theaters: ['philippines'],
    locationAncient: '菲律賓巴拉望、維薩亞斯群島、民答那峨與蘇祿群島', locationModern: '菲律賓巴拉望、維薩亞斯群島、民答那峨與蘇祿群島',
    coordinates: [122.07, 6.91],
    locationNote: '戰役分布在菲律賓中南部多個島嶼；地圖座標取三寶顏附近作代表位置',
    summary: '呂宋仍在作戰時，艾克爾柏格的第 8 軍團以一連串兩棲登陸收復菲律賓中南部。1945 年 2 月 28 日登陸巴拉望，3 月起登陸三寶顏與維薩亞斯群島，4 月 17 日起進攻民答那峨東部。'
      + '日軍放棄灘頭、退守內陸，菲律賓游擊隊在登陸前後都配合美軍作戰。日期各來源不同：美國陸軍的戰役期間是 2 月 27 日到 7 月 4 日，但戰鬥實際持續到日本投降，本筆取巴拉望登陸日到 8 月 15 日。',
    attacker: side('美國、菲律賓', 'allies', [cmd('艾克爾柏格', '第 8 軍團司令')],
      '第 8 軍團：第 10 軍軍部、亞美利加師、第 24、31、40、41 步兵師與第 503 傘兵團級戰鬥隊，另有菲律賓游擊隊；總人數待考',
      '約 2,100 人死亡、6,990 人受傷（美國陸軍戰史小冊）；官方戰史附錄為 2,070 人死亡、6,990 人受傷，含民都洛與維薩亞斯航道'),
    defender: side('日本', 'axis', [cmd('鈴木宗作', '第 35 軍司令官，1945 年 4 月 19 日戰死'), cmd('兩角業作', '第 30 師團長，民答那峨'), cmd('原田次郎', '第 100 師團長，民答那峨')],
      '105,865 人，含平民約 14,780 人（官方戰史附錄；含民都洛與維薩亞斯航道）',
      '死亡 50,260 人（含病死、餓死），被俘 2,695 人，8 月 15 日後投降 52,910 人（官方戰史附錄；含平民）'),
    ...pair('美國、菲律賓', '日本'),
    victor: 'attacker', victorStatement: '美軍與菲律賓游擊隊收復菲律賓中南部',
    strategicOutcome: '日軍第 35 軍被分割擊潰，殘部退入山地叢林，戰爭結束後才投降',
    significance: '美國陸軍戰史小冊認為，與太平洋其他戰役相比，這場戰役以較低的代價迅速達成目標，並肯定菲律賓游擊隊的貢獻',
    relatedBattleIds: [], sources: [CMH_TRIUMPH, HYPERWAR_SPHIL, HYPERWAR_TRIUMPH_SOUTH, WP_PALAWAN, WP_VISAYAS, WP_MINDANAO, JAWP_SUZUKI_SOSAKU, JAWP_MOROZUMI, JAWP_HARADA],
  },
  {
    id: 'bat_pw_tarakan_1945', name: '打拉根戰役', year: 1945, startDate: '1945-05-01', endDate: '1945-06-21',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['southeastasia'],
    locationAncient: '荷屬東印度婆羅洲打拉根島', locationModern: '印尼北加里曼丹省打拉根島',
    coordinates: [117.5667, 3.35],
    summary: '澳軍在婆羅洲三次登陸作戰（Oboe 系列）的第一場，目標是奪取島上機場，支援後續登陸。1945 年 5 月 1 日第 9 師第 26 旅級戰鬥群登陸，原以為兩週內可攻下，日軍卻據守內陸山地頑抗。'
      + '6 月 19 日遭遇最後的有組織抵抗，21 日懷特黑德宣布全島已確保，本筆以此為結束日；零星戰鬥持續到 8 月。',
    attacker: side('澳洲、荷蘭、美國', 'allies', [cmd('莫斯黑德', '澳軍第 1 軍軍長'), cmd('懷特黑德', '澳軍第 26 旅旅長')],
      '15,532 人（英文維基百科）', '澳軍 225 人死亡（澳洲戰爭紀念館）；英文維基百科：盟軍 251 人以上死亡、669 人以上受傷'),
    defender: side('日本', 'axis', [], '約 2,200 人，含陸軍第 455 獨立步兵大隊與海軍第 2 警備隊（英文維基百科）',
      '1,500 人以上死亡（澳洲戰爭紀念館）；英文維基百科：1,540 人死亡、252 人被俘（8 月 15 日前）'),
    ...pair('澳洲、荷蘭、美國', '日本'),
    victor: 'attacker', victorStatement: '澳軍攻佔打拉根島',
    strategicOutcome: '機場損壞嚴重，未能及時用於後續登陸；機場與石油設施到戰爭結束仍未恢復運作（澳洲戰爭紀念館）',
    significance: '以兵力比例計，是 Oboe 系列中代價最高的一場，戰略價值一直有爭議（澳洲戰爭紀念館）',
    relatedBattleIds: ['bat_pw_brunei_bay_1945', 'bat_pw_balikpapan_1945'], sources: [AWM_TARAKAN, AWM_OBOE, AWM_MORSHEAD, ANZAC_BORNEO, WP_TARAKAN],
  },
  {
    id: 'bat_pw_brunei_bay_1945', name: '汶萊灣戰役', year: 1945, startDate: '1945-06-10', endDate: '1945-08-15',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['southeastasia'],
    locationAncient: '英屬北婆羅洲、納閩與汶萊', locationModern: '馬來西亞納閩、沙巴、砂拉越與汶萊',
    coordinates: [115.2111, 5.3203],
    locationNote: '戰鬥分布在汶萊灣兩岸與北婆羅洲沿海；地圖座標取納閩島',
    summary: '又稱北婆羅洲戰役，是澳軍第 9 師在二戰的最後一次作戰（Oboe 6）。1945 年 6 月 10 日第 24 旅登陸納閩、第 20 旅登陸汶萊，灘頭幾乎未遇抵抗；日軍退守內陸，納閩的戰鬥到 6 月 21 日結束。'
      + '之後澳軍沿海岸推進，與日軍後衛交戰，作戰持續到 8 月 15 日戰爭結束。',
    attacker: side('澳洲、美國', 'allies', [cmd('莫斯黑德', '澳軍第 1 軍軍長'), cmd('伍滕', '澳軍第 9 師師長')],
      '29,000–30,000 人（英文維基百科）', '澳軍 114 人死亡（澳洲戰爭紀念館）、221 人受傷（英文維基百科）'),
    defender: side('日本', 'axis', [cmd('馬場正郎', '第 37 軍司令官')],
      '北婆羅洲約 8,800 人（盟軍情報估計，英文維基百科）', '約 1,400 人死亡（澳洲戰爭紀念館）；英文維基百科：至少 1,234 人死亡、130 人被俘'),
    ...pair('澳洲、美國', '日本'),
    victor: 'attacker', victorStatement: '澳軍控制汶萊灣與北婆羅洲沿海',
    strategicOutcome: '直接目的是取得汶萊灣供英國太平洋艦隊使用；戰爭隨即結束，多數戰略利益未能發揮（英文維基百科）',
    significance: '第 9 師 7 月起協助重建北婆羅洲的民生設施，與當地居民建立良好關係（澳洲戰爭紀念館）',
    relatedBattleIds: ['bat_pw_tarakan_1945', 'bat_pw_balikpapan_1945'], sources: [AWM_NORTH_BORNEO, AWM_MORSHEAD, ANZAC_BORNEO, WP_NORTH_BORNEO, WP_LABUAN, JAWP_BABA],
  },
  {
    id: 'bat_pw_balikpapan_1945', name: '巴厘巴板戰役', year: 1945, startDate: '1945-07-01', endDate: '1945-07-21',
    scale: 'battle', modes: ['amphibious', 'land'], theaters: ['southeastasia'],
    locationAncient: '荷屬東印度婆羅洲巴厘巴板', locationModern: '印尼東加里曼丹省巴厘巴板',
    coordinates: [116.8277, -1.2768],
    summary: '巴厘巴板又譯峇里巴板，是婆羅洲東岸的石油重鎮。1945 年 7 月 1 日澳軍第 7 師在猛烈的海空轟擊後登陸（Oboe 2），奪取市區、港口與機場，再向內陸推進。'
      + '有組織的抵抗約三週後結束，本筆依英文維基百科取 7 月 21 日；之後到戰爭結束仍有接觸。澳軍總司令布萊梅曾建議撤回對這場作戰的支持，澳洲政府則支持麥克阿瑟。',
    attacker: side('澳洲、荷蘭、美國', 'allies', [cmd('麥克阿瑟', '西南太平洋戰區總司令'), cmd('莫斯黑德', '澳軍第 1 軍軍長'), cmd('米爾福德', '澳軍第 7 師師長')],
      '33,000 人（英文維基百科）', '澳軍 229 人死亡（澳洲戰爭紀念館）、634 人受傷（英文維基百科）'),
    defender: side('日本', 'axis', [cmd('鎌田道章', '海軍第 22 特別根據地隊司令官')],
      '8,400–10,000 人，其中戰鬥人員 3,100–3,900 人（英文維基百科）', '約 1,800 人死亡（澳洲戰爭紀念館）；英文維基百科：2,032 人死亡、63 人被俘'),
    ...pair('澳洲、荷蘭、美國', '日本'),
    victor: 'attacker', victorStatement: '澳軍攻佔巴厘巴板',
    strategicOutcome: '盟軍取得市區、港口與兩座機場；不到兩個月後日本投降，對戰局影響有限',
    significance: '澳軍在二戰的最後一次大型地面作戰（澳洲戰爭紀念館），也是澳洲部隊最大規模的兩棲攻擊（澳洲人名辭典）；是否必要一直受到質疑',
    relatedBattleIds: ['bat_pw_tarakan_1945', 'bat_pw_brunei_bay_1945'], sources: [AWM_BALIKPAPAN, ADB_MILFORD, AWM_OBOE, AWM_MORSHEAD, WP_BALIKPAPAN, WP_BORNEO, JAWP_KAMADA],
  },
  // 第四批 4c（2026-12-22）：封鎖與日本海軍的終結。
  {
    // 跨 4 個時期；選入標準的例外（規劃 15.3，Q2），比照二戰歐洲的大西洋海戰。
    id: 'bat_pw_submarine_campaign_1941', name: '美軍潛艦對日破交戰', year: 1941, startDate: '1941-12-08', endDate: '1945-08-15',
    scale: 'campaign', modes: ['naval'], theaters: ['approaches', 'philippines', 'southeastasia', 'central', 'south'],
    locationAncient: '西太平洋與日本近海', locationModern: '西太平洋與日本近海',
    coordinates: [121, 20],
    locationNote: '戰場遍及西太平洋；地圖座標取呂宋海峽一帶作代表位置',
    summary: '珍珠港事件當天，美國海軍軍令部長下令對日本進行無限制潛艦戰，此後美國潛艦持續攻擊日本的軍艦與商船，直到戰爭結束。戰爭初期魚雷經常故障，問題到 1943 年 9 月才解決（英文維基百科）。'
      + '1943 年 11 月起，潛艦也逐漸增加支援艦隊作戰的比重。命令的美國日期是 12 月 7 日，本筆依西太平洋當地日期記為 12 月 8 日。英國、荷蘭潛艦也參與作戰，本筆的數字只計美國潛艦。',
    attacker: side('美國', 'allies', [cmd('洛克伍德', '太平洋艦隊潛艦部隊司令（1943 年 2 月起）')],
      '待考', '潛艦 52 艘損失，軍官 374 人與士兵 3,131 人死亡（NHHC；含大西洋 2 艘與非戰鬥損失）'),
    defender: side('日本', 'axis', [], '待考',
      '軍艦 201 艘、540,192 噸，500 總噸以上商船 1,113 艘、4,779,902 總噸沉沒（美國海軍損害報告第 58 號）；人員傷亡待考'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美國潛艦重創日本的商船與軍艦',
    strategicOutcome: '美國潛艦擊沉的噸位，占美軍擊沉日本軍艦與商船總噸位的 54.6%；只計商船為 60.4%（美國海軍損害報告第 58 號）',
    significance: '英文維基百科稱，對航運的作戰是日本經濟崩潰最具決定性的單一因素',
    relatedBattleIds: [], sources: [NHHC_WDR58, NHHC_SUB_LOSSES, NHHC_NAVY_AT_WAR, WP_PACIFIC_SUBMARINES],
  },
  {
    id: 'bat_pw_bonomisaki_1945', name: '坊之岬海戰', year: 1945, startDate: '1945-04-07', endDate: '1945-04-07',
    scale: 'battle', modes: ['air', 'naval'], theaters: ['approaches'],
    locationAncient: '九州西南方的東海', locationModern: '日本鹿兒島縣坊之岬西南方的東海',
    coordinates: [128.067, 30.367],
    locationNote: '地圖座標取英文維基百科資訊框的位置',
    summary: '日本戰艦大和號在此役沉沒，屬天一號作戰。為反擊美軍登陸沖繩，伊藤整一率大和號、輕巡洋艦矢矧號與 8 艘驅逐艦在 1945 年 4 月 6 日出擊，幾乎沒有空中掩護。美軍事先破譯命令，7 日以艦載機連續攻擊。'
      + '矢矧號與大和號當天下午先後沉沒，距沖繩仍有 300 海里以上；驅逐艦 4 艘也損失（NHHC）。',
    attacker: side('美國', 'allies', [cmd('米契爾', '第 58 特遣艦隊司令'), cmd('謝爾曼', '第 58.3 特遣支隊指揮官')],
      '艦載機 390 架（NHHC）；英文維基百科：386 架',
      '飛機 10 架、12 人（NHHC）；英文維基百科：97 人死亡、122 人受傷，含同日神風特攻擊中漢考克號等艦的損失'),
    defender: side('日本', 'axis', [cmd('伊藤整一', '第 2 艦隊司令長官，戰死'), cmd('古村啟藏', '第 2 水雷戰隊司令官')],
      '戰艦大和號、輕巡洋艦矢矧號、驅逐艦 8 艘',
      '大和號、矢矧號與驅逐艦 4 艘沉沒，約 4,242 人死亡（NHHC）；英文維基百科：4,137 人死亡'),
    ...pair('美國', '日本'),
    victor: 'attacker', victorStatement: '美軍擊沉大和號，日軍未能抵達沖繩',
    strategicOutcome: '日軍水面部隊未能攻擊沖繩外海的美軍；英文維基百科稱此為日本海軍在戰爭中最後一次大型作戰',
    significance: '英文維基百科指出，此役顯示水面艦艇缺少空中掩護時難以抵擋空中攻擊',
    relatedBattleIds: ['bat_pw_okinawa_1945'], sources: [HGRAM_YAMATO, WP_YAMATO, JAWP_YAMATO, JAWP_KOMURA],
  },
];
