// 本命画像和倾向评分。解读、依据与星级从同一份盘面生成。
const ELEMENT_NAMES = {fire:'火',earth:'土',air:'风',water:'水'};
function leaders(counts) {
  const peak=Math.max(...Object.values(counts));
  return Object.keys(counts).filter(key=>counts[key]===peak && peak>0);
}
function distributionText(counts,names,suffix) {
  const keys=leaders(counts);
  const group=keys.map(k=>names[k]||k).join('、')+suffix;
  return keys.length>1 ? `${group}并列，各有 ${counts[keys[0]]} 颗` : `${group}有 ${counts[keys[0]]} 颗`;
}

function profileReading(chart) {
  const {elementCount,qualityCount}=chart;
  const elements=leaders(elementCount), modes=leaders(qualityCount);
  const groups=[...elements.map(k=>ELEMENT_PRACTICES[k]),...modes.map(k=>MODE_PRACTICES[k])];
  const lead=`十颗行星中，${distributionText(elementCount,ELEMENT_NAMES,'元素')}。按星座模式看，${distributionText(qualityCount,{},'模式')}。`;
  let context='可以对照一次最近的决定，看看你最自然的反应和事后感受是否一致。';
  if (!chart.unknownTime) {
    const counts={};
    for(const key of PLANET_KEYS) {
      const n=chart.planetHouses[key];
      counts[n]=(counts[n]||0)+1;
    }
    const active=leaders(counts);
    const areas=active.map(n=>`第${n}宫「${HOUSE_READINGS[n-1][0]}」`).join('、');
    context=`${areas}${active.length===1?'有':'各有'} ${counts[active[0]]} 颗行星。可以从${active.length===1?'这个':'这些'}领域挑一件近事，对照下面的描述。`;
  }
  return {lead,context,columns:['你的优势','需要留意','试一试'].map((title,i)=>({title,lines:groups.map(group=>group[i])}))};
}

function aspectBalance(aspects) {
  const soft=aspects.filter(a=>['trine','sextile'].includes(a.type.cls)).length;
  const hard=aspects.filter(a=>['square','opposition'].includes(a.type.cls)).length;
  return {soft,hard,net:soft-hard};
}

// 保留原有各项加减分和半星取整规则。每个生效的条件同时生成一条说明。
function patternScores(chart) {
  if (chart.unknownTime) return null;
  const {planetHouses:h,aspects,elementCount}=chart;
  const angular=[1,4,7,10];
  const linked=key=>aspects.filter(a=>a.planet1===key || a.planet2===key);
  const net=key=>aspectBalance(linked(key)).net;
  const venusWith=(others,types)=>linked('venus').some(a=>types.includes(a.type.cls)
    && (others.includes(a.planet1)||others.includes(a.planet2)));
  function tally(items) {
    const changes=items.filter(([,value])=>value);
    const raw=changes.reduce((sum,[,value])=>sum+value,3);
    const score=Math.round(Math.max(1,Math.min(5,raw))*2)/2;
    const reasons=changes.map(([reason,value])=>reason+' '+(value>0?'+':'')+Number(value.toFixed(1)));
    return {score,reasons};
  }
  return {
    work:tally([
      ['太阳位于角宫',angular.includes(h.sun)?1:0],
      ['火星位于角宫',angular.includes(h.mars) ? 0.5 : 0],
      ['太阳或木星在第10宫',h.jupiter===10||h.sun===10?1:0],
      ['土星在第10宫',h.saturn===10 ? -0.5 : 0],
      ['木星的相位差额',net('jupiter')*.3],
      ['土星的相位差额',net('saturn')*.3]
    ]),
    love:tally([
      ['金星在第5或第7宫',[5,7].includes(h.venus)?1:0],
      ['月亮在第4或第7宫',[4,7].includes(h.moon) ? 0.5 : 0],
      ['金星与木星或月亮三合、六合',venusWith(['jupiter','moon'],['trine','sextile'])?1:0],
      ['金星与土星或冥王星刑相、对冲',venusWith(['saturn','pluto'],['square','opposition'])?-1:0],
      ['金星的相位差额',net('venus')*.2]
    ]),
    overall:tally([
      ['全盘的相位差额',aspectBalance(aspects).net*.3],
      ['同一元素至少有四颗行星',Math.max(...Object.values(elementCount))>=4 ? 0.5 : 0]
    ])
  };
}

function patternReadings(chart) {
  const scores=patternScores(chart);
  if (!scores) return [];
  const {planetHouses:h,planetLons:lons,elementCount,qualityCount,aspects}=chart;
  const sign=key=>getSign(lons[key]).sign;
  const tag=key=>`${PLANET_NAMES_CN[key]} · ${sign(key).name} · 第${h[key]}宫`;
  const {soft,hard}=aspectBalance(aspects);
  const direction=hard>soft ? '遇到几种需要同时争夺时间时，先说清楚今天最想守住的是哪一件。'
    : soft>hard ? '想一想最近哪件事你做起来很顺手，同伴却觉得不容易。把做法分享给对方，也能帮助你认识自己的长处。'
    : '找两次相似的经历，一次进展顺利，一次卡在中途。比较当时的条件，看看哪一种支持真正对你有用。';
  const focus=leaders(elementCount).map(key=>getElementTraits(key)).join('，也会表现出');
  const least=Math.min(...Object.values(elementCount));
  const lessFrequent=Object.keys(elementCount).filter(k=>elementCount[k]===least);
  const resting=PORTRAIT_SIGNS[SIGN_KEYS[getSign(lons.moon).signIndex]][1];
  const needsMatch=sign('moon').element===sign('venus').element;
  const sameElement=sign('moon').element===sign('sun').element;
  return [
    {title:'事业倾向',...scores.work,basis:['sun','mars','mercury'].map(tag),
      paragraphs:[WORK_SCENES[h.sun],`水星在${sign('mercury').name}。${CONVERSATION_CUES[sign('mercury').element]}`],
      extra:[
        ['如何起步',`火星在${sign('mars').name}，可以试试这个办法。${WORK_STEPS[sign('mars').element]}`],
        ['成长机会',PLANET_IN_HOUSE.jupiter[h.jupiter]],
        ['长期责任',PLANET_IN_HOUSE.saturn[h.saturn]]
      ]},
    {title:'情感倾向',...scores.love,basis:['venus','moon','mars'].map(tag),
      paragraphs:[RELATION_SCENES[h.venus],`月亮在${sign('moon').name}。让你在关系里安心的，可能是${resting}。`],
      extra:[
        ['表达与接收',needsMatch?'金星和月亮落在同一元素的星座。你表达关心的方式，可能也是自己希望收到的。可以请对方举个例子，听听这份心意传到了哪里。':'金星和月亮落在不同元素的星座。想想最近你为对方做过的一件事。如果角色互换，你希望得到完全一样的回应吗？'],
        ['遇到分歧',`火星落在第${h.mars}宫。回忆一次和「${HOUSE_READINGS[h.mars-1][0]}」有关的争执，想想双方当时分别想争取什么。`],
        ['可以这样说',RELATION_REQUESTS[sign('moon').element]]
      ]},
    {title:'综合倾向',...scores.overall,
      basis:[`太阳${sign('sun').name}`,`月亮${sign('moon').name}`,`上升${sign('asc').name}`],
      paragraphs:[`从十颗行星的分布看，${distributionText(elementCount,ELEMENT_NAMES,'元素')}。当需要临场作决定时，你可能表现得${focus}。`,
        `盘中有 ${soft} 组六合或三合、${hard} 组刑相或对冲。${direction}`],
      extra:[
        ['目标与感受',sameElement?'太阳和月亮落在同一元素的星座。观察一次让你既感到有成就、又能安心休息的经历，记下两者同时出现的条件。':'太阳和月亮落在不同元素的星座。一个目标可以让你很向往，达成它的节奏却未必让你自在。试着在动手前给休息留出位置。'],
        ['习惯的节奏',`${distributionText(qualityCount,{},'模式')}。${leaders(qualityCount).map(k=>MODE_PRACTICES[k][0]).join('')}`],
        ['换个做法',lessFrequent.map(k=>`从分布较少的${ELEMENT_NAMES[k]}元素借一个练习。${ELEMENT_PRACTICES[k][2]}`).join('')]
      ]}
  ];
}
