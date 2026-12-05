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
const figure = ({ id, name, faction, role, birth, death, birthDeathDisplay, birthplace, shortBio, participatedEventIds = [], source }) => ({
  id, name, faction, role, roles: [role], nativePlaceAncient: birthplace, abilities: null,
  birthYear: Number(birth.slice(0, 4)), deathYear: Number(death.slice(0, 4)), birthDeathDisplay,
  shortBio, bio: shortBio, avatar: null, participatedEventIds, relations: [], sources: [source],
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
  }),
  figure({
    id: 'fig_pw_spruance', name: '史普魯恩斯', faction: 'allies', role: '美國海軍將領',
    birth: '1886', death: '1969', birthDeathDisplay: '1886 年 7 月 3 日 – 1969 年 12 月 13 日', birthplace: '美國馬里蘭州巴爾的摩',
    shortBio: '美國海軍將領，中途島海戰時任第 16 特遣艦隊司令，後任第 5 艦隊司令。生於馬里蘭州巴爾的摩，1969 年 12 月 13 日死於加州圓石灘。',
    source: wikipediaFigure('Raymond A. Spruance', 1387498938, 'Born July 3, 1886, Baltimore, Maryland — Died December 13, 1969, Pebble Beach, California'),
  }),
  figure({
    id: 'fig_pw_halsey', name: '海爾賽', faction: 'allies', role: '美國海軍將領',
    birth: '1882', death: '1959', birthDeathDisplay: '1882 年 10 月 30 日 – 1959 年 8 月 16 日', birthplace: '美國紐澤西州伊莉莎白',
    shortBio: '美國海軍將領，杜立德空襲時率第 16 特遣艦隊護送，後任南太平洋區域司令與第 3 艦隊司令。生於紐澤西州伊莉莎白，1959 年 8 月 16 日死於紐約州費雪斯島。',
    participatedEventIds: ['evt_pw_doolittle_raid_1942', 'evt_pw_yamamoto_shot_down_1943'],
    source: wikipediaFigure('William Halsey Jr.', 1388933774, 'Born 30 October 1882, Elizabeth, New Jersey — Died 16 August 1959, Fishers Island, New York'),
  }),
  figure({
    id: 'fig_pw_vandegrift', name: '范德格里夫特', faction: 'allies', role: '美國陸戰隊將領',
    birth: '1887', death: '1973', birthDeathDisplay: '1887 年 3 月 13 日 – 1973 年 5 月 8 日', birthplace: '美國維吉尼亞州夏洛特維爾',
    shortBio: '美國陸戰隊將領，瓜達康納爾島戰役時任陸戰隊第 1 師師長，後任陸戰隊司令。生於維吉尼亞州夏洛特維爾，1973 年 5 月 8 日死於馬里蘭州貝塞斯達。',
    source: wikipediaFigure('Alexander Vandegrift', 1389157933, 'Born March 13, 1887, Charlottesville, Virginia — Died May 8, 1973, Bethesda, Maryland'),
  }),
  figure({
    id: 'fig_pw_blamey', name: '布雷米', faction: 'allies', role: '澳洲陸軍將領',
    birth: '1884', death: '1951', birthDeathDisplay: '1884 年 1 月 24 日 – 1951 年 5 月 27 日', birthplace: '澳洲新南威爾斯殖民地沃加沃加',
    shortBio: '澳洲陸軍將領，1942 至 1945 年任澳洲陸軍總司令與盟軍西南太平洋地面部隊總司令，是唯一晉升陸軍元帥的澳洲人。生於新南威爾斯殖民地沃加沃加，1951 年 5 月 27 日死於維多利亞州海德堡。',
    source: wikipediaFigure('Thomas Blamey', 1379823205, 'Born 24 January 1884, Wagga Wagga, Colony of New South Wales — Died 27 May 1951, Heidelberg, Victoria'),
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
  }),
];
