import React, { useEffect, useState } from 'react';
import { MapPin, Swords } from './Icons.js';
import { groupMapMarkers } from '../utils/mapMarkerGroups.js';

// 專題文明（二戰歐洲、二戰太平洋）共用的地圖分頁：Natural Earth 現代海岸線，不畫國界；只標目前時期的事件與戰役。
// 座標一律 [lng, lat]；投影、底圖、城市標籤與說明文字由各專題的地圖元件傳入（EuropeWarAtlasMap.jsx、PacificWarAtlasMap.jsx）。
// 時期切換由頁首的時期選單負責。從 EuropeWarAtlasMap.jsx 抽出（太平洋戰場規劃 v3 階段 1），歐洲地圖的輸出不變。
// 靠得很近的標記收成一組，點下去用清單選（utils/mapMarkerGroups.js，交接手冊待辦 3-18）。
const COLORS = { sea: '#eedfc5', land: '#d3bd92', coast: '#8c7355', city: '#4a3c2c', event: '#78350f', battle: '#b91c1c', selected: '#b45309' };

const activate = (handler) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
};

export const TopicMapView = ({
  map,
  cities = [],
  project,
  title,
  note,
  activeEraId,
  eras = [],
  eraBattleIds = {},
  events = [],
  battles = [],
  selectedEvent,
  selectedBattle,
  onSelectEvent,
  onSelectBattle,
}) => {
  const point = (record) => (Array.isArray(record?.coordinates) ? project(record.coordinates) : null);
  const cityPoints = cities.map((c) => ({ ...c, at: project([c.lng, c.lat]) }));
  const era = eras.find((e) => e.id === activeEraId) || eras[0] || null;
  const eraEvents = era ? events.filter((e) => e.eraId === era.id) : [];
  const ids = new Set(era ? eraBattleIds[era.id] || [] : []);
  const eraBattles = battles.filter((b) => ids.has(b.id));
  // An event that belongs to a battle shown on the map is reached through the battle marker (same place).
  const eventMarkers = eraEvents.filter((e) => !(e.battleId && ids.has(e.battleId)))
    .map((e) => ({ kind: 'event', record: e, at: point(e) })).filter((m) => m.at);
  const battleMarkers = eraBattles.map((b) => ({ kind: 'battle', record: b, at: point(b) })).filter((m) => m.at);
  const groups = groupMapMarkers([...battleMarkers, ...eventMarkers]);
  const isSelected = (m) => (m.kind === 'battle' ? m.record.id === selectedBattle?.id : m.record.id === selectedEvent?.id);
  const nameOf = (m) => (m.kind === 'battle' ? m.record.name : m.record.title);
  const dateOf = (m) => m.record.startDate || m.record.date || String(m.record.year ?? '');
  const choose = (m) => (m.kind === 'battle' ? onSelectBattle?.(m.record) : onSelectEvent?.(m.record));
  const selectedGroup = groups.find((g) => g.members.some(isSelected));
  const selectedLabel = selectedGroup && { at: selectedGroup.at, text: nameOf(selectedGroup.members.find(isSelected)) };
  const [openKey, setOpenKey] = useState(null);
  const openGroup = groups.find((g) => g.key === openKey) || null;
  useEffect(() => { setOpenKey(null); }, [era?.id]);
  useEffect(() => {
    if (!openKey) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpenKey(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openKey]);

  return (
    <div className="flex flex-col h-full min-h-0 bg-[#1a1712] rounded-xl border border-white/10 overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <p className="text-xs text-[#a89a80]">{era?.dateRangeDisplay}</p>
        <h3 className="text-lg font-serif font-bold text-[#e0b77e]">{era?.name || title}</h3>
        {era?.description && <p className="mt-1 text-sm text-[#d6c5af]">{era.description}</p>}
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="relative">
          <svg viewBox={map.viewBox} className="w-full h-auto block" role="group" aria-label={`${era?.name || title}地圖`}>
            <rect x="0" y="0" width={map.width} height={map.height} fill={COLORS.sea} />
            {/* 有 coastline 的底圖（二戰太平洋）：陸地只填色，海岸線另外描邊，換日線上不畫縫線。 */}
            <path d={map.land} fill={COLORS.land} stroke={map.coastline ? 'none' : COLORS.coast} strokeWidth="1" fillRule="evenodd" strokeLinejoin="round" />
            {map.coastline && <path d={map.coastline} fill="none" stroke={COLORS.coast} strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />}
            {map.lakes && <path d={map.lakes} fill={COLORS.sea} stroke={COLORS.coast} strokeWidth="0.6" strokeLinejoin="round" />}

            {/* 城市標籤（第 7.2 節）：畫在標記底下，不可點選。 */}
            <g aria-hidden="true" pointerEvents="none">
              {cityPoints.map(({ neName, name, labelSide, at: [x, y] }) => {
                // 現代名稱（括號內）換到第二行，避免長標籤蓋住鄰近城市。
                const [periodName, modernName] = name.split('（');
                const labelX = labelSide === 'left' ? x - 9 : x + 9;
                return (
                  <g key={neName}>
                    <circle cx={x} cy={y} r="4" fill={COLORS.city} />
                    <text x={labelX} y={y - 7} textAnchor={labelSide === 'left' ? 'end' : 'start'}
                      fontSize="20" fill={COLORS.city} stroke={COLORS.land} strokeWidth="4" paintOrder="stroke">
                      {periodName}
                      {modernName && <tspan x={labelX} dy="19" fontSize="15">{`（${modernName}`}</tspan>}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* 標記只畫外觀，不接收點擊；點擊由最上層的透明圓負責，半徑不超過和最近一組距離的一半，任兩組不會互相蓋住。 */}
            {groups.map(({ key, members, at: [x, y] }) => {
              const hasBattle = members.some((m) => m.kind === 'battle');
              const color = hasBattle ? COLORS.battle : COLORS.event;
              const representative = members.some((m) => m.record.locationNote);
              const selected = members.some(isSelected);
              return (
                <g key={key} pointerEvents="none">
                  {representative && <circle cx={x} cy={y} r={hasBattle ? 27 : 24} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="6 4" />}
                  {selected && <circle cx={x} cy={y} r={hasBattle ? 20 : 17} fill="none" stroke={COLORS.selected} strokeWidth="4" />}
                  {hasBattle
                    ? <rect x={x - 11} y={y - 11} width="22" height="22" transform={`rotate(45 ${x} ${y})`} fill={color} stroke="#ffffff" strokeWidth="2.5" />
                    : <circle cx={x} cy={y} r="10" fill={color} stroke="#ffffff" strokeWidth="2.5" />}
                  {members.length > 1 && (
                    <g>
                      <circle cx={x + 13} cy={y - 13} r="10" fill="#ffffff" stroke={color} strokeWidth="2" />
                      <text x={x + 13} y={y - 8.5} textAnchor="middle" fontSize="13" fontWeight="bold" fill={color}>{members.length}</text>
                    </g>
                  )}
                </g>
              );
            })}
            {groups.map(({ key, members, at: [x, y], hitRadius }) => {
              const single = members.length === 1 ? members[0] : null;
              const names = members.map(nameOf);
              const tip = single
                ? [names[0], single.record.yearDisplay || single.record.year, single.record.locationNote && `代表位置：${single.record.locationNote}`].filter(Boolean).join('\n')
                : `同一地點 ${members.length} 筆：\n${names.join('\n')}`;
              const label = single
                ? `${names[0]}，${single.kind === 'battle' ? '查看戰役詳情' : '查看事件'}${single.record.locationNote ? '（代表位置）' : ''}`
                : `同一地點 ${members.length} 筆：${names.join('、')}，展開清單`;
              const activateGroup = () => (single ? choose(single) : setOpenKey(openKey === key ? null : key));
              return (
                <g key={key} role="button" tabIndex={0} aria-label={label}
                  aria-pressed={single ? isSelected(single) : undefined} aria-expanded={single ? undefined : openKey === key}
                  className="cursor-pointer" onClick={activateGroup} onKeyDown={activate(activateGroup)}>
                  <title>{tip}</title>
                  <circle cx={x} cy={y} r={hitRadius} fill="transparent" />
                </g>
              );
            })}
            {selectedLabel && (
              <text x={selectedLabel.at[0] + 30} y={selectedLabel.at[1] + 9} fontSize="28" fontWeight="bold" fill="#44382c"
                stroke={COLORS.sea} strokeWidth="6" paintOrder="stroke" pointerEvents="none">{selectedLabel.text}</text>
            )}
          </svg>
          {openGroup && (
            <div role="dialog" aria-label={`同一地點 ${openGroup.members.length} 筆`}
              className="absolute z-10 w-56 max-w-[80%] max-h-[55%] overflow-y-auto rounded-lg border border-[#8c7355] bg-[#fbf3e4] p-1.5 shadow-lg"
              style={{
                left: `${(openGroup.at[0] / map.width) * 100}%`,
                top: `${(openGroup.at[1] / map.height) * 100}%`,
                transform: `translate(${openGroup.at[0] > map.width / 2 ? 'calc(-100% - 12px)' : '12px'}, ${openGroup.at[1] > map.height / 2 ? 'calc(-100% - 12px)' : '12px'})`,
              }}>
              <div className="flex items-center justify-between px-1.5 pb-1 text-[11px] text-[#5c4a35]">
                <span>同一地點 {openGroup.members.length} 筆</span>
                <button type="button" onClick={() => setOpenKey(null)} aria-label="關閉清單" className="px-1 text-[#44382c] hover:text-black">×</button>
              </div>
              <ul className="space-y-0.5">
                {[...openGroup.members].sort((p, q) => dateOf(p).localeCompare(dateOf(q))).map((m) => (
                  <li key={m.record.id}>
                    <button type="button" aria-pressed={isSelected(m)} onClick={() => { choose(m); setOpenKey(null); }}
                      className={`w-full text-left flex items-start gap-1.5 rounded px-1.5 py-1 text-xs ${isSelected(m) ? 'bg-[#e0c9a0] text-black' : 'text-[#44382c] hover:bg-[#efe0c4]'}`}>
                      {m.kind === 'battle'
                        ? <Swords aria-hidden="true" className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: COLORS.battle }} />
                        : <MapPin aria-hidden="true" className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: COLORS.event }} />}
                      <span>
                        <span className="text-[10px] text-[#7a6650] mr-1">{m.record.yearDisplay || m.record.year}</span>
                        {nameOf(m)}{m.record.locationNote && <span className="text-[10px] text-[#7a6650]">（代表位置）</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="border-y border-[#8c7355]/50 bg-[#eedfc5] px-3 py-1.5 text-[11px] leading-snug text-[#44382c]">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span className="inline-flex items-center gap-1"><svg width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="4" fill={COLORS.event} /></svg>事件</span>
              <span className="inline-flex items-center gap-1"><svg width="10" height="10" aria-hidden="true"><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill={COLORS.battle} /></svg>戰役</span>
              <span className="inline-flex items-center gap-1"><svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="none" stroke={COLORS.battle} strokeDasharray="2 1.5" /></svg>代表位置</span>
              <span className="inline-flex items-center gap-1"><svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="#ffffff" stroke={COLORS.battle} /><text x="6" y="9" textAnchor="middle" fontSize="8" fontWeight="bold" fill={COLORS.battle}>2</text></svg>同一地點多筆，點選展開</span>
            </p>
            <p className="mt-0.5 text-[#5c4a35]">{note}</p>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <section aria-label="本時期事件">
            <h4 className="text-sm font-bold text-[#e0b77e] mb-2">事件（{eraEvents.length}）</h4>
            {eraEvents.length === 0 ? <p className="text-sm text-[#a89a80]">本時期尚未建立事件。</p> : (
              <ul className="space-y-1">
                {eraEvents.map((evt) => (
                  <li key={evt.id}>
                    <button type="button" onClick={() => onSelectEvent?.(evt)} aria-pressed={selectedEvent?.id === evt.id}
                      className={`w-full text-left flex items-start gap-2 rounded-lg px-3 py-2 text-sm ${selectedEvent?.id === evt.id ? 'bg-[#3d3022] text-white' : 'text-[#d6c5af] hover:bg-white/5'}`}>
                      <MapPin aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-[#e0b77e]" />
                      <span><span className="text-xs text-[#a89a80] mr-2">{evt.yearDisplay}</span>{evt.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section aria-label="本時期戰役">
            <h4 className="text-sm font-bold text-[#e0b77e] mb-2">戰役（{eraBattles.length}）</h4>
            {eraBattles.length === 0 ? <p className="text-sm text-[#a89a80]">本時期尚未建立戰役。</p> : (
              <ul className="space-y-1">
                {eraBattles.map((bat) => (
                  <li key={bat.id}>
                    <button type="button" onClick={() => onSelectBattle?.(bat)} aria-pressed={selectedBattle?.id === bat.id}
                      className={`w-full text-left flex items-start gap-2 rounded-lg px-3 py-2 text-sm ${selectedBattle?.id === bat.id ? 'bg-[#3d3022] text-white' : 'text-[#d6c5af] hover:bg-white/5'}`}>
                      <Swords aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-[#e0b77e]" />
                      <span><span className="text-xs text-[#a89a80] mr-2">{bat.yearDisplay || bat.year}</span>{bat.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
