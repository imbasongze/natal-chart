// 这里只组合本命盘数据与文案，不依赖页面、网络或浏览器存储。
const PLANET_NAMES_CN = Object.fromEntries(PLANETS.map(p=>[p.en.toLowerCase(),p.name]));
function getElementTraits(element) {
  return {fire:'热情自信、积极主动',earth:'稳重务实、脚踏实地',air:'理性灵活、善于交流',water:'感性细腻、直觉敏锐'}[element];
}

const PLANET_MOTIVES = {
  sun:'坚持自己的方向', moon:'获得情绪上的安稳', mercury:'想清楚并表达', venus:'享受亲近与美感',
  mars:'立刻开始行动', jupiter:'探索更大的可能', saturn:'守住承诺和界限',
  uranus:'保留独立和变化', neptune:'跟随想象和直觉', pluto:'弄清深层动机'
};

function getAspectInterp(p1,p2,type) {
  const [a,b] = ASPECT_SCENES[p1]?.[p2] ? [p1,p2] : [p2,p1];
  const left = PLANET_MOTIVES[a], right = PLANET_MOTIVES[b];
  const interaction = {
    '合相':`对你来说，想要${left}，常常也意味着想要${right}。`,
    '六合':`当你想${left}时，可以主动为自己创造一个机会，试着同时${right}。`,
    '刑相':`既想${left}，又想${right}，你可能需要为这两种愿望排个先后。`,
    '三合':`你可能很自然地把“${left}”和“${right}”放在一起，甚至很少意识到自己是怎么做到的。`,
    '对冲':`有时你很想${left}，却等着对方来表达“${right}”的需要。两种愿望都可能属于你。`
  }[type];
  return interaction+ASPECT_SCENES[a][b];
}

function portraitReading(chart) {
  const sun=getSign(chart.planetLons.sun), moon=getSign(chart.planetLons.moon);
  const goal=PORTRAIT_SIGNS[SIGN_KEYS[sun.signIndex]][0];
  const need=PORTRAIT_SIGNS[SIGN_KEYS[moon.signIndex]][1];
  const reading = {
    title:chart.unknownTime?'太阳与月亮合读':'日月升合读',
    direction:`太阳在${sun.sign.name}，你可能很想${goal}。月亮在${moon.sign.name}，让你感到安心的，往往是${need}。`,
    scene:SUN_MOON_SCENES[sun.sign.element][moon.sign.element]
  };
  if (!chart.unknownTime) {
    const asc=getSign(chart.asc);
    reading.firstMeeting = `上升${asc.sign.name} · 初次见面时，`+PORTRAIT_SIGNS[SIGN_KEYS[asc.signIndex]][2];
  }
  return reading;
}

function themeReading(chart,theme) {
  const [a,b] = theme.keys;
  const signOf = k=>getSign(chart.planetLons[k]).sign;
  const element = k=>['fire','earth','air','water'].indexOf(signOf(k).element);
  const label = k=>PLANET_NAMES_CN[k]+signOf(k).name;
  const tags = theme.keys.map(k=>label(k)+(chart.unknownTime?'':' · 第'+chart.planetHouses[k]+'宫'));
  const direct = chart.aspects.find(p=>theme.keys.includes(p.planet1) && theme.keys.includes(p.planet2));
  const closest = key=>chart.aspects.filter(p=>p.planet1===key || p.planet2===key).sort((x,y)=>x.orb-y.orb)[0];
  const pair = direct || closest(a) || closest(b);
  const quality = signOf(a).quality;
  let context = '';
  if (!chart.unknownTime) {
    const house = chart.planetHouses[a];
    context = `${label(a)}落在第${house}宫，关联到「${HOUSE_READINGS[house-1][0]}」。不妨回想一下，${HOUSE_SCENES[house-1]}？`;
    if (theme.id==='career') {
      const mc = getSign(chart.mc).sign;
      context = `天顶在${mc.name}，你可能更希望别人记得你${getElementTraits(mc.element)}的一面。`+context;
    }
  }
  return {tags,scene:theme.scene[element(a)],movement:`${theme.bridge}，${theme.moves[element(b)]}。`,
    context,turnTitle:label(a)+' · '+quality+'模式',turn:theme.turns[quality],
    pair:pair ? `${PLANET_NAMES_CN[pair.planet1]}与${PLANET_NAMES_CN[pair.planet2]}${pair.type.name} · 容许度 ${pair.orb}°` : '',
    synthesis:pair ? getAspectInterp(pair.planet1,pair.planet2,pair.type.name) : ''};
}

function houseReading(chart,index) {
  if (chart.unknownTime) return null;
  const {sign,signIndex} = getSign(chart.houses[index]);
  const ruler = PLANETS.find(p=>p.name===sign.ruler).en.toLowerCase();
  const dest = chart.planetHouses[ruler];
  const rulerSign = getSign(chart.planetLons[ruler]).sign.name;
  const [title,question,practice] = HOUSE_READINGS[index];
  const residents = PLANET_KEYS.filter(k=>chart.planetHouses[k]===index+1);
  const occupancy = residents.length ? residents.map(k=>PLANET_NAMES_CN[k]).join('、')+'落入本宫'
    : '十大行星都没有落在这里。空宫仍然可以从宫头星座和宫主星理解，生活中这个领域的重要性也不会由行星数量决定。';
  const link = `宫主星${sign.ruler}位于${rulerSign}，`+(dest===index+1
    ? `也落在本宫。观察「${title}」时，可以直接从一次自己的选择入手。`
    : `落在第${dest}宫，把「${title}」和「${HOUSE_READINGS[dest-1][0]}」联系起来。`)
    +`回想最近一次与此相关的经历，${HOUSE_SCENES[dest-1]}？`;
  const opposite=(index+6)%12;
  return {title,question,practice,occupancy,residents,link,sign,ruler,dest,
    cusp:CUSP_STYLES[SIGN_KEYS[signIndex]],oppositeTitle:`对宫 · 第${opposite+1}宫「${HOUSE_READINGS[opposite][0]}」`,
    balance:OPPOSITE_HOUSES[index]};
}
