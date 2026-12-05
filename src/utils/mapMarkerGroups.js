// 專題地圖（TopicMapView.jsx）的標記收合與點擊範圍（交接手冊待辦 3-18）。純函式，不含資料。
// 1. 同點收合：反覆合併中心距離最近、且小於 groupDistance 的兩組，直到任兩組中心都至少相距 groupDistance。
// 2. 點擊範圍：每組的點擊半徑不超過和最近一組距離的一半（因此至少 groupDistance / 2），任兩組的點擊範圍不會重疊。
// 座標是地圖像素（SVG viewBox 單位）。

export const MARKER_GROUP_DISTANCE = 24;
export const MARKER_MAX_HIT_RADIUS = 34;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// markers：[{ kind: 'battle' | 'event', record, at: [x, y] }]，依畫面順序（戰役在前）。
// 回傳：[{ key, at, members, hitRadius }]；at 是組內標記的平均位置，單筆時就是原位置。
export function groupMapMarkers(markers, { groupDistance = MARKER_GROUP_DISTANCE, maxHitRadius = MARKER_MAX_HIT_RADIUS } = {}) {
  // 由近到遠合併：每次合併中心最近的兩組，直到任兩組中心都至少相距 groupDistance。
  const centre = (members) => [
    members.reduce((s, m) => s + m.at[0], 0) / members.length,
    members.reduce((s, m) => s + m.at[1], 0) / members.length,
  ];
  let groups = markers.map((m) => ({ members: [m], at: m.at }));
  for (;;) {
    let best = null;
    for (let i = 0; i < groups.length; i++) {
      for (let j = i + 1; j < groups.length; j++) {
        const d = dist(groups[i].at, groups[j].at);
        if (d < groupDistance && (!best || d < best.d)) best = { i, j, d };
      }
    }
    if (!best) break;
    const members = [...groups[best.i].members, ...groups[best.j].members];
    groups = groups.filter((_, k) => k !== best.i && k !== best.j);
    groups.splice(best.i, 0, { members, at: centre(members) });
  }
  const placed = groups.map(({ members, at }) => ({ key: members.map((m) => m.record.id).join('+'), members, at }));
  return placed.map((g) => {
    const nearest = Math.min(Infinity, ...placed.filter((o) => o !== g).map((o) => dist(o.at, g.at)));
    return { ...g, hitRadius: Math.min(maxHitRadius, nearest / 2) };
  });
}
