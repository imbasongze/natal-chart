const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const ctx = vm.createContext({});
const load = file => vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../assets',file),'utf8'),ctx);
load('astro.js');
const beijing = {lon:116.4, lat:39.90, tz:8};

test('跨年、闰日和半小时时区换算', () => {
  assert.equal(ctx.localJulianDay('2000-01-01','20:00',8),2451545);
  assert.equal(ctx.localJulianDay('2000-01-01','02:00',8),ctx.julianDay(1999,12,31,18));
  assert.equal(ctx.localJulianDay('2024-03-01','02:00',5.5),ctx.julianDay(2024,2,29,20.5));
  assert.equal(ctx.localJulianDay('1999-12-31','21:00',-5),ctx.julianDay(2000,1,1,2));
});
test('跨黄经零点的合相与对冲', () => {
  assert.equal(ctx.separation(359,1),2);
  assert.equal(ctx.calcAspects({sun:359,moon:1})[0].type.angle,0);
  assert.equal(ctx.calcAspects({sun:1,moon:181})[0].type.angle,180);
});
test('切换分宫制保留四轴和行星，并且每颗行星只计一次', () => {
  const charts = ['placidus','whole','equal'].map(s=>ctx.natalChart('1990-06-15','14:30',beijing,s));
  assert.equal(charts[1].houses[0] % 30,0);
  assert.notEqual(charts[1].houses[0],charts[0].asc);
  for(const c of charts){
    assert.deepEqual(c.planetLons,charts[0].planetLons);
    assert.equal(ctx.getHouse(c.asc,c.houses),1);
    for(const counts of [c.elementCount,c.qualityCount]) assert.equal(Object.values(counts).reduce((a,b)=>a+b),10);
  }
});
test('跨零点的宫位按黄经依次排列，对宫相差 180°', () => {
  for (const lat of [-34,0,40,60]) for(let r=0;r<360;r+=7){
    const h=ctx.calcPlacidusHouses(r,lat,23.44);
    const spans=h.map((a,i)=>ctx.norm360(h[(i+1)%12]-a));
    assert.ok(spans.every(n=>n>0));
    assert.ok(Math.abs(spans.reduce((a,b)=>a+b)-360)<1e-6);
    assert.ok(h.every((a,i)=>Math.abs(ctx.separation(a,h[(i+6)%12])-180)<1e-6));
  }
});

load('content/transits.js');
load('transits.js');
test('月相与照明比例随日月夹角改变',()=>{
  for (const [angle, name, pct] of [[0,'新月',0],[90,'上弦月',50],[180,'满月',100],[270,'下弦月',50]]){
    const phase = ctx.moonPhase({sun:350, moon:(350+angle)%360});
    assert.equal(phase.name,name);
    assert.equal(phase.illuminated,pct);
  }
});
test('行运跨年按实际日期取样，周与月共用日期得到一致结果',()=>{
  const chart=ctx.natalChart('1990-06-15','14:30',beijing,'whole');
  const period=ctx.transitCalendar(chart,'2026-12-29',30);
  const week=ctx.transitCalendar(chart,'2026-12-29',7);
  assert.deepEqual(period.days.slice(0,7),week.days);
  assert.equal(period.days.at(-1).date,'2027-01-27');
  assert.ok(ctx.transitHighlights(week).length>=2);
  assert.ok(ctx.transitHighlights(period).length>=4);
  assert.ok(period.events.some(e=>e.start<e.end));
  for(const {start,end,peak} of period.events){
    assert.ok(start<=peak.date && peak.date<=end);
    const angle=ctx.separation(peak.longitude,chart.planetLons[peak.target]);
    assert.equal(peak.orb, Math.abs(angle-peak.aspect.angle));
    assert.ok(peak.orb<=2.5);
    assert.doesNotMatch(JSON.stringify(ctx.transitReading(peak)), /undefined|NaN/);
  }
});
test('时间未知不预测本命月亮及四轴，行运随出生盘而变',()=>{
  const chart=ctx.natalChart('1990-06-15','12:00',beijing,'whole');
  chart.unknownTime=true;
  const events=ctx.transitCalendar(chart,'2026-10-30',7).events;
  assert.ok(events.length);
  assert.ok(events.every(e=>!['mc','asc','moon'].includes(e.peak.target)));
  const other=ctx.natalChart('1998-01-03','12:00',beijing,'whole');
  other.unknownTime=true;
  assert.notDeepEqual(events,ctx.transitCalendar(other,'2026-10-30',7).events);
});
test('行星成团、跨 0° 或全部重合时，绘图符号仍相隔至少 14°',()=>{
  const city={lat:51,lon:0,tz:0};
  const cases=[ctx.natalChart('2023-02-28','14:30',city,'equal').planetLons];
  for(const interval of [0,1,7,14,20,36]) cases.push(Object.fromEntries(Object.keys(cases[0]).map((k,i)=>[k,(354+i*interval)%360])));
  for(const longitudes of cases){
    const placed=ctx.spreadPlanets(longitudes);
    assert.equal(placed.length,10);
    placed.forEach((a,i)=>placed.slice(i+1).forEach(b=>assert.ok(ctx.separation(a.lon,b.lon)>13.99999)));
    assert.ok(placed.every(p=>p.base===longitudes[p.key]));
  }
});

load('content/placements.js');
load('content/houses.js');
load('content/themes.js');
load('content/aspects.js');
load('content/portrait.js');
load('readings.js');
test('每个主题都结合具体星盘，时间不详不引用四轴或宫位',()=>{
  const themes=vm.runInContext('THEMES',ctx);
  assert.equal(themes.length,8);
  for (let m=1;m<=12;m++){
    const chart=ctx.natalChart('1990-'+String(m).padStart(2,'0')+'-15','12:00',beijing,'placidus');
    for(const theme of themes){
      const article=ctx.themeReading(chart,theme);
      assert.ok(article.scene && article.movement && article.turn && article.context);
      assert.doesNotMatch(JSON.stringify(article),/undefined|NaN/);
      const estimated=ctx.themeReading({...chart,unknownTime:true},theme);
      assert.doesNotMatch(JSON.stringify(estimated),/第\d+宫|天顶|上升/);
    }
    for(let i=0;i<12;i++){
      const h=ctx.houseReading(chart,i);
      assert.ok(h.link && h.practice && h.occupancy);
      assert.equal(h.dest,chart.planetHouses[h.ruler]);
    }
  }
});

test('十颗行星的 120 组落座与 120 组落宫文案完整，12 宫的视角能对应到实际落点',()=>{
  const {signTexts,houseTexts,keys,signs}=vm.runInContext('({signTexts:PLANET_IN_SIGN,houseTexts:PLANET_IN_HOUSE,keys:PLANET_KEYS,signs:SIGN_KEYS})',ctx);
  const texts=new Set();
  for(const k of keys) for(const [i,sign] of signs.entries()){
    assert.ok(signTexts[k][sign]?.length>20,k+' '+sign);
    assert.ok(houseTexts[k][i+1]?.length>20,k+' '+(i+1));
    texts.add(houseTexts[k][i+1]);
  }
  assert.equal(texts.size,120);
  for (const system of ['placidus','whole','equal']) {
    const chart=ctx.natalChart('1990-06-15','14:30',beijing,system);
    const all=Array.from({length:12},(_,i)=>ctx.houseReading(chart,i));
    assert.equal(all.flatMap(h=>h.residents).length,10);
    all.forEach((h,i)=>{
      assert.ok(h.cusp && h.balance && h.link.includes(h.sign.ruler));
      assert.ok(h.oppositeTitle.includes('第'+((i+6)%12+1)+'宫'));
      assert.ok(h.residents.every(key=>chart.planetHouses[key]===i+1));
    });
    assert.equal(ctx.houseReading({...chart,unknownTime:true},0),null);
  }
});
test('45 组行星关系可双向查询，五类相位的解读有区别',()=>{
  const {keys,types}=vm.runInContext('({keys:PLANET_KEYS,types:ASPECTS})',ctx);
  const scenes=new Set();
  keys.forEach((a,i)=>keys.slice(i+1).forEach(b=>{
    const lines=types.map(({name})=>{
      const line=ctx.getAspectInterp(a,b,name);
      assert.equal(line,ctx.getAspectInterp(b,a,name));
      assert.doesNotMatch(line,/undefined|NaN/);
      return line;
    });
    assert.equal(new Set(lines).size,5);
    scenes.add(lines[0].split('。')[1]);
  }));
  assert.equal(scenes.size,45);
});
test('合读覆盖 144 种日月落座组合及四元素的 16 种互动，时间不详省略上升',()=>{
  const scenes=new Set(), pairs=new Set(), entrances=new Set();
  for(let s=0;s<12;s++) for(let m=0;m<12;m++){
    const chart={planetLons:{sun:s*30,moon:m*30},asc:s*30};
    const reading=ctx.portraitReading(chart);
    scenes.add(reading.scene);
    pairs.add(reading.direction);
    entrances.add(reading.firstMeeting);
    assert.doesNotMatch(JSON.stringify(reading),/undefined/);
    assert.doesNotMatch(JSON.stringify(ctx.portraitReading({...chart,unknownTime:true})),/上升|初次见面/);
  }
  assert.deepEqual([scenes.size,pairs.size,entrances.size],[16,144,12]);
});

test('每日角差与同一时区的四个采样一致，精选能定位，时间不详不展示宫位',()=>{
  const chart=ctx.natalChart('1991-05-22','18:30',beijing,'equal');
  const cal=ctx.transitCalendar(chart,'2026-12-22',30);
  for(const {date,hits} of cal.days) {
    for(const hit of hits) {
      assert.deepEqual(Array.from(hit.samples,s=>s.hour),[0,6,12,18]);
      assert.equal(hit.orb,Math.min(...hit.samples.map(s=>s.orb)));
      assert.equal(hit.samples.find(s=>s.hour===hit.hour).orb,hit.orb);
      for(const sample of hit.samples){
        const ts=new Date(date+'T00:00:00');
        ts.setHours(sample.hour);
        const lon=ctx.positionsAt(ts.getTime()/86400000+2440587.5)[hit.moving];
        assert.equal(sample.orb,Math.abs(ctx.separation(lon,chart.planetLons[hit.target])-hit.aspect.angle));
      }
      const full=ctx.transitReading(hit,chart);
      assert.ok(full.scene && full.house>=1 && full.house<=12);
      const unknown=ctx.transitReading(hit,{unknownTime:true});
      assert.ok(unknown.scene && !unknown.house);
    }
  }
  for(const {peak} of ctx.transitHighlights(cal)) {
    const day=cal.days.find(d=>d.date===peak.date);
    assert.ok(day.hits.some(hit=>hit.moving===peak.moving && hit.target===peak.target && hit.aspect===peak.aspect));
  }
});

test('行运主题按本命点涉及的不同日期统计，避免同日重复计数',()=>{
  const days=[{hits:[{target:'mars'},{target:'mars'},{target:'moon'}]},{hits:[{target:'moon'}]},{hits:[]}];
  const topics=ctx.periodThemes(days);
  assert.deepEqual(Array.from(topics,t=>t.target),['moon','mars']);
  assert.deepEqual(Array.from(topics,t=>t.count),[2,1]);
  assert.ok(topics.every(t=>t.title && t.question));
  assert.equal(ctx.periodThemes([{hits:[]}]).length,0);
});

test('十颗行运星与九个本命点各有具体练习，支持五类相位',()=>{
  const keys=vm.runInContext('PLANET_KEYS',ctx);
  const aspects=vm.runInContext('ASPECTS',ctx);
  const practices=new Set();
  for (const moving of keys) for (const target of [...keys.slice(0,7),'asc','mc']){
    for(const aspect of aspects){
      const r=ctx.transitReading({moving,target,aspect,longitude:15});
      assert.ok(r.practice?.length>10 && r.title && r.scene);
      assert.doesNotMatch(JSON.stringify(r),/undefined|NaN/);
      practices.add(r.practice);
    }
  }
  assert.equal(practices.size,90);
});

load('content/patterns.js');
load('patterns.js');
test('分布并列时列出全部首位，时间不详仍有画像但不做宫位评分',()=>{
  const chart=ctx.natalChart('1990-06-15','14:30',beijing,'placidus');
  chart.elementCount={fire:4,earth:4,air:2,water:0};
  chart.qualityCount={开创:4,固定:4,变动:2};
  const profile=ctx.profileReading(chart);
  assert.match(profile.lead,/火、土元素并列/);
  assert.match(profile.lead,/开创、固定模式并列/);
  assert.doesNotMatch(profile.lead,/风|水/);
  assert.ok(profile.columns.every(col=>col.lines.length===4));
  const estimated={...chart,unknownTime:true,planetHouses:null};
  assert.doesNotMatch(JSON.stringify(ctx.profileReading(estimated)),/宫|上升|天顶/);
  assert.equal(ctx.patternReadings(estimated).length,0);
});
test('倾向说明对应本命盘的落点，逐项加减后得到页面显示的星级',()=>{
  for (const system of ['whole','placidus','equal']) for (let hour=0;hour<24;hour++){
    const chart=ctx.natalChart('1990-06-15',String(hour).padStart(2,'0')+':30',beijing,system);
    const cards=ctx.patternReadings(chart);
    assert.equal(cards.length,3);
    assert.doesNotMatch(JSON.stringify(cards),/undefined|NaN/);
    for (const card of cards){
      assert.ok(card.paragraphs.every(text=>text?.length>12));
      assert.ok(card.extra.every(([label,text])=>label && text?.length>12));
      const raw=card.reasons.reduce((sum,line)=>sum+Number(line.split(' ').at(-1)),3);
      assert.equal(card.score,Math.round(Math.max(1,Math.min(5,raw))*2)/2);
    }
  }
});
