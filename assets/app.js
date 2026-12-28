function escapeAttr(str) {
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
}

// ============================================================
// 主计算与渲染流程
// ============================================================
function pad2(value) { return String(value).padStart(2, '0'); }
function fillPicker(select, values, selected) {
  const unit = {birthYear:'年',birthMonth:'月',birthDay:'日',birthHour:'时',birthMinute:'分'}[select.id];
  select.innerHTML = values.map(value => `<option value="${value}">${pad2(value)} ${unit}</option>`).join('');
  select.value = String(selected);
}
function syncBirthFields() {
  const year = document.getElementById('birthYear').value;
  const month = document.getElementById('birthMonth').value;
  const days = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
  const picker = document.getElementById('birthDay');
  const day = Math.min(Number(picker.value) || 1, days);
  if (picker.options.length !== days) fillPicker(picker, Array.from({length:days}, (_,i) => i + 1), day);
  const hour = document.getElementById('birthHour').value;
  const minute = document.getElementById('birthMinute').value;
  document.getElementById('birthDate').value = `${year}-${pad2(month)}-${pad2(day)}`;
  document.getElementById('birthTime').value = `${pad2(hour)}:${pad2(minute)}`;
}
function syncPickersFromInputs() {
  const [year, month, day] = (document.getElementById('birthDate').value || '1990-06-15').split('-');
  const [hour, minute] = (document.getElementById('birthTime').value || '14:30').split(':');
  document.getElementById('birthYear').value = year;
  document.getElementById('birthMonth').value = String(Number(month));
  syncBirthFields();
  document.getElementById('birthDay').value = String(Number(day));
  document.getElementById('birthHour').value = String(Number(hour));
  document.getElementById('birthMinute').value = String(Number(minute));
  syncBirthFields();
}
function initBirthPickers() {
  const now = new Date().getFullYear();
  fillPicker(document.getElementById('birthYear'), Array.from({length:now - 1899}, (_, i) => now - i), 1990);
  fillPicker(document.getElementById('birthMonth'), Array.from({length:12}, (_, i) => i + 1), 6);
  fillPicker(document.getElementById('birthDay'), Array.from({length:31}, (_, i) => i + 1), 15);
  fillPicker(document.getElementById('birthHour'), Array.from({length:24}, (_, i) => i), 14);
  fillPicker(document.getElementById('birthMinute'), Array.from({length:60}, (_, i) => i), 30);
  ['birthYear','birthMonth','birthDay','birthHour','birthMinute'].forEach(id => document.getElementById(id).addEventListener('change', syncBirthFields));
  syncPickersFromInputs();
  syncBirthFields();
}
initBirthPickers();

const byId = id => document.getElementById(id);
const cityInput = byId('cityInput');
const cityDropdown = byId('cityDropdown');
const HISTORY_KEY = 'astro_history';
let lastChartData = null;
let selectedCity = null;
let previousTime = null;

function syncHouseCards() {
  const unknown = byId('unknownTime').checked;
  document.querySelectorAll('.house-card').forEach(card=>{
    const active = byId('houseSystem').value === card.dataset.value;
    card.classList.toggle('active',active);
    card.setAttribute('aria-checked',String(active));
    card.tabIndex = active ? 0 : -1;
    card.disabled = unknown;
  });
}
document.querySelectorAll('.house-card').forEach((card,i,cards)=>{
  card.addEventListener('click',()=>{
    byId('houseSystem').value = card.dataset.value;
    syncHouseCards();
  });
  card.addEventListener('keydown',e=>{
    if (!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const delta = ['ArrowRight','ArrowDown'].includes(e.key) ? 1 : -1;
    const next = cards[(i+delta+cards.length) % cards.length];
    next.click();
    next.focus();
  });
});
function updateUnknownTimeState() {
  const unknown = byId('unknownTime').checked;
  const hour = byId('birthHour'), minute = byId('birthMinute'), system = byId('houseSystem');
  if (unknown) {
    previousTime = [hour.value,minute.value,system.value];
    [hour.value,minute.value,system.value] = ['12','0','whole'];
  } else if (previousTime) {
    [hour.value,minute.value,system.value] = previousTime;
    previousTime = null;
  }
  hour.disabled = minute.disabled = unknown;
  byId('time-hint').hidden = !unknown;
  syncHouseCards();
  syncBirthFields();
}
byId('unknownTime').addEventListener('change',updateUnknownTimeState);

function matchCity(text) {
  const input = text.trim().toLowerCase().replace(/市$/,'');
  return CITIES.find(c=>{
    const [local,...english] = c.name.toLowerCase().split(' ');
    return input && [local,english.join(' '),c.name.toLowerCase()].includes(input);
  });
}
function hideCities() {
  cityDropdown.hidden = true;
  cityInput.setAttribute('aria-expanded','false');
  cityInput.removeAttribute('aria-activedescendant');
}
function chooseCity(city) {
  selectedCity = city;
  cityInput.value = city.name;
  hideCities();
  clearError();
}
function showCities(){
  const q = cityInput.value.trim().toLowerCase().replace(/市$/,'');
  const matches = CITIES.filter(c=>c.name.toLowerCase().includes(q) || c.country.includes(q)).slice(0,8);
  cityDropdown.innerHTML = matches.map(c=>{
    const idx = CITIES.indexOf(c);
    return `<div id="place-${idx}" data-idx="${idx}" role="option" aria-selected="false">${c.name}<small>${c.country} · UTC${c.tz>=0?'+':''}${c.tz}</small></div>`;
  }).join('') || '<p class="hint">暂未收录该城市，请选用邻近的城市。</p>';
  cityDropdown.hidden = false;
  cityInput.setAttribute('aria-expanded','true');
  cityInput.removeAttribute('aria-activedescendant');
}
cityInput.addEventListener('input',()=>{selectedCity=null;showCities()});
cityInput.addEventListener('click',showCities);
cityInput.addEventListener('keydown',e=>{
  if (e.key==='Escape' || e.key==='Tab') { hideCities(); return; }
  if (!['Enter','ArrowDown','ArrowUp'].includes(e.key)) return;
  if (cityDropdown.hidden && e.key==='Enter') return;
  if (cityDropdown.hidden) showCities();
  const options = [...cityDropdown.querySelectorAll('[role=option]')];
  if (!options.length) return;
  const selected = options.findIndex(node=>node.getAttribute('aria-selected')==='true');
  e.preventDefault();
  if (e.key==='Enter') {
    chooseCity(CITIES[options[Math.max(selected,0)].dataset.idx]);
    return;
  }
  const next = selected===-1 ? (e.key==='ArrowDown' ? 0 : options.length-1)
    : (selected + (e.key==='ArrowDown' ? 1 : -1) + options.length) % options.length;
  options.forEach((node,i)=>node.setAttribute('aria-selected',String(i===next)));
  cityInput.setAttribute('aria-activedescendant',options[next].id);
  options[next].scrollIntoView({block:'nearest'});
});
cityDropdown.addEventListener('click',e=>{
  const item=e.target.closest('[data-idx]');
  if(item) chooseCity(CITIES[item.dataset.idx]);
});
document.addEventListener('click',e=>{if (!e.target.closest('.city-input-wrap')) hideCities()});
function clearError() {
  byId('form-error').textContent = '';
  document.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
}
function invalid(input,message) {
  byId('form-error').textContent = message;
  input.setAttribute('aria-invalid','true');
  input.focus();
}
byId('birth-form').addEventListener('input',clearError);
byId('birth-form').addEventListener('submit',e=>{e.preventDefault();generateChart()});

// 纯计算。仅正式生成时保存历史和发送统计。
function buildBirthChart({nickname,dateVal,timeVal,unknownTime=false,houseSystem='placidus'},place) {
  const city = place.name;
  const sysName = {placidus:'Placidus', whole:'整宫制', equal:'等宫制'}[houseSystem];
  const chart = natalChart(dateVal,timeVal,place,houseSystem);
  const {planetLons,asc,mc} = chart;
  const sun = getSign(planetLons.sun).sign;
  const moon = getSign(planetLons.moon).sign;
  const ascSign = getSign(asc).sign;
  const phase = moonPhase(planetLons);
  return {...chart,nickname,unknownTime,dateVal,timeVal,city,sysName,houseSystem,sun,moon,ascSign,mcSign:getSign(mc).sign,phase,
    coreLine:`出生月相 · ${phase.name}　${phase.theme}`};
}

function generateChart() {
  clearError();
  hideCities();
  syncBirthFields();
  const nickname = byId('nickname').value.trim();
  const unknownTime = byId('unknownTime').checked;
  const dateVal = byId('birthDate').value;
  const timeVal = byId('birthTime').value;
  if (!dateVal || dateVal > civilDate(new Date())) return invalid(byId('birthYear'),'请检查出生日期，不能晚于今天。');
  selectedCity = matchCity(cityInput.value);
  if (!selectedCity) return invalid(cityInput,cityInput.value.trim() ? '未找到这个城市，请从搜索结果中选择出生城市或邻近城市。' : '请填写出生城市。');
  const {lat,lon,tz:tzOffset,name:city} = selectedCity;
  cityInput.value = city;
  const houseSystem = byId('houseSystem').value;
  try {
    lastChartData = buildBirthChart({nickname,dateVal,timeVal,unknownTime,houseSystem},selectedCity);
    const {sun,moon,ascSign} = lastChartData;
    renderResults(lastChartData);
    saveLocal('astro_last',{nickname,date:dateVal,time:timeVal,unknownTime,city,houseSystem,lat,lon,tz:tzOffset});
    saveHistoryEntry({nickname,dateVal,timeVal,unknownTime,city,houseSystem,sun:sun.name,moon:moon.name,asc:ascSign.name,ts:Date.now()});
    globalThis.reportToSupabase?.(lastChartData,selectedCity);
  } catch(e) {
    console.error('星盘计算错误',e);
    editBirth();
    byId('form-error').textContent = '星盘生成失败，请检查输入信息后重试。';
  }
}

function saveLocal(key,value) {
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { showToast('浏览器未允许保存本地记录'); }
}
function getHistory() {
  try {
    const rows=JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(rows) ? rows.filter(h=>h && h.dateVal) : [];
  } catch { return []; }
}
function saveHistoryEntry(entry) {
  const same = h=>['nickname','dateVal','timeVal','unknownTime','city','houseSystem'].every(k=>h[k]===entry[k]);
  saveLocal(HISTORY_KEY,[entry,...getHistory().filter(h=>!same(h))].slice(0,10));
}
function renderHistoryList() {
  const list=getHistory();
  byId('history-list').innerHTML=list.map((h,i)=>`<div class="history-item">
    <button type="button" onclick="loadHistory(${i})"><b>${escapeAttr(h.nickname||'未命名')}</b>
      <span>${escapeAttr(h.dateVal)} · ${h.unknownTime?'时间不详':escapeAttr(h.timeVal)} · ${escapeAttr(h.city||'')}</span>
      <small>太阳${escapeAttr(h.sun)} · 月亮${escapeAttr(h.moon)}${h.unknownTime?'':' · 上升'+escapeAttr(h.asc)}</small>
    </button><button class="delete" type="button" onclick="deleteHistory(${i})" aria-label="删除第 ${i+1} 条记录">删除</button>
  </div>`).join('') || '<p class="empty">还没有星盘记录，生成后可以在这里回看。</p>';
}
function loadBirth(h) {
  previousTime = null;
  byId('nickname').value = h.nickname || '';
  byId('birthDate').value = h.dateVal || h.date;
  byId('birthTime').value = h.timeVal || h.time || '12:00';
  byId('houseSystem').value = ['whole','equal','placidus'].includes(h.houseSystem) ? h.houseSystem : 'placidus';
  byId('unknownTime').checked = !!h.unknownTime;
  cityInput.value = h.city||'';
  syncPickersFromInputs();
  updateUnknownTimeState();
  clearError();
}
function loadHistory(i) {
  const row=getHistory()[i];
  if (!row) return;
  byId('history-section').close();
  editBirth();
  loadBirth(row);
  generateChart();
}
function deleteHistory(i) {
  const list=getHistory();
  const [row]=list.splice(i,1);
  if (!row) return;
  saveLocal(HISTORY_KEY,list);
  if (i===0) {
    try {localStorage.removeItem('astro_last')} catch {}
  }
  renderHistoryList();
  showToast('已删除本地记录');
}
function openHistory(){renderHistoryList();byId('history-section').showModal()}
function openGuide(){byId('guide-overlay').showModal()}
function openPrivacy(){byId('privacy').showModal()}
function editBirth() {
  hideAspectPopover();
  byId('results-section').hidden=true;
  byId('input-section').hidden=false;
  document.body.classList.remove('report');
  window.scrollTo(0,0);
}
try {
  const saved = JSON.parse(localStorage.getItem('astro_last'));
  if (saved) loadBirth(saved);
} catch {}
// ---------- 复制解读 / Toast ----------
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  (document.querySelector('dialog[open]') || document.body).append(t);
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

async function copyText(text,success) {
  try { await navigator.clipboard.writeText(text); showToast(success); }
  catch { showToast('复制失败，请手动选择文字'); }
}
function copyCardText(btn) {
  const card=btn.closest('article,details');
  const link=card.querySelector('.related-house');
  copyText(card.innerText.replace(btn.textContent,'').replace(link?.innerText||'','').trim(),'解读已复制');
}

document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect();
    if (e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
  });
});
function updateProgress(){
  byId('back-to-top').hidden=byId('results-section').hidden || window.scrollY<420;
  const height=document.documentElement.scrollHeight-window.innerHeight;
  byId('reading-progress-bar').style.width=(height>0?100*window.scrollY/height:0)+'%';
}
window.addEventListener('scroll',updateProgress,{passive:true});
new ResizeObserver(updateProgress).observe(document.body);
byId('back-to-top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
