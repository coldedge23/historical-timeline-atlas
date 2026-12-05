// Build-only adapter: the page data and link pools as the app sees them, assembled from the data sources in src/data.
// Shared by scripts/capture_baseline.mjs and scripts/build_data_packs.mjs. The browser never loads this; it reads
// the data packs built from it (src/store/packSource.js).
import { LINKED_PERIODS, LINKED_TAIWAN_EVENTS, LINKED_JAPAN_EVENTS, LINKED_JAPAN_FIGURES, LINKED_TAIWAN_FIGURES, ALL_LINKED_FIGURES, ALL_LINKED_EVENTS, ALL_LINKED_BATTLES,
  LINKED_TOPICS } from '../../src/data/linkedHistoryCatalog.js';
import { PERIOD_OPTIONS } from '../../src/data/periodsRegistry.js';
import { TAIWAN_LENS_ERAS, TAIWAN_RELATED_BATTLES, ERA_BATTLE_IDS } from '../../src/data/taiwanLensData.js';
import { JAPAN_ERAS, JAPAN_BATTLES, JAPAN_ERA_BATTLE_IDS, JAPAN_WARLORD_PERIOD_CONFIGS } from '../../src/data/japan/index.js';
import { eraSummary, withEraIds } from '../../src/store/pageIds.js';
import { civById } from '../../src/civilizations/registry.js';

export { LINKED_PERIODS, ALL_LINKED_FIGURES, PERIOD_OPTIONS, TAIWAN_LENS_ERAS, ERA_BATTLE_IDS, JAPAN_ERAS, JAPAN_ERA_BATTLE_IDS, JAPAN_WARLORD_PERIOD_CONFIGS,
  LINKED_TOPICS };

// China, Taiwan and Japan are wired in by hand here; topics (src/data/topicDatasets.js) all go through one branch.
const TAIWAN_PAGE = civById('taiwan').pageId;
const JAPAN_PAGE = civById('japan').pageId;
const TOPICS = Object.values(LINKED_TOPICS);
for (const topic of TOPICS) {
  if (civById(topic.civ)?.pageId !== topic.pageId) throw new Error(`專題 ${topic.civ} 的 pageId（${topic.pageId}）和文明註冊表不一致`);
}

const CHINA_PAGE_IDS = Object.keys(LINKED_PERIODS);
export const PAGE_IDS = [...CHINA_PAGE_IDS, TAIWAN_PAGE, JAPAN_PAGE, ...TOPICS.map(topic => topic.pageId)];

// A page: what one view shows (a China period, all of Taiwan, all of Japan) plus the pools its links resolve in.
function buildPage(pageId) {
  let page;
  const topic = TOPICS.find(t => t.pageId === pageId);
  if (pageId === TAIWAN_PAGE) page = { id: pageId, civ: 'taiwan', events: LINKED_TAIWAN_EVENTS, figures: LINKED_TAIWAN_FIGURES, battles: TAIWAN_RELATED_BATTLES,
    eras: TAIWAN_LENS_ERAS.map(eraSummary), eraBattleIds: ERA_BATTLE_IDS };
  else if (pageId === JAPAN_PAGE) page = { id: pageId, civ: 'japan', events: LINKED_JAPAN_EVENTS, figures: LINKED_JAPAN_FIGURES, battles: JAPAN_BATTLES,
    eras: JAPAN_ERAS.map(eraSummary), eraBattleIds: JAPAN_ERA_BATTLE_IDS, warlordPeriods: JAPAN_WARLORD_PERIOD_CONFIGS };
  else if (topic) page = { id: pageId, civ: topic.civ, events: topic.events, figures: topic.figures, battles: topic.battles,
    eras: topic.eras.map(eraSummary), eraBattleIds: topic.eraBattleIds, battleTaxonomy: topic.battleTaxonomy };
  else {
    const period = LINKED_PERIODS[pageId];
    page = { ...period, id: pageId, civ: 'china', events: period.events || [], figures: period.figures || [], battles: period.battles || [], warlordPeriods: period.warlordPeriods || [] };
  }
  page.figuresForLinks = [...page.figures, ...ALL_LINKED_FIGURES.filter(f => !page.figures.some(l => l.id === f.id))];
  page.eventsForLinks = [...page.events, ...ALL_LINKED_EVENTS.filter(e => !page.events.some(l => l.id === e.id))];
  page.battlesForLinks = [...page.battles, ...ALL_LINKED_BATTLES.filter(b => !page.battles.some(l => l.id === b.id))];
  return page;
}
let pages = null;

const allChinaEvents = [];
for (const [periodId, p] of Object.entries(LINKED_PERIODS)) for (const evt of p.events || []) allChinaEvents.push({ ...evt, periodId, periodName: p.name });
allChinaEvents.sort((a, b) => a.year - b.year);

const navigationCatalogs = { ...LINKED_PERIODS,
  taiwan: { id: TAIWAN_PAGE, civ: 'taiwan', name: '臺灣歷史', events: LINKED_TAIWAN_EVENTS, figures: LINKED_TAIWAN_FIGURES, battles: withEraIds(TAIWAN_RELATED_BATTLES, ERA_BATTLE_IDS) },
  japan: { id: JAPAN_PAGE, civ: 'japan', name: '日本歷史', events: LINKED_JAPAN_EVENTS, figures: LINKED_JAPAN_FIGURES, battles: withEraIds(JAPAN_BATTLES, JAPAN_ERA_BATTLE_IDS) },
  ...Object.fromEntries(TOPICS.map(topic => [topic.civ, { id: topic.pageId, civ: topic.civ, name: topic.name, events: topic.events, figures: topic.figures,
    battles: withEraIds(topic.battles, topic.eraBattleIds) }])),
};
// Same order and copies as the timeline's cross-civilization pools.
const contemporaryPools = { china: allChinaEvents, taiwan: LINKED_TAIWAN_EVENTS, japan: LINKED_JAPAN_EVENTS,
  ...Object.fromEntries(TOPICS.map(topic => [topic.civ, topic.events])) };

// Each page: id, civ, events, figures, battles, plus figuresForLinks/eventsForLinks/battlesForLinks.
export const appPages = () => (pages ||= PAGE_IDS.map(buildPage));
// app.js navigation and search datasets (Taiwan/Japan battles carry their eraId).
export const appCatalogs = () => navigationCatalogs;
export const appContemporaryPools = () => contemporaryPools;
export const APP_ERAS = { taiwan: TAIWAN_LENS_ERAS.map(eraSummary), japan: JAPAN_ERAS.map(eraSummary),
  ...Object.fromEntries(TOPICS.map(topic => [topic.civ, topic.eras.map(eraSummary)])) };
export const APP_INITIAL_CONTEXT = { periods: LINKED_PERIODS, eraCivs: {
  taiwan: { eras: TAIWAN_LENS_ERAS, eraBattleIds: ERA_BATTLE_IDS, events: LINKED_TAIWAN_EVENTS, figures: LINKED_TAIWAN_FIGURES, battles: TAIWAN_RELATED_BATTLES },
  japan: { eras: JAPAN_ERAS, eraBattleIds: JAPAN_ERA_BATTLE_IDS, events: LINKED_JAPAN_EVENTS, figures: LINKED_JAPAN_FIGURES, battles: JAPAN_BATTLES },
  ...Object.fromEntries(TOPICS.map(topic => [topic.civ, { eras: topic.eras, eraBattleIds: topic.eraBattleIds, events: topic.events, figures: topic.figures, battles: topic.battles }])) } };
export const APP_SELECTION_CONTEXT = { periods: LINKED_PERIODS, eventsByCiv: { japan: LINKED_JAPAN_EVENTS, taiwan: LINKED_TAIWAN_EVENTS,
  ...Object.fromEntries(TOPICS.map(topic => [topic.civ, topic.events])) } };
