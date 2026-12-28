function buildShareSvg() {
  const d = lastChartData;
  const W = 600, H = 800;

  const elColor = {fire:'#d98a76',earth:'#8fb894',air:'#d6bd6a',water:'#86a8cc'};
  const cx = 300, cy = 505, rOut = 128, rIn = 100, rP = 76;
  const xy = (lon, r) => {
    const rad = (lon - (d.unknownTime ? 0 : d.asc) + 180) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  };
  let mini = `<circle cx="${cx}" cy="${cy}" r="${rOut + 10}" fill="rgba(201,168,76,.04)" stroke="rgba(201,168,76,.5)" stroke-width="1.2"/>`;
  mini += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="none" stroke="rgba(201,168,76,.3)" stroke-width="1"/>`;
  for (let i = 0; i < 12; i++) {
    const [x1, y1] = xy(i * 30, rOut + 10), [x2, y2] = xy(i * 30, rIn);
    mini += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(201,168,76,.3)" stroke-width=".7"/>`;
    const [tx, ty] = xy(i * 30 + 15, (rOut + rIn) / 2 + 8);
    mini += zodiacPath(i,tx,ty,.62,elColor[SIGNS[i].element]);
  }
  const positions = spreadPlanets(d.planetLons);
  for (const p of positions) {
    const [px, py] = xy(p.lon % 360, rP);
    const col = elColor[getSign(d.planetLons[p.key]).sign.element];
    mini += `<text x="${px}" y="${py}" text-anchor="middle" dominant-baseline="central" fill="${col}" font-size="15" font-weight="700">${PLANET_SYMBOLS[p.key]}</text>`;
  }
  const three = [
    ['太阳', d.sun.symbol, d.sun.name], ['月亮', d.moon.symbol, d.moon.name], ['上升', d.ascSign.symbol, d.ascSign.name]
  ];
  if (d.unknownTime) three.pop();
  let bigThree = '';
  three.forEach(([label, sym, name], i) => {
    const x = 300 + (i-(three.length-1)/2)*170;
    bigThree += `<text x="${x}" y="296" text-anchor="middle" fill="#9a9789" font-size="13" letter-spacing="4">${label}</text>
      ${zodiacPath(SIGNS.findIndex(s=>s.symbol===sym),x,330,1.25,'#e8cf8a')}
      <text x="${x}" y="370" text-anchor="middle" fill="#fbf7ec" font-size="17" font-weight="700" font-family="Songti SC,SimSun,serif">${name}</text>`;
  });
  let stars = '';
  [[60,120],[140,60],[250,90],[380,70],[490,110],[540,60],[80,700],[520,700],[450,760],[150,750]].forEach(([x, y], i) => {
    stars += `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 1.6 : 1}" fill="rgba(255,255,255,${0.5 - i * 0.03})"/>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system,'PingFang SC',sans-serif">
    <rect width="${W}" height="${H}" rx="18" fill="#0b0d16"/>
    <rect x="10" y="10" width="${W-20}" height="${H-20}" rx="12" fill="none" stroke="#c9a84c" stroke-width="1.4"/>
    <rect x="18" y="18" width="${W-36}" height="${H-36}" rx="8" fill="none" stroke="rgba(201,168,76,.35)" stroke-width=".8"/>
    ${stars}
    <text x="300" y="72" text-anchor="middle" fill="#c9a84c" font-size="15" letter-spacing="8" font-family="Songti SC,SimSun,serif">✦ 星盘档案 ✦</text>
    <text x="300" y="128" text-anchor="middle" fill="#fbf7ec" font-size="30" font-weight="700" font-family="Songti SC,SimSun,serif">${d.nickname ? escapeAttr(Array.from(d.nickname).length>12 ? Array.from(d.nickname).slice(0,11).join('')+'…' : d.nickname) + '的星盘' : '我的星盘'}</text>
    <text x="300" y="160" text-anchor="middle" fill="#9a9789" font-size="13">${d.dateVal}${d.unknownTime ? ' · 出生时间未知' : ' ' + d.timeVal} · ${escapeAttr((d.city || '').split(',')[0])}</text>
    <line x1="120" y1="196" x2="480" y2="196" stroke="rgba(201,168,76,.4)" stroke-width="1"/>
    <text x="300" y="203" text-anchor="middle" fill="#0b0d16" font-size="10">✦</text>
    ${bigThree}
    ${mini}
    <text x="300" y="692" text-anchor="middle" fill="#c9a84c" font-size="14" font-family="Songti SC,SimSun,serif">${escapeAttr(d.coreLine.length > 42 ? d.coreLine.slice(0, 42) + '…' : d.coreLine)}</text>
    <text x="300" y="756" text-anchor="middle" fill="#63615a" font-size="11" letter-spacing="3">星盘查询器 · 仅供占星参考</text>
  </svg>`;
}
function openShareCard() {
  if (!lastChartData) { showToast('请先生成星盘'); return; }
  document.getElementById('share-preview').innerHTML = buildShareSvg();
  byId('share-overlay').showModal();
}
function copyShareText() {
  if (!lastChartData) return;
  const d = lastChartData;
  const text = `✦ ${d.nickname ? d.nickname + '的' : '我的'}星盘档案 ✦\n${d.dateVal}${d.unknownTime ? '（出生时间未知）' : ' ' + d.timeVal} · ${(d.city || '').split(',')[0]}\n太阳 ${d.sun.name} ${d.sun.symbol} · 月亮 ${d.moon.name} ${d.moon.symbol}${d.unknownTime?'':' · 上升 '+d.ascSign.name+' '+d.ascSign.symbol}\n${d.coreLine}\n—— 来自「星盘查询器」`;
  copyText(text,'文案已复制');
}
function downloadShareImage() {
  const svgEl = document.querySelector('#share-preview svg');
  if (!svgEl) return;
  const xml = new XMLSerializer().serializeToString(svgEl);
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  const img = new Image();
  img.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b0d16';
    ctx.fillRect(0, 0, 1200, 1600);
    ctx.drawImage(img, 0, 0, 1200, 1600);
    canvas.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `星盘卡片_${lastChartData.nickname || '我的'}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      showToast('图片已保存');
    }, 'image/png');
  };
  img.onerror = function() {
    const a = document.createElement('a');
    a.href = url;
    a.download = `星盘卡片_${lastChartData.nickname || '我的'}.svg`;
    a.click();
    showToast('已保存为 SVG');
  };
  img.src = url;
}
