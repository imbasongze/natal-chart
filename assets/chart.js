// ============================================================
// 占星数据定义
// ============================================================
const ELEMENT_CLASS = {fire:"sign-fire",earth:"sign-earth",air:"sign-air",water:"sign-water"};
const PLANET_SHORT = {sun:"日",moon:"月",mercury:"水",venus:"金",mars:"火",jupiter:"木",saturn:"土",uranus:"天",neptune:"海",pluto:"冥"};
const SIGN_SHORT = ["白羊","金牛","双子","巨蟹","狮子","处女","天秤","天蝎","射手","摩羯","水瓶","双鱼"];
function formatDegree(longitude) {
  const si = getSign(longitude);
  const d = Math.floor(si.degree);
  const m = Math.floor((si.degree % 1) * 60);
  return `${si.sign.name} ${d}°${m}'`;
}

// ============================================================
// SVG 星盘渲染
// ============================================================
function renderChart(planetLons, houses, ascLon, planetHouses, hideHouses, aspects, preview=false) {
  const gradient = preview ? 'example-bg' : 'bgGrad';
  const W = 700, cx = W/2, cy = W/2;
  const rOuter = 318, rSign = 286, rInner = 248, rPlanet = 210, rAspect = 166;
  function ecl2xy(lon, r) {
    const rad = (lon - ascLon + 180) * DEG;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  }
  function arcSector(startLon, endLon, r1, r2) {
    const p1 = ecl2xy(startLon, r1), p2 = ecl2xy(startLon, r2), p3 = ecl2xy(endLon, r2), p4 = ecl2xy(endLon, r1);
    return `M${p1.x},${p1.y} A${r1},${r1} 0 0,0 ${p4.x},${p4.y} L${p3.x},${p3.y} A${r2},${r2} 0 0,1 ${p2.x},${p2.y} Z`;
  }

  let svg = `<div class="chart-shell"><svg class="chart-svg" viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg" aria-label="本命星盘">
    <defs><radialGradient id="${gradient}"><stop stop-color="#192b47"/><stop offset="1" stop-color="#091328"/></radialGradient></defs>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${rOuter+8}" fill="url(#${gradient})" stroke="rgba(212,175,55,.34)" stroke-width="1.4"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="none" stroke="rgba(212,175,55,.48)" stroke-width="1"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${rInner}" fill="none" stroke="rgba(212,175,55,.4)" stroke-width="1"/>`;

  const elementColors = {fire:'rgba(231,76,60,.08)',earth:'rgba(46,204,113,.08)',air:'rgba(241,196,15,.08)',water:'rgba(52,152,219,.08)'};
  const elementText = {fire:'var(--fire)',earth:'var(--earth)',air:'var(--air)',water:'var(--water)'};
  for (let i = 0; i < 12; i++) {
    svg += `<path d="${arcSector(i*30, i*30+30, rOuter, rInner)}" fill="${elementColors[SIGNS[i].element]}"/>`;
    const p1 = ecl2xy(i*30, rOuter), p2 = ecl2xy(i*30, rInner);
    svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(212,175,55,.32)" stroke-width=".6"/>`;
    const pos = ecl2xy(i*30 + 15, rSign);
    svg += `<g class="sign-node"><title>${SIGNS[i].name}</title>${zodiacPath(i,pos.x,pos.y-9,1.08,elementText[SIGNS[i].element])}<text x="${pos.x}" y="${pos.y+17}" text-anchor="middle" fill="rgba(255,255,255,.9)" font-size="14" font-weight="500">${SIGN_SHORT[i]}</text></g>`;
  }

  for (let deg = 0; deg < 360; deg += 5) {
    const len = deg % 30 === 0 ? 12 : deg % 10 === 0 ? 7 : 4;
    const p1 = ecl2xy(deg, rOuter), p2 = ecl2xy(deg, rOuter - len);
    svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(212,175,55,.25)" stroke-width=".55"/>`;
  }

  if (!hideHouses) {
    for (let i = 0; i < 12; i++) {
      const lon = houses[i], p1 = ecl2xy(lon, rInner);
      const isAngle = [ascLon,planetLons.mc].some(x=>Math.abs(Math.sin((x-lon)*DEG)) < .00001);
      const ratio = 36 / Math.hypot(p1.x - cx, p1.y - cy);
      svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${cx + (p1.x-cx)*ratio}" y2="${cy + (p1.y-cy)*ratio}" stroke="${isAngle ? 'rgba(240,208,96,.82)' : 'rgba(212,175,55,.22)'}" stroke-width="${isAngle ? 1.8 : .8}"/>`;
    }

    for (let i = 0; i < 12; i++) {
      const next = houses[(i+1)%12];
      const span = next > houses[i] ? next - houses[i] : 360 - houses[i] + next;
      const pos = ecl2xy(norm360(houses[i] + span / 2), rInner * .55);
      svg += `<text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central" fill="rgba(255,255,255,.72)" font-size="20" font-weight="700">${i+1}</text>`;
    }

    const axisData = [
      ['ASC','上升',ascLon,rOuter+14],['DSC','下降',norm360(ascLon+180),rOuter+14],
      ['MC','天顶',planetLons.mc,rOuter+14],['IC','天底',norm360(planetLons.mc+180),rOuter+14]
    ];
    for (const [abbr,label,lon,r] of axisData) {
      const p = ecl2xy(lon, r);
      svg += `<g><title>${label} ${formatDegree(lon)}</title><circle cx="${p.x}" cy="${p.y}" r="17" fill="rgba(10,14,39,.97)" stroke="#e7c879" stroke-width="1.2"/><text x="${p.x}" y="${p.y-2}" text-anchor="middle" fill="#f6d889" font-size="11" font-weight="800">${abbr}</text><text x="${p.x}" y="${p.y+10}" text-anchor="middle" fill="rgba(255,255,255,.95)" font-size="10" font-weight="500">${label}</text></g>`;
    }
  }

  for (const {planet1:a,planet2:b,orb,type:asp} of aspects) {
    const p1 = ecl2xy(planetLons[a], rAspect), p2 = ecl2xy(planetLons[b], rAspect);
    const opacity = Math.max(.22, 1 - orb / asp.orb);
    svg += `<line class="aspect-line aspect-${asp.cls}" data-p1="${a}" data-p2="${b}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--${asp.cls})" stroke-width="1.2" opacity="${opacity}" stroke-dasharray="${asp.angle===90?'4,3':asp.angle===180?'7,4':'none'}"/>`;
    if (!preview) svg += `<line class="aspect-hit" data-p1="${a}" data-p2="${b}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(0,0,0,0)" stroke-width="16" pointer-events="stroke"/>`;
  }

  const positions = spreadPlanets(planetLons);
  for (const p of positions) {
    const pos = ecl2xy(p.lon % 360, rPlanet);
    const truePos = ecl2xy(p.base, rInner - 6);
    const pDef = PLANETS[p.idx], signInfo = getSign(planetLons[p.key]);
    const color = elementText[signInfo.sign.element];
    const tip = `${pDef.name} · ${formatDegree(planetLons[p.key])}${hideHouses ? '' : ' · 第'+planetHouses[p.key]+'宫'}`;
    svg += `<line x1="${truePos.x}" y1="${truePos.y}" x2="${pos.x}" y2="${pos.y}" stroke="rgba(255,255,255,.13)" stroke-width=".6"/>`;
    const attrs = preview ? '' : `class="planet-node" tabindex="0" role="button" aria-label="${tip}" data-planet="${p.key}" data-tooltip="${escapeAttr(tip)}"`;
    svg += `<g ${attrs}><title>${tip}</title><circle cx="${pos.x}" cy="${pos.y}" r="21" fill="rgba(8,10,24,.96)" stroke="rgba(231,200,121,.58)" stroke-width="1.1"/><text x="${pos.x}" y="${pos.y-4}" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="22" font-weight="800">${pDef.symbol}</text><text x="${pos.x}" y="${pos.y+15}" text-anchor="middle" fill="rgba(255,255,255,.95)" font-size="11" font-weight="700">${PLANET_SHORT[p.key]}</text></g>`;
  }
  svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="rgba(212,175,55,.52)"/><circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="rgba(212,175,55,.1)"/><circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="rgba(212,175,55,.06)"/>`;
  svg += `</svg></div>`;
  if (preview) return svg;
  svg += `<div class="aspect-legend"><span class="legend-item"><i class="legend-swatch" style="background:var(--conjunction)"></i>合相</span><span class="legend-item"><i class="legend-swatch" style="background:var(--sextile)"></i>六合</span><span class="legend-item"><i class="legend-swatch" style="background:var(--square)"></i>刑相</span><span class="legend-item"><i class="legend-swatch" style="background:var(--trine)"></i>三合</span><span class="legend-item"><i class="legend-swatch" style="background:var(--opposition)"></i>对冲</span></div>`;
  return svg;
}

function initChartInteractions() {
  const svg = document.querySelector('#chart-container-inner .chart-svg');
  const tooltip = document.getElementById('chart-tooltip');
  if (!svg || !tooltip) return;
  svg.querySelectorAll('.planet-node').forEach(node => {
    const key = node.dataset.planet;
    node.addEventListener('mousemove', e => {
      if (focusOverlay.open) return;
      tooltip.textContent = node.dataset.tooltip;
      tooltip.classList.add('show');
      tooltip.style.left = `${Math.min(e.clientX+14,window.innerWidth-tooltip.offsetWidth-8)}px`;
      tooltip.style.top = `${Math.min(e.clientY+14,window.innerHeight-tooltip.offsetHeight-8)}px`;
    });
    node.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
    // 星盘 ↔ 表格 双向联动
    node.addEventListener('mouseenter', () => {
      const row = document.querySelector(`[data-planet-row="${key}"]`);
      if (row) row.classList.add('row-glow');
    });
    node.addEventListener('mouseleave', () => {
      const row = document.querySelector(`[data-planet-row="${key}"]`);
      if (row) row.classList.remove('row-glow');
    });
    node.addEventListener('click', () => {
      document.querySelector('[data-planet-row="'+key+'"]').classList.remove('row-glow');
      scrollToPlanetReading(key);
    });
    node.addEventListener('keydown', e=>{
      if (e.key==='Enter'||e.key===' ') {e.preventDefault();scrollToPlanetReading(key);}
    });
  });

  // 相位线点击 → 详情浮层（含透明加宽热区）
  svg.querySelectorAll('.aspect-line, .aspect-hit').forEach(line => {
    line.addEventListener('click', e => {
      e.stopPropagation();
      showAspectPopover(line.dataset.p1, line.dataset.p2, e.clientX, e.clientY);
    });
  });
}

// 点击行星 → 滚动到解读区对应段落并高亮
function scrollToPlanetReading(key) {
  if (byId('chart-focus-overlay').open) byId('chart-focus-overlay').close();
  switchResultView('insights');
  switchReadingMode('planets');
  const target = document.querySelector(`[data-planet-reading="${key}"]`);
  target.closest('details').open = true;
  document.querySelectorAll('.reading-highlight').forEach(el=>el.classList.remove('reading-highlight'));
  target.classList.add('reading-highlight');
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center'});
  setTimeout(()=>target.classList.remove('reading-highlight'),3200);
}

// 行星表格行联动
function initTableInteractions() {
  document.querySelectorAll('[data-planet-row]').forEach(row => {
    const key = row.dataset.planetRow;
    row.addEventListener('mouseenter', () => {
      const node = document.querySelector(`.planet-node[data-planet="${key}"]`);
      if (node) node.classList.add('glow');
    });
    row.addEventListener('mouseleave', () => {
      const node = document.querySelector(`.planet-node[data-planet="${key}"]`);
      if (node) node.classList.remove('glow');
    });
    row.addEventListener('click', () => scrollToPlanetReading(key));
  });
  // 相位条目点击 → 详情浮层
  document.querySelectorAll('.aspect-item[data-p1]').forEach(item => {
    item.addEventListener('click', e => {
      showAspectPopover(item.dataset.p1, item.dataset.p2, e.clientX, e.clientY);
    });
  });
}

// 相位详情浮层
const PLANET_SYMBOLS = Object.fromEntries(PLANETS.map(p=>[p.en.toLowerCase(),p.symbol]));
let popoverScrollY=null;
function showAspectPopover(p1, p2, x, y) {
  const pop = document.getElementById('aspect-popover');
  if (!pop) return;
  const asp = (lastChartData && lastChartData.aspects || []).find(a =>
    (a.planet1 === p1 && a.planet2 === p2) || (a.planet1 === p2 && a.planet2 === p1));
  if (!asp) return;
  const host = byId('chart-focus-overlay').open ? byId('chart-focus-overlay') : document.body;
  host.append(pop);
  pop.innerHTML = `<button class="ap-close" type="button" onclick="hideAspectPopover()" aria-label="关闭">×</button>
    <div class="ap-head">${PLANET_SYMBOLS[p1]} ${PLANET_NAMES_CN[p1]} <span class="aspect-${asp.type.cls}">${asp.type.symbol}</span> ${PLANET_SYMBOLS[p2]} ${PLANET_NAMES_CN[p2]}</div>
    <div class="ap-meta">${asp.type.name} · 容许度 ${asp.orb}°</div>
    <div>${getAspectInterp(p1, p2, asp.type.name)}</div>`;
  pop.classList.add('show');
  popoverScrollY=window.scrollY;
  pop.scrollTop=0;
  const rect = pop.getBoundingClientRect();
  pop.style.left = `${Math.min(Math.max(12, x - 60), window.innerWidth - rect.width - 12)}px`;
  pop.style.top = `${Math.min(Math.max(12, y + 16), window.innerHeight - rect.height - 12)}px`;
}
function hideAspectPopover() {
  popoverScrollY=null;
  const pop = document.getElementById('aspect-popover');
  if (pop) pop.classList.remove('show');
}
// 点击时浏览器可能仍在派发此前的滚动事件。只响应浮层出现后的位置变化。
window.addEventListener('scroll',()=>{
  if (popoverScrollY!==null && Math.abs(window.scrollY-popoverScrollY)>1) hideAspectPopover();
},{passive:true});
window.addEventListener('resize',()=>{
  hideAspectPopover();
  byId('chart-tooltip').classList.remove('show');
});
document.addEventListener('click', e => {
  if (!e.target.closest('.aspect-popover') && !e.target.closest('.aspect-line') && !e.target.closest('.aspect-hit') && !e.target.closest('.aspect-item')) hideAspectPopover();
});

function buildElementRadar(elementCount) {
  const els = ['fire','earth','air','water'];
  const names = {fire:'火',earth:'土',air:'风',water:'水'};
  const colors = {fire:'#d98a76',earth:'#8fb894',air:'#d6bd6a',water:'#86a8cc'};
  const max = Math.max(4, ...els.map(e => elementCount[e]));
  const cx = 105, cy = 105, R = 70;
  const pt = (i, r) => { const a = -Math.PI/2 + i * Math.PI/2; return [cx + r*Math.cos(a), cy + r*Math.sin(a)]; };
  let grid = '';
  [0.34, 0.67, 1].forEach(f => {
    grid += `<polygon points="${els.map((_,i) => pt(i, R*f).join(',')).join(' ')}" fill="none" stroke="rgba(201,168,76,${f === 1 ? 0.4 : 0.16})" stroke-width="1"/>`;
  });
  let axes = '', labels = '', dots = '';
  els.forEach((e, i) => {
    const [x, y] = pt(i, R);
    axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,.1)" stroke-width="1"/>`;
    const [lx, ly] = pt(i, R + 18);
    labels += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" fill="${colors[e]}" font-size="13" font-weight="700">${names[e]} ${elementCount[e]}</text>`;
    const r = Math.max(R * elementCount[e] / max, 3);
    const [dx, dy] = pt(i, r);
    dots += `<circle cx="${dx}" cy="${dy}" r="3.2" fill="${colors[e]}"/>`;
  });
  const poly = els.map((e, i) => { const r = Math.max(R * elementCount[e] / max, 3); return pt(i, r).join(','); }).join(' ');
  return `<svg viewBox="0 0 210 210" role="img" aria-label="四元素雷达图">${grid}${axes}<polygon points="${poly}" fill="rgba(201,168,76,.2)" stroke="#c9a84c" stroke-width="1.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// ---------- 宫位环形热力图（SVG） ----------
function buildHouseWheel(heat) {
  const cx = 140, cy = 140, rO = 118, rI = 46;
  const pt = (a, r) => [cx + r*Math.cos(a), cy + r*Math.sin(a)];
  let out = '';
  for (let i = 0; i < 12; i++) {
    const a0 = (-90 + i*30) * DEG, a1 = (-90 + (i+1)*30) * DEG;
    const n = heat[i].length;
    const op = n === 0 ? 0.03 : Math.min(0.45, 0.1 + n * 0.11);
    const [x1,y1] = pt(a0, rI), [x2,y2] = pt(a0, rO), [x3,y3] = pt(a1, rO), [x4,y4] = pt(a1, rI);
    out += `<path d="M${x1},${y1} L${x2},${y2} A${rO},${rO} 0 0 1 ${x3},${y3} L${x4},${y4} A${rI},${rI} 0 0 0 ${x1},${y1} Z" fill="rgba(201,168,76,${op})" stroke="rgba(201,168,76,.32)" stroke-width="1"><title>第${i+1}宫 ${heat[i].join(' ') || '无行星'}</title></path>`;
    const am = (-90 + i*30 + 15) * DEG;
    const [tx, ty] = pt(am, (rO + rI) / 2 - 13);
    out += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" fill="${n ? '#e8cf8a' : 'rgba(233,231,223,.42)'}" font-size="12" font-weight="700">${i+1}</text>`;
    if (n) {
      const [sx, sy] = pt(am, (rO + rI) / 2 + 13);
      out += `<text x="${sx}" y="${sy}" text-anchor="middle" dominant-baseline="central" fill="rgba(233,231,223,.88)" font-size="11">${n>3?n+'颗':heat[i].join('')}</text>`;
    }
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${rI - 8}" fill="none" stroke="rgba(201,168,76,.22)"/><circle cx="${cx}" cy="${cy}" r="${rO + 5}" fill="none" stroke="rgba(201,168,76,.38)"/>`;
  return `<svg viewBox="0 0 280 280" role="img" aria-label="十二宫行星分布">${out}<text class="house-wheel-label" x="140" y="145" text-anchor="middle" fill="var(--gold-light)" font-size="15"></text></svg>`;
}

const focusOverlay=byId('chart-focus-overlay');
byId('chart-focus-button').onclick=()=>{
  byId('chart-focus-content').append(byId('chart-container-inner'));
  focusOverlay.showModal();
};
function chartZoom(zoom) {
  const frame=byId('chart-focus-content');
  const button=byId('chart-zoom');
  frame.classList.toggle('zoomed',zoom);
  button.textContent=zoom?'还原星盘':'放大 2 倍';
  button.setAttribute('aria-pressed',String(zoom));
  frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;
  frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2;
}
byId('chart-zoom').onclick=()=>chartZoom(!byId('chart-focus-content').classList.contains('zoomed'));
focusOverlay.addEventListener('close',()=>{
  chartZoom(false);
  byId('chart-tooltip').classList.remove('show');
  byId('chart-panel').append(byId('chart-container-inner'));
  hideAspectPopover();
});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape') hideAspectPopover();
});
