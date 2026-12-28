// 日历与报告共享本命盘。日历的翻页、展开和定位只改变浏览器内的选择。
let calendar, rangeStart, rangeCount;
function shortDate(date) { return date.slice(5).replace('-','/'); }
function contactKey(hit) { return [hit.moving,hit.target,hit.aspect.cls].join('-'); }
function showOrb(value) { return (value<.005?'&lt;0.01':value.toFixed(2))+'°'; }
function transitLabel(hit) {
  return `行运${pointLabels[hit.moving]} ${hit.aspect.name} 本命${pointLabels[hit.target]} · 角差 ${showOrb(hit.orb)}`;
}
function dailyContact(hit,selected) {
  const r=transitReading(hit,lastChartData);
  const field=r.house?` · 本命第${r.house}宫「${HOUSE_READINGS[r.house-1][0]}」`:'';
  const steps=hit.samples.map(({hour,orb})=>`<li ${hour===hit.hour?'class="closest"':''}>
    <span>${pad2(hour)}:00</span><b>${showOrb(orb)}</b></li>`).join('');
  return `<section data-contact="${contactKey(hit)}">
    <h4>${selected?'时段精选 · ':''}${r.title}</h4>
    <small>${transitLabel(hit)}</small>
    <p>${r.text}</p><p class="advice">${r.practice}</p>
    <details class="transit-detail" ${selected?'open':''}>
      <summary>生活场景与日内变化</summary>
      <p class="contact-field">行运${pointLabels[hit.moving]}在${r.sign}${field}</p><p>${r.scene}</p>
      <ol class="samples" aria-label="当地时间与相位角差">${steps}</ol>
      <small>当地时间 ${pad2(hit.hour)}:00 的采样最接近${hit.aspect.name}（${hit.aspect.angle}°）。角差越小，越接近标准夹角。采样时间不代表事件发生时间。</small>
    </details></section>`;
}
function selectDay(i,selected) {
  const day=calendar.days[i];
  byId('day-picker').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const phase = day.phase;
  const hits = day.hits.slice();
  const pick = hits.findIndex(hit=>contactKey(hit)===selected);
  if (pick>0) hits.unshift(hits.splice(pick,1)[0]);
  const rows = hits.map(hit=>dailyContact(hit,contactKey(hit)===selected));
  byId('daily').innerHTML = `<div class="day-summary">${lunarIcon(phase)}
    <div><h4>${shortDate(day.date)} · ${phase.name}</h4>
    <p>月亮在${day.moonSign} · 照亮 ${phase.illuminated}%</p></div><p>${phase.question}</p></div>
    <div class="day-readings">${rows.slice(0,3).join('') || '<p>当天没有采样到紧密相位。可以看看月相提示，或选择另一天。</p>'}
    ${rows.length>3?`<details class="more-contacts"><summary>其余 ${rows.length-3} 组行运</summary>${rows.slice(3).join('')}</details>`:''}</div>`;
}
function renderCalendar(start,count) {
  rangeStart=start;
  rangeCount=count;
  calendar=transitCalendar(lastChartData,start,count);
  const end=calendar.days[count-1].date;
  document.querySelectorAll('[data-range]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.range)===count)));
  byId('date-range').textContent=start.replaceAll('-','.')+' — '+(end.slice(0,4)===start.slice(0,4)?end.slice(5):end).replaceAll('-','.');
  byId('day-picker').classList.toggle('month',count===30);
  byId('day-picker').innerHTML = calendar.days.map((day,i)=>{
    const weekday='日一二三四五六'[new Date(day.date+'T12:00:00').getDay()];
    return `<button type="button" data-day="${i}" aria-label="${day.date} 周${weekday} ${day.phase.name}"><small>周${weekday}</small>${lunarIcon(day.phase)}<span>${Number(day.date.slice(8))}</span></button>`;
  }).join('');
  byId('period-themes').innerHTML=periodThemes(calendar.days).map(topic=>`
    <section><h4>${topic.title}</h4>
    <small>${count} 天里有 ${topic.count} 天与本命${pointLabels[topic.target]}形成相位</small>
    <p>${topic.question}</p></section>`).join('');
  byId('upcoming').innerHTML = transitHighlights(calendar).map(({start,end,peak})=>{
    const r=transitReading(peak);
    return `<div class="event"><button type="button" data-date="${peak.date}" data-contact="${contactKey(peak)}" aria-label="查看 ${peak.date} ${r.title}">${shortDate(peak.date)} <svg class="icon"><use href="#arrow"/></svg></button>
      <div><h4>${r.title}</h4><p class="basis">${transitLabel(peak)}${start===end?'':'　/　观测区间 '+shortDate(start)+' – '+shortDate(end)}</p>
      <p>${r.text}</p></div></div>`;
  }).join('') || '这段时间没有采样到紧密相位。';
  selectDay(0);
}
byId('forecast').addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn) return;
  const {range,day,shift,date}=btn.dataset;
  if (day!==undefined) selectDay(Number(day));
  if (range) renderCalendar(rangeStart,Number(range));
  if (shift) renderCalendar(addCalendarDays(rangeStart,Number(shift)*rangeCount),rangeCount);
  if (btn.id==='today') renderCalendar(civilDate(new Date()),rangeCount);
  if (date) {
    selectDay(calendar.days.findIndex(d=>d.date===date),btn.dataset.contact);
    byId('daily').focus({preventScroll:true});
    byId('daily').scrollIntoView({block:'start'});
  }
});
