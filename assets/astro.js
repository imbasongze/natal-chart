const SIGNS = [
  {name:"白羊座",symbol:"♈",en:"Aries",element:"fire",quality:"开创",ruler:"火星"},
  {name:"金牛座",symbol:"♉",en:"Taurus",element:"earth",quality:"固定",ruler:"金星"},
  {name:"双子座",symbol:"♊",en:"Gemini",element:"air",quality:"变动",ruler:"水星"},
  {name:"巨蟹座",symbol:"♋",en:"Cancer",element:"water",quality:"开创",ruler:"月亮"},
  {name:"狮子座",symbol:"♌",en:"Leo",element:"fire",quality:"固定",ruler:"太阳"},
  {name:"处女座",symbol:"♍",en:"Virgo",element:"earth",quality:"变动",ruler:"水星"},
  {name:"天秤座",symbol:"♎",en:"Libra",element:"air",quality:"开创",ruler:"金星"},
  {name:"天蝎座",symbol:"♏",en:"Scorpio",element:"water",quality:"固定",ruler:"冥王星"},
  {name:"射手座",symbol:"♐",en:"Sagittarius",element:"fire",quality:"变动",ruler:"木星"},
  {name:"摩羯座",symbol:"♑",en:"Capricorn",element:"earth",quality:"开创",ruler:"土星"},
  {name:"水瓶座",symbol:"♒",en:"Aquarius",element:"air",quality:"固定",ruler:"天王星"},
  {name:"双鱼座",symbol:"♓",en:"Pisces",element:"water",quality:"变动",ruler:"海王星"},
];

const PLANETS = [
  {name:"太阳",symbol:"☉",en:"Sun"},
  {name:"月亮",symbol:"☽",en:"Moon"},
  {name:"水星",symbol:"☿",en:"Mercury"},
  {name:"金星",symbol:"♀",en:"Venus"},
  {name:"火星",symbol:"♂",en:"Mars"},
  {name:"木星",symbol:"♃",en:"Jupiter"},
  {name:"土星",symbol:"♄",en:"Saturn"},
  {name:"天王星",symbol:"♅",en:"Uranus"},
  {name:"海王星",symbol:"♆",en:"Neptune"},
  {name:"冥王星",symbol:"♇",en:"Pluto"},
];

const ASPECTS = [
  {name:"合相",symbol:"☌",angle:0,orb:8,cls:"conjunction"},
  {name:"六合",symbol:"⚹",angle:60,orb:6,cls:"sextile"},
  {name:"刑相",symbol:"□",angle:90,orb:8,cls:"square"},
  {name:"三合",symbol:"△",angle:120,orb:8,cls:"trine"},
  {name:"对冲",symbol:"☍",angle:180,orb:8,cls:"opposition"},
];

// ============================================================
// 天文计算引擎
// ============================================================
const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

function norm360(x) { return ((x % 360) + 360) % 360; }

function julianDay(year, month, day, hour) {
  if (month <= 2) { year--; month += 12; }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  const JD = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + hour / 24 + B - 1524.5;
  return JD;
}

function solveKepler(M, e, tol) {
  tol = tol || 1e-8;
  let E = M;
  for (let i = 0; i < 50; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < tol) break;
  }
  return E;
}

// 计算太阳黄经
function sunLongitude(T) {
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mr = M * DEG;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr)
          + (0.019993 - 0.000101 * T) * Math.sin(2 * Mr)
          + 0.000289 * Math.sin(3 * Mr);
  const sunLon = norm360(L0 + C);
  return sunLon;
}

// 计算月亮黄经（简化算法，精度约0.25°）
function moonLongitude(T) {
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841 - T * T * T * T / 65194000);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T * T * T / 545868 - T * T * T * T / 113065000);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T * T * T / 24490000);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T * T * T / 69699 - T * T * T * T / 14712000);
  const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T * T * T / 3526000 + T * T * T * T / 863310000);
  const Dr = D * DEG, Mr = M * DEG, Mpr = Mp * DEG, Fr = F * DEG;
  let lon = Lp
    + 6.288774 * Math.sin(Mpr)
    + 1.274027 * Math.sin(2 * Dr - Mpr)
    + 0.658314 * Math.sin(2 * Dr)
    + 0.213618 * Math.sin(2 * Mpr)
    - 0.185116 * Math.sin(Mr)
    - 0.114332 * Math.sin(2 * Fr)
    + 0.058793 * Math.sin(2 * Dr - 2 * Mpr)
    + 0.057066 * Math.sin(2 * Dr - Mr - Mpr)
    + 0.053322 * Math.sin(2 * Dr + Mpr)
    + 0.045758 * Math.sin(2 * Dr - Mr)
    - 0.040923 * Math.sin(Mr - Mpr)
    - 0.034720 * Math.sin(Dr)
    - 0.030383 * Math.sin(Mr + Mpr)
    + 0.015327 * Math.sin(2 * Dr - 2 * Fr)
    - 0.012528 * Math.sin(Mpr + 2 * Fr)
    + 0.010980 * Math.sin(Mpr - 2 * Fr)
    + 0.010675 * Math.sin(4 * Dr - Mpr)
    + 0.010034 * Math.sin(3 * Mpr)
    + 0.008548 * Math.sin(4 * Dr - 2 * Mpr)
    - 0.007888 * Math.sin(2 * Dr + Mr - Mpr)
    - 0.006766 * Math.sin(2 * Dr + Mr)
    - 0.005163 * Math.sin(Dr - Mpr)
    + 0.004987 * Math.sin(Dr + Mr)
    + 0.004036 * Math.sin(2 * Dr - Mr + Mpr);
  return norm360(lon);
}

// 行星轨道根数（J2000.0历元，T为儒略世纪数）
// [a(AU), e, i(°), L(°), lonPeri(°), lonNode(°)] 及每世纪变化率
const PLANET_ELEMENTS = {
  mercury: { a:[0.38709927,0.00000037], e:[0.20563593,0.00001906], i:[7.00497902,-0.00594749],
             L:[252.25032350,149472.67411175], wp:[77.45779628,0.16047689], node:[48.33076593,-0.12534081] },
  venus:   { a:[0.72333566,0.00000390], e:[0.00677672,-0.00004107], i:[3.39467605,-0.00078890],
             L:[181.97909950,58517.81538729], wp:[131.60246718,0.00268329], node:[76.67984255,-0.27769418] },
  earth:   { a:[1.00000261,0.00000562], e:[0.01671123,-0.00004392], i:[-0.00001531,-0.01294668],
             L:[100.46457166,35999.37244981], wp:[102.93768193,0.32327364], node:[0.0,0.0] },
  mars:    { a:[1.52371034,0.00001847], e:[0.09339410,0.00007882], i:[1.84969142,-0.00813131],
             L:[-4.55343205,19140.30268499], wp:[-23.94362959,0.44441088], node:[49.55953891,-0.29257343] },
  jupiter: { a:[5.20288700,-0.00011607], e:[0.04838624,-0.00013253], i:[1.30439695,-0.00183714],
             L:[34.39644051,3034.74612775], wp:[14.72847983,0.21252668], node:[100.47390909,0.20469106] },
  saturn:  { a:[9.53667594,-0.00125060], e:[0.05386179,-0.00050991], i:[2.48599187,0.00193609],
             L:[49.95424423,1222.49362201], wp:[92.59887831,-0.41897216], node:[113.66242448,-0.28867794] },
  uranus:  { a:[19.18916464,-0.00196176], e:[0.04725744,-0.00004397], i:[0.77263783,-0.00242939],
             L:[313.23810451,428.48202785], wp:[170.95427630,0.40805281], node:[74.01692503,0.04240589] },
  neptune: { a:[30.06992276,0.00026291], e:[0.00859048,0.00005105], i:[1.77004347,0.00035372],
             L:[-55.12002969,218.45945325], wp:[44.96476227,-0.32241464], node:[131.78422574,-0.00508664] },
  pluto:   { a:[39.48211675,-0.00031596], e:[0.24882730,0.00005170], i:[17.14001206,0.00004818],
             L:[238.92903833,145.20780515], wp:[224.06891629,-0.04062942], node:[110.30393684,-0.01183482] },
};

// 计算行星的地心黄经
function planetLongitude(T, planetKey) {
  const el = PLANET_ELEMENTS[planetKey];
  const a = el.a[0] + el.a[1] * T;
  const e = el.e[0] + el.e[1] * T;
  const I = (el.i[0] + el.i[1] * T) * DEG;
  const L = norm360(el.L[0] + el.L[1] * T);
  const wp = norm360(el.wp[0] + el.wp[1] * T);
  const node = norm360(el.node[0] + el.node[1] * T);
  const w = (wp - node) * DEG;
  const M = norm360(L - wp);
  const Mr = M * DEG;
  const E = solveKepler(Mr, e);
  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cosW = Math.cos(w), sinW = Math.sin(w);
  const cosN = Math.cos(node * DEG), sinN = Math.sin(node * DEG);
  const cosI = Math.cos(I);
  const xh = (cosW * cosN - sinW * sinN * cosI) * xp + (-sinW * cosN - cosW * sinN * cosI) * yp;
  const yh = (cosW * sinN + sinW * cosN * cosI) * xp + (-sinW * sinN + cosW * cosN * cosI) * yp;


  // 获取地球位置
  const eA = PLANET_ELEMENTS.earth;
  const ea = eA.a[0] + eA.a[1] * T;
  const ee = eA.e[0] + eA.e[1] * T;
  const eI = (eA.i[0] + eA.i[1] * T) * DEG;
  const eL = norm360(eA.L[0] + eA.L[1] * T);
  const ewp = norm360(eA.wp[0] + eA.wp[1] * T);
  const enode = norm360(eA.node[0] + eA.node[1] * T);
  const ew = (ewp - enode) * DEG;
  const eM = norm360(eL - ewp);
  const eE = solveKepler(eM * DEG, ee);
  const exp = ea * (Math.cos(eE) - ee);
  const eyp = ea * Math.sqrt(1 - ee * ee) * Math.sin(eE);
  const ecosW = Math.cos(ew), esinW = Math.sin(ew);
  const ecosN = Math.cos(enode * DEG), esinN = Math.sin(enode * DEG);
  const ecosI = Math.cos(eI);
  const ex = (ecosW * ecosN - esinW * esinN * ecosI) * exp + (-esinW * ecosN - ecosW * esinN * ecosI) * eyp;
  const ey = (ecosW * esinN + esinW * ecosN * ecosI) * exp + (-esinW * esinN + ecosW * ecosN * ecosI) * eyp;


  // 地心坐标
  const dx = xh - ex, dy = yh - ey;
  const lon = norm360(Math.atan2(dy, dx) * RAD);
  return lon;
}

// 黄赤交角
function obliquity(T) {
  return 23.439291 - 0.0130042 * T;
}

// 地方恒星时（小时）
function localSiderealTime(JD, lon) {
  const T = (JD - 2451545.0) / 36525;
  let GMST = 280.46061837 + 360.98564736629 * (JD - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000;
  GMST = norm360(GMST);
  const LST = norm360(GMST + lon);
  return LST; // degrees
}

// 计算上升点（ASC）—— 使用 Meeus 标准公式，与瑞士星历表一致
function calcASC(RAMC, lat, eps) {
  const ramcR = RAMC * DEG;
  const latR = lat * DEG;
  const epsR = eps * DEG;
  const y = Math.cos(ramcR);
  const x = -Math.sin(ramcR) * Math.cos(epsR) - Math.tan(latR) * Math.sin(epsR);
  let asc = Math.atan2(y, x) * RAD;
  asc = norm360(asc);
  return asc;
}

// 计算天顶（MC）
function calcMC(RAMC, eps) {
  const ramcR = RAMC * DEG;
  const epsR = eps * DEG;
  let mc = Math.atan2(Math.sin(ramcR), Math.cos(ramcR) * Math.cos(epsR)) * RAD;
  mc = norm360(mc);
  return mc;
}

// 黄经 → 赤经、赤纬
function eclipticToEquatorial(lon, eps) {
  const lonR = lon * DEG;
  const epsR = eps * DEG;
  const alpha = Math.atan2(Math.sin(lonR) * Math.cos(epsR), Math.cos(lonR));
  const delta = Math.asin(Math.sin(epsR) * Math.sin(lonR));
  return { ra: norm360(alpha * RAD), dec: delta * RAD };
}

// 半日弧（degrees）：天体从升起到上中天（或下中天到升起）的时角
function semiDiurnalArc(decDeg, latDeg) {
  const arg = -Math.tan(latDeg * DEG) * Math.tan(decDeg * DEG);
  if (arg >= 1) return 0;
  if (arg <= -1) return 180;
  return Math.acos(arg) * RAD;
}

// Placidus 宫位计算（数值迭代法）
function calcPlacidusHouses(RAMC, lat, eps) {
  const asc = calcASC(RAMC, lat, eps);
  const mc = calcMC(RAMC, eps);
  const ic = norm360(mc + 180);
  const houses = new Array(12);

  // 用二分法在指定区间内求解 Placidus 方程 targetRA(H) = alpha(lambda)
  function solveCusp(lo, hi, targetFn) {
    // 处理区间跨越 0° 的情况
    if (hi < lo) hi += 360;
    function F(lam) {
      const eq = eclipticToEquatorial(norm360(lam), eps);
      const H = semiDiurnalArc(eq.dec, lat);
      const target = targetFn(H);
      return norm360(eq.ra - target + 180) - 180;
    }
    // 粗搜
    let best = lo, bestScore = Math.abs(F(lo));
    const step = (hi - lo) / 1000;
    for (let lam = lo; lam <= hi; lam += step) {
      const s = Math.abs(F(lam));
      if (s < bestScore) { bestScore = s; best = lam; }
    }
    // 二分精化
    let a = best - step * 5;
    let b = best + step * 5;
    if (a < lo) a = lo;
    if (b > hi) b = hi;
    for (let i = 0; i < 50; i++) {
      const mid = (a + b) / 2;
      if (F(a) * F(mid) <= 0) b = mid;
      else a = mid;
    }
    return norm360((a + b) / 2);
  }

  // MC 到 ASC 之间：第11、12宫
  houses[9]  = mc;                                              // 第10宫
  houses[10] = solveCusp(mc, asc, H => RAMC + (1/3) * H);       // 第11宫
  houses[11] = solveCusp(mc, asc, H => RAMC + (2/3) * H);       // 第12宫

  // ASC 到 IC 之间：第2、3宫（注意宫位编号与分数的对应关系）
  houses[0] = asc;                                              // 第1宫
  houses[2] = solveCusp(asc, ic, H => RAMC + 180 - (1/3) * (180 - H)); // 第3宫
  houses[1] = solveCusp(asc, ic, H => RAMC + 180 - (2/3) * (180 - H)); // 第2宫

  // 对宫
  houses[3] = norm360(houses[9] + 180);   // 第4宫
  houses[4] = norm360(houses[10] + 180);  // 第5宫
  houses[5] = norm360(houses[11] + 180);  // 第6宫
  houses[6] = norm360(houses[0] + 180);   // 第7宫
  houses[7] = norm360(houses[1] + 180);   // 第8宫
  houses[8] = norm360(houses[2] + 180);   // 第9宫

  return houses;
}

// Whole Sign（整宫制）：以 ASC 所在星座为第1宫头，每宫30°
function calcWholeSignHouses(asc) {
  const start = Math.floor(asc / 30) * 30;
  const houses = new Array(12);
  for (let i = 0; i < 12; i++) {
    houses[i] = norm360(start + i * 30);
  }
  return houses;
}

// Equal（等宫制）：以 ASC 黄经为第1宫头，每宫30°
function calcEqualHouses(asc) {
  const houses = new Array(12);
  for (let i = 0; i < 12; i++) {
    houses[i] = norm360(asc + i * 30);
  }
  return houses;
}

// 确定行星所在宫位
function getHouse(planetLon, houses) {
  for (let i = 0; i < 12; i++) {
    const next = (i + 1) % 12;
    let start = houses[i];
    let end = houses[next];
    if (end < start) {
      if (planetLon >= start || planetLon < end) return i + 1;
    } else {
      if (planetLon >= start && planetLon < end) return i + 1;
    }
  }
  return 1;
}

// 计算所有行星位置
function calculateAllPlanets(T) {
  const result = {};
  result.sun = sunLongitude(T);
  result.moon = moonLongitude(T);
  result.mercury = planetLongitude(T, 'mercury');
  result.venus = planetLongitude(T, 'venus');
  result.mars = planetLongitude(T, 'mars');
  result.jupiter = planetLongitude(T, 'jupiter');
  result.saturn = planetLongitude(T, 'saturn');
  result.uranus = planetLongitude(T, 'uranus');
  result.neptune = planetLongitude(T, 'neptune');
  result.pluto = planetLongitude(T, 'pluto');
  return result;
}

// 计算相位
function calcAspects(planetLons) {
  const keys = Object.keys(planetLons);
  const aspects = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const angle = separation(planetLons[keys[i]], planetLons[keys[j]]);
      for (const asp of ASPECTS) {
        const orb = Math.abs(angle - asp.angle);
        if (orb <= asp.orb) {
          aspects.push({
            planet1: keys[i], planet2: keys[j],
            type: asp, orb: orb.toFixed(1)
          });
          break;
        }
      }
    }
  }
  return aspects;
}

// 获取星座信息
function getSign(longitude) {
  const idx = Math.floor(longitude / 30);
  const deg = longitude - idx * 30;
  return { sign: SIGNS[idx], degree: deg, signIndex: idx };
}

const PLANET_KEYS = PLANETS.map(p => p.en.toLowerCase());
function separation(a, b) {
  return Math.abs(norm360(a - b + 180) - 180);
}

// 儒略日可直接加减小时的日分数，跨日、闰年或半小时时区均不依赖设备时区。
function localJulianDay(date, time, offset) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  return julianDay(year, month, day, hour + minute / 60 - offset);
}

function positionsAt(jd) {
  return calculateAllPlanets((jd - 2451545) / 36525);
}

function natalChart(date, time, city, system) {
  const jd = localJulianDay(date, time, city.tz);
  const eps = obliquity((jd - 2451545) / 36525);
  const ramc = localSiderealTime(jd, city.lon);
  // 真实四轴与分宫方式无关。整宫制第一宫从上升所在星座的 0° 起算。
  const asc = calcASC(ramc, city.lat, eps);
  const mc = calcMC(ramc, eps);
  const houses = system === 'whole' ? calcWholeSignHouses(asc)
    : system === 'equal' ? calcEqualHouses(asc)
    : calcPlacidusHouses(ramc, city.lat, eps);
  const planetLons = positionsAt(jd);
  const aspects = calcAspects(planetLons);
  const planetHouses = {};
  const elementCount = {fire:0, earth:0, air:0, water:0};
  const qualityCount = {开创:0, 固定:0, 变动:0};
  for (const key of PLANET_KEYS) {
    const {sign} = getSign(planetLons[key]);
    elementCount[sign.element]++;
    qualityCount[sign.quality]++;
    planetHouses[key] = getHouse(planetLons[key], houses);
  }
  return {jd, planetLons:{...planetLons, asc, mc}, houses, asc, mc, planetHouses, aspects, elementCount, qualityCount};
}

// 从最大空隙的中间剪开圆周。减去最小间距后做保序回归，
// 相撞的标签围绕原位置的均值分开，首尾各留半个间距。
function spreadPlanets(longitudes) {
  const points=PLANET_KEYS.map((key,idx)=>({key,idx,base:longitudes[key]})).sort((a,b)=>a.base-b.base);
  const gaps=points.map((p,i)=>i ? p.base-points[i-1].base : p.base+360-points.at(-1).base);
  const gap=Math.max(...gaps);
  const start=points[gaps.indexOf(gap)].base-gap/2;
  const spacing=14;
  const blocks=[];
  points.sort((a,b)=>norm360(a.base-start)-norm360(b.base-start));
  points.forEach((p,i)=>{
    let mean=norm360(p.base-start)-i*spacing;
    let size=1;
    while(blocks.length && blocks.at(-1).mean>mean) {
      const prev=blocks.pop();
      mean=(prev.mean*prev.size+mean*size)/(prev.size+size);
      size+=prev.size;
    }
    blocks.push({mean,size});
  });
  let i=0;
  for(const block of blocks) {
    const center=Math.max(spacing/2,Math.min(360-spacing*(points.length-.5),block.mean));
    for(let j=0;j<block.size;j++,i++) points[i].lon=norm360(start+center+i*spacing);
  }
  return points;
}
