import React from 'react';
import { EUROPEWAR_MAP } from '../data/europewar/europeWarMapGeoData.js';
import { EUROPEWAR_MAP_CITIES } from '../data/europewar/europeWarMapCities.js';
import { createMapProjection } from '../utils/conicProjection.js';
import { TopicMapView } from './TopicMapView.jsx';

// 二戰歐洲戰場的地圖分頁（docs/20261108_二戰歐洲戰場模組規劃_v8.md 第七節）：Natural Earth 現代海岸線與湖泊，
// 不畫國界；只標目前時期的事件與戰役。座標一律 [lng, lat]（第 4.5 節）。畫面由 TopicMapView.jsx 共用。
const project = createMapProjection(EUROPEWAR_MAP.projection);
const NOTE = '底圖為現代海岸線，不含國界（Natural Earth）；大西洋戰場與地圖範圍外的事件只標代表位置。城市名稱為本專案慣用譯名。';

export const EuropeWarAtlasMap = (props) => (
  <TopicMapView {...props} map={EUROPEWAR_MAP} cities={EUROPEWAR_MAP_CITIES} project={project} title="二戰歐洲戰場" note={NOTE} />
);
