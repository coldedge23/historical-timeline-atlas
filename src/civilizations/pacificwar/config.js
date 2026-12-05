// 二戰太平洋戰場: a topic covering 1941-1945, one data pack navigated by era like WWII Europe
// (plan docs/20261205_二戰太平洋戰場模組規劃_v3.md). Small config only, no history data.
export default {
  id: 'pacificwar',
  name: '二戰太平洋戰場',
  shortName: '二戰太平洋',
  unit: 'era',
  pageId: 'pacificWarAtlas',
  defaultEraId: 'pwar_expansion',
  figureIdPrefix: 'fig_pw_',
  // A topic: contemporary sync rows for it appear only for events in yearRange. Years only, so all of 1941 and 1945
  // count (plan section 5.4, known limitation accepted as P8).
  scope: { kind: 'topic', yearRange: [1941, 1945] },
  // Picking an era selects the first event of that era on the page, else the page's first event.
  eraLandingEvent: (events, era) => events.find(e => e.eraId === era.id) || events[0],
  loadMap: () => import('../../components/PacificWarAtlasMap.jsx').then(m => m.PacificWarAtlasMap),
  features: { demographics: false },
  badgeClass: 'bg-teal-950/70 border-teal-400/40 text-teal-200',
  // One fixed label: a year can fall in two eras, so the year alone cannot name the phase.
  regimeLabel(year) {
    return year >= 1941 && year <= 1945 ? '第二次世界大戰（太平洋）' : '';
  },
};
