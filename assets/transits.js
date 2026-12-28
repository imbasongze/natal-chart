// 行运按设备所在地的自然日分组，避免用 24 小时跳过夏令时切换日。
function civilDate(date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

function addCalendarDays(iso, days) {
  const date = new Date(iso + 'T12:00:00');
  date.setDate(date.getDate() + days);
  return civilDate(date);
}

function moonPhase({sun, moon}) {
  const angle = norm360(moon - sun);
  const index = Math.round(angle / 45) % 8;
  const illuminated = Math.round((1 - Math.cos(angle * DEG)) * 50);
  const [name, theme, question] = [
    ['新月','从零开始','先写下想尝试的第一步，哪怕暂时看不到终点。'],
    ['蛾眉月','耐心培育','给刚开始的事留出几次试错的机会，再判断是否适合自己。'],
    ['上弦月','做出选择','两个方案都不错时，找出最容易验证关键差异的一步。'],
    ['盈凸月','打磨细节','找一位会说真话的读者，问问哪一段还需要解释。'],
    ['满月','看见成果','回头比较最初的期待和眼前的成果，给自己一次明确的回应。'],
    ['亏凸月','分享收获','试着把最近学会的事教给别人，听听他们卡在哪里。'],
    ['下弦月','重新取舍','翻一翻日程，找出一个已经失去意义的惯例，试着暂停一次。'],
    ['残月','休整回顾','挑一件拖了很久的小事收尾，留一点没有安排的时间。']
  ][index];
  return {name, theme, question, angle, illuminated};
}

// 比较行运星体和本命点，保留连续进入同一容许范围的采样段。
// 每日 00、06、12、18 时各取一次，最小角差代表本区间内最接近的样本。
function transitCalendar(chart, start, count) {
  const targets = ['sun','mercury','venus','mars','jupiter','saturn'];
  if (!chart.unknownTime) targets.push('moon','asc','mc');
  const days = [];
  const events = [];
  const active = new Map();
  for (let i=0; i<count; i++) {
    const date = addCalendarDays(start,i);
    const day = {date, hits:new Map()};
    const skies = [];
    days.push(day);
    for (const hour of [0,6,12,18]) {
      const time = new Date(date + 'T00:00:00');
      time.setHours(hour);
      const sky = positionsAt(time.getTime() / 86400000 + 2440587.5);
      skies.push({hour,sky});
      if (hour === 12) {
        day.phase = moonPhase(sky);
        day.moonSign = getSign(sky.moon).sign.name;
      }
      for (const moving of PLANET_KEYS) {
        const limit = moving === 'moon' ? 2.5 : ['uranus','neptune','pluto'].includes(moving) ? 1 : 2;
        for (const target of targets) {
          const id = moving + '-' + target;
          const angle = separation(sky[moving], chart.planetLons[target]);
          const aspect = ASPECTS.find(a=>Math.abs(angle-a.angle) <= limit);
          if (!aspect) {
            active.delete(id);
            continue;
          }
          const orb = Math.abs(angle-aspect.angle);
          const sample = {moving, target, aspect, orb, date, hour, longitude:sky[moving]};
          const prior = day.hits.get(id);
          if (!prior || prior.orb > orb) day.hits.set(id, sample);
          const running = active.get(id);
          if (running && running.peak.aspect === aspect) {
            running.end = date;
            if (orb < running.peak.orb) running.peak = sample;
          } else {
            const event = {start:date,end:date,peak:sample};
            events.push(event);
            active.set(id,event);
          }
        }
      }
    }
    day.hits = Array.from(day.hits.values()).sort((a,b)=>a.orb-b.orb);
    // 同一天的四次取样只算一遍，复用当天星体位置展示角差变化，包括容许度以外的样本。
    for(const hit of day.hits) {
      hit.samples=skies.map(({hour,sky})=>({
        hour,orb:Math.abs(separation(sky[hit.moving],chart.planetLons[hit.target])-hit.aspect.angle)
      }));
    }
  }
  return {days,events};
}

// 一段时间只选一次，避免慢行星的同一相位连续占据所有日期。
function transitHighlights({days, events}) {
  const result = [];
  const segments = days.length > 7 ? 6 : 4;
  for (let i=0; i<segments; i++) {
    const first = days[Math.floor(i * days.length / segments)].date;
    const last = days[Math.floor((i+1) * days.length / segments)-1].date;
    const choices = events.filter(e => e.peak.date >= first && e.peak.date <= last);
    const weight = e => e.peak.orb + (e.peak.moving === 'moon' ? 0.8 : 0)
      + (result.some(prev=>prev.peak.target===e.peak.target) ? 0.45 : 0);
    choices.sort((a,b)=>weight(a)-weight(b));
    if (choices.length) result.push(choices[0]);
  }
  return result;
}

function periodThemes(days) {
  const counts = new Map();
  for(const day of days) {
    const targets = new Set(day.hits.map(hit=>hit.target));
    for(const target of targets) counts.set(target,(counts.get(target)||0)+1);
  }
  return [...counts].sort((a,b)=>b[1]-a[1]).slice(0,2).map(([target,count])=>({
    target,count,title:NATAL_TOPICS[target][0],question:PERIOD_QUESTIONS[target]
  }));
}

function transitReading(sample,chart) {
  const [verb,voice] = TRANSIT_VOICES[sample.moving];
  const topic = NATAL_TOPICS[sample.target];
  const tone = ASPECT_TONES[sample.aspect.cls];
  const sign=getSign(sample.longitude).sign;
  const house=chart && !chart.unknownTime ? getHouse(sample.longitude,chart.houses) : null;
  return {
    title:topic[0] + ' · ' + verb,
    text:`在${topic[1]}时，${voice}。${tone}`,
    practice:TRANSIT_PRACTICES[sample.target][sample.moving],
    sign:sign.name,house,scene:house?TRANSIT_FIELDS[house-1]:TRANSIT_ELEMENTS[sign.element]
  };
}
