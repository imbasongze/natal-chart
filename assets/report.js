// 报告视图共用同一份本命盘。切换文章和日期不会重复计算出生盘或提交统计。
const pointLabels = {...PLANET_NAMES_CN,asc:'上升点',mc:'天顶'};
function showPanel(buttons,panels,key,value) {
  document.querySelectorAll(buttons).forEach(el=>{
    const on = el.dataset[key+'View'] === value;
    el.classList.toggle('active',on);
    el.setAttribute('aria-pressed',String(on));
  });
  document.querySelectorAll(panels).forEach(el=>el.hidden=el.dataset[key+'Panel'] !== value);
}
function switchResultView(view) {
  hideAspectPopover();
  byId('chart-tooltip').classList.remove('show');
  showPanel('[data-result-view]','[data-result-panel]','result',view);
  const nav = document.querySelector('.result-nav');
  if (nav.getBoundingClientRect().top <= 14) nav.scrollIntoView({block:'start'});
  updateProgress();
}
function switchReadingMode(mode) {
  document.querySelectorAll('[data-reading-mode]').forEach(el=>{
    const on = el.dataset.readingMode === mode;
    el.classList.toggle('active',on);
    el.setAttribute('aria-pressed',String(on));
  });
  document.querySelectorAll('[data-reading-panel]').forEach(el=>el.hidden=el.dataset.readingPanel!==mode);
}
document.querySelectorAll('[data-result-view]').forEach(el=>el.onclick=()=>switchResultView(el.dataset.resultView));
document.querySelectorAll('[data-reading-mode]').forEach(el=>el.onclick=()=>switchReadingMode(el.dataset.readingMode));

function renderResults(chart) {
  const {planetLons,houses,asc,planetHouses,unknownTime,nickname,dateVal,timeVal,city,sysName} = chart;
  const points = unknownTime ? ['sun','moon'] : ['sun','moon','asc'];
  const timeLabel = unknownTime ? '时间不详' : timeVal;
  byId('summary-header').innerHTML = `<div><h2>${nickname ? escapeAttr(nickname)+'的' : '你的'}本命星盘</h2>
    <p>${dateVal}　${timeLabel} · ${escapeAttr(city)}${unknownTime?'':' · '+sysName}</p></div>
    <div class="big-three">${points.map(k=>{
      const {sign,signIndex,degree}=getSign(planetLons[k]);
      return `<div>${zodiacIcon(signIndex)}<span>${pointLabels[k]} <small>${degree.toFixed(1)}°</small></span><strong>${sign.name}</strong></div>`;
    }).join('')}</div>
    ${unknownTime?'<p class="time-notice">已按当地正午估算，月亮星座、度数和相关相位可能有偏差。已隐藏四轴和宫位，行运也不使用本命月亮。</p>':''}`;
  byId('chart-container-inner').innerHTML=renderChart(planetLons,houses,unknownTime?0:asc,planetHouses,unknownTime,chart.aspects);
  initChartInteractions();
  byId('house-column').hidden=unknownTime;
  byId('planet-table-body').innerHTML=(unknownTime?PLANET_KEYS:[...PLANET_KEYS,'asc','mc']).map(key=>{
    const longitude=planetLons[key];
    const {sign,degree,signIndex}=getSign(longitude);
    const interactive = PLANET_KEYS.includes(key);
    const name = `<span class="planet-glyph">${PLANET_SYMBOLS[key] || (key==='asc'?'↑':'↗')}</span>${pointLabels[key]}`;
    return `<tr${interactive ? ' data-planet-row="'+key+'"' : ''}>
      <td>${interactive?'<button type="button">'+name+'</button>':name}</td>
      <td><span class="sign-badge ${ELEMENT_CLASS[sign.element]}">${zodiacIcon(signIndex)}${sign.name}</span></td>
      <td class="degree-text">${Math.floor(degree)}°${pad2(Math.floor(degree%1*60))}′</td>
      ${unknownTime?'':'<td>第 '+getHouse(longitude,houses)+' 宫</td>'}</tr>`;
  }).join('');
  chart.aspects.sort((a,b)=>Number(a.orb)-Number(b.orb));
  byId('aspects-container').innerHTML=chart.aspects.map(({planet1,planet2,type,orb})=>
    `<button type="button" class="aspect-item" data-p1="${planet1}" data-p2="${planet2}">
      ${pointLabels[planet1]}<span class="aspect-${type.cls}">${type.name}</span>${pointLabels[planet2]}<small>${orb}°</small></button>`).join('') || '没有落在容许范围内的主要相位。';
  initTableInteractions();
  const portrait=portraitReading(chart);
  byId('portrait').innerHTML=`<div class="row"><h3>${portrait.title}</h3>${copyButton()}</div>
    <p>${portrait.direction}</p><p>${portrait.scene}</p>
    ${portrait.firstMeeting?`<p>${portrait.firstMeeting}</p>`:'<small>月亮位置按当地正午估算，若当天换座，解读可能不同。</small>'}`;
  renderReadings(chart);
  renderCalendar(civilDate(new Date()),7);
  byId('results-section').hidden=false;
  byId('input-section').hidden=true;
  document.body.classList.add('report');
  switchResultView('overview');
  window.scrollTo(0,0);
  byId('summary-header').focus({preventScroll:true});
}

function lunarIcon(phase) {
  const right = phase.angle < 180;
  const r = Math.abs(10*Math.cos(phase.angle*DEG));
  const light = `M0-10A10 10 0 0 ${right?1:0} 0 10A${r.toFixed(3)} 10 0 0 ${(phase.angle>90 && phase.angle<270)===right?1:0} 0-10Z`;
  return `<svg viewBox="-12 -12 24 24" class="lunar-icon" aria-hidden="true"><circle r="10" fill="#24304b" stroke="currentColor" stroke-width=".7"/><path d="${light}" fill="currentColor"/></svg>`;
}
function tabsForArticles(container,items,render) {
  const root = byId(container);
  root.className='library panel';
  root.innerHTML = `<div class="chapter-index" role="group" aria-label="选择章节">
    ${items.map((item,i)=>`<button type="button" data-chapter="${i}" aria-pressed="${!i}"><small>${pad2(i+1)}</small>${item.title}</button>`).join('')}
    </div><div class="chapters" aria-live="polite">${items.map((item,i)=>`<article class="theme-card" ${i?'hidden':''}>${render(item,i)}</article>`).join('')}</div>`;
  root.querySelector('.chapter-index').onclick = e=>{
    const btn = e.target.closest('button');
    if (!btn) return;
    const index = Number(btn.dataset.chapter);
    root.querySelectorAll('[data-chapter]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    root.querySelectorAll('article').forEach((article,i)=>article.hidden=i!==index);
    selectHouseSector(root,index);
    const chapter=root.querySelector('.chapters');
    if (chapter.getBoundingClientRect().top<74) chapter.scrollIntoView({block:'start'});
  };
}
function selectHouseSector(root,index) {
  root.querySelectorAll('.house-wheel-wrap path').forEach((path,i)=>path.classList.toggle('selected',i===index));
  const label=root.querySelector('.house-wheel-label');
  if (label) label.textContent='第'+(index+1)+'宫';
}
function copyButton() {
  return '<button type="button" class="copy-btn text-link" onclick="copyCardText(this)">复制解读</button>';
}
function renderReadings(chart) {
  const {unknownTime,planetLons,planetHouses,aspects,elementCount,qualityCount,phase}=chart;
  tabsForArticles('theme-cards',THEMES,theme=>{
    const r=themeReading(chart,theme);
    return `<div class="row"><h3>${theme.title}</h3>${copyButton()}</div>
      <p class="basis">${r.tags.join('　/　')}</p><h4>${theme.question}</h4>
      <p>${r.scene}</p><p>${r.movement}</p>
      <h5>${r.turnTitle}</h5><p>${r.turn}</p>
      ${r.pair?`<h5>${r.pair}</h5><p>${r.synthesis}</p>`:''}
      ${r.context?`<h5>在生活中辨认它</h5><p>${r.context}</p>`:''}
      <div class="practice"><b>试一试</b><p>${theme.practice}</p></div>
      ${unknownTime?'':`<button type="button" class="text-link related-house" data-house="${theme.house}">延伸阅读 · 第${theme.house}宫「${HOUSE_READINGS[theme.house-1][0]}」<svg class="icon"><use href="#arrow"/></svg></button>`}`;
  });
  byId('theme-cards').querySelectorAll('.related-house').forEach(button=>button.onclick=()=>{
    switchReadingMode('houses');
    const root=byId('house-readings');
    root.querySelectorAll('[data-chapter]')[Number(button.dataset.house)-1].click();
    const title=root.querySelector('article:not([hidden]) h3');
    title.focus({preventScroll:true});
    title.scrollIntoView({block:'start'});
  });
  document.querySelector('[data-reading-mode="houses"]').hidden=unknownTime;
  document.querySelector('[data-reading-mode="patterns"]').hidden=unknownTime;
  byId('house-readings').replaceChildren();
  byId('fortune-container').replaceChildren();
  const planetGroup = keys => keys.map(key=>{
    const {signIndex,sign} = getSign(planetLons[key]);
    const h=planetHouses[key];
    const placement=PLANET_IN_HOUSE[key][h];
    return `<section class="planet-reading" data-planet-reading="${key}">
      <h4>${PLANET_SYMBOLS[key]} ${pointLabels[key]} · ${sign.name}${unknownTime?'':' · 第'+h+'宫'}</h4>
      <p>${PLANET_IN_SIGN[key][SIGN_KEYS[signIndex]]}</p>${unknownTime?'':'<p>'+placement+'</p>'}</section>`;
  }).join('');
  const chapter = (title,sub,body,open=false)=>`<details class="interp-card panel" ${open?'open':''}>
    <summary><h3>${title}<span class="card-sub">${sub}</span></h3></summary>
    <div class="interp-card-body-inner">${body}${copyButton()}</div></details>`;
  const natalPhase = `<div class="birth-phase">${lunarIcon(phase)}<div><h4>出生月相 · ${phase.name} · ${phase.theme}</h4>
    <p>月面照亮约 ${phase.illuminated}%。${phase.question}</p></div></div>`;
  const elNames = ELEMENT_NAMES;
  const dominant = leaders(elementCount), qualities = leaders(qualityCount);
  const distribution = `<div class="analysis-visual"><div class="radar-wrap">${buildElementRadar(elementCount)}</div>
    <div><h4>四元素</h4><p>${Object.keys(elNames).map(k=>elNames[k]+' '+elementCount[k]).join('　')}</p>
    <h4>三种模式</h4><p>${Object.keys(qualityCount).map(k=>k+' '+qualityCount[k]).join('　')}</p>
    <h4>阴阳分布</h4><p>阳性 ${elementCount.fire+elementCount.air}　阴性 ${elementCount.earth+elementCount.water}</p></div></div>
    ${dominant.map(k=>'<p>'+ELEMENT_INTERP[k]+'</p>').join('')}${qualities.map(k=>'<p>'+QUALITY_INTERP[k]+'</p>').join('')}`;
  const profile = buildProfileAnalysis(chart);
  let ascText = '';
  if (!unknownTime) {
    const asc = getSign(chart.asc);
    ascText = `<h4>上升 · ${asc.sign.name}</h4><p>${ASC_IN_SIGN[SIGN_KEYS[asc.signIndex]]}</p>`;
    const heat = Array.from({length:12},()=>[]);
    PLANET_KEYS.forEach(k=>heat[planetHouses[k]-1].push(PLANET_SYMBOLS[k]));
    const houses=HOUSE_READINGS.map((_,i)=>houseReading(chart,i));
    tabsForArticles('house-readings',houses,(h,i)=>`
      <div class="row"><h3 tabindex="-1">第${i+1}宫 · ${h.title}</h3>${copyButton()}</div>
      <p class="basis">宫头 ${formatDegree(chart.houses[i])}　/　宫主星 ${h.sign.ruler} · 第${h.dest}宫</p>
      <h4>${h.question}</h4><p>宫头在${h.sign.name}。${h.cusp}</p>
      ${h.residents.length?`<h5>${h.occupancy}</h5>${h.residents.map(k=>`<p>${PLANET_IN_HOUSE[k][i+1]}</p>`).join('')}`:`<p>${h.occupancy}</p>`}
      <h5>宫主星的去向</h5><p>${h.link}</p>
      <h5>${h.oppositeTitle}</h5><p>${h.balance}</p>
      <div class="practice"><b>观察练习</b><p>${h.practice}</p></div>`);
    const wheel=document.createElement('div');
    wheel.className='house-wheel-wrap';
    wheel.innerHTML=buildHouseWheel(heat) + '<p>十二宫行星分布 · 颜色越亮，落入的行星越多</p>';
    byId('house-readings').querySelector('.chapters').append(wheel);
    selectHouseSector(byId('house-readings'),0);
    renderFortunes(chart);
  }
  const aspectText = aspects.map(a=>`<h4>${pointLabels[a.planet1]}与${pointLabels[a.planet2]}${a.type.name} · ${a.orb}°</h4>
    <p>${getAspectInterp(a.planet1,a.planet2,a.type.name)}</p>`).join('');
  const group = (title,keys)=>chapter(title,keys.map(k=>pointLabels[k]+getSign(planetLons[k]).sign.name).join(' · '),planetGroup(keys));
  byId('interp-cards').innerHTML = [
    chapter('你的星盘画像', '出生月相 · '+phase.name+' / '+dominant.map(k=>elNames[k]).join('、')+'元素 / '+qualities.join('、')+'模式',natalPhase+profile,true),
    chapter(unknownTime?'太阳与月亮':'太阳、月亮与上升','个人意愿与情绪需求',planetGroup(['sun','moon'])+ascText),
    group('思考、亲近与行动',['mercury','venus','mars']),
    group('成长与责任',['jupiter','saturn']),
    group('世代影响与个人变化',['uranus','neptune','pluto']),
    chapter('能量分布','四元素、模式与阴阳性',distribution),
    chapter('相位解读',aspects.length+' 组主要相位',aspectText||'没有落在容许范围内的主要相位。')
  ].join('');
  switchReadingMode('themes');
}

function buildProfileAnalysis(chart) {
  const {lead,context,columns}=profileReading(chart);
  return `<div class="profile-lead"><h4>从分布看日常习惯</h4><p>${lead}</p><p>${context}</p></div>
    <div class="profile-columns">${columns.map(({title,lines})=>`
      <section class="profile-column"><h4>${title}</h4><ul>${lines.map(text=>`<li>${text}</li>`).join('')}</ul></section>`
    ).join('')}</div>`;
}

function starHtml(score) {
  let out = `<span class="stars" aria-label="${score.toFixed(1)}星">`;
  for(let i=0;i<5;i++) {
    const fill=score-i>=1?'#e8cf8a':score>i?'url(#halfStarGrad)':'rgba(232,207,138,.08)';
    out += `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3 1.3-6.7-5-4.7 6.8-.8z" fill="${fill}" stroke="${score>i?'#e8cf8a':'rgba(232,207,138,.35)'}" stroke-width="1.1"/></svg>`;
  }
  return out+'</span>';
}
function renderFortunes(chart) {
  const container=byId('fortune-container');
  const cards=patternReadings(chart);
  container.innerHTML=`<p class="score-note">星级按本命盘的落宫和相位计算，仅供对照。星级不代表能力高低或事件发生的概率。</p>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="halfStarGrad"><stop offset="50%" stop-color="#e8cf8a"/><stop offset="50%" stop-color="rgba(232,207,138,.08)"/></linearGradient></defs></svg>
    <div class="fortune-grid">${cards.map((card,i)=>`
      <section class="fortune-card">
        <div class="fortune-head"><h3 class="fortune-title">${card.title}</h3>${starHtml(card.score)}</div>
        <ul class="basis-list">${card.basis.map(label=>`<li>${label}</li>`).join('')}</ul>
        ${card.paragraphs.map(line=>`<p>${line}</p>`).join('')}
        <div class="fortune-extra" id="pattern-${i}">
          <div class="fortune-guidance">${card.extra.map(([label,text])=>`<div><b>${label}</b>　${text}</div>`).join('')}</div>
          <details class="score-details"><summary>星级依据 · ${card.score.toFixed(1)} 星</summary>
            <ul>${card.reasons.map(reason=>`<li>${reason}</li>`).join('')||'<li>没有触发加减分项</li>'}</ul>
            <p>从 3 星起算，结果限定在 1 至 5 星之间，按半星取整。角宫为第 1、4、7、10 宫。相位差额为六合与三合总数减去刑相与对冲总数，合相不计分。金星每组差额计 0.2 星，木星、土星及全盘每组差额计 0.3 星。</p>
          </details>
        </div>
        <button class="fortune-toggle" type="button" aria-expanded="false" aria-controls="pattern-${i}">展开分析</button>
      </section>`).join('')}</div>`;
  container.querySelectorAll('.fortune-toggle').forEach(button=>button.onclick=()=>{
    const open=button.closest('.fortune-card').classList.toggle('expanded');
    button.setAttribute('aria-expanded',String(open));
    button.textContent=open?'收起分析':'展开分析';
  });
}
