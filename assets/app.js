/* SPECTATOR 웹 — 정적 페이지. 데이터: data/bundle.js (window.SPEC_INDEX, window.SPEC_DATA) */
(function () {
  'use strict';
  const IDX = window.SPEC_INDEX || [];
  const DATA = window.SPEC_DATA || {};
  const YEARS = IDX.map(d => d.year);
  const NS = 'http://www.w3.org/2000/svg';
  const COLORS = ['--s1', '--s2', '--s3', '--s4', '--s5', '--s6', '--s7', '--s8'];
  const css = getComputedStyle(document.documentElement);
  const col = i => (css.getPropertyValue(COLORS[i] || '--s9') || '#888').trim();

  const T = {
    ko: {
      sub: '서울 부동산 시장 연간 보고서 · WRC', edition: '년판', cutoff: '데이터 기준', newEd: '신규',
      charts: '인터랙티브 차트', tables: '표', pages: '쪽', kr: '한국어판', en: '영문판',
      view: '보기', download: '내려받기', openTab: '새 탭에서 PDF', all: '전체', page: '쪽',
      tableView: '표로 보기', source: '출처', unit: '단위', tablesH: '본문 표', sourcesH: '숫자 출처 목록',
      sourcesSum: n => `숫자 ${n}건의 기관·자료명·발행일 (모두 해당 연도 12월 31일 이전 발행)`,
      empty: '이 분야에는 차트가 없어요.', none: '확인 안 됨',
      sections: { all: '전체', ov: '개요·경제', office: '오피스', retail: '리테일', hotel: '호텔', logis: '물류', resi: '주거', invest: '투자', p2p: 'P2P·온투업' },
      aboutH: '이 페이지에 대해',
      about: [
        '값은 각 권 원본 파일(pptx)의 차트 데이터를 그대로 옮긴 것이에요. 차트에 마우스를 올리거나 손가락으로 누르면 그 해 값이 보여요.',
        '2018~2023년판은 원본 PDF 데이터 라벨과 OCR로 숫자를 하나하나 대조했고, 2024·2025년판은 숫자 원장(sources)과 대조했어요.',
        '2024·2025년판은 그 해 12월 31일까지 공개된 자료만 썼어요. 별표(*) 칸은 부분 기간 값이고, 빈 값은 확인되지 않은 항목이에요.',
        '원본 차트가 두 축(막대+비율선)을 쓴 경우 웹에서는 위아래 두 칸으로 나눠 보여 줘요.'
      ],
      foot: '© WEFUNDING RESEARCH CENTER (WRC). All rights reserved. 내부 검토용 정적 사이트 — 배포 전.',
      chk: c => c.check && c.check.ledger ? '원장 대조' : (c.check && c.check.labels ? `PDF 라벨 대조 ${c.check.found}/${c.check.labels}` : 'PDF 라벨 없음(캐시값)'),
      close: '닫기'
    },
    en: {
      sub: 'Annual Seoul Real Estate Market Report · WRC', edition: ' Edition', cutoff: 'Data as of', newEd: 'NEW',
      charts: 'interactive charts', tables: 'tables', pages: 'pages', kr: 'Korean', en: 'English',
      view: 'View', download: 'Download', openTab: 'Open PDF in new tab', all: 'All', page: 'p.',
      tableView: 'Show as table', source: 'Source', unit: 'Unit', tablesH: 'Report tables', sourcesH: 'Data sources',
      sourcesSum: n => `${n} data points with publisher, title and release date (all released by Dec 31 of the edition year)`,
      empty: 'No charts in this sector.', none: 'n/a',
      sections: { all: 'All', ov: 'Overview', office: 'Office', retail: 'Retail', hotel: 'Hotel', logis: 'Logistics', resi: 'Residential', invest: 'Investment', p2p: 'P2P / OILF' },
      aboutH: 'About this site',
      about: [
        'Values are taken directly from the chart data embedded in each edition’s source file (pptx). Hover or tap a chart to see each year’s figures.',
        '2018–2023 editions were cross-checked number by number against the original PDF data labels (OCR); 2024–2025 against the source ledger.',
        'The 2024 and 2025 editions use only information published by December 31 of that year. Starred (*) categories are partial-period values; blanks are unconfirmed.',
        'Where an original chart used two axes (bars + a rate line), the web version splits it into two stacked panels.'
      ],
      foot: '© WEFUNDING RESEARCH CENTER (WRC). All rights reserved. Static site for internal review — not published.',
      chk: c => c.check && c.check.ledger ? 'Checked vs. ledger' : (c.check && c.check.labels ? `PDF labels matched ${c.check.found}/${c.check.labels}` : 'No PDF labels (cached values)'),
      close: 'Close'
    }
  };
  const SEC_OF = p => p <= 3 ? 'ov' : p <= 5 ? 'office' : p <= 7 ? 'retail' : p <= 9 ? 'hotel' : p <= 11 ? 'logis' : p <= 13 ? 'resi' : p === 14 ? 'invest' : 'p2p';
  const SEC_ORDER = ['ov', 'office', 'retail', 'hotel', 'logis', 'resi', 'invest', 'p2p'];

  const st = { year: YEARS[YEARS.length - 1], lang: 'ko', sec: 'all' };
  (function readHash() {
    const m = location.hash.match(/(\d{4})(?:\/(ko|en))?/);
    if (m && YEARS.includes(+m[1])) st.year = +m[1];
    if (m && m[2]) st.lang = m[2];
    else if (!m && (navigator.language || '').slice(0, 2) !== 'ko') st.lang = 'en';
  })();
  const L = () => T[st.lang];
  const pick = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[st.lang] || o.ko || '') : (o || '');
  const $ = s => document.querySelector(s);
  const el = (tag, attrs, kids) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(c => c && e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  };
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const mb = b => (b / 1048576).toFixed(1) + ' MB';

  /* ---------- 숫자 형식 ---------- */
  function fmt(v, s, compact) {
    if (v === null || v === undefined || isNaN(v)) return L().none;
    if (s && s.pct) return (v * 100).toLocaleString('en-US', { minimumFractionDigits: Math.min(s.dec, 2), maximumFractionDigits: Math.min(s.dec, 2) }) + '%';
    const a = Math.abs(v);
    let d = s ? Math.min(s.dec, 2) : 0;
    if (!s || s.dec === 0) d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
    if (compact) return v.toLocaleString('en-US', { maximumFractionDigits: a >= 10 ? 0 : a >= 1 ? 1 : 2 });
    return v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d });
  }
  function ticks(min, max, n) {
    if (min === max) { max = min + 1; }
    const span = max - min, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) || 10 * mag;
    const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step, out = [];
    for (let v = lo; v <= hi + step / 2; v += step) out.push(+v.toFixed(10));
    return out;
  }

  /* ---------- 툴팁 ---------- */
  const tip = $('#tip');
  function showTip(x, y, title, rows) {
    tip.innerHTML = '';
    tip.appendChild(el('b', { text: title }));
    rows.forEach(r => tip.appendChild(el('div', { class: 'r' }, [el('span', {}, [el('i', { style: `background:${r.c}` }), r.n]), el('span', { text: r.v })])));
    tip.classList.add('on'); tip.setAttribute('aria-hidden', 'false');
    const w = tip.offsetWidth, h = tip.offsetHeight, vw = innerWidth;
    let left = x + 14, top = y - h - 12;
    if (left + w > vw - 8) left = x - w - 14;
    if (left < 8) left = 8;
    if (top < 8) top = y + 18;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hideTip() { tip.classList.remove('on'); tip.setAttribute('aria-hidden', 'true'); }
  document.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- 차트 ---------- */
  function visibleSeries(c) {
    return c.series.map((s, i) => Object.assign({}, s, { idx: i })).filter(s => !s.hidden && s.values.some(v => v !== null && v !== undefined));
  }
  function drawChart(box, c) {
    const ser = visibleSeries(c);
    ser.forEach((s, k) => { s.color = col(k); });
    const cats = c.categories[st.lang] || c.categories.ko;
    if (!ser.length) return false;
    const round = ser.every(s => s.kind === 'pie' || s.kind === 'doughnut' || s.kind === 'pie3D' || s.kind === 'ofPie');
    if (round) return drawPie(box, c, ser[0], cats);
    const prim = ser.filter(s => !s.secondary), sec = ser.filter(s => s.secondary);
    const panels = sec.length && prim.length ? [prim, sec] : [ser];
    const W = 520, padR = 12, gap = 18;
    const padL = Math.min(72, Math.max(40, 12 + 6.2 * Math.max(...ser.flatMap(s => s.values.filter(v => v !== null && v !== undefined).map(v => fmt(v, s.pct ? s : null, true).length)))));
    const H1 = panels.length > 1 ? 190 : 230, H2 = 92, xLab = 34;
    const totalH = panels.length > 1 ? H1 + gap + H2 + xLab : H1 + xLab;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${totalH}`, role: 'img', 'aria-label': pick(c.title) });
    const n = cats.length, pw = W - padL - padR, band = pw / n;
    const xc = i => padL + band * (i + 0.5);
    const hl = sv('rect', { class: 'hl', x: 0, y: 0, width: band, height: totalH - xLab, visibility: 'hidden' });
    svg.appendChild(hl);
    let y0 = 6;
    panels.forEach((ps, pi) => {
      const h = pi === 0 ? H1 - 6 : H2;
      drawPanel(svg, ps, n, { x: padL, y: y0, w: pw, h, band, xc });
      y0 += h + gap;
    });
    // x 축 라벨
    const every = Math.ceil(n / Math.max(1, Math.floor(pw / 38)));
    const longest = Math.max(...cats.map(s => String(s).length));
    cats.forEach((cname, i) => {
      if (i % every && i !== n - 1) return;
      const t = sv('text', { x: xc(i), y: totalH - xLab + 16, 'text-anchor': 'middle' });
      let s = String(cname);
      if (longest > 8 && band < 60) s = s.length > 9 ? s.slice(0, 8) + '…' : s;
      t.textContent = s; svg.appendChild(t);
    });
    // 상호작용
    const ov = sv('rect', { x: padL, y: 0, width: pw, height: totalH, fill: 'transparent', style: 'cursor:crosshair' });
    svg.appendChild(ov);
    const move = ev => {
      const pt = ev.touches ? ev.touches[0] : ev;
      const r = svg.getBoundingClientRect(), sx = (pt.clientX - r.left) * W / r.width;
      const i = Math.max(0, Math.min(n - 1, Math.floor((sx - padL) / band)));
      hl.setAttribute('x', padL + band * i); hl.setAttribute('visibility', 'visible');
      const unit = pick(c.unit);
      showTip(pt.clientX, pt.clientY, cats[i] + (unit ? `  (${unit})` : ''), ser.map(s => ({ c: s.color, n: pick(s.name) || '—', v: fmt(s.values[i], s) })));
    };
    ov.addEventListener('mousemove', move);
    ov.addEventListener('touchstart', move, { passive: true });
    ov.addEventListener('touchmove', move, { passive: true });
    const out = () => { hl.setAttribute('visibility', 'hidden'); hideTip(); };
    ov.addEventListener('mouseleave', out);
    ov.addEventListener('touchend', () => setTimeout(out, 1800));
    box.appendChild(svg);
    return true;
  }
  function drawPanel(svg, ps, n, g) {
    const bars = ps.filter(s => s.kind === 'bar' || s.kind === 'bar3D' || s.kind === 'radar');
    const lines = ps.filter(s => !bars.includes(s));
    const stacked = bars.some(s => s.stacked);
    const pctStack = bars.some(s => s.pctStack);
    // 누적 계산
    let vals = [];
    const stackTop = new Array(n).fill(0), stackBot = new Array(n).fill(0);
    const bseg = bars.map(s => s.values.map((v, i) => {
      if (v === null || v === undefined) return null;
      let val = v;
      if (pctStack) { const tot = bars.reduce((a, b) => a + Math.abs(b.values[i] || 0), 0) || 1; val = v / tot; }
      if (!stacked) return [Math.min(0, val), Math.max(0, val)];
      if (val >= 0) { const a = stackTop[i]; stackTop[i] += val; return [a, stackTop[i]]; }
      const a = stackBot[i]; stackBot[i] += val; return [stackBot[i], a];
    }));
    bseg.forEach(a => a.forEach(p => p && vals.push(p[0], p[1])));
    lines.forEach(s => s.values.forEach(v => v !== null && v !== undefined && vals.push(v)));
    let mn = Math.min(...vals), mx = Math.max(...vals);
    if (bars.length || mn > 0 && mn < mx * 0.35) mn = Math.min(0, mn);
    if (!bars.length && mn > 0) { const pad = (mx - mn) * 0.15; mn = Math.max(0, mn - pad); }
    const tk = ticks(mn, mx, g.h > 120 ? 5 : 3), lo = tk[0], hi = tk[tk.length - 1];
    const yv = v => g.y + g.h - (v - lo) / (hi - lo || 1) * g.h;
    const fs = pctStack ? { pct: true, dec: 0 } : (ps[0] || {});
    tk.forEach(t => {
      svg.appendChild(sv('line', { class: t === 0 ? 'base' : 'grid-l', x1: g.x, x2: g.x + g.w, y1: yv(t), y2: yv(t) }));
      const tx = sv('text', { x: g.x - 6, y: yv(t) + 3.5, 'text-anchor': 'end' });
      const stp = Math.abs((tk[1] - tk[0]) || 1) * (fs.pct ? 100 : 1), dd = Math.max(0, Math.min(3, Math.ceil(-Math.log10(stp) - 1e-9)));
      tx.textContent = (fs.pct ? t * 100 : t).toLocaleString('en-US', { minimumFractionDigits: dd, maximumFractionDigits: dd }) + (fs.pct ? '%' : '');
      svg.appendChild(tx);
    });
    // 막대
    const nb = stacked ? 1 : bars.length;
    const bw = Math.max(2, Math.min(28, g.band * 0.72 / Math.max(1, nb)));
    bars.forEach((s, k) => {
      bseg[k].forEach((p, i) => {
        if (!p) return;
        const x = stacked ? g.xc(i) - bw / 2 : g.xc(i) - (bw * nb) / 2 + bw * k;
        const y1 = yv(p[1]), y2 = yv(p[0]), h = Math.max(0.5, y2 - y1);
        const r = Math.min(4, bw / 2, h / 2);
        const top = p[1] > 0 || (p[0] >= 0);
        const d = top
          ? `M${x},${y2}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + bw - r}Q${x + bw},${y1} ${x + bw},${y1 + r}V${y2}Z`
          : `M${x},${y1}V${y2 - r}Q${x},${y2} ${x + r},${y2}H${x + bw - r}Q${x + bw},${y2} ${x + bw},${y2 - r}V${y1}Z`;
        const isTop = !stacked || k === bars.length - 1 || bars.slice(k + 1).every(b => !b.values[i]);
        svg.appendChild(sv('path', { d: isTop ? d : `M${x},${y1 + (stacked ? 1 : 0)}H${x + bw}V${y2}H${x}Z`, fill: s.color }));
      });
    });
    // 선
    lines.forEach(s => {
      let d = '', pen = false;
      const pts = [];
      s.values.forEach((v, i) => {
        if (v === null || v === undefined) { pen = false; return; }
        const x = g.xc(i), y = yv(v); pts.push([x, y]);
        d += (pen ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); pen = true;
      });
      if (s.kind === 'area' && pts.length) {
        svg.appendChild(sv('path', { d: d + `L${pts[pts.length - 1][0]},${yv(Math.max(lo, 0))}L${pts[0][0]},${yv(Math.max(lo, 0))}Z`, fill: s.color, opacity: 0.18 }));
      }
      if (s.kind !== 'scatter' && !s.markersOnly) svg.appendChild(sv('path', { d, fill: 'none', stroke: s.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      if (pts.length <= 24 || s.kind === 'scatter' || s.markersOnly) pts.forEach(([x, y]) => svg.appendChild(sv('circle', { cx: x, cy: y, r: 3.2, fill: s.color, stroke: 'var(--surface-1)', 'stroke-width': 1.5 })));
    });
  }
  function drawPie(box, c, s, cats) {
    const W = 520, H = 220, cx = 130, cy = 110, R = 92, r0 = s.kind === 'doughnut' ? 54 : 0;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': pick(c.title) });
    const vals = s.values.map(v => Math.max(0, v || 0)), tot = vals.reduce((a, b) => a + b, 0) || 1;
    let a0 = -Math.PI / 2;
    const P = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    vals.forEach((v, i) => {
      if (!v) return;
      const a1 = a0 + v / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
      const [x1, y1] = P(a0, R), [x2, y2] = P(a1, R), [x3, y3] = P(a1, r0), [x4, y4] = P(a0, r0);
      const d = vals.filter(Boolean).length === 1
        ? `M${cx - R},${cy}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0` + (r0 ? `M${cx - r0},${cy}a${r0},${r0} 0 1,1 ${2 * r0},0a${r0},${r0} 0 1,1 ${-2 * r0},0` : '')
        : `M${x1},${y1}A${R},${R} 0 ${big},1 ${x2},${y2}` + (r0 ? `L${x3},${y3}A${r0},${r0} 0 ${big},0 ${x4},${y4}Z` : `L${cx},${cy}Z`);
      const p = sv('path', { d, fill: col(i), stroke: 'var(--surface-1)', 'stroke-width': 2, 'fill-rule': 'evenodd', style: 'cursor:pointer' });
      const show = ev => { const pt = ev.touches ? ev.touches[0] : ev; showTip(pt.clientX, pt.clientY, String(cats[i]), [{ c: col(i), n: pick(s.name) || pick(c.title), v: fmt(s.values[i], s) }, { c: 'transparent', n: '%', v: (v / tot * 100).toFixed(1) + '%' }]); };
      p.addEventListener('mousemove', show); p.addEventListener('touchstart', show, { passive: true });
      p.addEventListener('mouseleave', hideTip); p.addEventListener('touchend', () => setTimeout(hideTip, 1800));
      svg.appendChild(p);
      a0 = a1;
    });
    // 오른쪽 범례(직접 라벨)
    const rows = vals.map((v, i) => ({ v, i })).filter(o => o.v);
    const lh = Math.min(26, (H - 20) / Math.max(1, rows.length));
    rows.forEach((o, k) => {
      const y = H / 2 - (rows.length * lh) / 2 + k * lh + lh / 2;
      svg.appendChild(sv('rect', { x: 262, y: y - 6, width: 11, height: 11, rx: 3, fill: col(o.i) }));
      const t = sv('text', { x: 280, y: y + 4, style: 'fill:var(--text-primary);font-size:12px' });
      const nm = String(cats[o.i]); t.textContent = (nm.length > 22 ? nm.slice(0, 21) + '…' : nm) + '  ' + (o.v / tot * 100).toFixed(1) + '%';
      svg.appendChild(t);
    });
    box.appendChild(svg);
    return 'pie';
  }
  function tableOf(c) {
    const cats = c.categories[st.lang] || c.categories.ko, ser = visibleSeries(c);
    const tb = el('table');
    const thead = el('thead', {}, [el('tr', {}, [el('th', { text: pick(c.unit) || '' })].concat(ser.map(s => el('th', { text: pick(s.name) || '—' }))))]);
    const tbody = el('tbody');
    cats.forEach((cn, i) => tbody.appendChild(el('tr', {}, [el('td', { text: String(cn) })].concat(ser.map(s => el('td', { text: fmt(s.values[i], s) }))))));
    tb.appendChild(thead); tb.appendChild(tbody);
    return el('div', { class: 'tbl-wrap' }, [tb]);
  }
  function card(c, y) {
    const box = el('div', { class: 'chart' });
    const res = drawChart(box, c);
    if (!res) return null;
    const ser = visibleSeries(c);
    const leg = el('div', { class: 'legend' });
    if (res !== 'pie' && ser.length >= 2) ser.forEach((s, k) => leg.appendChild(el('span', {}, [el('i', { class: (s.kind === 'line' && !s.markersOnly) ? 'ln' : '', style: `background:${col(k)}` }), pick(s.name) || '—'])));
    const unit = pick(c.unit);
    const pageA = el('a', { href: '#', text: `${L().page === 'p.' ? 'p.' + c.page : c.page + L().page} ↗`, title: L().view });
    pageA.addEventListener('click', e => { e.preventDefault(); openViewer(y, st.lang, c.page); });
    const det = el('details', {}, [el('summary', { text: L().tableView }), tableOf(c)]);
    const srcTxt = pick(c.source);
    return el('article', { class: 'card', id: `c-${y}-${c.id}` }, [
      el('h3', { text: pick(c.title) || '—' }),
      el('div', { class: 'sub' }, [el('span', { text: (unit ? `${L().unit}: ${unit}` : '') }), pageA]),
      leg.childNodes.length ? leg : null, box,
      el('div', { class: 'src', text: (srcTxt ? `${L().source}: ${srcTxt}` : '') + `  ·  ${L().chk(c)}` }),
      c.note ? el('div', { class: 'src', style: 'color:#b35400;border-top:0;padding-top:0', text: '⚠ ' + pick(c.note) }) : null,
      det
    ]);
  }

  /* ---------- 화면 ---------- */
  function renderYears() {
    const nav = $('#years'); nav.innerHTML = '';
    IDX.forEach(d => {
      const b = el('button', { type: 'button', role: 'tab', 'aria-selected': String(d.year === st.year) }, [String(d.year), d.new_edition ? el('span', { class: 'new', text: L().newEd }) : null]);
      b.addEventListener('click', () => { st.year = d.year; st.sec = 'all'; render(); scrollTo({ top: 0, behavior: 'smooth' }); });
      nav.appendChild(b);
    });
    const sel = nav.querySelector('[aria-selected=true]'); if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  function renderHero(D) {
    const h = $('#hero'); h.innerHTML = '';
    const img = el('img', { src: `covers/${D.year}.jpg`, alt: `SPECTATOR ${D.year}`, loading: 'lazy' });
    img.addEventListener('click', () => openViewer(D.year, st.lang, 1));
    const dl = el('div', { class: 'dl' });
    ['ko', 'en'].forEach(lang => {
      const f = D.files[lang];
      const v = el('button', { type: 'button', class: 'btn' , text: L().view });
      v.addEventListener('click', () => openViewer(D.year, lang, 1));
      dl.appendChild(el('div', { class: 'dl-card' }, [
        el('h3', { text: `${lang === 'ko' ? L().kr : L().en} PDF` }),
        el('p', { text: `${f.pages}${st.lang === 'ko' ? '쪽' : ' pages'} · ${mb(f.size)} · ${pick(f.note)}` }),
        el('div', { class: 'row' }, [v, el('a', { class: 'btn ghost', href: f.pdf, download: `Spectator_${D.year}_${lang === 'ko' ? 'KR' : 'EN'}.pdf`, text: '⬇ ' + L().download })])
      ]));
    });
    const info = el('div', {}, [
      el('h1', {}, [`SPECTATOR ${D.year}`, D.new_edition ? el('span', { class: 'badge', text: st.lang === 'ko' ? '2026년 신규 제작' : 'New (2026)' }) : null]),
      el('p', { class: 'meta', text: `${L().cutoff} ${D.cutoff} · OFFICE · RETAIL · HOTEL · LOGISTICS · APARTMENT · INVESTMENT` }),
      dl,
      el('div', { class: 'stats' }, [el('span', {}, [el('b', { text: String(D.charts.length) }), ' ' + L().charts]), el('span', {}, [el('b', { text: String(D.tables.length) }), ' ' + L().tables])])
    ]);
    h.appendChild(img); h.appendChild(info);
  }
  function renderFilters(D) {
    const f = $('#filters'); f.innerHTML = '';
    const cnt = {}; D.charts.forEach(c => { const s = SEC_OF(c.page); cnt[s] = (cnt[s] || 0) + 1; });
    ['all'].concat(SEC_ORDER.filter(s => cnt[s])).forEach(s => {
      const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(st.sec === s) }, [L().sections[s], el('span', { text: String(s === 'all' ? D.charts.length : cnt[s]) })]);
      b.addEventListener('click', () => { st.sec = s; renderCharts(D); renderFilters(D); });
      f.appendChild(b);
    });
  }
  function renderCharts(D) {
    const g = $('#charts'); g.innerHTML = '';
    let last = '';
    const list = D.charts.filter(c => st.sec === 'all' || SEC_OF(c.page) === st.sec).sort((a, b) => a.page - b.page);
    if (!list.length) { g.appendChild(el('p', { text: L().empty })); return; }
    list.forEach(c => {
      const s = SEC_OF(c.page);
      if (s !== last) { g.appendChild(el('h2', { class: 'sec-h', text: L().sections[s] })); last = s; }
      const k = card(c, D.year); if (k) g.appendChild(k);
    });
  }
  function renderTables(D) {
    const b = $('#tables-block'); b.innerHTML = '';
    if (!D.tables.length) return;
    const wrap = el('div', { class: 'tcards' });
    D.tables.forEach(t => {
      const rows = (st.lang === 'en' && t.en) ? t.en : t.ko;
      const tb = el('table'), body = el('tbody');
      rows.forEach((r, i) => body.appendChild(el('tr', {}, r.map(c => el(i === 0 ? 'th' : 'td', { text: c })))));
      tb.appendChild(body);
      const pa = el('a', { href: '#', text: `${st.lang === 'ko' ? t.page + '쪽' : 'p.' + t.page} ↗` });
      pa.addEventListener('click', e => { e.preventDefault(); openViewer(D.year, st.lang, t.page); });
      wrap.appendChild(el('div', { class: 'tcard' }, [el('h3', {}, [`${L().sections[SEC_OF(t.page)]} · `, pa]), el('div', { class: 'tbl-wrap' }, [tb])]));
    });
    b.appendChild(el('details', { class: 'src-list' }, [el('summary', { text: `${L().tablesH} (${D.tables.length})` }), wrap]));
  }
  function renderSources(D) {
    const b = $('#sources-block'); b.innerHTML = '';
    if (!D.sources.length) return;
    const tb = el('table'), body = el('tbody');
    tb.appendChild(el('thead', {}, [el('tr', {}, ['항목 Item', '값 Value', '기준 Period', '기관 Publisher', '자료 Title', '발행 Released'].map(h => el('th', { text: h })))]));
    D.sources.forEach(s => {
      const t = s.url ? el('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.title || s.url }) : document.createTextNode(s.title || '');
      body.appendChild(el('tr', {}, [el('td', { text: s.item }), el('td', { text: `${s.value} ${s.unit}`.trim() }), el('td', { text: s.period }), el('td', { text: s.org }), el('td', {}, [t]), el('td', { text: s.date })]));
    });
    tb.appendChild(body);
    b.appendChild(el('details', { class: 'src-list' }, [el('summary', { text: `${L().sourcesH} — ${L().sourcesSum(D.sources.length)}` }), el('div', { class: 'tbl-wrap', style: 'max-height:420px' }, [tb])]));
  }
  function renderAbout() {
    const a = $('#about'); a.innerHTML = '';
    a.appendChild(el('h2', { text: L().aboutH }));
    a.appendChild(el('ul', {}, L().about.map(t => el('li', { text: t }))));
    $('#foot').textContent = L().foot;
  }
  function render() {
    const D = DATA[String(st.year)];
    document.documentElement.lang = st.lang;
    document.title = `SPECTATOR ${st.year} — ${st.lang === 'ko' ? '서울 부동산 시장 연간 보고서' : 'Seoul Real Estate Market'} | WRC`;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = L()[e.dataset.i18n]; });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === st.lang)));
    $('#years').setAttribute('aria-label', st.lang === 'ko' ? '연도' : 'Edition year');
    history.replaceState(null, '', `#${st.year}/${st.lang}`);
    renderYears(); renderHero(D); renderFilters(D); renderCharts(D); renderTables(D); renderSources(D); renderAbout();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { st.lang = b.dataset.lang; render(); }));
  window.addEventListener('hashchange', () => {
    const m = location.hash.match(/(\d{4})(?:\/(ko|en))?/);
    if (m && YEARS.includes(+m[1]) && (+m[1] !== st.year || (m[2] && m[2] !== st.lang))) { st.year = +m[1]; if (m[2]) st.lang = m[2]; render(); }
  });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => renderCharts(DATA[String(st.year)]), 200); });

  /* ---------- PDF 보기 ---------- */
  const dlg = $('#viewer');
  function openViewer(y, lang, page) {
    const D = DATA[String(y)], f = D.files[lang];
    $('#v-title').textContent = `SPECTATOR ${y} · ${lang === 'ko' ? L().kr : L().en}`;
    const o = $('#v-open'); o.href = f.pdf + (page > 1 ? `#page=${page}` : ''); o.textContent = L().openTab;
    const d = $('#v-dl'); d.href = f.pdf; d.setAttribute('download', `Spectator_${y}_${lang === 'ko' ? 'KR' : 'EN'}.pdf`); d.textContent = '⬇ ' + L().download;
    $('#v-close').setAttribute('aria-label', L().close);
    const pg = $('#v-pages'); pg.innerHTML = '';
    for (let i = 1; i <= f.pages; i++) {
      const nn = String(i).padStart(2, '0');
      pg.appendChild(el('figure', { id: `pg-${i}` }, [el('img', { src: `pages/${y}_${lang}/${nn}.jpg`, alt: `${y} ${lang} p.${i}`, loading: i <= page + 1 && i >= page - 1 ? 'eager' : 'lazy', width: 702, height: 1014 }), el('figcaption', { text: `${i} / ${f.pages}` })]));
    }
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    requestAnimationFrame(() => { const t = document.getElementById(`pg-${page}`); if (t) pg.scrollTop = t.offsetTop - pg.offsetTop - 8; });
  }
  $('#v-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  window.SPEC_OPEN = openViewer;

  render();
})();
