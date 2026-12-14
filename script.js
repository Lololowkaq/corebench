(() => {
  'use strict';

  /* ======================================================================
     1. DATA MODEL
     ====================================================================== */
  const VENDOR_META = {
    'NVIDIA':    { color: '#76b900', rgb: '118, 185, 0', upscale: 'DLSS' },
    'AMD':       { color: '#ef4444', rgb: '239, 68, 68', upscale: 'FSR' },
    'Intel Arc': { color: '#38bdf8', rgb: '56, 189, 248', upscale: 'XeSS' }
  };

  const GPUS = [
    {
      id: 'rtx-4080-super',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 4080 Super',
      shortName: 'RTX 4080 Super',
      arch: 'Ada Lovelace',
      vramLabel: '16 ГБ GDDR6X',
      vramGB: 16,
      busBit: 256,
      tdpW: 320,
      priceUSD: 999,
      tier: '4K Ultra',
      powerLevel: 4,
      atx3: true,
      upscaleBonus: 1.03,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 98, rt: 98, vram: 85, efficiency: 76, value: 68 }
    },
    {
      id: 'rx-9070-xt',
      vendor: 'AMD',
      name: 'AMD Radeon RX 9070 XT',
      shortName: 'RX 9070 XT',
      arch: 'RDNA 4',
      vramLabel: '16 ГБ GDDR6',
      vramGB: 16,
      busBit: 256,
      tdpW: 304,
      priceUSD: 599,
      tier: '1440p / 4K',
      powerLevel: 3.6,
      atx3: false,
      upscaleBonus: 1.0,
      supportsDLSS: false,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 89, rt: 82, vram: 85, efficiency: 78, value: 94 }
    },
    {
      id: 'rx-7900-xt',
      vendor: 'AMD',
      name: 'AMD Radeon RX 7900 XT',
      shortName: 'RX 7900 XT',
      arch: 'RDNA 3',
      vramLabel: '20 ГБ GDDR6',
      vramGB: 20,
      busBit: 320,
      tdpW: 315,
      priceUSD: 680,
      tier: '4K / 1440p',
      powerLevel: 3.5,
      atx3: false,
      upscaleBonus: 0.99,
      supportsDLSS: false,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 88, rt: 68, vram: 100, efficiency: 72, value: 84 }
    },
    {
      id: 'rtx-5070',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 5070',
      shortName: 'RTX 5070',
      arch: 'Blackwell',
      vramLabel: '12 ГБ GDDR7',
      vramGB: 12,
      busBit: 192,
      tdpW: 250,
      priceUSD: 549,
      tier: '1440p Ultra',
      powerLevel: 3.1,
      atx3: true,
      upscaleBonus: 1.04,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 82, rt: 87, vram: 68, efficiency: 84, value: 86 }
    },
    {
      id: 'rtx-4070-super',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 4070 Super',
      shortName: 'RTX 4070 Super',
      arch: 'Ada Lovelace',
      vramLabel: '12 ГБ GDDR6X',
      vramGB: 12,
      busBit: 192,
      tdpW: 220,
      priceUSD: 599,
      tier: '1440p Ultra',
      powerLevel: 2.9,
      atx3: true,
      upscaleBonus: 1.03,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 78, rt: 82, vram: 68, efficiency: 89, value: 79 }
    },
    {
      id: 'rtx-3080',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 3080',
      shortName: 'RTX 3080',
      arch: 'Ampere',
      vramLabel: '10 ГБ GDDR6X',
      vramGB: 10,
      busBit: 320,
      tdpW: 320,
      priceUSD: 420,
      tier: '1440p High',
      note: 'ориент. рынок',
      powerLevel: 2.6,
      atx3: false,
      upscaleBonus: 1.01,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 68, rt: 66, vram: 55, efficiency: 54, value: 85 }
    },
    {
      id: 'rx-7800-xt',
      vendor: 'AMD',
      name: 'AMD Radeon RX 7800 XT',
      shortName: 'RX 7800 XT',
      arch: 'RDNA 3',
      vramLabel: '16 ГБ GDDR6',
      vramGB: 16,
      busBit: 256,
      tdpW: 263,
      priceUSD: 489,
      tier: '1440p High',
      powerLevel: 2.5,
      atx3: false,
      upscaleBonus: 0.99,
      supportsDLSS: false,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 69, rt: 56, vram: 85, efficiency: 74, value: 88 }
    },
    {
      id: 'rtx-4070',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 4070',
      shortName: 'RTX 4070',
      arch: 'Ada Lovelace',
      vramLabel: '12 ГБ GDDR6X',
      vramGB: 12,
      busBit: 192,
      tdpW: 200,
      priceUSD: 529,
      tier: '1440p High',
      powerLevel: 2.4,
      atx3: false,
      upscaleBonus: 1.03,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 67, rt: 73, vram: 68, efficiency: 92, value: 76 }
    },
    {
      id: 'rtx-5060-ti-16',
      vendor: 'NVIDIA',
      name: 'NVIDIA GeForce RTX 5060 Ti 16GB',
      shortName: 'RTX 5060 Ti 16G',
      arch: 'Blackwell',
      vramLabel: '16 ГБ GDDR7',
      vramGB: 16,
      busBit: 128,
      tdpW: 180,
      priceUSD: 429,
      tier: '1080p / 1440p',
      powerLevel: 2.1,
      atx3: false,
      upscaleBonus: 1.04,
      supportsDLSS: true,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 61, rt: 71, vram: 85, efficiency: 97, value: 84 }
    },
    {
      id: 'arc-b580',
      vendor: 'Intel Arc',
      name: 'Intel Arc B580',
      shortName: 'Arc B580',
      arch: 'Battlemage',
      vramLabel: '12 ГБ GDDR6',
      vramGB: 12,
      busBit: 192,
      tdpW: 190,
      priceUSD: 249,
      tier: '1080p / 1440p',
      powerLevel: 1.5,
      atx3: false,
      upscaleBonus: 1.0,
      supportsDLSS: false,
      supportsFSR: true,
      supportsXeSS: true,
      supportsFrameGen: true,
      scores: { raster: 46, rt: 49, vram: 68, efficiency: 82, value: 98 }
    }
  ];

  const GAMES = [
    {
      id: 'valorant',
      name: 'VALORANT',
      genre: 'Киберспорт · Шутер',
      isEsports: true,
      supportsRT: false,
      base1440Ultra: 520,
      cpuFloor: 210,
      vramNeed4k: 6
    },
    {
      id: 'cs2',
      name: 'Counter-Strike 2',
      genre: 'Киберспорт · Source 2',
      isEsports: true,
      supportsRT: false,
      base1440Ultra: 325,
      cpuFloor: 90,
      vramNeed4k: 8
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk 2077',
      genre: 'AAA · Открытый мир',
      isEsports: false,
      supportsRT: true,
      base1440Ultra: 108,
      rtFactor: 0.50,
      rtWeight: 0.65,
      vramNeed4k: 13
    },
    {
      id: 'wukong',
      name: 'Black Myth: Wukong',
      genre: 'AAA · Unreal Engine 5',
      isEsports: false,
      supportsRT: true,
      base1440Ultra: 84,
      rtFactor: 0.56,
      rtWeight: 0.58,
      vramNeed4k: 12
    },
    {
      id: 'alanwake2',
      name: 'Alan Wake 2',
      genre: 'AAA · Survival Horror',
      isEsports: false,
      supportsRT: true,
      base1440Ultra: 78,
      rtFactor: 0.48,
      rtWeight: 0.68,
      vramNeed4k: 14
    },
    {
      id: 'rdr2',
      name: 'Red Dead Redemption 2',
      genre: 'AAA · Открытый мир',
      isEsports: false,
      supportsRT: false,
      base1440Ultra: 124,
      vramNeed4k: 10
    }
  ];

  const CPU_CLASSES = {
    budget:   { label: 'Бюджетный',   watts: 65,  level: 1.5 },
    mid:      { label: 'Средний',     watts: 105, level: 2.5 },
    high:     { label: 'Предтоповый', watts: 145, level: 3.4 },
    flagship: { label: 'Флагман',     watts: 220, level: 4.1 }
  };

  const STANDARD_PSUS = [550, 650, 750, 850, 1000, 1200];

  const RADAR_AXES = [
    { key: 'raster',     label: 'Растеризация' },
    { key: 'rt',         label: 'Ray Tracing' },
    { key: 'vram',       label: 'VRAM' },
    { key: 'efficiency', label: 'Эффективность' },
    { key: 'value',      label: 'Цена / FPS' }
  ];

  /* ======================================================================
     2. APPLICATION STATE
     ====================================================================== */
  const state = {
    slotA: 'rtx-5070',
    slotB: 'rx-9070-xt',
    search: '',
    vendor: 'all',
    sort: 'raster',
    fps: {
      res: '1440p',
      preset: 'ultra',
      upscale: 'off',
      rt: false,
      fg: false
    },
    psu: {
      gpuId: 'rtx-5070',
      cpu: 'mid',
      cooling: 'air',
      drives: 2,
      oc: false
    }
  };

  const getGpu = (id) => GPUS.find((g) => g.id === id) || GPUS[0];
  const getVendorColor = (vendor) => VENDOR_META[vendor].color;
  const getVendorRgb = (vendor) => VENDOR_META[vendor].rgb;

  /* ======================================================================
     3. DYNAMIC THEME COLORS (AMBIENT BLOBS & SLOTS)
     ====================================================================== */
  function syncThemeColors() {
    const a = getGpu(state.slotA);
    const b = getGpu(state.slotB);
    const root = document.documentElement;
    root.style.setProperty('--slot-a', getVendorColor(a.vendor));
    root.style.setProperty('--slot-a-rgb', getVendorRgb(a.vendor));
    root.style.setProperty('--slot-b', getVendorColor(b.vendor));
    root.style.setProperty('--slot-b-rgb', getVendorRgb(b.vendor));
  }

  /* ======================================================================
     4. NAVBAR & HERO MATCHUP RENDERING
     ====================================================================== */
  function renderNavbarPair() {
    const a = getGpu(state.slotA);
    const b = getGpu(state.slotB);
    document.getElementById('navDotA').style.background = getVendorColor(a.vendor);
    document.getElementById('navDotB').style.background = getVendorColor(b.vendor);
    document.getElementById('navNameA').textContent = a.shortName;
    document.getElementById('navNameB').textContent = b.shortName;
  }

  function renderHeroMatchup() {
    const a = getGpu(state.slotA);
    const b = getGpu(state.slotB);
    const colorA = getVendorColor(a.vendor);
    const colorB = getVendorColor(b.vendor);

    document.getElementById('heroDotA').style.background = colorA;
    document.getElementById('heroDotB').style.background = colorB;
    document.getElementById('heroNameA').textContent = a.shortName;
    document.getElementById('heroNameB').textContent = b.shortName;
    document.getElementById('heroArchA').textContent = `${a.vendor} · ${a.arch}`;
    document.getElementById('heroArchB').textContent = `${b.vendor} · ${b.arch}`;

    document.getElementById('heroTagsA').innerHTML = `
      <span class="mini-tag">${a.vramGB} ГБ</span>
      <span class="mini-tag">${a.tdpW} Вт</span>
      <span class="mini-tag">~$${a.priceUSD}</span>
    `;
    document.getElementById('heroTagsB').innerHTML = `
      <span class="mini-tag">${b.vramGB} ГБ</span>
      <span class="mini-tag">${b.tdpW} Вт</span>
      <span class="mini-tag">~$${b.priceUSD}</span>
    `;

    const total = a.scores.raster + b.scores.raster;
    const pctA = (a.scores.raster / total) * 100;
    const pctB = 100 - pctA;

    document.getElementById('heroDomBarA').style.width = `${pctA.toFixed(1)}%`;
    document.getElementById('heroDomBarB').style.width = `${pctB.toFixed(1)}%`;
    document.getElementById('heroScoreA').textContent = `${a.shortName}: ${a.scores.raster}/100`;
    document.getElementById('heroScoreB').textContent = `${b.shortName}: ${b.scores.raster}/100`;

    const verdictEl = document.getElementById('heroDomVerdict');
    if (a.id === b.id) {
      verdictEl.textContent = 'Идентичные модели';
      verdictEl.style.color = 'var(--text-secondary)';
    } else if (a.scores.raster === b.scores.raster) {
      verdictEl.textContent = 'Паритет (0%)';
      verdictEl.style.color = 'var(--text-primary)';
    } else if (a.scores.raster > b.scores.raster) {
      const diff = Math.round(((a.scores.raster - b.scores.raster) / b.scores.raster) * 100);
      verdictEl.textContent = `${a.shortName} +${diff}%`;
      verdictEl.style.color = colorA;
    } else {
      const diff = Math.round(((b.scores.raster - a.scores.raster) / a.scores.raster) * 100);
      verdictEl.textContent = `${b.shortName} +${diff}%`;
      verdictEl.style.color = colorB;
    }
  }

  /* ======================================================================
     5. SECTION 1: CATALOG
     ====================================================================== */
  function renderCatalog() {
    const q = state.search.trim().toLowerCase();
    let list = GPUS.filter((g) => {
      const matchesVendor = state.vendor === 'all' || g.vendor === state.vendor;
      const matchesQuery = !q ||
        g.name.toLowerCase().includes(q) ||
        g.arch.toLowerCase().includes(q) ||
        g.vendor.toLowerCase().includes(q) ||
        g.tier.toLowerCase().includes(q);
      return matchesVendor && matchesQuery;
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case 'vram':  return b.vramGB - a.vramGB || b.scores.raster - a.scores.raster;
        case 'value': return b.scores.value - a.scores.value || b.scores.raster - a.scores.raster;
        case 'tdp':   return a.tdpW - b.tdpW || b.scores.raster - a.scores.raster;
        case 'price': return a.priceUSD - b.priceUSD || b.scores.raster - a.scores.raster;
        case 'raster':
        default:      return b.scores.raster - a.scores.raster;
      }
    });

    document.getElementById('catalogCount').textContent = `Показано: ${list.length} из ${GPUS.length}`;
    const grid = document.getElementById('catalogGrid');

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Ничего не найдено</h3>
          <p>По вашему запросу нет подходящих видеокарт. Попробуйте сбросить фильтры.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Сбросить фильтры</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        state.search = '';
        state.vendor = 'all';
        document.getElementById('searchInput').value = '';
        document.querySelectorAll('#vendorFilters .pill-btn').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.vendor === 'all');
        });
        renderCatalog();
      });
      return;
    }

    grid.innerHTML = list.map((g) => {
      const color = getVendorColor(g.vendor);
      const isA = state.slotA === g.id;
      const isB = state.slotB === g.id;
      return `
        <article class="card gpu-card">
          <div class="gpu-card-accent" style="background: ${color};"></div>
          <div class="gpu-card-top">
            <span class="gpu-vendor">
              <span class="vendor-dot" style="background: ${color};"></span>
              ${g.vendor}
            </span>
            <span class="tier-pill">${g.tier}</span>
          </div>

          <div>
            <h3 class="gpu-title">${g.name}</h3>
            <div class="gpu-arch">
              <span>Архитектура ${g.arch}</span>
              ${g.note ? `<span class="gpu-note-tag">${g.note}</span>` : ''}
            </div>
          </div>

          <div class="spec-grid">
            <div class="spec-cell">
              <div class="spec-label">Видеопамять</div>
              <div class="spec-val">${g.vramLabel}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">Шина памяти</div>
              <div class="spec-val">${g.busBit}-bit</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">TDP</div>
              <div class="spec-val">${g.tdpW} Вт</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">Цена (ориент.)</div>
              <div class="spec-val">~$${g.priceUSD}</div>
            </div>
          </div>

          <div class="perf-row">
            <div class="perf-row-head">
              <span>Индекс производительности</span>
              <span class="mono" style="font-weight:700; color:var(--text-primary);">${g.scores.raster} / 100</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${g.scores.raster}%; background:${color};"></div>
            </div>
          </div>

          <div class="gpu-actions">
            <button type="button" class="slot-btn ${isA ? 'active-a' : ''}" data-assign="A" data-id="${g.id}">
              ${isA ? '✓ Слот A' : 'В слот A'}
            </button>
            <button type="button" class="slot-btn ${isB ? 'active-b' : ''}" data-assign="B" data-id="${g.id}">
              ${isB ? '✓ Слот B' : 'В слот B'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ======================================================================
     6. SECTION 2: 1V1 COMPARISON & SVG RADAR CHART
     ====================================================================== */
  function populateSelects() {
    const optionsHtml = GPUS.map((g) => `<option value="${g.id}">${g.name} (~$${g.priceUSD})</option>`).join('');
    document.getElementById('selectSlotA').innerHTML = optionsHtml;
    document.getElementById('selectSlotB').innerHTML = optionsHtml;
    document.getElementById('psuGpuSelect').innerHTML = optionsHtml;
  }

  function renderVersus() {
    const a = getGpu(state.slotA);
    const b = getGpu(state.slotB);
    const colorA = getVendorColor(a.vendor);
    const colorB = getVendorColor(b.vendor);
    const same = a.id === b.id;

    document.getElementById('selectSlotA').value = a.id;
    document.getElementById('selectSlotB').value = b.id;
    document.getElementById('vsDotA').style.background = colorA;
    document.getElementById('vsDotB').style.background = colorB;

    // 4 Quick Delta KPI Tiles
    const makeDeltaPct = (valA, valB) => {
      if (same) return { text: 'Идентичные модели', color: 'var(--text-secondary)' };
      if (valA === valB) return { text: 'Паритет', color: 'var(--text-primary)' };
      if (valA > valB) {
        const p = Math.round(((valA - valB) / valB) * 100);
        return { text: `${a.shortName} +${p}%`, color: colorA };
      }
      const p = Math.round(((valB - valA) / valA) * 100);
      return { text: `${b.shortName} +${p}%`, color: colorB };
    };

    const makeDeltaDiff = (valA, valB, unit, lowerBetter = false) => {
      if (same) return { text: 'Идентичные модели', color: 'var(--text-secondary)' };
      if (valA === valB) return { text: `Поровну (${valA} ${unit})`, color: 'var(--text-primary)' };
      const aWins = lowerBetter ? valA < valB : valA > valB;
      const diff = Math.abs(valA - valB);
      const sign = lowerBetter ? '−' : '+';
      return aWins
        ? { text: `${a.shortName} ${sign}${diff} ${unit}`, color: colorA }
        : { text: `${b.shortName} ${sign}${diff} ${unit}`, color: colorB };
    };

    const kpis = [
      { label: 'Растеризация',      res: makeDeltaPct(a.scores.raster, b.scores.raster), sub: `${a.scores.raster} vs ${b.scores.raster} баллов` },
      { label: 'Ray Tracing',       res: makeDeltaPct(a.scores.rt, b.scores.rt),         sub: `${a.scores.rt} vs ${b.scores.rt} баллов` },
      { label: 'Видеопамять',       res: makeDeltaDiff(a.vramGB, b.vramGB, 'ГБ', false), sub: `${a.vramGB} ГБ vs ${b.vramGB} ГБ` },
      { label: 'Энергопотребление', res: makeDeltaDiff(a.tdpW, b.tdpW, 'Вт', true),      sub: `${a.tdpW} Вт vs ${b.tdpW} Вт` }
    ];

    document.getElementById('kpiGrid').innerHTML = kpis.map((k) => `
      <div class="card kpi-tile">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-badge" style="color: ${k.res.color};">${k.res.text}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>
    `).join('');

    // Radar Chart
    renderRadarChart(a, b, colorA, colorB);

    // Head-to-head Bars
    const metrics = [
      { label: 'Индекс растеризации',  valA: a.scores.raster,     valB: b.scores.raster,     fmt: (v) => `${v} / 100`, max: 100,  lowerBetter: false },
      { label: 'Индекс Ray Tracing',   valA: a.scores.rt,         valB: b.scores.rt,         fmt: (v) => `${v} / 100`, max: 100,  lowerBetter: false },
      { label: 'Объём VRAM',           valA: a.vramGB,            valB: b.vramGB,            fmt: (v) => `${v} ГБ`,    max: 24,   lowerBetter: false },
      { label: 'Шина памяти',          valA: a.busBit,            valB: b.busBit,            fmt: (v) => `${v} бит`,   max: 384,  lowerBetter: false },
      { label: 'Энергопотребление',    valA: a.tdpW,              valB: b.tdpW,              fmt: (v) => `${v} Вт`,    max: 360,  lowerBetter: true, hint: 'меньше — лучше' },
      { label: 'Индекс цена / FPS',    valA: a.scores.value,      valB: b.scores.value,      fmt: (v) => `${v} / 100`, max: 100,  lowerBetter: false },
      { label: 'Ориентировочная цена', valA: a.priceUSD,          valB: b.priceUSD,          fmt: (v) => `~$${v}`,     max: 1100, lowerBetter: true, hint: 'меньше — лучше' }
    ];

    document.getElementById('h2hList').innerHTML = metrics.map((m) => {
      const wA = Math.min(100, (m.valA / m.max) * 100);
      const wB = Math.min(100, (m.valB / m.max) * 100);
      const aWins = !same && m.valA !== m.valB && (m.lowerBetter ? m.valA < m.valB : m.valA > m.valB);
      const bWins = !same && m.valA !== m.valB && (m.lowerBetter ? m.valB < m.valA : m.valB > m.valA);
      return `
        <div class="h2h-row">
          <div class="h2h-head">
            <span class="h2h-val ${aWins ? 'winner' : ''}" style="${aWins ? `color:${colorA}` : ''}">${m.fmt(m.valA)}</span>
            <span class="h2h-metric">${m.label}${m.hint ? `<span>${m.hint}</span>` : ''}</span>
            <span class="h2h-val h2h-val--b ${bWins ? 'winner' : ''}" style="${bWins ? `color:${colorB}` : ''}">${m.fmt(m.valB)}</span>
          </div>
          <div class="h2h-bars">
            <div class="h2h-track h2h-track--a">
              <div class="h2h-fill" style="width:${wA.toFixed(1)}%; background:${colorA}; opacity:${bWins ? 0.55 : 1};"></div>
            </div>
            <div class="h2h-track">
              <div class="h2h-fill" style="width:${wB.toFixed(1)}%; background:${colorB}; opacity:${aWins ? 0.55 : 1};"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Automatic Smart Verdict
    renderVerdict(a, b);
  }

  function renderRadarChart(a, b, colorA, colorB) {
    const svg = document.getElementById('radarSvg');
    const tooltip = document.getElementById('radarTooltip');
    const cx = 210;
    const cy = 194;
    const radius = 128;
    const levels = [0.25, 0.5, 0.75, 1];
    const count = RADAR_AXES.length;

    const pointAt = (index, ratio) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
      return {
        x: cx + radius * ratio * Math.cos(angle),
        y: cy + radius * ratio * Math.sin(angle)
      };
    };

    // Concentric pentagons
    const gridPolys = levels.map((lvl) => {
      const pts = RADAR_AXES.map((_, i) => {
        const p = pointAt(i, lvl);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" />`;
    }).join('');

    // Axes spokes
    const spokes = RADAR_AXES.map((_, i) => {
      const p = pointAt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="rgba(255,255,255,0.09)" stroke-width="1" />`;
    }).join('');

    // Data polygons
    const ptsA = RADAR_AXES.map((ax, i) => pointAt(i, a.scores[ax.key] / 100));
    const ptsB = RADAR_AXES.map((ax, i) => pointAt(i, b.scores[ax.key] / 100));
    const strA = ptsA.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const strB = ptsB.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    // Axis Labels
    const labels = RADAR_AXES.map((ax, i) => {
      const p = pointAt(i, 1.24);
      let anchor = 'middle';
      if (p.x < cx - 25) anchor = 'end';
      if (p.x > cx + 25) anchor = 'start';
      return `<text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="${anchor}" class="radar-axis-label" data-axis="${i}">${ax.label}</text>`;
    }).join('');

    // Interactive vertices
    const dotsA = ptsA.map((p, i) =>
      `<circle class="radar-vertex" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.8" fill="${colorA}" stroke="#07090d" stroke-width="1.8" data-axis="${i}" />`
    ).join('');
    const dotsB = ptsB.map((p, i) =>
      `<circle class="radar-vertex" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.8" fill="${colorB}" stroke="#07090d" stroke-width="1.8" data-axis="${i}" />`
    ).join('');

    svg.innerHTML = `
      ${gridPolys}
      ${spokes}
      <polygon class="radar-poly" points="${strA}" fill="rgba(${getVendorRgb(a.vendor)}, 0.22)" stroke="${colorA}" stroke-width="2.3" stroke-linejoin="round" />
      <polygon class="radar-poly" points="${strB}" fill="rgba(${getVendorRgb(b.vendor)}, 0.22)" stroke="${colorB}" stroke-width="2.3" stroke-linejoin="round" />
      ${dotsA}
      ${dotsB}
      ${labels}
    `;

    // Tooltip hover binding
    const showTooltip = (axisIdx) => {
      const ax = RADAR_AXES[axisIdx];
      const p = pointAt(axisIdx, 0.85);
      const leftPct = (p.x / 420) * 100;
      const topPct = (p.y / 380) * 100;
      tooltip.style.left = `${leftPct}%`;
      tooltip.style.top = `${topPct}%`;
      tooltip.innerHTML = `
        <div class="radar-tooltip-title">${ax.label}</div>
        <div class="radar-tooltip-vals">
          <span style="color:${colorA};">${a.shortName}: ${a.scores[ax.key]}</span>
          <span style="color:var(--text-muted);">vs</span>
          <span style="color:${colorB};">${b.shortName}: ${b.scores[ax.key]}</span>
        </div>
      `;
      tooltip.classList.add('visible');
    };

    const hideTooltip = () => tooltip.classList.remove('visible');

    svg.querySelectorAll('[data-axis]').forEach((el) => {
      el.addEventListener('mouseenter', () => showTooltip(Number(el.dataset.axis)));
      el.addEventListener('mouseleave', hideTooltip);
      el.addEventListener('click', () => showTooltip(Number(el.dataset.axis)));
    });

    document.getElementById('radarLegend').innerHTML = `
      <span class="legend-item"><span class="vendor-dot" style="background:${colorA};"></span>${a.shortName}</span>
      <span class="legend-item"><span class="vendor-dot" style="background:${colorB};"></span>${b.shortName}</span>
    `;
  }

  function renderVerdict(a, b) {
    const titleEl = document.getElementById('verdictTitle');
    const textEl = document.getElementById('verdictText');

    if (a.id === b.id) {
      titleEl.textContent = 'Идентичные модели';
      textEl.textContent = `В обоих слотах выбрана ${a.name}. Выберите другую видеокарту в слоте A или B, чтобы увидеть подробный сравнительный вердикт и разницу по ключевым характеристикам.`;
      return;
    }

    const parts = [];
    const rasterDiff = Math.round(((Math.abs(a.scores.raster - b.scores.raster)) / Math.min(a.scores.raster, b.scores.raster)) * 100);
    if (rasterDiff <= 3) {
      parts.push(`В классической растеризации ${a.shortName} и ${b.shortName} идут практически вровень (разница ~${rasterDiff}%).`);
    } else {
      const fast = a.scores.raster > b.scores.raster ? a : b;
      parts.push(`По чистой производительности в растеризации впереди ${fast.shortName} (+${rasterDiff}%).`);
    }

    const rtDiff = Math.abs(a.scores.rt - b.scores.rt);
    if (rtDiff >= 5) {
      const rtWin = a.scores.rt > b.scores.rt ? a : b;
      parts.push(`С трассировкой лучей заметно увереннее справляется ${rtWin.shortName} (${rtWin.scores.rt} против ${rtWin === a ? b.scores.rt : a.scores.rt}).`);
    }

    if (a.vramGB !== b.vramGB) {
      const vWin = a.vramGB > b.vramGB ? a : b;
      parts.push(`Лучший запас видеопамяти на будущее предлагает ${vWin.shortName} (${vWin.vramGB} ГБ).`);
    }

    const tdpDiff = Math.abs(a.tdpW - b.tdpW);
    if (tdpDiff >= 25) {
      const coolWin = a.tdpW < b.tdpW ? a : b;
      parts.push(`${coolWin.shortName} экономичнее и холоднее на ${tdpDiff} Вт.`);
    }

    const valWin = a.scores.value >= b.scores.value ? a : b;
    parts.push(`По соотношению цены и возможностей выгоднее смотрится ${valWin.shortName} (~$${valWin.priceUSD}).`);

    titleEl.textContent = `Итог дуэли: ${a.shortName} против ${b.shortName}`;
    textEl.textContent = parts.join(' ');
  }

  /* ======================================================================
     7. SECTION 3: FPS SIMULATOR
     ====================================================================== */
  function calculateFps(gpu, game, opts) {
    const resScale = game.isEsports
      ? { '1080p': 1.16, '1440p': 1.0, '4k': 0.72 }[opts.res]
      : { '1080p': 1.38, '1440p': 1.0, '4k': 0.60 }[opts.res];

    const presetScale = game.isEsports
      ? { medium: 1.24, high: 1.11, ultra: 1.0 }[opts.preset]
      : { medium: 1.44, high: 1.19, ultra: 1.0 }[opts.preset];

    const upscaleMult = { off: 1.0, quality: 1.27, performance: 1.56 }[opts.upscale];
    const vendorUpscale = opts.upscale === 'off' ? 1.0 : gpu.upscaleBonus;

    let fps;
    let vramLimited = false;

    if (game.isEsports) {
      const gpuPart = game.base1440Ultra - game.cpuFloor;
      fps = (game.cpuFloor + gpuPart * Math.pow(gpu.scores.raster / 100, 0.85)) * resScale * presetScale;
      if (opts.upscale !== 'off') {
        fps *= 1 + (upscaleMult - 1) * 0.25;
      }
      fps = Math.min(fps, game.id === 'valorant' ? 680 : 450);
    } else {
      let perfIndex = gpu.scores.raster / 100;
      let rtMult = 1.0;

      if (opts.rt && game.supportsRT) {
        perfIndex = (gpu.scores.raster * (1 - game.rtWeight) + gpu.scores.rt * game.rtWeight) / 100;
        rtMult = game.rtFactor;
      }

      fps = game.base1440Ultra * Math.pow(perfIndex, 1.06) * resScale * presetScale * rtMult * upscaleMult * vendorUpscale;

      // Realistic VRAM pressure at 4K Ultra / RT
      let vramReq = game.vramNeed4k;
      if (opts.res === '1440p') vramReq -= 2.5;
      if (opts.res === '1080p') vramReq -= 4.5;
      if (opts.preset === 'high') vramReq -= 1.2;
      if (opts.preset === 'medium') vramReq -= 2.5;
      if (opts.rt && game.supportsRT) vramReq += 2.2;
      if (opts.upscale !== 'off') vramReq -= 1.0;

      if (gpu.vramGB < vramReq) {
        const deficit = vramReq - gpu.vramGB;
        const penalty = Math.max(0.68, 1 - deficit * 0.065);
        fps *= penalty;
        if (penalty <= 0.92) vramLimited = true;
      }

      if (opts.fg && gpu.supportsFrameGen) {
        const fgMult = fps < 30 ? 1.48 : 1.65;
        fps *= fgMult;
      }
    }

    return {
      fps: Math.max(12, Math.round(fps)),
      vramLimited
    };
  }

  function getSmoothness(fps) {
    if (fps >= 240) return { label: '240+ Киберспорт', color: 'var(--status-esports)', bg: 'rgba(56, 189, 248, 0.14)' };
    if (fps >= 100) return { label: '100+ Идеально',   color: 'var(--status-ideal)',   bg: 'rgba(34, 197, 94, 0.14)' };
    if (fps >= 60)  return { label: '60+ Комфортно',    color: 'var(--status-comfort)', bg: 'rgba(132, 204, 22, 0.14)' };
    if (fps >= 40)  return { label: '40–59 Играбельно', color: 'var(--status-playable)',bg: 'rgba(245, 158, 11, 0.14)' };
    return                 { label: '<40 Тяжело',       color: 'var(--status-heavy)',   bg: 'rgba(239, 68, 68, 0.14)' };
  }

  function renderFps() {
    const a = getGpu(state.slotA);
    const b = getGpu(state.slotB);
    const colorA = getVendorColor(a.vendor);
    const colorB = getVendorColor(b.vendor);
    const same = a.id === b.id;

    const results = GAMES.map((game) => ({
      game,
      resA: calculateFps(a, game, state.fps),
      resB: calculateFps(b, game, state.fps)
    }));

    // AAA Average
    const aaa = results.filter((r) => !r.game.isEsports);
    const avgA = Math.round(aaa.reduce((s, r) => s + r.resA.fps, 0) / aaa.length);
    const avgB = Math.round(aaa.reduce((s, r) => s + r.resB.fps, 0) / aaa.length);

    document.getElementById('fpsSummary').innerHTML = `
      <div class="fps-summary-title">
        <span>Средний FPS в AAA-играх (${state.fps.res.toUpperCase()}):</span>
        ${state.fps.fg ? '<span class="fg-badge">с учётом генерации кадров (возможна доп. задержка)</span>' : ''}
      </div>
      <div class="fps-summary-metrics">
        <span style="color:${colorA};">${a.shortName}: ${avgA} FPS</span>
        <span style="color:var(--text-muted); font-weight:400;">vs</span>
        <span style="color:${colorB};">${b.shortName}: ${avgB} FPS</span>
      </div>
    `;

    document.getElementById('fpsGrid').innerHTML = results.map(({ game, resA, resB }) => {
      const maxFps = Math.max(resA.fps, resB.fps, game.isEsports ? 300 : 120) * 1.08;
      const wA = Math.min(100, (resA.fps / maxFps) * 100);
      const wB = Math.min(100, (resB.fps / maxFps) * 100);
      const smA = getSmoothness(resA.fps);
      const smB = getSmoothness(resB.fps);

      let diffText = 'Идентично';
      let diffColor = 'var(--text-secondary)';
      if (!same) {
        if (resA.fps === resB.fps) {
          diffText = 'Паритет 0%';
        } else if (resA.fps > resB.fps) {
          const p = Math.round(((resA.fps - resB.fps) / resB.fps) * 100);
          diffText = `A +${p}%`;
          diffColor = colorA;
        } else {
          const p = Math.round(((resB.fps - resA.fps) / resA.fps) * 100);
          diffText = `B +${p}%`;
          diffColor = colorB;
        }
      }

      const rtNote = state.fps.rt && !game.supportsRT
        ? '<span class="game-note-pill">RT не применяется</span>'
        : '';
      const fgNote = state.fps.fg && game.isEsports
        ? '<span class="game-note-pill">FG не для киберспорта</span>'
        : '';

      return `
        <article class="card game-card">
          <div class="game-card-head">
            <div>
              <h3 class="game-name">${game.name}</h3>
              <div class="game-meta">
                <span>${game.genre}</span>
                ${rtNote}${fgNote}
              </div>
            </div>
            <span class="diff-pill" style="color:${diffColor};">${diffText}</span>
          </div>

          <div class="fps-row">
            <div class="fps-row-top">
              <span class="fps-gpu-label">
                <span class="vendor-dot" style="background:${colorA};"></span>
                <span>${a.shortName}</span>
              </span>
              <span class="fps-readout">
                <span class="smooth-pill" style="color:${smA.color}; background:${smA.bg};">${smA.label}</span>
                <span class="fps-num">${resA.fps}<span class="fps-unit">FPS</span></span>
              </span>
            </div>
            <div class="fps-bar-track">
              <div class="fps-bar-fill" style="width:${wA.toFixed(1)}%; background:${colorA};"></div>
            </div>
            ${resA.vramLimited ? '<div class="vram-warn">⚠ Упор в объём видеопамяти VRAM</div>' : ''}
          </div>

          <div class="fps-row">
            <div class="fps-row-top">
              <span class="fps-gpu-label">
                <span class="vendor-dot" style="background:${colorB};"></span>
                <span>${b.shortName}</span>
              </span>
              <span class="fps-readout">
                <span class="smooth-pill" style="color:${smB.color}; background:${smB.bg};">${smB.label}</span>
                <span class="fps-num">${resB.fps}<span class="fps-unit">FPS</span></span>
              </span>
            </div>
            <div class="fps-bar-track">
              <div class="fps-bar-fill" style="width:${wB.toFixed(1)}%; background:${colorB};"></div>
            </div>
            ${resB.vramLimited ? '<div class="vram-warn">⚠ Упор в объём видеопамяти VRAM</div>' : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  /* ======================================================================
     8. SECTION 4: PSU CALCULATOR & BALANCE
     ====================================================================== */
  function renderPsu() {
    const gpu = getGpu(state.psu.gpuId);
    const cpu = CPU_CLASSES[state.psu.cpu];
    const gpuColor = getVendorColor(gpu.vendor);

    document.getElementById('psuGpuSelect').value = gpu.id;

    const coolingW = state.psu.cooling === 'aio' ? 25 : 10;
    const drivesW = state.psu.drives * 12;
    const boardRamW = 55;
    const restW = coolingW + drivesW + boardRamW;

    const baseTotal = gpu.tdpW + cpu.watts + restW;
    const peakW = Math.round(state.psu.oc ? baseTotal * 1.15 : baseTotal);

    // Recommend PSU targeting ~65–72% max load headroom
    const targetW = peakW * 1.38;
    const recPsu = STANDARD_PSUS.find((w) => w >= targetW) || 1200;
    const loadPct = Math.min(100, Math.round((peakW / recPsu) * 100));

    // Update Drives label
    const word = state.psu.drives === 1 ? 'группа' : (state.psu.drives < 5 ? 'группы' : 'групп');
    document.getElementById('drivesLabel').textContent = `${state.psu.drives} ${word} (~${drivesW} Вт)`;

    // Semicircular gauge (arc length ≈ 333.01)
    const arcLen = 333.01;
    const offset = arcLen * (1 - loadPct / 100);
    const arcEl = document.getElementById('gaugeArc');
    arcEl.style.strokeDashoffset = offset.toFixed(1);
    arcEl.style.stroke = loadPct <= 68 ? '#22c55e' : (loadPct <= 82 ? '#f59e0b' : '#ef4444');

    document.getElementById('peakWatts').textContent = peakW;
    document.getElementById('psuLoadText').textContent = `Загрузка БП ${recPsu} Вт: ~${loadPct}%`;
    document.getElementById('recPsuValue').textContent = `${recPsu} Вт`;

    let cert = '80+ Bronze / Gold';
    if (recPsu >= 1000) cert = '80+ Gold / Platinum ATX 3.0';
    else if (recPsu >= 750 || gpu.atx3) cert = '80+ Gold ATX 3.0';
    else if (recPsu >= 650) cert = '80+ Gold';
    document.getElementById('recPsuCert').textContent = cert;

    // Breakdown bar
    const pctGpu = (gpu.tdpW / baseTotal) * 100;
    const pctCpu = (cpu.watts / baseTotal) * 100;
    const pctRest = 100 - pctGpu - pctCpu;

    const bdGpu = document.getElementById('bdGpu');
    bdGpu.style.width = `${pctGpu.toFixed(1)}%`;
    bdGpu.style.background = gpuColor;
    document.getElementById('bdCpu').style.width = `${pctCpu.toFixed(1)}%`;
    document.getElementById('bdRest').style.width = `${pctRest.toFixed(1)}%`;
    document.getElementById('bdGpuDot').style.background = gpuColor;

    document.getElementById('bdGpuW').textContent = `${gpu.tdpW} Вт`;
    document.getElementById('bdCpuW').textContent = `${cpu.watts} Вт`;
    document.getElementById('bdRestW').textContent = `${restW} Вт`;

    // CPU + GPU Balance Analysis
    const diff = cpu.level - gpu.powerLevel;
    const dot = document.getElementById('balanceDot');
    const title = document.getElementById('balanceTitle');
    const text = document.getElementById('balanceText');

    if (diff < -0.95) {
      dot.style.background = '#f59e0b';
      title.textContent = 'Процессор может ограничивать видеокарту';
      text.textContent = `Связка «${cpu.label} CPU + ${gpu.shortName}» допустима для 4K, но в 1080p и киберспортивных проектах карта не раскроется полностью. Лучше рассмотреть процессор классом выше.`;
    } else if (diff > 1.05) {
      dot.style.background = '#38bdf8';
      title.textContent = 'Большой запас процессора';
      text.textContent = `«${cpu.label} CPU» с запасом превосходит ${gpu.shortName}. Отличный вариант для рабочих задач, стриминга, высокого FPS в шутерах и будущего апгрейда видеокарты.`;
    } else {
      dot.style.background = '#22c55e';
      title.textContent = 'Оптимальный баланс связки CPU + GPU';
      text.textContent = `«${cpu.label} CPU» и ${gpu.shortName} гармонично дополняют друг друга — без заметного узкого места в играх и без лишней переплаты.`;
    }
  }

  /* ======================================================================
     9. TOAST NOTIFICATIONS & SHUFFLE
     ====================================================================== */
  function showToast(message, accentColor) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="vendor-dot" style="background:${accentColor};"></span>
      <span>${message}</span>
      <a href="#versus" class="toast-link">К сравнению →</a>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    const remove = () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    };

    const timer = setTimeout(remove, 3200);
    toast.querySelector('.toast-link').addEventListener('click', () => {
      clearTimeout(timer);
      remove();
    });
  }

  function shufflePair() {
    let idxA = Math.floor(Math.random() * GPUS.length);
    let idxB = Math.floor(Math.random() * GPUS.length);
    while (idxB === idxA || (GPUS[idxA].id === state.slotA && GPUS[idxB].id === state.slotB)) {
      idxB = Math.floor(Math.random() * GPUS.length);
    }
    state.slotA = GPUS[idxA].id;
    state.slotB = GPUS[idxB].id;
    updateAllComparisonViews();
  }

  function updateAllComparisonViews() {
    syncThemeColors();
    renderNavbarPair();
    renderHeroMatchup();
    renderCatalog();
    renderVersus();
    renderFps();
  }

  /* ======================================================================
     10. EVENT LISTENERS & INTERSECTION OBSERVER
     ====================================================================== */
  function bindEvents() {
    // Mobile menu toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Shuffle buttons
    document.getElementById('heroShuffleBtn').addEventListener('click', shufflePair);
    document.getElementById('vsShuffleBtn').addEventListener('click', shufflePair);

    // Catalog search, vendor filters, sort
    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    document.getElementById('vendorFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vendor]');
      if (!btn) return;
      state.vendor = btn.dataset.vendor;
      document.querySelectorAll('#vendorFilters .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Catalog assign to Slot A / B
    document.getElementById('catalogGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-assign]');
      if (!btn) return;
      const slot = btn.dataset.assign;
      const gpu = getGpu(btn.dataset.id);
      if (slot === 'A') state.slotA = gpu.id;
      else state.slotB = gpu.id;
      updateAllComparisonViews();
      showToast(`${gpu.shortName} добавлена в слот ${slot}`, getVendorColor(gpu.vendor));
    });

    // Versus selects & swap
    document.getElementById('selectSlotA').addEventListener('change', (e) => {
      state.slotA = e.target.value;
      updateAllComparisonViews();
    });
    document.getElementById('selectSlotB').addEventListener('change', (e) => {
      state.slotB = e.target.value;
      updateAllComparisonViews();
    });

    const swapBtn = document.getElementById('swapBtn');
    swapBtn.addEventListener('click', () => {
      swapBtn.classList.toggle('spinning');
      [state.slotA, state.slotB] = [state.slotB, state.slotA];
      updateAllComparisonViews();
    });

    // FPS segmented controls
    document.getElementById('resControls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-res]');
      if (!btn) return;
      state.fps.res = btn.dataset.res;
      document.querySelectorAll('#resControls .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFps();
    });

    document.getElementById('presetControls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      state.fps.preset = btn.dataset.preset;
      document.querySelectorAll('#presetControls .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFps();
    });

    document.getElementById('upscaleControls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-upscale]');
      if (!btn) return;
      state.fps.upscale = btn.dataset.upscale;
      document.querySelectorAll('#upscaleControls .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFps();
    });

    document.getElementById('rtToggle').addEventListener('change', (e) => {
      state.fps.rt = e.target.checked;
      renderFps();
    });

    document.getElementById('fgToggle').addEventListener('change', (e) => {
      state.fps.fg = e.target.checked;
      renderFps();
    });

    // PSU controls
    document.getElementById('psuGpuSelect').addEventListener('change', (e) => {
      state.psu.gpuId = e.target.value;
      renderPsu();
    });

    document.getElementById('psuTakeA').addEventListener('click', () => {
      state.psu.gpuId = state.slotA;
      renderPsu();
    });

    document.getElementById('psuTakeB').addEventListener('click', () => {
      state.psu.gpuId = state.slotB;
      renderPsu();
    });

    document.getElementById('cpuControls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cpu]');
      if (!btn) return;
      state.psu.cpu = btn.dataset.cpu;
      document.querySelectorAll('#cpuControls .choice-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPsu();
    });

    document.getElementById('coolingControls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cooling]');
      if (!btn) return;
      state.psu.cooling = btn.dataset.cooling;
      document.querySelectorAll('#coolingControls .choice-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPsu();
    });

    document.getElementById('drivesSlider').addEventListener('input', (e) => {
      state.psu.drives = Number(e.target.value);
      renderPsu();
    });

    document.getElementById('ocToggle').addEventListener('change', (e) => {
      state.psu.oc = e.target.checked;
      renderPsu();
    });

    // Active navigation highlighting via IntersectionObserver
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('[data-nav]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.nav === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ======================================================================
     11. INITIALIZE
     ====================================================================== */
  populateSelects();
  bindEvents();
  updateAllComparisonViews();
  renderPsu();
})();
