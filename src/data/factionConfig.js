// Period-Aware Faction Configurations, Labels, and Visual Styling
export const FACTION_CONFIGS = {
  xiaShangZhou: {
    order: ['xia', 'shang', 'zhou', 'feudal', 'tribal', 'other'],
    labels: {
      xia: '大夏王朝',
      shang: '大商帝國',
      zhou: '西周王朝',
      feudal: '諸侯方國',
      tribal: '方國/部落',
      other: '神話/部族/其他',
    },
    styles: {
      xia: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#d97706',
      },
      shang: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#eab308',
      },
      zhou: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      feudal: {
        card: 'border-cyan-600/50 hover:border-cyan-400',
        badge: 'bg-cyan-950/70 text-cyan-200 border-cyan-500/50',
        stroke: '#06b6d4',
      },
      tribal: {
        card: 'border-purple-600/50 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  warringStates: {
    order: ['qin', 'zhao', 'qi', 'wei', 'chu', 'yan', 'han', 'jin', 'other'],
    labels: {
      qin: '秦國',
      zhao: '趙國',
      qi: '齊國',
      wei: '魏國',
      chu: '楚國',
      yan: '燕國',
      han: '韓國',
      jin: '晉國',
      zhou: '周王室',
      wu: '吳國',
      yue: '越國',
      song: '宋國',
      lu: '魯國',
      zheng: '鄭國',
      other: '諸侯/百家',
    },
    styles: {
      qin: {
        card: 'border-red-600/40 hover:border-red-500',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      zhao: {
        card: 'border-amber-600/40 hover:border-amber-500',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#f59e0b',
      },
      qi: {
        card: 'border-cyan-600/40 hover:border-cyan-500',
        badge: 'bg-cyan-950/70 text-cyan-200 border-cyan-500/50',
        stroke: '#06b6d4',
      },
      wei: {
        card: 'border-emerald-600/40 hover:border-emerald-500',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      chu: {
        card: 'border-purple-600/40 hover:border-purple-500',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      yan: {
        card: 'border-indigo-600/40 hover:border-indigo-500',
        badge: 'bg-indigo-950/70 text-indigo-200 border-indigo-500/50',
        stroke: '#6366f1',
      },
      han: {
        card: 'border-orange-600/40 hover:border-orange-500',
        badge: 'bg-orange-950/70 text-orange-200 border-orange-500/50',
        stroke: '#f97316',
      },
      jin: {
        card: 'border-yellow-600/40 hover:border-yellow-500',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#eab308',
      },
      zhou: {
        card: 'border-yellow-500/40 hover:border-yellow-400',
        badge: 'bg-yellow-900/60 text-yellow-100 border-yellow-400/50',
        stroke: '#facc15',
      },
      other: {
        card: 'border-amber-700/30 hover:border-amber-500/50',
        badge: 'bg-zinc-800/80 text-amber-300/90 border-amber-500/30',
        stroke: '#d97706',
      },
    }
  },
  qinHan: {
    order: ['han', 'chu', 'qin', 'xiongnu', 'other'],
    labels: {
      han: '大漢',
      chu: '西楚',
      qin: '大秦',
      xiongnu: '匈奴',
      other: '諸侯/西域/外邦',
    },
    styles: {
      han: {
        card: 'border-red-500/40 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-300 border-red-500/40',
        stroke: '#ef4444',
      },
      chu: {
        card: 'border-purple-500/40 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-300 border-purple-500/40',
        stroke: '#a855f7',
      },
      qin: {
        card: 'border-zinc-500/40 hover:border-zinc-400',
        badge: 'bg-zinc-900 text-zinc-300 border-zinc-500/40',
        stroke: '#71717a',
      },
      xiongnu: {
        card: 'border-amber-600/40 hover:border-amber-500',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/40',
        stroke: '#f59e0b',
      },
      other: {
        card: 'border-amber-500/40 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-300 border-amber-500/40',
        stroke: '#d97706',
      },
    }
  },
  threeKingdoms: {
    order: ['wei', 'shu', 'wu', 'han', 'jin', 'other'],
    labels: {
      wei: '曹魏',
      shu: '蜀漢',
      wu: '東吳',
      han: '大漢',
      jin: '西晉',
      other: '群雄/諸侯/外邦',
    },
    styles: {
      wei: {
        card: 'border-blue-500/40 hover:border-blue-400',
        badge: 'bg-blue-950/70 text-blue-300 border-blue-500/40',
        stroke: '#60a5fa',
      },
      shu: {
        card: 'border-rose-500/40 hover:border-rose-400',
        badge: 'bg-rose-950/70 text-rose-300 border-rose-500/40',
        stroke: '#fb7185',
      },
      wu: {
        card: 'border-emerald-500/40 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40',
        stroke: '#34d399',
      },
      han: {
        card: 'border-red-500/40 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-300 border-red-500/40',
        stroke: '#ef4444',
      },
      jin: {
        card: 'border-yellow-500/40 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-300 border-yellow-500/40',
        stroke: '#facc15',
      },
      other: {
        card: 'border-amber-500/40 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-300 border-amber-500/40',
        stroke: '#d97706',
      },
    }
  },
  weiJin: {
    order: ['jin', 'sixteen', 'southern', 'northern', 'sui', 'other'],
    labels: {
      jin: '兩晉（西晉·東晉）',
      sixteen: '五胡十六國',
      southern: '南朝（宋齊梁陳）',
      northern: '北朝（北魏·齊·周）',
      sui: '大隋（統一天下）',
      other: '諸胡/外邦/文化宗匠',
    },
    styles: {
      jin: {
        card: 'border-yellow-500/40 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-300 border-yellow-500/40',
        stroke: '#eab308',
      },
      sixteen: {
        card: 'border-purple-500/40 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-300 border-purple-500/40',
        stroke: '#a855f7',
      },
      southern: {
        card: 'border-emerald-500/40 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40',
        stroke: '#10b981',
      },
      northern: {
        card: 'border-sky-500/40 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-300 border-sky-500/40',
        stroke: '#0284c7',
      },
      sui: {
        card: 'border-amber-500/40 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/40',
        stroke: '#f59e0b',
      },
      other: {
        card: 'border-indigo-500/40 hover:border-indigo-400',
        badge: 'bg-indigo-950/70 text-indigo-300 border-indigo-500/40',
        stroke: '#6366f1',
      },
    }
  },
  suiTang: {
    order: ['sui', 'tang', 'wuZhou', 'fanzhen', 'fiveDynasties', 'nomadic', 'cultural', 'other'],
    labels: {
      sui: '大隋王朝',
      tang: '大唐盛世',
      wuZhou: '大周武周',
      fanzhen: '藩鎮割據',
      fiveDynasties: '五代十國',
      nomadic: '周邊諸國（突厥·吐蕃·回紇）',
      cultural: '文宗藝聖（詩仙·詩聖·高僧）',
      other: '起義民軍/群雄',
    },
    styles: {
      sui: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#d97706',
      },
      tang: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      wuZhou: {
        card: 'border-purple-600/50 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      fanzhen: {
        card: 'border-orange-600/50 hover:border-orange-400',
        badge: 'bg-orange-950/70 text-orange-200 border-orange-500/50',
        stroke: '#f97316',
      },
      fiveDynasties: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#eab308',
      },
      nomadic: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      cultural: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  songLiao: {
    order: ['song', 'liao', 'jin', 'xia', 'mongol', 'cultural', 'other'],
    labels: {
      song: '趙宋王朝',
      liao: '大遼契丹',
      jin: '大金女真',
      xia: '西夏黨項',
      mongol: '蒙古大元',
      cultural: '文人詞宗',
      other: '列國/周邊/其他',
    },
    styles: {
      song: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      liao: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      jin: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#d97706',
      },
      xia: {
        card: 'border-purple-600/50 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      mongol: {
        card: 'border-rose-600/50 hover:border-rose-400',
        badge: 'bg-rose-950/70 text-rose-200 border-rose-500/50',
        stroke: '#e11d48',
      },
      cultural: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  yuanMing: {
    order: ['ming', 'yuan', 'peasant', 'jin', 'maritime', 'taiwan', 'cultural', 'science', 'other'],
    labels: {
      ming: '大明王朝',
      yuan: '大元/北元',
      peasant: '農民起義/大順大西',
      jin: '後金女真',
      maritime: '海商/開台鄭氏',
      taiwan: '臺灣開拓先驅',
      cultural: '科技/文豪/名醫',
      science: '西學/格物先驅',
      other: '邊疆/列國/其他',
    },
    styles: {
      ming: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#d97706',
      },
      yuan: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      peasant: {
        card: 'border-orange-600/50 hover:border-orange-400',
        badge: 'bg-orange-950/70 text-orange-200 border-orange-500/50',
        stroke: '#f97316',
      },
      jin: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#ca8a04',
      },
      maritime: {
        card: 'border-cyan-600/50 hover:border-cyan-400',
        badge: 'bg-cyan-950/70 text-cyan-200 border-cyan-500/50',
        stroke: '#06b6d4',
      },
      taiwan: {
        card: 'border-teal-600/50 hover:border-teal-400',
        badge: 'bg-teal-950/70 text-teal-200 border-teal-500/50',
        stroke: '#14b8a6',
      },
      cultural: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      science: {
        card: 'border-violet-600/50 hover:border-violet-400',
        badge: 'bg-violet-950/70 text-violet-200 border-violet-500/50',
        stroke: '#8b5cf6',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  qingDynasty: {
    order: ['qing', 'ming', 'taiwan', 'taiping', 'zhun', 'reform', 'republic', 'science', 'cultural', 'other'],
    labels: {
      qing: '大清帝國',
      ming: '明鄭/反清復明',
      taiwan: '臺灣開闢與抗暴',
      taiping: '太平天國',
      zhun: '準噶爾汗國',
      reform: '維新變法派',
      republic: '辛亥革命/民國',
      science: '近代科學/工程先驅',
      cultural: '文人學者',
      other: '列強/邊疆/其他',
    },
    styles: {
      qing: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#eab308',
      },
      ming: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      taiwan: {
        card: 'border-teal-600/50 hover:border-teal-400',
        badge: 'bg-teal-950/70 text-teal-200 border-teal-500/50',
        stroke: '#14b8a6',
      },
      taiping: {
        card: 'border-rose-600/50 hover:border-rose-400',
        badge: 'bg-rose-950/70 text-rose-200 border-rose-500/50',
        stroke: '#e11d48',
      },
      zhun: {
        card: 'border-purple-600/50 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      reform: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      republic: {
        card: 'border-blue-600/50 hover:border-blue-400',
        badge: 'bg-blue-950/70 text-blue-200 border-blue-500/50',
        stroke: '#2563eb',
      },
      science: {
        card: 'border-violet-600/50 hover:border-violet-400',
        badge: 'bg-violet-950/70 text-violet-200 border-violet-500/50',
        stroke: '#8b5cf6',
      },
      cultural: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  taiwanLens: {
    order: ['taiwan', 'ming_zheng', 'qing', 'culture', 'tech', 'military', 'foreign', 'sports', 'ming', 'other'],
    labels: {
      taiwan: '臺灣本土',
      ming_zheng: '明鄭東寧',
      qing: '清領臺灣',
      culture: '文化文藝',
      tech: '科技實業',
      military: '軍事防務',
      foreign: '國際開拓',
      sports: '體壇榮光',
      ming: '明代東番',
      other: '臺灣先驅',
    },
    styles: {
      taiwan: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      ming_zheng: {
        card: 'border-rose-600/50 hover:border-rose-400',
        badge: 'bg-rose-950/70 text-rose-200 border-rose-500/50',
        stroke: '#f43f5e',
      },
      qing: {
        card: 'border-blue-600/50 hover:border-blue-400',
        badge: 'bg-blue-950/70 text-blue-200 border-blue-500/50',
        stroke: '#3b82f6',
      },
      culture: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#f59e0b',
      },
      tech: {
        card: 'border-cyan-600/50 hover:border-cyan-400',
        badge: 'bg-cyan-950/70 text-cyan-200 border-cyan-500/50',
        stroke: '#06b6d4',
      },
      military: {
        card: 'border-orange-600/50 hover:border-orange-400',
        badge: 'bg-orange-950/70 text-orange-200 border-orange-500/50',
        stroke: '#f97316',
      },
      foreign: {
        card: 'border-indigo-600/50 hover:border-indigo-400',
        badge: 'bg-indigo-950/70 text-indigo-200 border-indigo-500/50',
        stroke: '#6366f1',
      },
      sports: {
        card: 'border-purple-600/50 hover:border-purple-400',
        badge: 'bg-purple-950/70 text-purple-200 border-purple-500/50',
        stroke: '#a855f7',
      },
      ming: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  japanAtlas: {
    order: [
      'ancient',
      'kamakura',
      'muromachi',
      'sengoku',
      'azuchi_momoyama',
      'edo',
      'bakumatsu',
      'meiji_modern',
      'taisho_prewar',
      'showa_postwar',
      'oda',
      'toyotomi',
      'tokugawa',
      'takeda',
      'uesugi',
      'sengoku_warlords',
      'shinsengumi',
      'meiji',
      'other',
    ],
    labels: {
      ancient: '古代大和',
      kamakura: '鎌倉幕府',
      muromachi: '室町幕府',
      sengoku: '戰國群雄',
      azuchi_momoyama: '安土桃山',
      edo: '江戶幕府',
      bakumatsu: '幕末風雲',
      meiji_modern: '明治維新',
      taisho_prewar: '大正昭和戰前',
      showa_postwar: '昭和戰後',
      oda: '織田家',
      toyotomi: '豐臣家',
      tokugawa: '德川家',
      takeda: '武田家',
      uesugi: '上杉家',
      sengoku_warlords: '戰國大名',
      shinsengumi: '新選組',
      meiji: '明治維新',
      other: '東瀛名士',
    },
    styles: {
      ancient: {
        card: 'border-amber-600/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
        stroke: '#fbbf24',
      },
      kamakura: {
        card: 'border-indigo-600/50 hover:border-indigo-400',
        badge: 'bg-indigo-950/70 text-indigo-200 border-indigo-500/50',
        stroke: '#6366f1',
      },
      muromachi: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#eab308',
      },
      sengoku: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      azuchi_momoyama: {
        card: 'border-amber-500/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-300 border-amber-500/50',
        stroke: '#f59e0b',
      },
      edo: {
        card: 'border-emerald-600/50 hover:border-emerald-400',
        badge: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50',
        stroke: '#10b981',
      },
      bakumatsu: {
        card: 'border-orange-600/50 hover:border-orange-400',
        badge: 'bg-orange-950/70 text-orange-200 border-orange-500/50',
        stroke: '#ea580c',
      },
      meiji_modern: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      taisho_prewar: {
        card: 'border-slate-500/50 hover:border-slate-300',
        badge: 'bg-slate-900/80 text-slate-200 border-slate-400/50',
        stroke: '#94a3b8',
      },
      showa_postwar: {
        card: 'border-teal-600/50 hover:border-teal-400',
        badge: 'bg-teal-950/70 text-teal-200 border-teal-500/50',
        stroke: '#14b8a6',
      },
      oda: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      toyotomi: {
        card: 'border-amber-500/50 hover:border-amber-400',
        badge: 'bg-amber-950/70 text-amber-300 border-amber-500/50',
        stroke: '#f59e0b',
      },
      tokugawa: {
        card: 'border-yellow-600/50 hover:border-yellow-400',
        badge: 'bg-yellow-950/70 text-yellow-200 border-yellow-500/50',
        stroke: '#ca8a04',
      },
      takeda: {
        card: 'border-rose-600/50 hover:border-rose-400',
        badge: 'bg-rose-950/70 text-rose-200 border-rose-500/50',
        stroke: '#e11d48',
      },
      uesugi: {
        card: 'border-cyan-600/50 hover:border-cyan-400',
        badge: 'bg-cyan-950/70 text-cyan-200 border-cyan-500/50',
        stroke: '#06b6d4',
      },
      sengoku_warlords: {
        card: 'border-red-600/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-500/50',
        stroke: '#ef4444',
      },
      shinsengumi: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      meiji: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#0284c7',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  // 二戰歐洲戰場（規劃 v5 第六節）：陣營是總稱；各方實際包含哪些國家寫在戰役的 participants。
  europeWarAtlas: {
    order: ['axis', 'allies', 'soviet', 'other'],
    labels: {
      axis: '軸心國',
      allies: '同盟國',
      soviet: '蘇聯',
      other: '中立與其他',
    },
    styles: {
      axis: {
        card: 'border-stone-500/50 hover:border-stone-300',
        badge: 'bg-stone-900/80 text-stone-200 border-stone-500/50',
        stroke: '#a8a29e',
      },
      allies: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#38bdf8',
      },
      soviet: {
        card: 'border-red-700/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-600/50',
        stroke: '#dc2626',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  },
  // 二戰太平洋戰場（docs/20261205_二戰太平洋戰場模組規劃_v3.md 第六節）：和二戰歐洲用同一組陣營名稱與樣式，
  // 太平洋的軸心方主要是日本；各方實際包含哪些國家寫在戰役的 participants。
  pacificWarAtlas: {
    order: ['axis', 'allies', 'soviet', 'other'],
    labels: {
      axis: '軸心國',
      allies: '同盟國',
      soviet: '蘇聯',
      other: '中立與其他',
    },
    styles: {
      axis: {
        card: 'border-stone-500/50 hover:border-stone-300',
        badge: 'bg-stone-900/80 text-stone-200 border-stone-500/50',
        stroke: '#a8a29e',
      },
      allies: {
        card: 'border-sky-600/50 hover:border-sky-400',
        badge: 'bg-sky-950/70 text-sky-200 border-sky-500/50',
        stroke: '#38bdf8',
      },
      soviet: {
        card: 'border-red-700/50 hover:border-red-400',
        badge: 'bg-red-950/70 text-red-200 border-red-600/50',
        stroke: '#dc2626',
      },
      other: {
        card: 'border-zinc-600/50 hover:border-zinc-400',
        badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
        stroke: '#71717a',
      },
    }
  }
};

export function getFactionMeta(factionId, periodId = 'threeKingdoms') {
  const periodConfig = FACTION_CONFIGS[periodId];
  // Never reuse another civilization's label for a shared key such as ming/jin.
  const label = periodConfig?.labels?.[factionId] || '未分類陣營';
  const style = periodConfig?.styles?.[factionId] || periodConfig?.styles?.other || {
    card: 'border-zinc-600/50 hover:border-zinc-400',
    badge: 'bg-zinc-900/80 text-zinc-300 border-zinc-600/50',
    stroke: '#71717a',
  };
  return { label, card: style.card, badge: style.badge, stroke: style.stroke };
}
