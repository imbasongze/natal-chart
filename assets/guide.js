// 首页引导和试读。示例不填入表单，也不经过正式生成或统计流程。
const guideKey = 'astro_guide_seen';
function showFirstGuide() {
  const stores = [];
  for (const key of ['localStorage','sessionStorage']) {
    try {
      if (window[key].getItem(guideKey)) return;
      stores.push(window[key]);
    } catch { /* 浏览器可能禁用了存储。 */ }
  }
  openGuide();
  for (const store of stores) {
    try { store.setItem(guideKey,'1'); break; } catch { /* 尝试会话存储 */ }
  }
}

const houseHelp = document.querySelector('.house-label .help');
houseHelp.onclick = ()=>{
  const details = byId('systems');
  details.hidden = !details.hidden;
  houseHelp.setAttribute('aria-expanded',String(!details.hidden));
  houseHelp.querySelector('span').textContent = details.hidden ? '展开说明' : '收起说明';
};

function exampleChart() {
  return buildBirthChart({nickname:'小月',dateVal:'1990-06-15',timeVal:'14:30'},matchCity('北京'));
}

function exampleExcerpt(chart,section) {
  if (section==='today') {
    const [day]=transitCalendar(chart,civilDate(new Date()),1).days;
    const hit = day.hits[0];
    if (!hit) return [shortDate(day.date)+' · '+day.phase.name, day.phase.question];
    const reading = transitReading(hit);
    return [shortDate(day.date)+' · '+reading.title, reading.text+reading.practice];
  }
  const theme = THEMES.find(theme=>theme.id===section);
  const reading = themeReading(chart,theme);
  return [theme.question,reading.scene+reading.movement];
}

function openExample() {
  const chart = exampleChart();
  const dialog = byId('example-preview');
  byId('example-birth').textContent = [chart.nickname,chart.dateVal,chart.timeVal,chart.city].join('  ·  ');
  byId('example-wheel').innerHTML = renderChart(chart.planetLons,chart.houses,chart.asc,chart.planetHouses,false,chart.aspects,true);
  byId('example-signs').innerHTML = ['sun','moon','asc'].map(key=>{
    const {signIndex,sign}=getSign(chart.planetLons[key]);
    return `<div><dt>${zodiacIcon(signIndex)}${pointLabels[key]}</dt><dd>${sign.name}</dd></div>`;
  }).join('');
  const tabs = byId('example-options');
  function select(section) {
    tabs.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.preview===section)));
    const [title,excerpt] = exampleExcerpt(chart,section);
    byId('example-reading').innerHTML = `<h3>${title}</h3><p>${excerpt}</p>`;
  }
  tabs.onclick=e=>{
    const btn=e.target.closest('button');
    if (btn) select(btn.dataset.preview);
  };
  select('self');
  dialog.showModal();
  dialog.scrollTop=0;
}

// 兼容旧版完整报告的调试链接，直接渲染，跳过表单和统计。
if (new URLSearchParams(location.search).get('demo')==='1') {
  lastChartData = exampleChart();
  renderResults(lastChartData);
} else {
  showFirstGuide();
}
