import React from 'react';
import { PACIFICWAR_MAP } from '../data/pacificwar/pacificWarMapGeoData.js';
import { PACIFICWAR_MAP_CITIES } from '../data/pacificwar/pacificWarMapCities.js';
import { createEquirectangularMapProjection } from '../utils/equirectangularProjection.js';
import { TopicMapView } from './TopicMapView.jsx';

// 二戰太平洋戰場的地圖分頁（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第七節）：Natural Earth 現代海岸線，
// 不畫國界；東經 90° 到西經 170°，跨過換日線。座標一律 [lng, lat]、標準經度；投影時展開換日線以東的經度。
const project = createEquirectangularMapProjection(PACIFICWAR_MAP.projection);
const NOTE = '底圖為現代海岸線，不含國界（Natural Earth），太平洋的小環礁在此比例尺下看不到；珍珠港與地圖範圍外的事件只標代表位置。城市名稱為本專案慣用譯名。';

export const PacificWarAtlasMap = (props) => (
  <TopicMapView {...props} map={PACIFICWAR_MAP} cities={PACIFICWAR_MAP_CITIES} project={project} title="二戰太平洋戰場" note={NOTE} />
);
