// 二戰太平洋戰場人物（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第 9.5 節）。本模組自己的人物卡在階段 2 依批次建立；
// 已在日本、二戰歐洲文明的人物（昭和天皇、東條英機、山本五十六、羅斯福、邱吉爾）不重建，由 index.js 的 refFigures
// 以跨資料包參照放進本模組（第 5.2 節）。本模組人物的 abilities 明設為 null，比照二戰歐洲。
// 人物依第一次出現的時期分批；中文名稱與戰役指揮官欄一致，戰役以名稱連到人物卡。

// 英文維基百科資訊框的 Born／Died 欄（輔助來源），網址固定到查閱時的版本（oldid）。
const wikipediaFigure = (article, oldid, birthDeath) => ({
  title: `Wikipedia (English): ${article}`,
  url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(article.replace(/ /g, '_'))}&oldid=${oldid}`,
  externalReviewed: true, reviewedAt: '2026-12-05', auxiliary: true, accessedAt: '2026-12-05',
  claimScope: `資訊框的生卒：${birthDeath}`,
  claims: ['birthDeathDisplay'],
});

// birthplace 取自同一資訊框的出生地，避免人物彈窗套用通用的籍貫預設值。
// moreSources：生卒在不同來源說法不一時，列出其他來源（claims 為空，只供核對）。
const figure = ({ id, name, faction, role, birth, death, birthDeathDisplay, birthplace, shortBio, participatedEventIds = [], source, moreSources = [] }) => ({
  id, name, faction, role, roles: [role], nativePlaceAncient: birthplace, abilities: null,
  birthYear: Number(birth.slice(0, 4)), deathYear: Number(death.slice(0, 4)), birthDeathDisplay,
  shortBio, bio: shortBio, avatar: null, participatedEventIds, relations: [], sources: [source, ...moreSources],
});
const crossCheck = (title, url, claimScope, auxiliary) => ({
  title, url, externalReviewed: true, reviewedAt: '2026-12-05', ...(auxiliary ? { auxiliary: true, accessedAt: '2026-12-05' } : {}), claimScope, claims: [],
});
// 官方或學術機構頁面的生卒，和維基百科資訊框一致時列為主要來源（第一批補來源，2026-12-05）；維基百科來源保留。
const officialBirthDeath = (title, url, claimScope) => ({
  title, url, externalReviewed: true, reviewedAt: '2026-12-05', claimScope, claims: ['birthDeathDisplay'],
});

export const PACIFICWAR_FIGURE_RECORDS = [
  // 第 1 批：日軍南進與擴張（2026-12-05）。
  figure({
    id: 'fig_pw_nagumo_chuichi', name: '南雲忠一', faction: 'axis', role: '日本海軍將領',
    birth: '1887', death: '1944', birthDeathDisplay: '1887 年 3 月 25 日 – 1944 年 7 月 6 日', birthplace: '日本山形縣米澤',
    shortBio: '日本海軍將領，率機動部隊空襲珍珠港。生於山形縣米澤，1944 年 7 月 6 日死於塞班島。',
    source: wikipediaFigure('Chūichi Nagumo', 1386621569, 'Born 25 March 1887, Yonezawa, Yamagata — Died 6 July 1944, Saipan'),
  }),
  figure({
    id: 'fig_pw_yamashita_tomoyuki', name: '山下奉文', faction: 'axis', role: '日本陸軍將領',
    birth: '1885', death: '1946', birthDeathDisplay: '1885 年 11 月 8 日 – 1946 年 2 月 23 日', birthplace: '日本高知縣大豐',
    shortBio: '日本陸軍將領，指揮第 25 軍攻佔馬來亞與新加坡。生於高知縣大豐，1946 年 2 月 23 日死於菲律賓洛斯巴尼奧斯。',
    participatedEventIds: ['evt_pw_fall_of_singapore_1942'],
    source: wikipediaFigure('Tomoyuki Yamashita', 1383301718, 'Born 8 November 1885, Ōtoyo, Kōchi — Died 23 February 1946, Los Baños, Laguna'),
  }),
  figure({
    id: 'fig_pw_homma_masaharu', name: '本間雅晴', faction: 'axis', role: '日本陸軍將領',
    birth: '1887', death: '1946', birthDeathDisplay: '1887 年 11 月 27 日 – 1946 年 4 月 3 日', birthplace: '日本新潟縣佐渡',
    shortBio: '日本陸軍將領，指揮第 14 軍進攻菲律賓。生於新潟縣佐渡，1946 年 4 月 3 日死於菲律賓洛斯巴尼奧斯。',
    source: wikipediaFigure('Masaharu Homma', 1380709673, 'Born November 27, 1887, Sado, Niigata — Died April 3, 1946, Los Baños, Laguna'),
  }),
  figure({
    id: 'fig_pw_imamura_hitoshi', name: '今村均', faction: 'axis', role: '日本陸軍將領',
    birth: '1886', death: '1968', birthDeathDisplay: '1886 年 6 月 28 日 – 1968 年 10 月 4 日', birthplace: '日本宮城縣仙台',
    shortBio: '日本陸軍將領，指揮第 16 軍進攻荷屬東印度。生於宮城縣仙台，1968 年 10 月 4 日死於東京世田谷。',
    source: wikipediaFigure('Hitoshi Imamura', 1385547550, 'Born 28 June 1886, Sendai District, Miyagi — Died 4 October 1968, Setagaya, Tokyo'),
  }),
  figure({
    id: 'fig_pw_macarthur', name: '麥克阿瑟', faction: 'allies', role: '美國陸軍將領',
    birth: '1880', death: '1964', birthDeathDisplay: '1880 年 1 月 26 日 – 1964 年 4 月 5 日', birthplace: '美國阿肯色州小岩城',
    shortBio: '美國陸軍將領，菲律賓戰役時任美國遠東陸軍司令。生於阿肯色州小岩城，1964 年 4 月 5 日死於華盛頓特區。',
    source: wikipediaFigure('Douglas MacArthur', 1389493673, 'Born 26 January 1880, Little Rock, Arkansas — Died 5 April 1964, Washington, D.C.'),
    moreSources: [officialBirthDeath('Naval History and Heritage Command: MacArthur, Douglas', 'https://www.history.navy.mil/our-collections/photography/us-people/m/macarthur-douglas.html',
      'NHHC 照片館人物說明：1880 年 1 月 26 日生於阿肯色州，1964 年 4 月 5 日去世')],
  }),
  figure({
    id: 'fig_pw_wainwright', name: '溫萊特', faction: 'allies', role: '美國陸軍將領',
    birth: '1883', death: '1953', birthDeathDisplay: '1883 年 8 月 23 日 – 1953 年 9 月 2 日', birthplace: '美國華盛頓領地瓦拉瓦拉',
    shortBio: '美國陸軍將領，麥克阿瑟撤離菲律賓後指揮駐菲美軍。生於華盛頓領地瓦拉瓦拉，1953 年 9 月 2 日死於德州聖安東尼奧。',
    source: wikipediaFigure('Jonathan M. Wainwright (general)', 1387439384, 'Born 23 August 1883, Walla Walla, Washington Territory — Died 2 September 1953, San Antonio, Texas'),
  }),
  figure({
    id: 'fig_pw_percival', name: '白思華', faction: 'allies', role: '英國陸軍將領',
    birth: '1887', death: '1966', birthDeathDisplay: '1887 年 12 月 26 日 – 1966 年 1 月 31 日', birthplace: '英國赫特福郡阿斯彭登',
    shortBio: '英國陸軍將領，馬來亞英軍司令，1942 年 2 月 15 日在新加坡向日軍投降。生於赫特福郡阿斯彭登，1966 年 1 月 31 日死於倫敦西敏。',
    participatedEventIds: ['evt_pw_fall_of_singapore_1942'],
    source: wikipediaFigure('Arthur Percival', 1389436980, 'Born 26 December 1887, Aspenden, Hertfordshire — Died 31 January 1966, Westminster, London'),
  }),
  figure({
    id: 'fig_pw_doorman', name: '多爾曼', faction: 'allies', role: '荷蘭海軍將領',
    birth: '1889', death: '1942', birthDeathDisplay: '1889 年 4 月 23 日 – 1942 年 2 月 28 日', birthplace: '荷蘭烏特勒支',
    shortBio: '荷蘭海軍將領，盟軍（ABDA）打擊部隊指揮官，1942 年 2 月 28 日在爪哇海海戰中戰死。生於烏特勒支。',
    source: wikipediaFigure('Karel Doorman', 1373547056, 'Born 23 April 1889, Utrecht — Died 28 February 1942, Java Sea'),
  }),
  // 第 2 批：中途島、所羅門與新幾內亞（2026-12-05）。
  figure({
    id: 'fig_pw_nimitz', name: '尼米茲', faction: 'allies', role: '美國海軍將領',
    birth: '1885', death: '1966', birthDeathDisplay: '1885 年 2 月 24 日 – 1966 年 2 月 20 日', birthplace: '美國德州弗雷德里克斯堡',
    shortBio: '美國海軍將領，二戰期間任美國太平洋艦隊總司令與太平洋區域總司令。生於德州弗雷德里克斯堡，1966 年 2 月 20 日死於加州舊金山。',
    participatedEventIds: ['evt_pw_yamamoto_shot_down_1943'],
    source: wikipediaFigure('Chester W. Nimitz', 1388044547, 'Born 24 February 1885, Fredericksburg, Texas — Died 20 February 1966, San Francisco, California'),
    moreSources: [officialBirthDeath('Naval History and Heritage Command: Nimitz, Chester William', 'https://www.history.navy.mil/research/library/biographical-files/modern-biographical-files-ndl/modern-bios-n/nimitz-chester-william.html',
      'NHHC 海軍部圖書館人物檔：1885 年 2 月 24 日生，1966 年 2 月 20 日去世')],
  }),
  figure({
    id: 'fig_pw_spruance', name: '史普魯恩斯', faction: 'allies', role: '美國海軍將領',
    birth: '1886', death: '1969', birthDeathDisplay: '1886 年 7 月 3 日 – 1969 年 12 月 13 日', birthplace: '美國馬里蘭州巴爾的摩',
    shortBio: '美國海軍將領，中途島海戰時任第 16 特遣艦隊司令，後任第 5 艦隊司令。生於馬里蘭州巴爾的摩，1969 年 12 月 13 日死於加州圓石灘。',
    source: wikipediaFigure('Raymond A. Spruance', 1387498938, 'Born July 3, 1886, Baltimore, Maryland — Died December 13, 1969, Pebble Beach, California'),
    moreSources: [officialBirthDeath('Naval History and Heritage Command: Spruance, Raymond Ames', 'https://www.history.navy.mil/research/library/biographical-files/modern-biographical-files-ndl/modern-bios-s/spruance-raymond-a.html',
      'NHHC 海軍部圖書館人物檔：1886 年 7 月 3 日生，1969 年 12 月 13 日去世')],
  }),
  figure({
    id: 'fig_pw_halsey', name: '海爾賽', faction: 'allies', role: '美國海軍將領',
    birth: '1882', death: '1959', birthDeathDisplay: '1882 年 10 月 30 日 – 1959 年 8 月 16 日', birthplace: '美國紐澤西州伊莉莎白',
    shortBio: '美國海軍將領，杜立德空襲時率第 16 特遣艦隊護送，後任南太平洋區域司令與第 3 艦隊司令。生於紐澤西州伊莉莎白，1959 年 8 月 16 日死於紐約州費雪斯島。',
    participatedEventIds: ['evt_pw_doolittle_raid_1942', 'evt_pw_yamamoto_shot_down_1943'],
    source: wikipediaFigure('William Halsey Jr.', 1388933774, 'Born 30 October 1882, Elizabeth, New Jersey — Died 16 August 1959, Fishers Island, New York'),
    moreSources: [officialBirthDeath('Naval History and Heritage Command: Halsey, William Frederick', 'https://www.history.navy.mil/research/library/biographical-files/modern-biographical-files-ndl/modern-bios-h/halsey-william-f.html',
      'NHHC 海軍部圖書館人物檔：1882 年 10 月 30 日生，1959 年 8 月 16 日去世')],
  }),
  figure({
    id: 'fig_pw_vandegrift', name: '范德格里夫特', faction: 'allies', role: '美國陸戰隊將領',
    birth: '1887', death: '1973', birthDeathDisplay: '1887 年 3 月 13 日 – 1973 年 5 月 8 日', birthplace: '美國維吉尼亞州夏洛特維爾',
    shortBio: '美國陸戰隊將領，瓜達康納爾島戰役時任陸戰隊第 1 師師長，後任陸戰隊司令。生於維吉尼亞州夏洛特維爾，1973 年 5 月 8 日死於馬里蘭州貝塞斯達。',
    source: wikipediaFigure('Alexander Vandegrift', 1389157933, 'Born March 13, 1887, Charlottesville, Virginia — Died May 8, 1973, Bethesda, Maryland'),
    moreSources: [officialBirthDeath('Naval History and Heritage Command: Vandegrift, Alexander A.', 'https://www.history.navy.mil/our-collections/photography/us-people/v/vandergrift-alexander-a.html',
      'NHHC 照片館人物說明：1887 年 3 月 13 日生於維吉尼亞州夏洛特維爾，1973 年 5 月 8 日去世')],
  }),
  figure({
    id: 'fig_pw_blamey', name: '布雷米', faction: 'allies', role: '澳洲陸軍將領',
    birth: '1884', death: '1951', birthDeathDisplay: '1884 年 1 月 24 日 – 1951 年 5 月 27 日', birthplace: '澳洲新南威爾斯殖民地沃加沃加',
    shortBio: '澳洲陸軍將領，1942 至 1945 年任澳洲陸軍總司令與盟軍西南太平洋地面部隊總司令，是唯一晉升陸軍元帥的澳洲人。生於新南威爾斯殖民地沃加沃加，1951 年 5 月 27 日死於維多利亞州海德堡。',
    source: wikipediaFigure('Thomas Blamey', 1379823205, 'Born 24 January 1884, Wagga Wagga, Colony of New South Wales — Died 27 May 1951, Heidelberg, Victoria'),
    moreSources: [officialBirthDeath('Australian Dictionary of Biography: Blamey, Sir Thomas Albert (1884–1951)', 'https://adb.anu.edu.au/biography/blamey-thomas-albert-9523',
      '澳洲傳記辭典（澳洲國立大學國家傳記中心）：1884 年 1 月 24 日生，1951 年 5 月 27 日死於墨爾本海德堡')],
  }),
  // 第 3 批：跳島推進（2026-12-05）。霍蘭·史密斯的間隔號用「·」，和日本文明硫磺島戰役的指揮官欄一致；
  // 不寫成「史密斯」：二戰歐洲德國投降事件的標籤「史密斯」是代表盟軍最高統帥簽字的另一人。
  figure({
    id: 'fig_pw_ozawa_jisaburo', name: '小澤治三郎', faction: 'axis', role: '日本海軍將領',
    birth: '1886', death: '1966', birthDeathDisplay: '1886 年 10 月 2 日 – 1966 年 11 月 9 日', birthplace: '日本宮崎縣兒湯郡',
    shortBio: '日本海軍將領，菲律賓海海戰時任第一機動艦隊司令長官，戰爭末期任聯合艦隊司令長官。生於宮崎縣兒湯郡，1966 年 11 月 9 日去世。',
    source: wikipediaFigure('Jisaburō Ozawa', 1379820959, 'Born October 2, 1886, Koyu District, Miyazaki — Died November 9, 1966, Japan'),
  }),
  figure({
    id: 'fig_pw_holland_smith', name: '霍蘭·史密斯', faction: 'allies', role: '美國陸戰隊將領',
    birth: '1882', death: '1967', birthDeathDisplay: '1882 年 4 月 20 日 – 1967 年 1 月 12 日', birthplace: '美國阿拉巴馬州哈奇楚比',
    shortBio: '美國陸戰隊將領，指揮第 5 兩棲部隊參與塔拉瓦、瓜加林、塞班等登陸作戰，有時被稱為現代美國兩棲作戰之父。生於阿拉巴馬州哈奇楚比，1967 年 1 月 12 日死於加州聖地牙哥。',
    source: wikipediaFigure('Holland Smith', 1379816946, 'Born April 20, 1882, Hatchechubbee, Alabama — Died January 12, 1967, San Diego, California'),
    moreSources: [officialBirthDeath('Marine Corps University: General Holland McTyeire Smith', 'https://www.usmcu.edu/Research/Marine-Corps-History-Division/People/Whos-Who-in-Marine-Corps-History/Scannell-Upshur/General-Holland-McTyeire-Smith/',
      '美國陸戰隊歷史處人物簡歷：1882 年 4 月 20 日生，1967 年 1 月 12 日去世')],
  }),
  // 階段 2 第 4a 批（2026-12-05）。
  figure({
    id: 'fig_pw_kurita_takeo', name: '栗田健男', faction: 'axis', role: '日本海軍將領',
    birth: '1889', death: '1977', birthDeathDisplay: '1889 年 4 月 28 日 – 1977 年 12 月 19 日', birthplace: '日本茨城縣水戶',
    shortBio: '日本海軍將領，雷伊泰灣海戰時任第 2 艦隊司令長官，率第一游擊部隊（中央部隊）進攻，在薩馬島外海交戰後撤退。生於茨城縣水戶，1977 年 12 月 19 日死於兵庫縣西宮。',
    source: wikipediaFigure('Takeo Kurita', 1388785212, 'Born 28 April 1889, Mito, Ibaraki Prefecture — Died 19 December 1977, Nishinomiya, Hyōgo Prefecture'),
  }),
  // 栗林忠道、牛島滿的卒日各來源不一致，Ivan 決定建卡但卒日只寫到月份，簡介寫明各來源的日期（2026-12-05）。
  figure({
    id: 'fig_pw_kuribayashi_tadamichi', name: '栗林忠道', faction: 'axis', role: '日本陸軍將領',
    birth: '1891', death: '1945', birthDeathDisplay: '1891 年 7 月 7 日 – 1945 年 3 月', birthplace: '日本長野縣',
    shortBio: '日本陸軍將領，硫磺島戰役的日軍指揮官，記取貝里琉的教訓，以坑道與碉堡逐步消耗美軍，最後在硫磺島自殺。生於長野縣。'
      + '卒日各來源不一：NHHC 記 1945 年 3 月 23 日在指揮所自殺，英文維基百科記約 3 月 26 日，日文維基百科記 3 月 26 日。',
    source: wikipediaFigure('Tadamichi Kuribayashi', 1388808747, 'Born 7 July 1891, Nagano — Died c. 26 March 1945, Iwo Jima'),
    moreSources: [
      crossCheck('Naval History and Heritage Command: Battle of Iwo Jima', 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/battle-of-iwo-jima.html',
        '栗林忠道將軍 1945 年 3 月 23 日在指揮所自殺'),
      crossCheck('Wikipedia (日本語): 栗林忠道', 'https://ja.wikipedia.org/w/index.php?title=%E6%A0%97%E6%9E%97%E5%BF%A0%E9%81%93&oldid=111703117',
        '資訊框：1891 年 7 月 7 日生於長野縣埴科郡西條村，1945 年 3 月 26 日死於硫黃島', true),
    ],
  }),
  figure({
    id: 'fig_pw_ushijima_mitsuru', name: '牛島滿', faction: 'axis', role: '日本陸軍將領',
    birth: '1887', death: '1945', birthDeathDisplay: '1887 年 7 月 31 日 – 1945 年 6 月', birthplace: '日本鹿兒島縣鹿兒島',
    shortBio: '日本陸軍將領，沖繩戰役時任第 32 軍司令官，戰役結束時在沖繩本島南部自殺。生於鹿兒島縣鹿兒島。'
      + '卒日各來源不一：英文維基百科記 1945 年 6 月 22 日（死於糸滿），日文維基百科記 6 月 23 日（死於摩文仁）。',
    source: wikipediaFigure('Mitsuru Ushijima', 1380974295, 'Born July 31, 1887, Kagoshima — Died June 22, 1945, Itoman, Okinawa'),
    moreSources: [
      crossCheck('Wikipedia (日本語): 牛島満', 'https://ja.wikipedia.org/w/index.php?title=%E7%89%9B%E5%B3%B6%E6%BA%80&oldid=111358293',
        '資訊框：1887 年 7 月 31 日生於鹿兒島縣鹿兒島市，1945 年 6 月 23 日死於沖繩縣島尻郡摩文仁村', true),
    ],
  }),
  // 階段 2 第 4b 批（2026-12-05）。杜魯門是第一次建立，依規劃 5.2 放本模組。
  figure({
    id: 'fig_pw_truman', name: '杜魯門', faction: 'allies', role: '美國總統',
    birth: '1884', death: '1972', birthDeathDisplay: '1884 年 5 月 8 日 – 1972 年 12 月 26 日', birthplace: '美國密蘇里州拉馬爾',
    shortBio: '美國第 33 任總統（1945–1953），1945 年 4 月羅斯福去世後以副總統繼任，在任內發表《波茨坦宣言》並批准對日使用原子彈。生於密蘇里州拉馬爾，1972 年 12 月 26 日死於密蘇里州堪薩斯市。',
    participatedEventIds: ['evt_pw_potsdam_declaration_1945', 'evt_pw_hiroshima_1945'],
    source: wikipediaFigure('Harry S. Truman', 1389503742, 'Born May 8, 1884, Lamar, Missouri — Died December 26, 1972, Kansas City, Missouri'),
    moreSources: [officialBirthDeath('Harry S. Truman Library: Biographical Sketch: Harry S. Truman, 33rd President of the United States', 'https://www.trumanlibrary.gov/education/trivia/biographical-sketch-harry-truman',
      '杜魯門總統圖書館簡歷：1884 年 5 月 8 日生於密蘇里州拉馬爾，1972 年 12 月 26 日去世')],
  }),
  figure({
    id: 'fig_pw_suzuki_kantaro', name: '鈴木貫太郎', faction: 'axis', role: '日本首相',
    birth: '1868', death: '1948', birthDeathDisplay: '1868 年 1 月 18 日 – 1948 年 4 月 17 日', birthplace: '日本和泉國久世',
    shortBio: '日本海軍將領、政治家，1945 年 4 月 7 日至 8 月 17 日任首相，日本在 8 月 15 日宣布投降時在任。生於和泉國久世，1948 年 4 月 17 日死於千葉縣野田。',
    participatedEventIds: ['evt_pw_gyokuon_broadcast_1945'],
    source: wikipediaFigure('Kantarō Suzuki', 1386976378, 'Born 18 January 1868, Kuze, Izumi — Died 17 April 1948, Noda, Chiba; Prime Minister 7 April – 17 August 1945'),
    moreSources: [officialBirthDeath('国立国会図書館「近代日本人の肖像」: 鈴木貫太郎', 'https://www.ndl.go.jp/portrait/datas/113',
      '生沒年：慶應 3 年 12 月 24 日（1868 年 1 月 18 日）– 昭和 23 年 4 月 17 日（1948 年 4 月 17 日）')],
  }),
  // 第二批 2a：新幾內亞北岸（太平洋規劃 v13 第十三節，2026-12-11）。三位都只有英文維基百科資訊框的生卒（輔助來源）；
  // 克呂格、艾克爾柏格原本已在雷伊泰島、呂宋島的指揮官欄，本批起有 3 場以上可掛。
  figure({
    id: 'fig_pw_vasey', name: '瓦西', faction: 'allies', role: '澳洲陸軍將領',
    birth: '1895', death: '1945', birthDeathDisplay: '1895 年 3 月 29 日 – 1945 年 3 月 5 日', birthplace: '澳洲維多利亞東馬爾文',
    shortBio: '澳洲陸軍將領，1942 至 1944 年任澳洲第 7 師師長，在科科達小徑接任馬魯布拉部隊指揮官，率部追擊日軍到巴布亞北岸，之後參與布納–戈納戰役。1945 年 3 月 5 日死於昆士蘭州凱恩斯附近。',
    source: { ...wikipediaFigure('George Alan Vasey', 1379847133, 'Born 29 March 1895, Malvern East, Victoria — Died 5 March 1945, near Cairns, Queensland'), reviewedAt: '2026-12-11', accessedAt: '2026-12-11' },
  }),
  figure({
    id: 'fig_pw_eichelberger', name: '艾克爾柏格', faction: 'allies', role: '美國陸軍將領',
    birth: '1886', death: '1961', birthDeathDisplay: '1886 年 3 月 9 日 – 1961 年 9 月 26 日', birthplace: '美國俄亥俄州厄巴納',
    shortBio: '美國陸軍將領，任美國第 1 軍軍長期間參與布納–戈納、荷蘭迪亞與比亞克島等新幾內亞作戰；1944 年 9 月 7 日在荷蘭迪亞接掌新成立的第 8 軍團（美國陸軍軍事史中心），之後參與呂宋島戰役。1961 年 9 月 26 日死於北卡羅來納州艾希維爾。',
    source: { ...wikipediaFigure('Robert L. Eichelberger', 1379831100, 'Born 9 March 1886, Urbana, Ohio — Died 26 September 1961, Asheville, North Carolina'), reviewedAt: '2026-12-11', accessedAt: '2026-12-11' },
  }),
  figure({
    id: 'fig_pw_krueger', name: '克呂格', faction: 'allies', role: '美國陸軍將領',
    birth: '1881', death: '1967', birthDeathDisplay: '1881 年 1 月 26 日 – 1967 年 8 月 20 日', birthplace: '德意志帝國西普魯士弗拉托',
    shortBio: '美國陸軍將領，生於德意志帝國西普魯士的弗拉托。第 6 軍團 1943 年 2 月起在西南太平洋作戰，由他指揮（美國陸軍軍事史中心）；歷經比亞克島、雷伊泰島與呂宋島等戰役。1967 年 8 月 20 日死於賓夕法尼亞州福吉谷。',
    source: { ...wikipediaFigure('Walter Krueger', 1381985818, 'Born 26 January 1881, Flatow, West Prussia, German Empire — Died 20 August 1967, Valley Forge, Pennsylvania'), reviewedAt: '2026-12-11', accessedAt: '2026-12-11' },
  }),
  // 第二批 2b：瓜達康納爾島周邊海戰（太平洋規劃 v14 第十三節，2026-12-12）。金凱德、威利斯·李有 NHHC 的生卒（主要來源）；
  // 三川軍一、近藤信竹只有英文維基百科資訊框（輔助來源），日文維基百科的生卒相同，列為核對。金凱德原本已在雷伊泰灣海戰的指揮官欄。
  figure({
    id: 'fig_pw_mikawa_gunichi', name: '三川軍一', faction: 'axis', role: '日本海軍將領',
    birth: '1888', death: '1981', birthDeathDisplay: '1888 年 8 月 29 日 – 1981 年 2 月 25 日', birthplace: '日本廣島縣',
    shortBio: '日本海軍將領，1942 年 7 月任第 8 艦隊司令長官，同年 8 月率巡洋艦部隊夜襲薩沃島附近的盟軍艦艇，盟軍巡洋艦 4 艘損失（NHHC）。生於廣島縣，1981 年 2 月 25 日死於奈良縣生駒。',
    source: { ...wikipediaFigure('Gunichi Mikawa', 1390746384, 'Born 29 August 1888, Takada-mura, Hiroshima — Died 25 February 1981, Ikoma, Nara'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 三川軍一', 'https://ja.wikipedia.org/w/index.php?title=%E4%B8%89%E5%B7%9D%E8%BB%8D%E4%B8%80&oldid=110782806',
      '1888 年（明治 21 年）8 月 29 日 – 1981 年（昭和 56 年）2 月 25 日，和英文維基百科一致', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_kondo_nobutake', name: '近藤信竹', faction: 'axis', role: '日本海軍將領',
    birth: '1886', death: '1953', birthDeathDisplay: '1886 年 9 月 25 日 – 1953 年 2 月 19 日', birthplace: '日本大阪',
    shortBio: '日本海軍將領，1941 年 9 月起任第 2 艦隊司令長官，1942 年參加中途島作戰，同年 10 月參加聖克魯斯群島海戰（南太平洋海戰）、11 月參加瓜達康納爾海戰（第三次所羅門海戰）。生於大阪，1953 年 2 月 19 日死於東京世田谷。',
    source: { ...wikipediaFigure('Nobutake Kondō', 1379816568, 'Born 25 September 1886, Osaka — Died 19 February 1953, Setagaya, Tokyo'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 近藤信竹', 'https://ja.wikipedia.org/w/index.php?title=%E8%BF%91%E8%97%A4%E4%BF%A1%E7%AB%B9&oldid=111174452',
      '1886 年（明治 19 年）9 月 25 日 – 1953 年（昭和 28 年）2 月 19 日，和英文維基百科一致；第 2 艦隊司令長官任期與參戰經過取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_kinkaid', name: '金凱德', faction: 'allies', role: '美國海軍將領',
    birth: '1888', death: '1972', birthDeathDisplay: '1888 年 4 月 3 日 – 1972 年 11 月 17 日', birthplace: '美國新罕布夏州漢諾威',
    shortBio: '美國海軍將領，聖克魯斯群島海戰時統一指揮美方兩支航艦部隊（NHHC），後任第 7 艦隊司令，參與雷伊泰灣海戰。生於新罕布夏州漢諾威，1972 年 11 月 17 日死於馬里蘭州貝塞斯達。',
    source: { ...wikipediaFigure('Thomas C. Kinkaid', 1388785017, 'Born 3 April 1888, Hanover, New Hampshire — Died 17 November 1972, Bethesda, Maryland'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Admiral Thomas C. Kinkaid, USN (1888–1972)', 'https://www.history.navy.mil/our-collections/photography/us-people/k/kinkaid-thomas-c.html',
      'NHHC 人物照片集說明：1888 年 4 月 3 日生於新罕布夏州漢諾威，1972 年 11 月 17 日去世'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_willis_lee', name: '威利斯·李', faction: 'allies', role: '美國海軍將領',
    birth: '1888', death: '1945', birthDeathDisplay: '1888 年 5 月 11 日 – 1945 年 8 月 25 日', birthplace: '美國肯塔基州納特利',
    shortBio: '美國海軍將領，瓜達康納爾海戰時以戰艦華盛頓號、南達科他號與驅逐艦 4 艘臨時編成第 64 特遣艦隊，在薩沃島周邊迎擊日艦（NHHC）。生於肯塔基州納特利，1945 年 8 月 25 日在緬因州波特蘭外海的卡斯科灣，乘小艇前往旗艦懷俄明號途中因冠狀動脈血栓去世（NHHC）。',
    source: { ...wikipediaFigure('Willis Augustus Lee', 1384495050, 'Born 11 May 1888, Natlee, Kentucky — Died 25 August 1945, USS Wyoming (BB-32), off the coast of Maine'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Lee, Willis Augustus', 'https://www.history.navy.mil/research/library/biographical-files/modern-biographical-files-ndl/modern-bios-l/lee-willis-augustus.html',
      'NHHC 海軍部圖書館人物檔：1888 年 5 月 11 日生於肯塔基州納特利；1945 年 8 月 25 日在緬因州波特蘭外海卡斯科灣，乘小艇前往旗艦懷俄明號途中因冠狀動脈血栓去世'), reviewedAt: '2026-12-12' }],
  }),
  // 第二批 2c：馬里亞納與馬尼拉（太平洋規劃 v15 第十三節，2026-12-12）。蓋格、哈利·施密特有美國陸戰隊大學人物簡歷的生卒（主要來源）；
  // 岩淵三次只有英文維基百科資訊框（輔助來源），日文維基百科的生卒相同，列為核對。哈利·施密特原本已在瓜加林、硫磺島的指揮官欄（原名「施密特」）。
  figure({
    id: 'fig_pw_geiger', name: '蓋格', faction: 'allies', role: '美國陸戰隊將領',
    birth: '1885', death: '1947', birthDeathDisplay: '1885 年 1 月 25 日 – 1947 年 1 月 23 日', birthplace: '美國佛羅里達州米德爾堡',
    shortBio: '美國陸戰隊將領，率第 3 兩棲軍收復關島，之後參與帛琉南部與沖繩作戰；沖繩戰役中巴克納陣亡後代理第 10 軍團司令，是第一位指揮軍團規模部隊的陸戰隊將領（美國陸戰隊大學）。生於佛羅里達州米德爾堡，1947 年 1 月 23 日死於馬里蘭州貝塞斯達。',
    source: { ...wikipediaFigure('Roy Geiger', 1390604470, 'Born January 25, 1885, Middleburg, Florida — Died January 23, 1947, Bethesda, Maryland'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Marine Corps University: General Roy Stanley Geiger', 'https://www.usmcu.edu/Research/Marine-Corps-History-Division/People/Whos-Who-in-Marine-Corps-History/Gagnon-Ingram/General-Roy-Stanley-Geiger/',
      '美國陸戰隊歷史處人物簡歷：1885 年 1 月 25 日生於佛羅里達州米德爾堡，1947 年 1 月 23 日去世；1944 年 7、8 月率第 3 兩棲軍收復關島'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_harry_schmidt', name: '哈利·施密特', faction: 'allies', role: '美國陸戰隊將領',
    birth: '1886', death: '1968', birthDeathDisplay: '1886 年 9 月 25 日 – 1968 年 2 月 10 日', birthplace: '美國內布拉斯加州霍爾德里奇',
    shortBio: '美國陸戰隊將領，在馬紹爾群島與塞班島作戰時任陸戰隊第 4 師師長，1944 年 7 月 12 日接掌第 5 兩棲軍，率部攻佔天寧島，之後指揮第 5 兩棲軍參與硫磺島戰役（美國陸戰隊大學）。生於內布拉斯加州霍爾德里奇，1968 年 2 月 10 日去世。',
    source: { ...wikipediaFigure('Harry Schmidt (USMC)', 1379833318, 'Born September 25, 1886, Holdrege, Nebraska — Died February 10, 1968'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Marine Corps University: General Harry Schmidt', 'https://www.usmcu.edu/Research/Marine-Corps-History-Division/People/Whos-Who-in-Marine-Corps-History/Scannell-Upshur/General-Harry-Schmidt/',
      '美國陸戰隊歷史處人物簡歷：1886 年 9 月 25 日生於內布拉斯加州霍爾德里奇，1968 年 2 月 10 日去世；1944 年 7 月 12 日接掌第 5 兩棲軍，率部攻佔天寧島'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_iwabuchi_sanji', name: '岩淵三次', faction: 'axis', role: '日本海軍將領',
    birth: '1895', death: '1945', birthDeathDisplay: '1895 年 3 月 2 日 – 1945 年 2 月 26 日', birthplace: '日本新潟縣三條',
    shortBio: '日本海軍將領，任第 31 特別根據地隊司令官，指揮馬尼拉海軍防衛部隊在馬尼拉固守（美國陸軍官方戰史）；反對把馬尼拉當作不設防城市，市民因此捲入戰鬥。生於新潟縣三條，1945 年 2 月 26 日在馬尼拉的司令部自殺（日文維基百科）。',
    source: { ...wikipediaFigure('Sanji Iwabuchi', 1385011354, 'Born 2 March 1895, Sanjō, Niigata — Died 26 February 1945, Intramuros, Manila'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 岩淵三次', 'https://ja.wikipedia.org/w/index.php?title=%E5%B2%A9%E6%B7%B5%E4%B8%89%E6%AC%A1&oldid=111124213',
      '1895 年（明治 28 年）3 月 2 日 – 1945 年（昭和 20 年）2 月 26 日，和英文維基百科一致；反對不設防城市方針與自殺經過取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  // 第 3 批 3a：所羅門群島北進與拉包爾（2026-12-12；太平洋規劃 v18 第 14.5 節）。
  figure({
    id: 'fig_pw_merrill', name: '梅里爾', faction: 'allies', role: '美國海軍將領',
    birth: '1890', death: '1961', birthDeathDisplay: '1890 年 3 月 26 日 – 1961 年 2 月 28 日', birthplace: '美國密西西比州華盛頓',
    shortBio: '美國海軍將領，1943 年 11 月以第 39 特遣艦隊指揮官身分在奧古斯塔皇后灣海戰擊退大森仙太郎的日本艦隊，確保布干維爾的灘頭（NHHC）。生於密西西比州華盛頓，1961 年 2 月 28 日死於密西西比州納奇茲。',
    source: { ...wikipediaFigure('Aaron S. Merrill', 1384377516, 'Born March 26, 1890, Brandon Hall, Washington, Mississippi — Died February 28, 1961, Natchez, Mississippi'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Naval History and Heritage Command: H-Gram 024-1, Operation Cherryblossom (Samuel J. Cox)', 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-024/h-024-1.html',
      '梅里爾少將的第 39 特遣艦隊在奧古斯塔皇后灣海戰迎擊大森仙太郎的艦隊；只供核對戰役事蹟，不支持生卒'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_omori_sentaro', name: '大森仙太郎', faction: 'axis', role: '日本海軍將領',
    birth: '1892', death: '1974', birthDeathDisplay: '1892 年 10 月 3 日 – 1974 年 12 月 24 日', birthplace: '日本熊本縣熊本市',
    shortBio: '日本海軍將領，1942 年 11 月任第 5 戰隊司令官，1943 年 11 月率艦隊出擊攻擊布干維爾島的美軍登陸部隊，在奧古斯塔皇后灣海戰（日方稱布干維爾島沖海戰）失利後被解職（NHHC、日文維基百科）；1944 年 7 月任海軍特攻部長。生於熊本縣熊本市，1974 年 12 月 24 日去世。',
    source: { ...wikipediaFigure('Sentarō Ōmori', 1389701249, 'Born 3 October 1892, Kumamoto Prefecture, Japan — Died 24 December 1974'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 大森仙太郎', 'https://ja.wikipedia.org/w/index.php?title=%E5%A4%A7%E6%A3%AE%E4%BB%99%E5%A4%AA%E9%83%8E&oldid=110290681',
      '1892 年（明治 25 年）10 月 3 日 – 1974 年（昭和 49 年）12 月 24 日，和英文維基百科一致；熊本縣熊本市出身、第 5 戰隊司令官與特攻部長取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_wilkinson', name: '威爾金森', faction: 'allies', role: '美國海軍將領',
    birth: '1888', death: '1946', birthDeathDisplay: '1888 年 12 月 22 日 – 1946 年 2 月 21 日', birthplace: '美國馬里蘭州安那波利斯',
    shortBio: '美國海軍將領，任第 3 艦隊兩棲部隊指揮官，負責 1943 年 11 月布干維爾登陸的戰術指揮，指揮整個作戰到 11 月 16 日（NHHC）；1944 年 8 月晉升中將。生於馬里蘭州安那波利斯，1946 年 2 月 21 日座車在漢普頓錨地從渡輪落海身亡（NHHC）。',
    source: { ...wikipediaFigure('Theodore Stark Wilkinson', 1390626399, 'Born December 22, 1888, Annapolis, Maryland — Died February 21, 1946, Norfolk, Virginia'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Vice Admiral Theodore S. Wilkinson, USN, (1888-1946)', 'https://www.history.navy.mil/our-collections/photography/us-people/w/wilkinson-theodore-s.html',
      'NHHC 人物照片集說明：1888 年 12 月 22 日生於馬里蘭州安那波利斯，1944 年 8 月晉升中將，1946 年 2 月 21 日車禍喪生'), reviewedAt: '2026-12-12' },
      { ...crossCheck('Naval History and Heritage Command: H-Gram 024-1, Operation Cherryblossom (Samuel J. Cox)', 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-024/h-024-1.html',
      '威爾金森任第 3 艦隊兩棲部隊指揮官，指揮布干維爾作戰到 11 月 16 日；戰後座車在漢普頓錨地從渡輪落海身亡；只供核對戰役事蹟與死因，不支持生卒'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_hyakutake_harukichi', name: '百武晴吉', faction: 'axis', role: '日本陸軍將領',
    birth: '1888', death: '1947', birthDeathDisplay: '1888 年 5 月 25 日 – 1947 年 3 月 10 日', birthplace: '日本佐賀縣',
    shortBio: '日本陸軍將領，1942 年 5 月任第 17 軍司令官，負責奪回瓜達康納爾島，同年 11 月起第 17 軍只負責所羅門方面（日文維基百科）；1943 年 11 月美軍登陸布干維爾島時，第 17 軍是島上日軍主力（英文維基百科、NHHC）。生於佐賀縣，1947 年 3 月 10 日在東京去世。',
    source: { ...wikipediaFigure('Harukichi Hyakutake', 1381723759, 'Born 25 May 1888, Saga, Japan — Died 10 March 1947, Tokyo, Japan'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 百武晴吉', 'https://ja.wikipedia.org/w/index.php?title=%E7%99%BE%E6%AD%A6%E6%99%B4%E5%90%89&oldid=111499116',
      '1888 年（明治 21 年）5 月 25 日 – 1947 年（昭和 22 年）3 月 10 日，和英文維基百科一致；第 17 軍司令官的任期與負責區域取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_kusaka_jinichi', name: '草鹿任一', faction: 'axis', role: '日本海軍將領',
    birth: '1888', death: '1972', birthDeathDisplay: '1888 年 12 月 7 日 – 1972 年 8 月 24 日', birthplace: '日本石川縣大聖寺（今加賀市）',
    shortBio: '日本海軍將領，1942 年 12 月起任南東方面艦隊司令長官（兼第 11 航空艦隊司令長官）直到終戰，以拉包爾為根據地，指揮所羅門群島一帶的航空戰（日文維基百科）。生於石川縣大聖寺（今加賀市），1972 年 8 月 24 日死於神奈川縣鎌倉市（日文維基百科）。',
    source: { ...wikipediaFigure('Jinichi Kusaka', 1384602573, 'Born December 7, 1888, Ishikawa Prefecture, Japan — Died August 24, 1972'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 草鹿任一', 'https://ja.wikipedia.org/w/index.php?title=%E8%8D%89%E9%B9%BF%E4%BB%BB%E4%B8%80&oldid=111165009',
      '1888 年（明治 21 年）12 月 7 日 – 1972 年（昭和 47 年）8 月 24 日，和英文維基百科一致；出生地石川縣加賀市大聖寺町、死於神奈川縣鎌倉市、南東方面艦隊司令長官任期取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_sherman_frederick', name: '謝爾曼', faction: 'allies', role: '美國海軍將領',
    birth: '1888', death: '1957', birthDeathDisplay: '1888 年 5 月 27 日 – 1957 年 7 月 27 日', birthplace: '美國密西根州休倫港',
    shortBio: '美國海軍將領，珊瑚海海戰時任列克星頓號艦長，艦沉時最後離艦；1943 年 11 月 5 日奉海爾賽之命率第 38 特遣艦隊（薩拉托加號、普林斯頓號）空襲拉包爾，重創港內的日本巡洋艦部隊（NHHC）。生於密西根州休倫港，1957 年 7 月 27 日死於加州聖地牙哥。',
    source: { ...wikipediaFigure('Frederick C. Sherman', 1379845682, 'Born 27 May 1888, Port Huron, Michigan — Died 27 July 1957, San Diego, California'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Naval History and Heritage Command: H-Gram 024-1, Operation Cherryblossom (Samuel J. Cox)', 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-024/h-024-1.html',
      '謝爾曼曾任列克星頓號艦長，珊瑚海海戰艦沉時最後離艦；11 月 5 日率第 38 特遣艦隊（薩拉托加號、普林斯頓號）空襲拉包爾；只供核對戰役事蹟，不支持生卒'), reviewedAt: '2026-12-12' }],
  }),
  // 第三批 3b：萊城（2026-12-12；太平洋規劃 v19 第 14 節）。
  figure({
    id: 'fig_pw_wootten', name: '伍滕', faction: 'allies', role: '澳洲陸軍將領',
    birth: '1893', death: '1970', birthDeathDisplay: '1893 年 5 月 1 日 – 1970 年 3 月 31 日', birthplace: '澳洲新南威爾斯雪梨馬里克維爾',
    shortBio: '澳洲陸軍將領，1943 年 3 月任第 9 師師長，同年 9 月到 1944 年 1 月率該師在新幾內亞的萊城、芬什港與薩特爾堡獲勝（ADB）；1943 年 9 月 4 日第 9 師在萊城以東登陸（AWM）。生於雪梨馬里克維爾，1970 年 3 月 31 日死於康科德的退伍軍人總醫院（ADB）。',
    source: { ...wikipediaFigure('George Wootten', 1379864062, 'Born 1 May 1893, Marrickville, New South Wales — Died 31 March 1970, Concord, New South Wales'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...officialBirthDeath('Australian Dictionary of Biography: Wootten, Sir George Frederick (1893–1970)', 'https://adb.anu.edu.au/biography/wootten-sir-george-frederick-12073',
      '澳洲國家傳記辭典（A. J. Hill 撰，第 16 卷，2002 年）：1893 年 5 月 1 日生於雪梨馬里克維爾；1943 年 3 月任第 9 師師長，同年 9 月到 1944 年 1 月率師在萊城、芬什港與薩特爾堡獲勝；1970 年 3 月 31 日死於康科德的退伍軍人總醫院'), reviewedAt: '2026-12-12' }],
  }),
  figure({
    id: 'fig_pw_adachi_hatazo', name: '安達二十三', faction: 'axis', role: '日本陸軍將領',
    birth: '1890', death: '1947', birthDeathDisplay: '1890 年 6 月 17 日 – 1947 年 9 月 10 日', birthplace: '日本石川縣',
    shortBio: '日本陸軍將領，1942 年 11 月 9 日任第 18 軍司令官，負責東部新幾內亞（日文維基百科）；1943 年 9 月盟軍攻取萊城時，當地日軍屬第 18 軍（英文維基百科）。生於石川縣，1947 年 9 月 10 日死於拉包爾（英文維基百科）。',
    source: { ...wikipediaFigure('Hatazō Adachi', 1385547620, 'Born June 17, 1890, Ishikawa Prefecture, Japan — Died 10 September 1947, Rabaul, Bismarck Archipelago, Australia'), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 安達二十三', 'https://ja.wikipedia.org/w/index.php?title=%E5%AE%89%E9%81%94%E4%BA%8C%E5%8D%81%E4%B8%89&oldid=105209378',
      '1890 年（明治 23 年）6 月 17 日 – 1947 年（昭和 22 年）9 月 10 日，和英文維基百科一致；第 18 軍司令官的就任日期取自本條目', true), reviewedAt: '2026-12-12', accessedAt: '2026-12-12' }],
  }),
  // 第四批 4a（2026-12-22；太平洋規劃 v21 第 15 節）。
  figure({
    id: 'fig_pw_mitscher', name: '米契爾', faction: 'allies', role: '美國海軍將領',
    birth: '1887', death: '1947', birthDeathDisplay: '1887 年 1 月 26 日 – 1947 年 2 月 3 日', birthplace: '美國威斯康辛州希爾斯伯勒',
    shortBio: '美國海軍將領，1944 年起指揮快速航艦部隊（第 58 特遣艦隊），2 月空襲特魯克時首創以大批戰鬥機先行掃蕩、夜間以航艦飛機轟炸船艦的做法（NHHC）。生於威斯康辛州希爾斯伯勒，1947 年 2 月 3 日在大西洋艦隊總司令任內去世（NHHC），死於維吉尼亞州諾福克（英文維基百科）。',
    source: { ...wikipediaFigure('Marc Mitscher', 1388059596, 'Born January 26, 1887, Hillsboro, Wisconsin — Died February 3, 1947, Norfolk, Virginia'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Mitscher, Vice Admiral Marc A. Papers', 'https://www.history.navy.mil/research/archives/Collections/personal-donated-collections/pd-m/mitscher-marc-a.html',
      'NHHC 個人文書目錄：1887 年 1 月 26 日生於威斯康辛州希爾斯伯勒；1946 年 9 月任大西洋艦隊總司令，任職到 1947 年 2 月 3 日去世'), reviewedAt: '2026-12-22' }],
  }),
  figure({
    id: 'fig_pw_turner', name: '特納', faction: 'allies', role: '美國海軍將領',
    birth: '1885', death: '1961', birthDeathDisplay: '1885 年 5 月 27 日 – 1961 年 2 月 12 日', birthplace: '美國奧勒岡州波特蘭',
    shortBio: '美國海軍將領，太平洋戰爭中指揮兩棲部隊，參與瓜達康納爾、新喬治亞、瓜加林、塞班與天寧島等登陸作戰。1947 年 7 月退役（NHHC）。生於奧勒岡州波特蘭，1961 年 2 月 12 日死於加州蒙特雷。',
    source: { ...wikipediaFigure('Richmond K. Turner', 1392219089, 'Born May 27, 1885, Portland, Oregon — Died February 12, 1961, Monterey, California'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Turner, Richmond K.', 'https://www.history.navy.mil/our-collections/photography/us-people/t/turner-richmond-k.html',
      'NHHC 照片館人物說明：1885 年 5 月 27 日生於奧勒岡州波特蘭，1947 年 7 月退役，1961 年 2 月 12 日死於加州蒙特雷'), reviewedAt: '2026-12-22' }],
  }),
  figure({
    id: 'fig_pw_fletcher', name: '弗萊徹', faction: 'allies', role: '美國海軍將領',
    birth: '1885', death: '1973', birthDeathDisplay: '1885 年 4 月 29 日 – 1973 年 4 月 25 日', birthplace: '美國愛荷華州馬歇爾敦',
    shortBio: '美國海軍將領，1942 年 5 月在珊瑚海海戰指揮美國海軍部隊，6 月以約克鎮號為旗艦率第 17 特遣艦隊參加中途島海戰（NHHC）。1947 年 5 月退役。生於愛荷華州馬歇爾敦，1973 年 4 月 25 日死於馬里蘭州貝塞斯達海軍醫院（NHHC）。',
    source: { ...wikipediaFigure('Frank Jack Fletcher', 1391235766, 'Born April 29, 1885, Marshalltown, Iowa — Died April 25, 1973, Bethesda, Maryland'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...officialBirthDeath('Naval History and Heritage Command: Fletcher II (DD-992), Dictionary of American Naval Fighting Ships', 'https://www.history.navy.mil/research/histories/ship-histories/danfs/f/fletcher-dd-992.html',
      '艦名由來：1885 年 4 月 29 日生於愛荷華州馬歇爾敦；珊瑚海海戰指揮美國海軍部隊，中途島海戰任第 17 特遣艦隊司令；1947 年 5 月 1 日退役，1973 年 4 月 25 日死於貝塞斯達海軍醫院'), reviewedAt: '2026-12-22' }],
  }),
  figure({
    id: 'fig_pw_rupertus', name: '魯珀特斯', faction: 'allies', role: '美國海軍陸戰隊將領',
    birth: '1889', death: '1945', birthDeathDisplay: '1889 年 11 月 14 日 – 1945 年 3 月 25 日', birthplace: '美國華盛頓特區',
    shortBio: '美國海軍陸戰隊將領，1942 年任陸戰隊第 1 師副師長，指揮圖拉吉等島的登陸；1943 年 7 月接任師長，率師參加格洛斯特角與貝里琉戰役（陸戰隊大學）。生於華盛頓特區，1945 年 3 月 25 日在現役中因心臟病去世。',
    source: { ...wikipediaFigure('William H. Rupertus', 1379847204, 'Born November 14, 1889, Washington, D.C. — Died March 25, 1945, Quantico, Virginia'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...officialBirthDeath('Marine Corps University, Marine Corps History Division: Major General William H. Rupertus', 'https://www.usmcu.edu/Research/Marine-Corps-History-Division/People/Whos-Who-in-Marine-Corps-History/Paige-Russell/Major-General-William-H-Rupertus/',
      '1889 年 11 月 14 日生於華盛頓特區；1943 年 7 月接任陸戰隊第 1 師師長，參加格洛斯特角與貝里琉戰役；1945 年 3 月 25 日在現役中因心臟病去世'), reviewedAt: '2026-12-22' }],
  }),
  // 第四批 4b（2026-12-22；太平洋規劃 v22 第 15 節）。
  figure({
    id: 'fig_pw_kenney', name: '肯尼', faction: 'allies', role: '美國陸軍航空軍將領',
    birth: '1889', death: '1977', birthDeathDisplay: '1889 年 8 月 6 日 – 1977 年 8 月 9 日', birthplace: '加拿大新斯科細亞省雅茅斯',
    shortBio: '美國陸軍航空軍將領，1942 年 7 月奉派指揮西南太平洋盟軍航空部隊與第 5 航空隊，是麥克阿瑟的首席航空軍官，1943 年 3 月策劃並指揮俾斯麥海海戰的空中攻擊（美國空軍）。戰後任戰略空軍司令部司令，1951 年退役。生卒日期取自英文維基百科，死於佛羅里達州。',
    source: { ...wikipediaFigure('George Kenney', 1379842119, 'Born August 6, 1889, Yarmouth, Nova Scotia, Canada — Died August 9, 1977, Bay Harbor Islands, Florida'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...crossCheck('U.S. Air Force: General George Churchill Kenney (biography)', 'https://www.af.mil/About-Us/Biographies/Display/Article/104770/general-george-churchill-kenney/',
      '1889 年生於新斯科細亞省雅茅斯；1942 年 7 月奉派指揮西南太平洋盟軍航空部隊與第 5 航空隊；1946 年 4 月任戰略空軍司令部司令，1951 年 8 月 31 日退役。未寫生日與卒日'), reviewedAt: '2026-12-22' }],
  }),
  figure({
    id: 'fig_pw_griswold', name: '格里斯沃爾德', faction: 'allies', role: '美國陸軍將領',
    birth: '1886', death: '1959', birthDeathDisplay: '1886 年 10 月 22 日 – 1959 年 9 月 28 日', birthplace: '美國內華達州魯比谷',
    shortBio: '美國陸軍將領，1943 年 4 月起任第 14 軍軍長，率部參加新喬治亞、布干維爾與呂宋的作戰，1945 年 2–3 月指揮攻佔馬尼拉。生於內華達州魯比谷，1959 年 9 月 28 日死於科羅拉多州科羅拉多泉（英文維基百科）。',
    source: { ...wikipediaFigure('Oscar Griswold', 1379866472, 'Born October 22, 1886, Ruby Valley, Nevada — Died September 28, 1959, Colorado Springs, Colorado'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
  }),
  // 高木武雄的卒日各來源不同（7 月 6 日、7 月 8 日），比照栗林忠道、牛島滿只寫到月份。
  figure({
    id: 'fig_pw_takagi_takeo', name: '高木武雄', faction: 'axis', role: '日本海軍將領',
    birth: '1892', death: '1944', birthDeathDisplay: '1892 年 1 月 25 日 – 1944 年 7 月', birthplace: '日本福島縣石城郡（今磐城市）',
    shortBio: '日本海軍將領，1942 年 2 月任第 5 戰隊司令官，在爪哇海戰指揮日方艦隊；5 月在珊瑚海海戰指揮機動部隊。1943 年 6 月任第 6 艦隊司令長官，指揮潛艦部隊，1944 年 7 月死於塞班島。卒日各來源不同：日文維基百科記 7 月 6 日，英文維基百科記 7 月 8 日；死亡經過也有不同說法。',
    source: { ...wikipediaFigure('Takeo Takagi', 1387579355, 'Born January 25, 1892, Iwaki, Fukushima, Japan — Died July 8, 1944, Saipan（卒日與日文維基百科不同）'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [{ ...crossCheck('Wikipedia (日本語): 高木武雄', `https://ja.wikipedia.org/w/index.php?title=${encodeURIComponent('高木武雄')}&oldid=110204230`,
      '1892 年 1 月 25 日生於福島縣石城郡大野村（今磐城市）；1944 年 7 月 6 日在塞班島戰死；死亡經過有不同說法', true), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' }],
  }),
  // 第四批 4c（2026-12-22；太平洋規劃 v23 第 15 節）。
  figure({
    id: 'fig_pw_ito_seiichi', name: '伊藤整一', faction: 'axis', role: '日本海軍將領',
    birth: '1890', death: '1945', birthDeathDisplay: '1890 年 7 月 26 日 – 1945 年 4 月 7 日', birthplace: '日本福岡縣三池郡高田町',
    shortBio: '日本海軍將領，1941 年 8 月起任軍令部次長，1944 年 12 月任第 2 艦隊司令長官（日文維基百科）。1945 年 4 月率大和號出擊沖繩，起初認為任務徒勞而反對（NHHC）；4 月 7 日大和號沉沒時隨艦陣亡，死後追晉海軍大將。',
    source: { ...wikipediaFigure('Seiichi Itō', 1390337052, 'Born July 26, 1890, Miyama, Fukuoka, Japan — Died April 7, 1945, North of Okinawa'), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    moreSources: [
      { ...crossCheck('Naval History and Heritage Command: H-Gram 044-3', 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-044/h-044-3.html',
        '第 2 艦隊司令長官，起初反對任務；1945 年 4 月 7 日隨大和號沉沒，死後追晉海軍大將。未寫出生日期'), reviewedAt: '2026-12-22' },
      { ...crossCheck('Wikipedia (日本語): 伊藤整一', `https://ja.wikipedia.org/w/index.php?title=${encodeURIComponent('伊藤整一')}&oldid=110012513`,
        '1890 年 7 月 26 日生於福岡縣三池郡高田町（現みやま市）；1945 年 4 月 7 日戰死；1944 年 12 月 23 日任第 2 艦隊司令長官', true), reviewedAt: '2026-12-22', accessedAt: '2026-12-22' },
    ],
  }),
];
