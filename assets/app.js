// ============================================================
// 城市数据库
// ============================================================
const CITIES = [
  {name:"北京",country:"中国",lat:39.90,lon:116.40,tz:8},
  {name:"上海",country:"中国",lat:31.23,lon:121.47,tz:8},
  {name:"广州",country:"中国",lat:23.13,lon:113.26,tz:8},
  {name:"深圳",country:"中国",lat:22.54,lon:114.06,tz:8},
  {name:"成都",country:"中国",lat:30.57,lon:104.07,tz:8},
  {name:"杭州",country:"中国",lat:30.27,lon:120.15,tz:8},
  {name:"武汉",country:"中国",lat:30.59,lon:114.31,tz:8},
  {name:"南京",country:"中国",lat:32.06,lon:118.80,tz:8},
  {name:"重庆",country:"中国",lat:29.56,lon:106.55,tz:8},
  {name:"天津",country:"中国",lat:39.14,lon:117.20,tz:8},
  {name:"西安",country:"中国",lat:34.26,lon:108.94,tz:8},
  {name:"苏州",country:"中国",lat:31.30,lon:120.62,tz:8},
  {name:"长沙",country:"中国",lat:28.23,lon:112.94,tz:8},
  {name:"沈阳",country:"中国",lat:41.80,lon:123.43,tz:8},
  {name:"青岛",country:"中国",lat:36.07,lon:120.38,tz:8},
  {name:"郑州",country:"中国",lat:34.75,lon:113.65,tz:8},
  {name:"大连",country:"中国",lat:38.91,lon:121.60,tz:8},
  {name:"东莞",country:"中国",lat:23.04,lon:113.75,tz:8},
  {name:"宁波",country:"中国",lat:29.87,lon:121.55,tz:8},
  {name:"厦门",country:"中国",lat:24.48,lon:118.09,tz:8},
  {name:"福州",country:"中国",lat:26.07,lon:119.30,tz:8},
  {name:"无锡",country:"中国",lat:31.57,lon:120.30,tz:8},
  {name:"合肥",country:"中国",lat:31.82,lon:117.23,tz:8},
  {name:"昆明",country:"中国",lat:25.04,lon:102.68,tz:8},
  {name:"哈尔滨",country:"中国",lat:45.75,lon:126.65,tz:8},
  {name:"济南",country:"中国",lat:36.65,lon:117.00,tz:8},
  {name:"佛山",country:"中国",lat:23.02,lon:113.12,tz:8},
  {name:"长春",country:"中国",lat:43.88,lon:125.32,tz:8},
  {name:"温州",country:"中国",lat:28.00,lon:120.67,tz:8},
  {name:"石家庄",country:"中国",lat:38.04,lon:114.51,tz:8},
  {name:"南宁",country:"中国",lat:22.82,lon:108.37,tz:8},
  {name:"常州",country:"中国",lat:31.77,lon:119.97,tz:8},
  {name:"泉州",country:"中国",lat:24.87,lon:118.68,tz:8},
  {name:"南昌",country:"中国",lat:28.68,lon:115.86,tz:8},
  {name:"贵阳",country:"中国",lat:26.65,lon:106.63,tz:8},
  {name:"太原",country:"中国",lat:37.87,lon:112.55,tz:8},
  {name:"烟台",country:"中国",lat:37.46,lon:121.45,tz:8},
  {name:"嘉兴",country:"中国",lat:30.75,lon:120.76,tz:8},
  {name:"南通",country:"中国",lat:32.06,lon:120.87,tz:8},
  {name:"金华",country:"中国",lat:29.08,lon:119.65,tz:8},
  {name:"珠海",country:"中国",lat:22.27,lon:113.58,tz:8},
  {name:"惠州",country:"中国",lat:23.11,lon:114.42,tz:8},
  {name:"徐州",country:"中国",lat:34.26,lon:117.19,tz:8},
  {name:"海口",country:"中国",lat:20.02,lon:110.35,tz:8},
  {name:"乌鲁木齐",country:"中国",lat:43.83,lon:87.62,tz:8},
  {name:"绍兴",country:"中国",lat:30.00,lon:120.58,tz:8},
  {name:"中山",country:"中国",lat:22.52,lon:113.39,tz:8},
  {name:"台州",country:"中国",lat:28.66,lon:121.42,tz:8},
  {name:"兰州",country:"中国",lat:36.06,lon:103.83,tz:8},
  {name:"呼和浩特",country:"中国",lat:40.84,lon:111.75,tz:8},
  {name:"拉萨",country:"中国",lat:29.65,lon:91.10,tz:8},
  {name:"银川",country:"中国",lat:38.49,lon:106.27,tz:8},
  {name:"西宁",country:"中国",lat:36.62,lon:101.78,tz:8},
  {name:"香港",country:"中国",lat:22.28,lon:114.16,tz:8},
  {name:"台北",country:"中国",lat:25.03,lon:121.57,tz:8},
  {name:"高雄",country:"中国",lat:22.63,lon:120.30,tz:8},
  {name:"台中",country:"中国",lat:24.15,lon:120.68,tz:8},
  // 国际城市
  {name:"东京 Tokyo",country:"日本",lat:35.68,lon:139.69,tz:9},
  {name:"大阪 Osaka",country:"日本",lat:34.69,lon:135.50,tz:9},
  {name:"首尔 Seoul",country:"韩国",lat:37.57,lon:126.98,tz:9},
  {name:"新加坡 Singapore",country:"新加坡",lat:1.35,lon:103.82,tz:8},
  {name:"曼谷 Bangkok",country:"泰国",lat:13.76,lon:100.50,tz:7},
  {name:"河内 Hanoi",country:"越南",lat:21.03,lon:105.85,tz:7},
  {name:"吉隆坡 Kuala Lumpur",country:"马来西亚",lat:3.14,lon:101.69,tz:8},
  {name:"雅加达 Jakarta",country:"印尼",lat:-6.21,lon:106.85,tz:7},
  {name:"马尼拉 Manila",country:"菲律宾",lat:14.60,lon:120.98,tz:8},
  {name:"孟买 Mumbai",country:"印度",lat:19.08,lon:72.88,tz:5.5},
  {name:"新德里 New Delhi",country:"印度",lat:28.61,lon:77.21,tz:5.5},
  {name:"迪拜 Dubai",country:"阿联酋",lat:25.20,lon:55.27,tz:4},
  {name:"伊斯坦布尔 Istanbul",country:"土耳其",lat:41.01,lon:28.98,tz:3},
  {name:"莫斯科 Moscow",country:"俄罗斯",lat:55.76,lon:37.62,tz:3},
  {name:"圣彼得堡 St Petersburg",country:"俄罗斯",lat:59.93,lon:30.32,tz:3},
  {name:"伦敦 London",country:"英国",lat:51.51,lon:-0.13,tz:0},
  {name:"巴黎 Paris",country:"法国",lat:48.86,lon:2.35,tz:1},
  {name:"柏林 Berlin",country:"德国",lat:52.52,lon:13.41,tz:1},
  {name:"慕尼黑 Munich",country:"德国",lat:48.14,lon:11.58,tz:1},
  {name:"罗马 Rome",country:"意大利",lat:41.90,lon:12.50,tz:1},
  {name:"米兰 Milan",country:"意大利",lat:45.46,lon:9.19,tz:1},
  {name:"马德里 Madrid",country:"西班牙",lat:40.42,lon:-3.70,tz:1},
  {name:"巴塞罗那 Barcelona",country:"西班牙",lat:41.39,lon:2.17,tz:1},
  {name:"阿姆斯特丹 Amsterdam",country:"荷兰",lat:52.37,lon:4.90,tz:1},
  {name:"布鲁塞尔 Brussels",country:"比利时",lat:50.85,lon:4.35,tz:1},
  {name:"维也纳 Vienna",country:"奥地利",lat:48.21,lon:16.37,tz:1},
  {name:"苏黎世 Zurich",country:"瑞士",lat:47.38,lon:8.54,tz:1},
  {name:"斯德哥尔摩 Stockholm",country:"瑞典",lat:59.33,lon:18.07,tz:1},
  {name:"哥本哈根 Copenhagen",country:"丹麦",lat:55.68,lon:12.57,tz:1},
  {name:"奥斯陆 Oslo",country:"挪威",lat:59.91,lon:10.75,tz:1},
  {name:"赫尔辛基 Helsinki",country:"芬兰",lat:60.17,lon:24.94,tz:2},
  {name:"华沙 Warsaw",country:"波兰",lat:52.23,lon:21.01,tz:1},
  {name:"布拉格 Prague",country:"捷克",lat:50.08,lon:14.44,tz:1},
  {name:"雅典 Athens",country:"希腊",lat:37.98,lon:23.73,tz:2},
  {name:"纽约 New York",country:"美国",lat:40.71,lon:-74.01,tz:-5},
  {name:"洛杉矶 Los Angeles",country:"美国",lat:34.05,lon:-118.24,tz:-8},
  {name:"芝加哥 Chicago",country:"美国",lat:41.88,lon:-87.63,tz:-6},
  {name:"休斯顿 Houston",country:"美国",lat:29.76,lon:-95.37,tz:-6},
  {name:"旧金山 San Francisco",country:"美国",lat:37.77,lon:-122.42,tz:-8},
  {name:"西雅图 Seattle",country:"美国",lat:47.61,lon:-122.33,tz:-8},
  {name:"波士顿 Boston",country:"美国",lat:42.36,lon:-71.06,tz:-5},
  {name:"迈阿密 Miami",country:"美国",lat:25.76,lon:-80.19,tz:-5},
  {name:"华盛顿 Washington DC",country:"美国",lat:38.91,lon:-77.04,tz:-5},
  {name:"多伦多 Toronto",country:"加拿大",lat:43.65,lon:-79.38,tz:-5},
  {name:"温哥华 Vancouver",country:"加拿大",lat:49.28,lon:-123.12,tz:-8},
  {name:"蒙特利尔 Montreal",country:"加拿大",lat:45.50,lon:-73.57,tz:-5},
  {name:"墨西哥城 Mexico City",country:"墨西哥",lat:19.43,lon:-99.13,tz:-6},
  {name:"圣保罗 São Paulo",country:"巴西",lat:-23.55,lon:-46.63,tz:-3},
  {name:"里约热内卢 Rio de Janeiro",country:"巴西",lat:-22.91,lon:-43.17,tz:-3},
  {name:"布宜诺斯艾利斯 Buenos Aires",country:"阿根廷",lat:-34.60,lon:-58.38,tz:-3},
  {name:"利马 Lima",country:"秘鲁",lat:-12.05,lon:-77.04,tz:-5},
  {name:"悉尼 Sydney",country:"澳大利亚",lat:-33.87,lon:151.21,tz:10},
  {name:"墨尔本 Melbourne",country:"澳大利亚",lat:-37.81,lon:144.96,tz:10},
  {name:"奥克兰 Auckland",country:"新西兰",lat:-36.85,lon:174.76,tz:12},
  {name:"开罗 Cairo",country:"埃及",lat:30.04,lon:31.24,tz:2},
  {name:"约翰内斯堡 Johannesburg",country:"南非",lat:-26.20,lon:28.05,tz:2},
  {name:"内罗毕 Nairobi",country:"肯尼亚",lat:-1.29,lon:36.82,tz:3},
];

// ============================================================
// 占星数据定义
// ============================================================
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

const ELEMENT_CLASS = {fire:"sign-fire",earth:"sign-earth",air:"sign-air",water:"sign-water"};
const PLANET_SHORT = {sun:"日",moon:"月",mercury:"水",venus:"金",mars:"火",jupiter:"木",saturn:"土",uranus:"天",neptune:"海",pluto:"冥"};
const SIGN_SHORT = ["白羊","金牛","双子","巨蟹","狮子","处女","天秤","天蝎","射手","摩羯","水瓶","双鱼"];
const SIGN_KEYS = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
const POLARITY = {fire:"阳",air:"阳",earth:"阴",water:"阴"};

function vintageIcon(kind) {
  const faces = {
    sun:'<circle cx="16" cy="16" r="7" fill="#b46f2b" stroke="#f0d060"/><path d="M13 15c2-2 4-2 6 0M12 20c3 2 5 2 8 0" fill="none" stroke="#2a1720" stroke-width="1.2" stroke-linecap="round"/>',
    moon:'<path d="M21 5c-7 2-10 10-6 16 3 4 7 6 12 4-6 6-16 4-20-3C3 14 7 5 15 3c2 0 4 0 6 2z" fill="#e8d39a" stroke="#f0d060"/>',
    mercury:'<circle cx="16" cy="15" r="5" fill="none" stroke="#f0d060"/><path d="M11 6c2 3 8 3 10 0M16 20v8M12 25h8" fill="none" stroke="#d4af37" stroke-linecap="round"/>',
    venus:'<circle cx="16" cy="13" r="6" fill="none" stroke="#f0d060"/><path d="M16 19v9M12 24h8" stroke="#d4af37" stroke-linecap="round"/>',
    mars:'<circle cx="13" cy="19" r="6" fill="none" stroke="#f0d060"/><path d="M18 14l8-8M20 6h6v6" fill="none" stroke="#d4af37" stroke-linecap="round"/>',
    saturn:'<path d="M10 12h8v15M8 20c7-6 19-4 17 1-2 5-14 3-17 0" fill="none" stroke="#d4af37" stroke-linecap="round"/>',
    star:'<path d="M16 3l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#b46f2b" stroke="#f0d060"/><circle cx="16" cy="16" r="3" fill="#0a0e27" stroke="#d4af37"/>'
  };
  return `<svg class="vintage-icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="4" fill="rgba(10,14,39,.34)" stroke="rgba(212,175,55,.32)"/><g opacity=".92">${faces[kind] || faces.star}</g></svg>`;
}

function installStaticIcons() {
  const map = {input:'moon',planets:'mercury',aspects:'star',reading:'sun',fortune:'venus'};
  for (const [id, kind] of Object.entries(map)) {
    const el = document.getElementById(`icon-${id}`);
    if (el) el.innerHTML = vintageIcon(kind);
  }
}

function formatDegree(longitude) {
  const si = getSign(longitude);
  const d = Math.floor(si.degree);
  const m = Math.floor((si.degree % 1) * 60);
  return `${si.sign.name} ${d}°${m}'`;
}

function escapeAttr(str) {
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
}

// ============================================================
// Supabase 数据上报（匿名统计，不关联身份）
// ============================================================
const SUPABASE_CONFIG = {
  url: "https://wraflqmhbnykaeenejge.supabase.co",   // Project URL
  anonKey: "sb_publishable_yIBfGjDLT_RuuzY5Gh72Mw_BSrJPYMz"   // publishable key
};

function reportToSupabase(payload) {
  try {
    if (!SUPABASE_CONFIG.url.includes("YOUR-PROJECT") && SUPABASE_CONFIG.anonKey.length > 20) {
      fetch(`${SUPABASE_CONFIG.url}/rest/v1/chart_records`, {
        method: "POST",
        headers: {
          "apikey": SUPABASE_CONFIG.anonKey,
          "Authorization": `Bearer ${SUPABASE_CONFIG.anonKey}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }
  } catch (e) { /* 静默失败，不影响使用 */ }
}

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
  const cosI = Math.cos(I), sinI = Math.sin(I);
  const xh = (cosW * cosN - sinW * sinN * cosI) * xp + (-sinW * cosN - cosW * sinN * cosI) * yp;
  const yh = (cosW * sinN + sinW * cosN * cosI) * xp + (-sinW * sinN + cosW * cosN * cosI) * yp;
  const zh = (sinW * sinI) * xp + (cosW * sinI) * yp;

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
  const ecosI = Math.cos(eI), esinI = Math.sin(eI);
  const ex = (ecosW * ecosN - esinW * esinN * ecosI) * exp + (-esinW * ecosN - ecosW * esinN * ecosI) * eyp;
  const ey = (ecosW * esinN + esinW * ecosN * ecosI) * exp + (-esinW * esinN + ecosW * ecosN * ecosI) * eyp;
  const ez = (esinW * esinI) * exp + (ecosW * esinI) * eyp;

  // 地心坐标
  const dx = xh - ex, dy = yh - ey, dz = zh - ez;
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

// Placidus 宫位计算（数值迭代法，对齐瑞士星历表）
function calcPlacidusHouses(RAMC, lat, eps) {
  const asc = calcASC(RAMC, lat, eps);
  const mc = calcMC(RAMC, eps);
  const ic = norm360(mc + 180);
  const houses = new Array(12);

  // 用二分法在指定区间内求解 Placidus 方程 targetRA(H) = alpha(lambda)
  function solveCusp(lo, hi, targetFn) {
    // 处理区间跨越 0° 的情况
    let offset = 0;
    if (hi < lo) { hi += 360; offset = 360; }
    function F(lam) {
      const eq = eclipticToEquatorial(norm360(lam), eps);
      const H = semiDiurnalArc(eq.dec, lat);
      const target = targetFn(H);
      let diff = ((eq.ra - target + 180) % 360) - 180;
      return diff;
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
    return norm360((a + b) / 2 - offset);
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
      const diff = Math.abs(planetLons[keys[i]] - planetLons[keys[j]]);
      const angle = diff > 180 ? 360 - diff : diff;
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

// ============================================================
// SVG 星盘渲染
// ============================================================
function renderChart(planetLons, houses, ascLon, planetHouses, hideHouses) {
  const W = 700, cx = W/2, cy = W/2;
  const rOuter = 318, rSign = 286, rInner = 248, rPlanet = 210, rAspect = 166;
  function ecl2xy(lon, r) {
    const rad = (lon - ascLon + 180) * DEG;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  }
  function arcSector(startLon, endLon, r1, r2) {
    const p1 = ecl2xy(startLon, r1), p2 = ecl2xy(startLon, r2), p3 = ecl2xy(endLon, r2), p4 = ecl2xy(endLon, r1);
    return `M${p1.x},${p1.y} A${r1},${r1} 0 0,0 ${p4.x},${p4.y} L${p3.x},${p3.y} A${r2},${r2} 0 0,1 ${p2.x},${p2.y} Z`;
  }

  let svg = `<div class="chart-shell"><svg class="chart-svg" viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 30px rgba(212,175,55,0.15))">`;
  svg += `<defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#1b123f"/><stop offset="70%" stop-color="#101434"/><stop offset="100%" stop-color="#090d25"/></radialGradient>
    <filter id="etch"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale=".45"/></filter>
  </defs>`;

  svg += `<rect x="18" y="18" width="${W-36}" height="${W-36}" rx="10" fill="rgba(10,14,39,.18)" stroke="rgba(212,175,55,.25)"/>`;
  svg += `<rect x="34" y="34" width="${W-68}" height="${W-68}" rx="6" fill="none" stroke="rgba(180,111,43,.28)"/>`;
  for (const [x,y,s] of [[42,42,1],[658,42,-1],[42,658,1],[658,658,-1]]) {
    svg += `<path d="M${x},${y} c${28*s},0 ${38*s},10 ${44*s},26 c-16,-6 -26,-16 -26,-44" fill="none" stroke="rgba(212,175,55,.36)" stroke-width="1" filter="url(#etch)"/>`;
  }

  svg += `<circle cx="${cx}" cy="${cy}" r="${rOuter+8}" fill="url(#bgGrad)" stroke="rgba(212,175,55,.34)" stroke-width="1.4"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="none" stroke="rgba(212,175,55,.48)" stroke-width="1"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${rInner}" fill="none" stroke="rgba(212,175,55,.4)" stroke-width="1"/>`;

  const elementColors = {fire:'rgba(231,76,60,.08)',earth:'rgba(46,204,113,.08)',air:'rgba(241,196,15,.08)',water:'rgba(52,152,219,.08)'};
  const elementText = {fire:'#ff7770',earth:'#59d884',air:'#ffd95a',water:'#7ac8ff'};
  for (let i = 0; i < 12; i++) {
    svg += `<path d="${arcSector(i*30, i*30+30, rOuter, rInner)}" fill="${elementColors[SIGNS[i].element]}"/>`;
    const p1 = ecl2xy(i*30, rOuter), p2 = ecl2xy(i*30, rInner);
    svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(212,175,55,.32)" stroke-width=".6"/>`;
    const pos = ecl2xy(i*30 + 15, rSign);
    svg += `<g class="sign-node"><title>${SIGNS[i].name} 0°-30°</title><text x="${pos.x}" y="${pos.y-8}" text-anchor="middle" dominant-baseline="central" fill="${elementText[SIGNS[i].element]}" font-size="25" font-weight="700">${SIGNS[i].symbol}</text><text x="${pos.x}" y="${pos.y+17}" text-anchor="middle" fill="rgba(255,255,255,.9)" font-size="12" font-weight="600">${SIGN_SHORT[i]}</text></g>`;
  }

  for (let deg = 0; deg < 360; deg += 5) {
    const len = deg % 30 === 0 ? 12 : deg % 10 === 0 ? 7 : 4;
    const p1 = ecl2xy(deg, rOuter), p2 = ecl2xy(deg, rOuter - len);
    svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(212,175,55,.25)" stroke-width=".55"/>`;
  }

  if (!hideHouses) {
  for (let i = 0; i < 12; i++) {
    const lon = houses[i], p1 = ecl2xy(lon, rInner);
    const isAngle = (i === 0 || i === 3 || i === 6 || i === 9);
    const ratio = 36 / Math.hypot(p1.x - cx, p1.y - cy);
    svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${cx + (p1.x-cx)*ratio}" y2="${cy + (p1.y-cy)*ratio}" stroke="${isAngle ? 'rgba(240,208,96,.82)' : 'rgba(212,175,55,.22)'}" stroke-width="${isAngle ? 1.8 : .8}"/>`;
  }

  for (let i = 0; i < 12; i++) {
    const next = houses[(i+1)%12];
    const span = next > houses[i] ? next - houses[i] : 360 - houses[i] + next;
    const pos = ecl2xy(norm360(houses[i] + span / 2), rInner * .55);
    svg += `<text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central" fill="rgba(255,255,255,.72)" font-size="20" font-weight="700">${i+1}</text>`;
  }

  const axisData = [
    ['ASC','上升',ascLon,rOuter+16],['DSC','下降',norm360(ascLon+180),rOuter+16],
    ['MC','天顶',houses[9],rOuter+16],['IC','天底',norm360(houses[9]+180),rOuter+16]
  ];
  for (const [abbr,label,lon,r] of axisData) {
    const p = ecl2xy(lon, r);
    svg += `<g><title>${label} ${formatDegree(lon)}</title><circle cx="${p.x}" cy="${p.y}" r="15" fill="rgba(10,14,39,.94)" stroke="#e7c879" stroke-width="1.2"/><text x="${p.x}" y="${p.y-2}" text-anchor="middle" fill="#f6d889" font-size="11" font-weight="800">${abbr}</text><text x="${p.x}" y="${p.y+14}" text-anchor="middle" fill="rgba(255,255,255,.95)" font-size="9" font-weight="600">${label}</text></g>`;
  }
  }

  const planetKeys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  for (let i = 0; i < planetKeys.length; i++) {
    for (let j = i + 1; j < planetKeys.length; j++) {
      const a = planetKeys[i], b = planetKeys[j];
      const diff = Math.abs(planetLons[a] - planetLons[b]);
      const angle = diff > 180 ? 360 - diff : diff;
      for (const asp of ASPECTS) {
        const orb = Math.abs(angle - asp.angle);
        if (orb <= asp.orb) {
          const p1 = ecl2xy(planetLons[a], rAspect), p2 = ecl2xy(planetLons[b], rAspect);
          const opacity = Math.max(.22, 1 - orb / asp.orb);
          svg += `<line class="aspect-line aspect-${asp.cls}" data-p1="${a}" data-p2="${b}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--${asp.cls})" stroke-width="1.2" opacity="${opacity}" stroke-dasharray="${asp.angle===90?'4,3':asp.angle===180?'7,4':'none'}"/>`;
          svg += `<line class="aspect-hit" data-p1="${a}" data-p2="${b}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="rgba(0,0,0,0)" stroke-width="16" pointer-events="stroke"/>`;
          break;
        }
      }
    }
  }

  const positions = planetKeys.map((k,i) => ({key:k, lon:planetLons[k], base:planetLons[k], idx:i})).sort((a,b) => a.lon-b.lon);
  // 智能避让：最小角距 14°（约 51px，大于符号直径 42px），并处理首尾环绕
  const MIN_SEP = 14;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 1; i < positions.length; i++) if (positions[i].lon - positions[i-1].lon < MIN_SEP) positions[i].lon = positions[i-1].lon + MIN_SEP;
    const span = positions[positions.length-1].lon - positions[0].lon;
    if (span <= 360 - MIN_SEP) break;
    // 极端聚集时整体压缩回有效范围
    const excess = span - (360 - MIN_SEP);
    positions.forEach((p, i) => p.lon -= excess * (i / (positions.length - 1)));
  }
  for (const p of positions) {
    const pos = ecl2xy(p.lon % 360, rPlanet);
    const truePos = ecl2xy(p.base, rInner - 6);
    const pDef = PLANETS[p.idx], signInfo = getSign(planetLons[p.key]);
    const color = elementText[signInfo.sign.element];
    const tip = `${pDef.name} · ${formatDegree(planetLons[p.key])} · 第${planetHouses[p.key]}宫`;
    svg += `<line x1="${truePos.x}" y1="${truePos.y}" x2="${pos.x}" y2="${pos.y}" stroke="rgba(255,255,255,.13)" stroke-width=".6"/>`;
    svg += `<g class="planet-node" data-planet="${p.key}" data-tooltip="${escapeAttr(tip)}"><title>${tip}</title><circle cx="${pos.x}" cy="${pos.y}" r="21" fill="rgba(8,10,24,.96)" stroke="rgba(231,200,121,.58)" stroke-width="1.1"/><text x="${pos.x}" y="${pos.y-4}" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="22" font-weight="800">${pDef.symbol}</text><text x="${pos.x}" y="${pos.y+18}" text-anchor="middle" fill="rgba(255,255,255,.95)" font-size="11" font-weight="700">${PLANET_SHORT[p.key]}</text></g>`;
  }
  svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="rgba(212,175,55,.52)"/><circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="rgba(212,175,55,.1)"/><circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="rgba(212,175,55,.06)"/>`;
  svg += `</svg></div>`;
  svg += `<div class="aspect-legend"><span class="legend-item"><i class="legend-swatch" style="background:var(--conjunction)"></i>合相</span><span class="legend-item"><i class="legend-swatch" style="background:var(--sextile)"></i>六合</span><span class="legend-item"><i class="legend-swatch" style="background:var(--square)"></i>刑相</span><span class="legend-item"><i class="legend-swatch" style="background:var(--trine)"></i>三合</span><span class="legend-item"><i class="legend-swatch" style="background:var(--opposition)"></i>对冲</span></div>`;
  return svg;
}

function initChartInteractions() {
  const svg = document.querySelector('.chart-svg');
  const tooltip = document.getElementById('chart-tooltip');
  if (!svg || !tooltip) return;
  const isTouch = window.matchMedia('(hover: none)').matches;
  let tooltipTimer = null;

  svg.querySelectorAll('.planet-node').forEach(node => {
    const key = node.dataset.planet;
    node.addEventListener('mousemove', e => {
      tooltip.innerHTML = node.dataset.tooltip;
      tooltip.style.left = `${e.clientX + 14}px`;
      tooltip.style.top = `${e.clientY + 14}px`;
      tooltip.classList.add('show');
    });
    node.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
    // 星盘 ↔ 表格 双向联动
    node.addEventListener('mouseenter', () => {
      const row = document.querySelector(`[data-planet-row="${key}"]`);
      if (row) row.classList.add('row-glow');
    });
    node.addEventListener('mouseleave', () => {
      const row = document.querySelector(`[data-planet-row="${key}"]`);
      if (row) row.classList.remove('row-glow');
    });
    node.addEventListener('click', e => {
      const selected = node.classList.contains('selected') ? null : key;
      svg.classList.toggle('has-selection', !!selected);
      svg.querySelectorAll('.planet-node').forEach(n => n.classList.toggle('selected', n.dataset.planet === selected));
      svg.querySelectorAll('.aspect-line').forEach(line => line.classList.toggle('linked', !!selected && (line.dataset.p1 === selected || line.dataset.p2 === selected)));
      // 移动端：单击显示 tooltip，2 秒后自动消失
      if (isTouch && selected) {
        tooltip.innerHTML = node.dataset.tooltip;
        tooltip.style.left = `${Math.min(e.clientX + 10, window.innerWidth - 240)}px`;
        tooltip.style.top = `${e.clientY - 60}px`;
        tooltip.classList.add('show');
        clearTimeout(tooltipTimer);
        tooltipTimer = setTimeout(() => tooltip.classList.remove('show'), 2000);
      }
      // 点击行星 → 滚动到对应解读
      if (selected) scrollToPlanetReading(key);
    });
  });

  // 相位线点击 → 详情浮层（含透明加宽热区）
  svg.querySelectorAll('.aspect-line, .aspect-hit').forEach(line => {
    line.addEventListener('click', e => {
      e.stopPropagation();
      showAspectPopover(line.dataset.p1, line.dataset.p2, e.clientX, e.clientY);
    });
  });
}

// 点击行星 → 滚动到解读区对应段落并高亮
function scrollToPlanetReading(key) {
  switchResultView('insights');
  switchInsightView('reading');
  switchReadingMode('planets');
  setTimeout(() => {
    const target = document.querySelector(`[data-planet-reading="${key}"]`);
    if (!target) return;
    const card = target.closest('.interp-card');
    if (card && !card.classList.contains('open')) card.classList.add('open');
    setTimeout(() => {
      target.scrollIntoView({behavior:'smooth', block:'center'});
      document.querySelectorAll('.reading-highlight').forEach(el => el.classList.remove('reading-highlight'));
      target.classList.add('reading-highlight');
      setTimeout(() => target.classList.remove('reading-highlight'), 3200);
    }, 160);
  }, 80);
}

// 行星表格行联动
function initTableInteractions() {
  document.querySelectorAll('[data-planet-row]').forEach(row => {
    const key = row.dataset.planetRow;
    row.addEventListener('mouseenter', () => {
      const node = document.querySelector(`.planet-node[data-planet="${key}"]`);
      if (node) node.classList.add('glow');
    });
    row.addEventListener('mouseleave', () => {
      const node = document.querySelector(`.planet-node[data-planet="${key}"]`);
      if (node) node.classList.remove('glow');
    });
    row.addEventListener('click', () => scrollToPlanetReading(key));
  });
  // 相位条目点击 → 详情浮层
  document.querySelectorAll('.aspect-item[data-p1]').forEach(item => {
    item.addEventListener('click', e => {
      showAspectPopover(item.dataset.p1, item.dataset.p2, e.clientX, e.clientY);
    });
  });
}

// 相位详情浮层
const PLANET_NAMES_CN = {sun:'太阳',moon:'月亮',mercury:'水星',venus:'金星',mars:'火星',jupiter:'木星',saturn:'土星',uranus:'天王星',neptune:'海王星',pluto:'冥王星'};
const PLANET_SYMBOLS = {sun:'☉',moon:'☽',mercury:'☿',venus:'♀',mars:'♂',jupiter:'♃',saturn:'♄',uranus:'♅',neptune:'♆',pluto:'♇'};
function showAspectPopover(p1, p2, x, y) {
  const pop = document.getElementById('aspect-popover');
  if (!pop) return;
  const asp = (lastChartData && lastChartData.aspects || []).find(a =>
    (a.planet1 === p1 && a.planet2 === p2) || (a.planet1 === p2 && a.planet2 === p1));
  if (!asp) return;
  pop.innerHTML = `<button class="ap-close" type="button" onclick="hideAspectPopover()" aria-label="关闭">×</button>
    <div class="ap-head">${PLANET_SYMBOLS[p1]} ${PLANET_NAMES_CN[p1]} <span class="aspect-${asp.type.cls}">${asp.type.symbol}</span> ${PLANET_SYMBOLS[p2]} ${PLANET_NAMES_CN[p2]}</div>
    <div class="ap-meta">${asp.type.name} · 容许度 ${asp.orb}°</div>
    <div>${getAspectInterp(p1, p2, asp.type.name)}</div>`;
  pop.classList.add('show');
  const rect = pop.getBoundingClientRect();
  pop.style.left = `${Math.min(Math.max(12, x - 60), window.innerWidth - rect.width - 12)}px`;
  pop.style.top = `${Math.min(Math.max(12, y + 16), window.innerHeight - rect.height - 12)}px`;
}
function hideAspectPopover() {
  const pop = document.getElementById('aspect-popover');
  if (pop) pop.classList.remove('show');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.aspect-popover') && !e.target.closest('.aspect-line') && !e.target.closest('.aspect-hit') && !e.target.closest('.aspect-item')) hideAspectPopover();
});

// ============================================================
// 占星解读数据库
// ============================================================
const PLANET_IN_SIGN = {
  sun: {
    aries: "太阳在白羊座赋予你充沛的行动力和开拓精神。你天生具有领袖气质，喜欢率先行动而非等待。你勇敢、直接、充满热情，面对挑战时毫不退缩。白羊太阳的人通常拥有强烈的自我意识和竞争精神，你渴望在生活中开辟属于自己的道路。需要注意的是，有时可能过于急躁或冲动，学会耐心等待会让你的决策更加明智。",
    taurus: "太阳在金牛座赋予你稳重踏实的特质和对美好事物的鉴赏力。你重视安全感，做事有条不紊，追求物质与精神的双重富足。金牛太阳的人通常具有出色的耐力和毅力，一旦确定目标便会坚定不移地前行。你欣赏艺术、美食和自然之美，懂得享受生活的品质。需要注意的是，有时可能过于固执或抗拒变化，保持灵活性会让你更好地适应环境。",
    gemini: "太阳在双子座赋予你敏锐的思维和强烈的好奇心。你善于沟通交流，兴趣广泛，思维灵活多变。双子太阳的人通常是出色的表达者和信息传递者，能够在不同领域间自由切换。你热爱学习新事物，社交能力强，总能用幽默和智慧吸引他人。需要注意的是，注意力可能容易分散，学会专注和深入钻研会让你收获更多。",
    cancer: "太阳在巨蟹座赋予你丰富的情感和强烈的家庭意识。你温柔体贴，直觉敏锐，善于照顾他人。巨蟹太阳的人通常具有很强的保护欲和归属感，家庭和亲密关系对你来说至关重要。你拥有出色的情感记忆和同理心，能够深刻理解他人的感受。需要注意的是，情绪波动可能较大，学会在关怀他人和保护自己之间找到平衡。",
    leo: "太阳在狮子座赋予你强大的创造力和天生的王者气质。你热情大方，慷慨豪爽，渴望被认可和赞赏。狮子太阳的人通常具有出色的表现力和领导才能，能够激励和带动周围的人。你热爱生活，追求戏剧性和精彩的人生体验。需要注意的是，有时可能过于自我中心或需要过多关注，学会真诚倾听他人会让你的人际关系更加和谐。",
    virgo: "太阳在处女座赋予你精细的分析力和追求完美的精神。你注重细节，做事严谨，具有出色的观察和判断能力。处女太阳的人通常勤奋务实，善于发现问题并找到高效的解决方案。你对自己和他人都有较高的标准，追求卓越是你的内在驱动力。需要注意的是，有时可能过于挑剔或过度担忧，学会接受不完美会让你更加从容。",
    libra: "太阳在天秤座赋予你优雅的品味和追求和谐的天性。你善于社交，重视公正与平衡，具有出色的审美能力。天秤太阳的人通常是出色的外交家和调解人，能够在不同立场间找到共识。你渴望美好的关系和优雅的环境，追求生活中的艺术和美感。需要注意的是，有时可能犹豫不决或过于在意他人看法，学会坚定自己的立场很重要。",
    scorpio: "太阳在天蝎座赋予你深邃的洞察力和强大的意志力。你情感强烈而深沉，对事物有穿透性的理解。天蝎太阳的人通常具有强大的内在力量和再生能力，面对困难时展现出惊人的韧性。你对真相和深层意义有着不懈的追求，善于探索隐藏的事物本质。需要注意的是，有时可能过于执念或控制欲较强，学会放下和信任会让你更加自由。",
    sagittarius: "太阳在射手座赋予你乐观开朗的性格和对自由的渴望。你热爱冒险和探索，追求知识和真理。射手太阳的人通常具有广阔的视野和哲学性的思维，对不同文化和思想充满好奇。你天性乐观，能够感染和鼓舞周围的人。需要注意的是，有时可能过于理想化或缺乏耐心，学会脚踏实地会让你的理想更容易实现。",
    capricorn: "太阳在摩羯座赋予你强烈的责任感和坚定的意志力。你务实而有远见，善于制定长远计划并一步步实现目标。摩羯太阳的人通常成熟稳重，具有出色的组织和管理能力。你重视成就和社会地位，愿意为之付出持续的努力。需要注意的是，有时可能过于严肃或压抑情感，学会放松和表达感受会让生活更加丰富。",
    aquarius: "太阳在水瓶座赋予你独特的思维方式和对人道主义的关注。你富有创新精神，追求独立和自由，不受传统束缚。水瓶太阳的人通常具有前瞻性的视野和改善社会的理想，关注集体利益和人类进步。你思维独特，善于提出革命性的想法。需要注意的是，有时可能过于理性而忽视情感，学会与他人建立更深层的情感连接很重要。",
    pisces: "太阳在双鱼座赋予你丰富的想象力和强烈的同理心。你敏感而富有艺术气质，能够感受他人的情感。双鱼太阳的人通常具有出色的直觉和创造力，在艺术和灵性领域有天赋。你包容而慈悲，愿意帮助和理解他人。需要注意的是，有时可能过于理想化或容易受外界影响，学会设立边界和保持清醒会让你更好地发挥天赋。"
  },
  moon: {
    aries: "月亮在白羊座表示你的情感反应快速而直接。你需要情感上的独立和自主权，在亲密关系中倾向于主动出击。你的情绪来得快去得也快，不喜欢积压负面情感。内在需求是行动和冒险，安静和无聊会让你焦躁不安。",
    taurus: "月亮在金牛座表示你需要情感上的安全感和稳定。你通过物质舒适和感官享受来获得情感满足。你的情绪通常稳定而持久，一旦受到伤害则需要很长时间来恢复。内在需求是安全、舒适和可预测的生活节奏。",
    gemini: "月亮在双子座表示你通过交流和思考来处理情感。你需要智力上的刺激和多样化的体验来满足内在需求。你的情绪变化较快，善于用语言表达感受。内在需求是信息的流动和心灵的自由。",
    cancer: "月亮在巨蟹座是其入庙位置，情感丰富而深沉。你与家庭和母亲有着深厚的情感连接，内在需求是归属感和被照顾的安全感。你的直觉敏锐，善于关怀他人，但也需要学会照顾自己的情感需求。",
    leo: "月亮在狮子座表示你需要被关注、被欣赏和被爱。你的情感表达热情而戏剧化，渴望成为重要的人。内在需求是创造性的自我表达和真诚的赞美。你在情感关系中慷慨而忠诚。",
    virgo: "月亮在处女座表示你通过分析和整理来处理情感。你关注细节，对自己和他人有较高的标准。内在需求是秩序、有用感和持续改进。你可能通过服务他人来获得情感满足，需要学会接受不完美的自己和他人。",
    libra: "月亮在天秤座表示你需要和谐的关系和美好的环境来满足情感需求。你天生具有协调和平衡的能力，在关系中追求公平和美感。内在需求是伴侣关系和社交连接，独处时可能感到不安。",
    scorpio: "月亮在天蝎座表示你的情感深沉而强烈。你需要深刻而有意义的情感连接，表面的关系无法满足你。内在需求是掌控感和情感的真实。你具有强大的情感再生能力，但也需要学会信任和放手。",
    sagittarius: "月亮在射手座表示你需要自由、冒险和意义感来满足情感需求。你天性乐观，倾向于从宏观角度看待情感问题。内在需求是探索、学习和精神成长。你可能害怕被困在过于沉重的情感氛围中。",
    capricorn: "月亮在摩羯座表示你以成熟和负责的态度对待情感。你内在需求是成就感和对生活的掌控。你可能不太善于表达脆弱的情感，倾向于将情感转化为实际行动。需要学会在坚强与柔软之间找到平衡。",
    aquarius: "月亮在水瓶座表示你需要智力上的自由和独特性来满足情感需求。你的情感表达方式独特而理性，倾向于从客观角度看待感受。内在需求是独立、创新和对社会的贡献。你可能不太擅长处理过于情绪化的场景。",
    pisces: "月亮在双鱼座是其旺势位置，你的情感敏感而丰富。你具有强大的共情能力和艺术感知力，内在需求是超越日常的精神体验和无条件的情感连接。你需要学会在同情他人和保护自己之间设立健康的边界。"
  },
  mercury: {
    aries: "水星在白羊座赋予你敏捷而果断的思维方式。你说话直接有力，喜欢快速切入要点。思维特点是先行动后思考，适合需要快速决策的场景。沟通风格热情而有冲劲，但需要注意不要过于急躁或忽视他人的意见。",
    taurus: "水星在金牛座赋予你稳健而实际的思维方式。你深思熟虑后才开口，但说出的话通常很有分量。思维特点是注重实用性和可行性，善于处理具体的事务。沟通风格沉稳可靠，但可能需要更多时间来接受新观念。",
    gemini: "水星在双子座是其入庙位置，思维敏捷灵活。你具有出色的语言天赋和沟通能力，能够快速处理大量信息。好奇心驱使你不断学习，表达能力出色。沟通风格活泼多变，需要培养深度思考以避免流于表面。",
    cancer: "水星在巨蟹座赋予你感性而直觉的思维方式。你的思维受情感影响较深，善于理解和记忆与情感相关的信息。沟通风格温和体贴，善于倾听和安慰他人。需要注意不要让情绪过多影响理性判断。",
    leo: "水星在狮子座赋予你自信而有表现力的思维方式。你善于用戏剧化的方式表达观点，具有天生的演讲才能。思维特点是宏大而有创造性，喜欢成为讨论的焦点。沟通风格热情慷慨，需要学会更多倾听。",
    virgo: "水星在处女座是其入庙位置，思维精确而有分析力。你具有出色的逻辑能力和对细节的敏锐观察力。沟通风格清晰有条理，善于找出问题和提出解决方案。需要避免过度挑剔和过度分析。",
    libra: "水星在天秤座赋予你优雅而平衡的思维方式。你善于从多个角度分析问题，追求公正客观的结论。沟通风格得体有礼，善于调解和说服。你擅长建立共识，但可能在做决定时犹豫不决。",
    scorpio: "水星在天蝎座赋予你深刻而有洞察力的思维方式。你善于透过表象看到本质，对秘密和深层真相充满好奇。沟通风格深沉有力，言语中带有强烈的感染力。需要注意不要过于多疑或执着。",
    sagittarius: "水星在射手座赋予你开阔而哲学性的思维方式。你善于从宏观角度看待问题，对不同领域的知识充满热情。沟通风格乐观幽默，善于启发他人。需要注意细节和精确性。",
    capricorn: "水星在摩羯座赋予你务实而有策略的思维方式。你思维严谨，注重实际效果和长期规划。沟通风格简明扼要，善于制定和执行计划。你的想法通常经过深思熟虑，具有很高的实用价值。",
    aquarius: "水星在水瓶座赋予你创新和前瞻性的思维方式。你善于提出独创性的想法，对科技和社会进步充满兴趣。沟通风格独特而有见地，不受传统观念束缚。你擅长系统思维和抽象推理。",
    pisces: "水星在双鱼座赋予你直觉性和想象力的思维方式。你的思维如同流水般灵动，善于感知和理解非语言的讯息。沟通风格富有诗意和同情心，在艺术和灵性领域有天赋。需要注意保持逻辑清晰度。"
  },
  venus: {
    aries: "金星在白羊座的爱情热烈而直接。你追求主动出击的恋爱体验，喜欢有征服感和新鲜感的关系。你在感情中勇敢真诚，但需要注意不要过于急躁或只顾自己的感受。理想的伴侣是有活力且独立自主的人。",
    taurus: "金星在金牛座是其入庙位置，你对爱情忠诚而深沉。你重视感官享受和物质安全感，在感情中追求稳定和持久。你用温柔和体贴表达爱意，善于营造浪漫氛围。理想的伴侣是可靠且有品位的人。",
    gemini: "金星在双子座的爱情轻松而多元。你被聪明有趣的灵魂吸引，在关系中重视智力交流和语言互动。你的爱情表达方式灵活多变，善于用幽默和机智增进感情。理想的伴侣是能和你聊得来的人。",
    cancer: "金星在巨蟹座的爱情温柔而深沉。你在感情中渴望安全感和归属感，重视家庭和情感连接。你表达爱的方式是通过关怀、照顾和营造温馨的家庭氛围。理想的伴侣是温暖、体贴且有家庭观念的人。",
    leo: "金星在狮子座的爱情热烈而浪漫。你渴望被崇拜和宠爱，在关系中喜欢戏剧性和华丽的体验。你表达爱的方式慷慨而大方，善于制造惊喜和浪漫时刻。理想的伴侣是有魅力且懂得欣赏你的人。",
    virgo: "金星在处女座的爱情细致而实际。你通过关心细节和提供实际帮助来表达爱意。你在感情中追求完美，对伴侣有较高的标准。理想的伴侣是勤奋、干净且有责任心的人。需要学会接受不完美的爱情。",
    libra: "金星在天秤座是其入庙位置，你对爱情有着美好的向往。你追求和谐优雅的伴侣关系，重视公平和美感。你善于社交，在关系中展现出色的外交能力。理想的伴侣是有品位、温文尔雅的人。",
    scorpio: "金星在天蝎座的爱情深沉而强烈。你追求灵魂层面的深度连接，不满足于表面的关系。你在感情中全情投入，忠诚而有占有欲。理想的伴侣是能与你建立深刻信任的人。需要学会在亲密中保持适当的个人空间。",
    sagittarius: "金星在射手座的爱情自由而冒险。你渴望与伴侣一起探索世界，追求精神层面的共鸣。你在感情中乐观开朗，不喜欢被束缚。理想的伴侣是有共同理想且尊重自由的冒险伙伴。",
    capricorn: "金星在摩羯座的爱情稳重而长久。你重视关系中的责任承诺和现实基础，不追求短暂的浪漫。你在感情中成熟可靠，善于为未来做规划。理想的伴侣是有事业心且值得信赖的人。",
    aquarius: "金星在水瓶座的爱情独特而自由。你追求精神共鸣和独立空间，不被传统的爱情模式束缚。你在关系中重视平等和友谊，表达爱的方式独特而有创意。理想的伴侣是思想开放且有独立见解的人。",
    pisces: "金星在双鱼座是其旺势位置，你的爱情浪漫而理想化。你渴望灵魂层面的连接和无条件的爱，在感情中展现极大的包容和慈悲。你善于用艺术和诗意表达爱意。理想的伴侣是温柔、有艺术气质且能理解你内心世界的人。"
  },
  mars: {
    aries: "火星在白羊座是其入庙位置，行动力强大而直接。你充满勇气和开拓精神，面对挑战时果断而积极。你的精力充沛，适合从事需要竞争和冒险的活动。需要注意控制冲动和攻击性，将能量导向建设性的方向。",
    taurus: "火星在金牛座的行动力稳健而持久。你不急不躁，但一旦开始便坚定不移。你的精力适合投入到需要耐力的长期项目中。在追求目标时务实而有计划，但需要注意避免过于固执或抗拒变化。",
    gemini: "火星在双子座的行动力灵活而多变。你善于同时处理多项任务，用智力和口才达成目标。你的精力分散在多个方向，适合需要沟通和信息处理的工作。需要注意避免虎头蛇尾或精力过于分散。",
    cancer: "火星在巨蟹座的行动力受情感驱动。你为了保护所爱的人会展现出强大的力量和勇气。你的精力适合投入到家庭和与情感相关的领域。需要注意情绪波动对行动力的影响。",
    leo: "火星在狮子座的行动力充满戏剧性和创造力。你渴望成为舞台的中心，在追求目标时充满热情和自信。你的精力适合投入到创造性活动和领导角色中。需要注意不要过于自我中心或追求虚荣。",
    virgo: "火星在处女座的行动力精确而高效。你善于制定详细计划并严格执行，在需要精确和细致的领域表现出色。你的精力适合投入到需要分析和技术的工作。需要注意避免过度完美主义导致的效率下降。",
    libra: "火星在天秤座的行动力通过合作和外交来实现。你善于通过协商和建立联盟来达成目标，不喜欢冲突和对抗。你的精力适合投入到需要人际关系和审美的领域。需要学会在必要时果断表达立场。",
    scorpio: "火星在天蝎座是其入庙位置，行动力深沉而强大。你拥有惊人的意志力和持久力，面对困难时绝不退缩。你的精力适合投入到需要深度投入和策略性思考的领域。需要注意控制控制欲和报复心理。",
    sagittarius: "火星在射手座的行动力充满冒险精神和乐观态度。你追求宏大的目标和远方的理想，精力适合投入到旅行、教育和哲学探索中。你的行动方式大胆而慷慨，需要注意不要过于鲁莽或不切实际。",
    capricorn: "火星在摩羯座是其旺势位置，行动力强大而有策略。你善于制定长远计划并坚持不懈地执行，在事业和组织管理方面表现出色。你的精力适合投入到需要纪律和结构的工作。需要注意不要过度工作或忽视情感需求。",
    aquarius: "火星在水瓶座的行动力独特而有创新性。你善于用非传统的方法解决问题，精力适合投入到科技、社会改革和创新领域。你的行动方式独立而不拘一格，需要注意不要过于叛逆或忽视团队合作。",
    pisces: "火星在双鱼座的行动力柔和而直觉化。你的行动往往受直觉和灵感引导，适合从事艺术、灵性和帮助他人的工作。你的精力流动如水，需要学会集中精力和设定明确的目标。"
  },
  jupiter: {
    aries: "木星在白羊座扩展你的勇气和行动力。你在开拓新领域时有好运，适合创业和领导角色。你的乐观和自信能够激励他人，在竞争环境中表现出色。成长课题是学会谦逊和团队合作。",
    taurus: "木星在金牛座扩展你的物质丰盛和感官享受。你在金融、投资和艺术领域有好运，善于积累财富和资源。你对生活品质的追求会带来丰厚的回报。成长课题是避免过度物质主义。",
    gemini: "木星在双子座扩展你的知识和沟通能力。你在学习、写作和教育领域有好运，善于在不同领域间建立联系。广泛的社交网络是你的财富来源。成长课题是深度与广度的平衡。",
    cancer: "木星在巨蟹座是其旺势位置，扩展你的家庭和情感的丰盛。你在房地产、餐饮和关怀行业有好运，家庭通常是你幸运的来源。你的直觉和保护欲会带来回报。成长课题是避免过度情感依赖。",
    leo: "木星在狮子座扩展你的创造力和表现力。你在娱乐、艺术和领导领域有好运，善于吸引关注和机遇。你的慷慨和热情会为你带来广泛的支持。成长课题是避免过度自大。",
    virgo: "木星在处女座扩展你的分析能力和服务精神。你在医疗、研究和技术领域有好运，善于通过精确和专业能力获得成就。你注重细节的态度会带来持续的进步。成长课题是避免过度挑剔。",
    libra: "木星在天秤座扩展你的社交和外交能力。你在法律、外交和艺术领域有好运，善于通过合作和关系获得成功。你的公正和优雅会赢得他人的信任。成长课题是学会独立决策。",
    scorpio: "木星在天蝎座扩展你的深度和转化能力。你在研究、心理学和投资领域有好运，善于发现隐藏的机遇。你的洞察力和意志力会帮助你在困难中崛起。成长课题是避免过度执念。",
    sagittarius: "木星在射手座是其入庙位置，扩展你的视野和精神追求。你在教育、出版和国际事务领域有好运，天生的乐观和智慧会吸引机遇。你的人生哲学是你最大的财富。成长课题是避免过度理想化。",
    capricorn: "木星在摩羯座是其落陷位置，但扩展你的纪律和结构能力。你在管理、政治和建筑领域有潜力，通过系统性的努力获得成就。你的务实态度是成功的基础。成长课题是学会放松和信任过程。",
    aquarius: "木星在水瓶座扩展你的创新和社会意识。你在科技、社会改革和人道主义领域有好运，善于提出前瞻性的解决方案。你的独特视角会带来突破。成长课题是避免过于脱离现实。",
    pisces: "木星在双鱼座是其入庙位置，扩展你的灵性和同情心。你在艺术、慈善和灵性领域有好运，强大的直觉和慈悲心会引导你。你与宇宙的连接是你的力量来源。成长课题是保持脚踏实地的同时追求精神成长。"
  },
  saturn: {
    aries: "土星在白羊座的课题是学会自律地运用你的能量。你需要在勇敢和鲁莽之间找到平衡，通过纪律化的行动实现目标。早年可能经历自信方面的挑战，但这些磨练会让你成为真正有实力的领导者。",
    taurus: "土星在金牛座的课题是建立稳固的物质基础。你需要学会负责任地管理资源，在安全感和执着之间找到平衡。早年可能在财务方面经历限制，但这些经历会让你成为出色的理财者。",
    gemini: "土星在双子座的课题是深化你的思维和沟通。你需要在广泛涉猎和深入研究之间找到平衡，通过系统化的学习获得真知。早年可能在学习或表达方面遇到障碍，但这些挑战会让你成为更有力量的沟通者。",
    cancer: "土星在巨蟹座的课题是建立健康的情感边界。你需要在照顾他人和保护自己之间找到平衡，建立真正安全的内在基础。早年可能在家庭或情感方面经历挑战，但这些经历会让你成为更有深度的关怀者。",
    leo: "土星在狮子座的课题是建立真正的自信。你需要在外在认可和内在价值之间找到平衡，通过真实的创造性表达实现自我。早年可能在自我表达方面感到受限，但这些经历会让你成为更有力量的创造者。",
    virgo: "土星在处女座的课题是接受不完美的智慧。你需要在追求卓越和自我接纳之间找到平衡，学会将分析能力用于建设而非批评。早年的完美主义倾向会逐渐转化为真正的专业能力。",
    libra: "土星在天秤座的课题是建立公正而真实的关系。你需要在依赖和独立之间找到平衡，学会在关系中承担责任。早年可能在关系方面经历考验，但这些经历会让你成为更有智慧的伴侣。",
    scorpio: "土星在天蝎座的课题是掌控你的内在力量。你需要在控制和信任之间找到平衡，学会面对深层的恐惧和欲望。早年可能经历信任危机，但这些经历会让你获得真正的内在力量和智慧。",
    sagittarius: "土星在射手座的课题是建立有深度的信仰和世界观。你需要在自由和责任之间找到平衡，通过系统性的学习获得真知。早年可能在信仰或教育方面经历挑战，但这些经历会让你成为更有深度的思想者。",
    capricorn: "土星在摩羯座是其入庙位置，你天生理解纪律和责任的价值。你在事业和社会地位方面有强烈的追求，通过持续的努力实现目标。早年的限制和考验会为你后来的成就奠定坚实基础。",
    aquarius: "土星在水瓶座是其入庙位置，你善于将创新愿景转化为现实。你在科技和社会改革方面有天赋，能够通过系统性的方法推动变革。你的责任感指向集体利益，是理想主义与务实的完美结合。",
    pisces: "土星在双鱼座的课题是为你的灵性和创造力建立结构。你需要在梦想和现实之间找到平衡，学会将直觉转化为实际成果。早年可能在边界感和方向感方面遇到挑战，但这些经历会让你成为更有智慧的灵性实践者。"
  },
  uranus: {
    aries: "天王星在白羊座（1927-1935）代表一代革命性的个人主义者。这一代人勇于打破传统，追求个人自由和创新。他们具有开创精神，是推动社会变革的先驱力量。",
    taurus: "天王星在金牛座（1935-1942）代表一代颠覆传统价值观的革新者。他们在金融、农业和艺术领域带来革命性变化，挑战传统的物质观念和审美标准。",
    gemini: "天王星在双子座（1942-1949）代表一代信息革命的先行者。他们在通讯、教育和媒体领域推动了革命性变化，善于利用新技术改变信息传播方式。",
    cancer: "天王星在巨蟹座（1949-1956）代表一代重新定义家庭和情感关系的人。他们挑战传统的家庭观念，推动社会对家庭和归属感的重新思考。",
    leo: "天王星在狮子座（1956-1962）代表一代创造性的叛逆者。他们在艺术、娱乐和个人表达领域带来革命，追求独特的自我实现方式。",
    virgo: "天王星在处女座（1962-1969）代表一代推动健康和工作方式变革的人。他们在医疗、环保和工作领域引入创新理念，挑战传统的健康和工作观念。",
    libra: "天王星在天秤座（1969-1975）代表一代重新定义关系和公正的人。他们在婚姻、法律和社会公平领域推动变革，挑战传统的关系模式。",
    scorpio: "天王星在天蝎座（1975-1981）代表一代深度心理变革的推动者。他们在心理学、性和灵性领域带来革命性的理解和实践。",
    sagittarius: "天王星在射手座（1981-1988）代表一代追求精神自由和全球视野的先驱。他们在教育、哲学和国际交流领域推动创新和变革。",
    capricorn: "天王星在摩羯座（1988-1996）代表一代重新定义成功和权力结构的人。他们在商业、政治和社会结构领域推动根本性变革，挑战传统的权威体系。",
    aquarius: "天王星在水瓶座（1996-2003）代表一代真正的数字原住民和社会革新者。他们在科技、人权和社会创新领域带来前所未有的变革。",
    pisces: "天王星在双鱼座（2003-2010）代表一代灵性和艺术创新的先驱。他们在灵性实践、艺术表达和同情心领域推动深层变革。"
  },
  neptune: {
    aries: "海王星在白羊座（1861-1875）代表一代将理想主义注入行动力的梦想家。他们追求精神层面的英雄主义，将信仰转化为行动。",
    taurus: "海王星在金牛座（1875-1888）代表一代追求物质世界灵性化的人。他们在艺术和美学领域有深刻的影响力，将精神追求融入物质创造。",
    gemini: "海王星在双子座（1888-1902）代表一代通过知识和沟通追求精神真理的人。他们在文学和哲学领域留下深刻的精神印记。",
    cancer: "海王星在巨蟹座（1902-1915）代表一代深度理想化家庭和情感的人。他们对归属感和情感连接有深切的灵性渴望。",
    leo: "海王星在狮子座（1915-1928）代表一代将创造力和灵性结合的人。他们在艺术、电影和精神表达领域留下了丰富的遗产。",
    virgo: "海王星在处女座（1928-1942）代表一代追求服务和完美主义的灵性实践者。他们在医疗、环保和社会服务领域体现了深刻的奉献精神。",
    libra: "海王星在天秤座（1942-1956）代表一代追求和平、和谐与美学理想的人。他们在艺术、音乐和和平运动领域有深远的影响。",
    scorpio: "海王星在天蝎座（1956-1970）代表一代探索灵魂深处和神秘主义的人。他们在心理学、灵性和变革领域推动了深层意识的觉醒。",
    sagittarius: "海王星在射手座（1970-1984）代表一代追求精神探索和全球灵性统一的人。他们在哲学、宗教和跨文化理解领域有深远影响。",
    capricorn: "海王星在摩羯座（1984-1998）代表一代在物质与精神之间寻求平衡的人。他们挑战传统的成功定义，追求更有意义的人生目标。",
    aquarius: "海王星在水瓶座（1998-2012）代表一代将科技与灵性结合的创新者。他们在数字艺术、虚拟社区和集体意识觉醒领域有独特贡献。",
    pisces: "海王星在双鱼座（2012-2025）代表一代天生的灵性觉醒者。他们在艺术、冥想和集体同情心领域带来深层的精神变革。"
  },
  pluto: {
    aries: "冥王星在白羊座（1823-1852）代表一代具有强大变革意志力的先驱。他们在社会和政治领域推动了深层的结构性变革。",
    taurus: "冥王星在金牛座（1852-1884）代表一代深度转化物质世界的人。他们在工业和金融领域推动了根本性的变革，重新定义了财富和资源的概念。",
    gemini: "冥王星在双子座（1884-1914）代表一代通过知识和沟通推动深层变革的人。他们在传媒、教育和思想领域带来了革命性的转变。",
    cancer: "冥王星在巨蟹座（1914-1939）代表一代深度转化家庭和情感结构的人。他们经历了家庭和社会的根本性动荡和重建。",
    leo: "冥王星在狮子座（1939-1957）代表一代在创造力和自我表达领域推动深层变革的人。他们在文化、娱乐和个人赋权领域带来了根本性转变。",
    virgo: "冥王星在处女座（1957-1972）代表一代深度转化健康和工作方式的人。他们在医疗、环保和劳动领域推动了系统性的变革。",
    libra: "冥王星在天秤座（1972-1984）代表一代深度转化关系和社会契约的人。他们在婚姻、法律和社会公正领域推动了根本性的变革。",
    scorpio: "冥王星在天蝎座（1984-1995）代表一代天生的转化者和深层疗愈者。他们在心理学、性和灵性领域推动了深层意识的觉醒。",
    sagittarius: "冥王星在射手座（1995-2008）代表一代在全球层面推动深层变革的人。他们在教育、哲学和国际关系领域带来了根本性的转变。",
    capricorn: "冥王星在摩羯座（2008-2024）代表一代深度重建社会结构和权力体系的人。他们在政治、经济和社会制度领域推动着根本性的转型。",
    aquarius: "冥王星在水瓶座（2024-2044）代表一代深度变革科技和社会结构的人。他们将在人工智能、人权和集体意识领域推动前所未有的转型。",
    pisces: "冥王星在双鱼座（2044-2068）将代表一代深度变革灵性和集体意识的人。他们将在艺术、灵性和人类意识进化领域带来根本性转变。"
  }
};

// 上升星座解读
const ASC_IN_SIGN = {
  aries: "上升白羊座的你给人第一印象充满活力与冲劲。你行动迅速、直率坦诚，不喜欢拐弯抹角。在人群中常显得积极主动，容易成为开路先锋。",
  taurus: "上升金牛座的你给人稳重可靠、温和务实的印象。你注重生活品质，举止优雅，不喜欢仓促改变。旁人常觉得你值得信赖。",
  gemini: "上升双子座的你显得机灵健谈、好奇心旺盛。你反应敏捷，善于交际，第一印象通常是聪明、风趣且多才多艺。",
  cancer: "上升巨蟹座的你给人温柔敏感、富有亲和力的感觉。你重视安全感，容易让人觉得亲切、有保护欲，情绪表达细腻。",
  leo: "上升狮子座的你天生具有存在感，自信大方、热情开朗。你容易成为人群焦点，给人慷慨、有领导魅力的第一印象。",
  virgo: "上升处女座的你显得细致谨慎、注重条理。你给人聪明、谦逊、讲究实际的印象，常被认为可靠且善于分析。",
  libra: "上升天秤座的你气质优雅、待人得体。你追求和谐，善于社交，第一印象通常是温和、有品位且善于平衡关系。",
  scorpio: "上升天蝎座的你给人神秘深邃、富有磁性的印象。你眼神专注、洞察力强，容易让人觉得深不可测但极具吸引力。",
  sagittarius: "上升射手座的你显得乐观开朗、热爱自由。你坦率直接，充满冒险精神，旁人常觉得你是积极向上的旅者型人物。",
  capricorn: "上升摩羯座的你给人成熟稳重、有责任感的印象。你举止克制、目标明确，容易让人觉得可靠、有抱负。",
  aquarius: "上升水瓶座的你显得独特前卫、不拘一格。你思维独立，富有人道主义气质，第一印象常是与众不同、理性友善。",
  pisces: "上升双鱼座的你给人柔和梦幻、富有艺术气息的感觉。你敏感包容，直觉敏锐，容易让人觉得温柔、富有同情心。"
};

// 行星落宫解读（简化版）
const PLANET_IN_HOUSE = {
  sun: {
    1:"太阳在第1宫强化了你的自我意识和个性表达。你渴望活出真我，人生目标与个人身份紧密相连，容易成为众人瞩目的焦点。",
    2:"太阳在第2宫让你重视自我价值与物质安全感。你通过拥有的资源和能力来建立自信，财务与个人价值感息息相关。",
    3:"太阳在第3宫赋予你强烈的学习与表达欲望。你擅长沟通，与兄弟姐妹、邻里关系密切，短途旅行和学习是你发光的领域。",
    4:"太阳在第4宫强调家庭与根源对你的重要性。你渴望建立稳固的家庭基础，内心安全感是你人生成就的核心。",
    5:"太阳在第5宫让你充满创造力和表现欲。你热爱浪漫、娱乐与孩子，人生舞台在恋爱、创作和游戏中展开。",
    6:"太阳在第6宫让你通过服务他人和日常工作实现自我。你重视健康与效率，在完善细节和提供帮助中找到价值。",
    7:"太阳在第7宫让你的人生重心落在重要关系上。你通过婚姻、合作与一对一关系认识自己，伴侣关系是个人成长的关键。",
    8:"太阳在第8宫赋予你深刻的洞察力和转化能力。你对资源分享、神秘学和深层心理感兴趣，人生常经历蜕变与重生。",
    9:"太阳在第9宫让你追求远方的意义。你热爱哲学、旅行、高等教育，通过拓展视野和信仰体系来实现人生目标。",
    10:"太阳在第10宫让你强烈渴望事业成就与社会认可。你重视公众形象，愿意承担领导责任，事业是人生舞台。",
    11:"太阳在第11宫让你在群体、友谊和理想中找到自我。你关注社会议题，重视志同道合的圈子，集体目标与个人价值交融。",
    12:"太阳在第12宫让你的自我意识带有隐秘和灵性的色彩。你倾向于内省，拥有强大的潜意识力量，适合独处、慈善或灵性探索。"
  },
  moon: {
    1:"月亮在第1宫让你的情绪直接写在脸上。你敏感、直觉强，反应快速，内在需求与自我形象密不可分。",
    2:"月亮在第2宫让你通过物质和情感安全获得满足。你对金钱和资源有强烈的情感依恋，稳定收入带来内心平静。",
    3:"月亮在第3宫让你的思维受情绪影响。你善于表达感受，与兄弟姐妹和日常交流关系密切，需要心智上的陪伴。",
    4:"月亮在第4宫是其天然位置，你对家庭和根源有深厚的情感需求。创造一个温馨安全的巢穴是你幸福的核心。",
    5:"月亮在第5宫让你在感情和创作中需要被关注。你浪漫多情，喜欢与孩子或创意项目建立情感连接。",
    6:"月亮在第6宫让你的情绪受日常工作影响。你需要规律的生活节奏，通过服务他人和照顾健康来获得情感满足。",
    7:"月亮在第7宫让你在亲密关系中寻求情感归属。你渴望被理解，伴侣的情绪状态会深刻影响你的内心。",
    8:"月亮在第8宫让你的情感深沉而强烈。你对亲密关系有深刻的信任需求，善于洞察他人的情感暗流。",
    9:"月亮在第9宫让你通过探索、学习和信仰获得情感滋养。你渴望远方和精神成长，对不同文化充满好奇。",
    10:"月亮在第10宫让你的情感与事业声望相连。你渴望被公众认可，职业选择常受内在安全感驱动。",
    11:"月亮在第11宫让你在朋友和群体中找到情感归属。你重视共同理想，社交圈子对你的情绪稳定很重要。",
    12:"月亮在第12宫让你的情感世界丰富而隐秘。你具有强烈的直觉和同理心，需要独处时间来处理情绪。"
  },
  mercury: {
    1:"水星在第1宫让你的思维方式直接影响他人对你的印象。你表达直接、反应敏捷，善于用言语塑造自我形象。",
    2:"水星在第2宫让你用理性分析财务和价值。你擅长通过沟通和信息来增加资源，商业头脑灵活。",
    3:"水星在第3宫是其强势位置，你思维活跃、表达流畅。学习、写作和日常交流是你展现智慧的舞台。",
    4:"水星在第4宫让你的思维受家庭和早期环境影响。你善于与家人沟通，对房地产和家族历史感兴趣。",
    5:"水星在第5宫让你在创意和娱乐中展现聪明才智。你擅长用语言表达浪漫，与孩子交流愉快。",
    6:"水星在第6宫让你注重细节和实际问题的解决。你擅长分析工作流程，健康与日常工作是思考重点。",
    7:"水星在第7宫让你在谈判和一对一沟通中表现出色。你重视关系中的思想交流，伴侣通常是好的谈话对象。",
    8:"水星在第8宫让你对隐秘信息和深层真相充满好奇。你擅长调查研究，思维方式深刻而锐利。",
    9:"水星在第9宫让你热衷于哲学、宗教和跨文化学习。你思维开阔，善于抽象思考和教育传播。",
    10:"水星在第10宫让你的沟通能力成为事业优势。你擅长 public speaking、写作和商业策划，职业常与信息相关。",
    11:"水星在第11宫让你在群体和网络中活跃交流。你善于提出创新想法，朋友圈子充满智力刺激。",
    12:"水星在第12宫让你的思维带有直觉和隐秘色彩。你善于倾听潜意识，适合研究、写作或保密工作。"
  },
  venus: {
    1:"金星在第1宫让你具有迷人的外表和亲和力。你重视和谐的人际关系，给人友善、有魅力的第一印象。",
    2:"金星在第2宫让你通过美感和享受来增加财富。你重视物质舒适，对艺术、美食和奢华有鉴赏力。",
    3:"金星在第3宫让你在沟通和社交中散发魅力。你谈吐优雅，与兄弟姐妹和邻里关系融洽。",
    4:"金星在第4宫让你的家庭环境充满美感。你渴望温馨和谐的家庭氛围，与家人的关系通常融洽。",
    5:"金星在第5宫让你在恋爱和创作中追求美好。你浪漫多情，喜欢艺术、娱乐和孩子，爱情是生活亮点。",
    6:"金星在第6宫让你在工作中追求和谐与美感。你善于同事关系，可能通过健康或服务领域表达爱意。",
    7:"金星在第7宫让你高度重视伴侣关系和婚姻。你渴望和谐美好的合作，伴侣通常温柔有魅力。",
    8:"金星在第8宫让你在亲密关系中追求深度连接。你对共享资源、性爱和神秘学中的美学感兴趣。",
    9:"金星在第9宫让你在旅行、哲学和高等教育中体验美。你可能被异国文化和异域风情吸引。",
    10:"金星在第10宫让你的公众形象优雅迷人。你在事业上重视人脉和形象，可能从事艺术、公关或美学相关行业。",
    11:"金星在第11宫让你在友谊和群体中受欢迎。你重视志同道合的关系，社交圈充满和谐与支持。",
    12:"金星在第12宫让你的爱情带有隐秘或理想化色彩。你具有无私的爱，适合从事慈善或艺术疗愈工作。"
  },
  mars: {
    1:"火星在第1宫让你充满活力与行动力。你勇敢直接，竞争意识强，容易成为开拓者和领导者。",
    2:"火星在第2宫让你积极追求财富和资源。你具有赚钱的动力，但也可能因冲动消费而产生冲突。",
    3:"火星在第3宫让你的言辞犀利、思维敏捷。你热衷于辩论和学习，与兄弟姐妹的关系可能充满竞争。",
    4:"火星在第4宫让家庭生活中充满活力。你可能为家庭奋斗，也可能在家庭环境中经历冲突与挑战。",
    5:"火星在第5宫让你在恋爱、创作和娱乐中充满激情。你追求刺激，与孩子或创意项目互动活跃。",
    6:"火星在第6宫让你在工作中勤奋高效。你善于处理危机，但需要注意过度劳碌和健康问题。",
    7:"火星在第7宫让你在关系中需要独立空间。你可能吸引有活力的伴侣，但也容易在合作中产生摩擦。",
    8:"火星在第8宫让你对深度转化和共享资源充满动力。你意志坚强，善于在危机中重生。",
    9:"火星在第9宫让你积极追求信仰和远方。你热衷于旅行、学习和传播思想，具有探险精神。",
    10:"火星在第10宫让你事业心强、野心勃勃。你愿意为职业目标奋斗，具有出色的领导和竞争能力。",
    11:"火星在第11宫让你在群体和理想追求中积极主动。你善于组织社会活动，为集体目标奋斗。",
    12:"火星在第12宫让你的行动力带有隐秘色彩。你可能在幕后工作，需要学会建设性地表达愤怒。"
  }
};

// 元素分布解读
const ELEMENT_INTERP = {
  fire: "火元素强调你充满热情、行动力和创造精神。你天生乐观，敢于追求理想，具有领导和开拓的天赋。",
  earth: "土元素强调你务实稳重、注重实际和物质安全感。你善于理财和规划，具有将理想转化为现实的能力。",
  air: "风元素强调你思维敏捷、善于沟通和社交。你重视知识和理性，具有出色的分析和表达能力。",
  water: "水元素强调你情感丰富、直觉敏锐和同理心强。你善于感知他人情感，具有出色的艺术和灵性天赋。"
};

// 模式分布解读
const QUALITY_INTERP = {
  "开创": "开创星座强调你具有开拓精神和行动力。你喜欢开启新事物，善于在变化中找到机遇，是天生的发起者和领导者。",
  "固定": "固定星座强调你具有坚持和稳定的特质。你善于深耕和持续投入，具有将事业做大做强的毅力，是可靠的守护者。",
  "变动": "变动星座强调你具有灵活适应的能力。你善于调整和学习，能够在不同环境中游刃有余，是出色的协调者和传递者。"
};

// ============================================================
// 主计算与渲染流程
// ============================================================
let selectedCity = null;
let lastChartData = null;

function pad2(value) { return String(value).padStart(2, '0'); }
function fillPicker(select, values, selected) {
  select.innerHTML = values.map(value => `<option value="${value}">${value}</option>`).join('');
  select.value = String(selected);
}
function syncBirthFields() {
  const year = document.getElementById('birthYear').value;
  const month = document.getElementById('birthMonth').value;
  const day = document.getElementById('birthDay').value;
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
  document.getElementById('birthDay').value = String(Number(day));
  document.getElementById('birthHour').value = String(Number(hour));
  document.getElementById('birthMinute').value = String(Number(minute));
}
function initBirthPickers() {
  const now = new Date().getFullYear();
  fillPicker(document.getElementById('birthYear'), Array.from({length:100}, (_, i) => now - i), 1990);
  fillPicker(document.getElementById('birthMonth'), Array.from({length:12}, (_, i) => i + 1), 6);
  fillPicker(document.getElementById('birthDay'), Array.from({length:31}, (_, i) => i + 1), 15);
  fillPicker(document.getElementById('birthHour'), Array.from({length:24}, (_, i) => i), 14);
  fillPicker(document.getElementById('birthMinute'), Array.from({length:60}, (_, i) => i), 30);
  ['birthYear','birthMonth','birthDay','birthHour','birthMinute'].forEach(id => document.getElementById(id).addEventListener('change', syncBirthFields));
  syncPickersFromInputs();
  syncBirthFields();
}
initBirthPickers();

const HOUSE_SYSTEM_HINTS = {
  placidus: '适合想看事业、关系等具体生活领域的人；分宫更细，但需要准确出生时间。',
  whole: '最直观易懂：每个星座完整对应一宫，适合快速认识人生主题。',
  equal: '每宫大小相同，结构清楚；适合希望平均比较各生活领域的人。'
};
function updateHouseSystemHint() {
  const select = document.getElementById('houseSystem');
  const hint = document.getElementById('houseSystemHint');
  if (select && hint) hint.textContent = HOUSE_SYSTEM_HINTS[select.value];
}
document.getElementById('houseSystem').addEventListener('change', updateHouseSystemHint);
updateHouseSystemHint();

// ---------- 宫位系统三卡片选择器 ----------
function syncHouseCards() {
  const val = document.getElementById('houseSystem').value;
  document.querySelectorAll('.house-card').forEach(c => {
    const on = c.dataset.value === val;
    c.classList.toggle('active', on);
    c.setAttribute('aria-checked', on ? 'true' : 'false');
  });
}
document.querySelectorAll('.house-card').forEach(card => {
  card.addEventListener('click', () => {
    if (card.disabled) return;
    document.getElementById('houseSystem').value = card.dataset.value;
    syncHouseCards();
    updateHouseSystemHint();
  });
});
syncHouseCards();

function updateUnknownTimeState() {
  const unknown = document.getElementById('unknownTime').checked;
  const hour = document.getElementById('birthHour');
  const minute = document.getElementById('birthMinute');
  const system = document.getElementById('houseSystem');
  hour.disabled = unknown;
  minute.disabled = unknown;
  document.querySelectorAll('.house-card').forEach(c => c.disabled = unknown);
  if (unknown) {
    hour.value = '12';
    minute.value = '0';
    system.value = 'whole';
    syncHouseCards();
    updateHouseSystemHint();
    syncBirthFields();
  }
  document.getElementById('birthTime').closest('.form-group').classList.toggle('is-unknown-time', unknown);
}
document.getElementById('unknownTime').addEventListener('change', updateUnknownTimeState);

function generateChart() {
  try {
  syncBirthFields();
  const nickname = document.getElementById('nickname').value.trim();
  const unknownTime = document.getElementById('unknownTime').checked;
  const dateVal = document.getElementById('birthDate').value;
  const timeVal = document.getElementById('birthTime').value;
  const cityInput = document.getElementById('cityInput').value.trim();

  if (!dateVal || !timeVal) {
    alert('请填写完整的出生日期和时间');
    return;
  }

  let lat, lon, tzOffset;
  if (selectedCity) {
    lat = selectedCity.lat;
    lon = selectedCity.lon;
    tzOffset = selectedCity.tz;
  } else {
    // 尝试匹配城市
    const match = CITIES.find(c => c.name.includes(cityInput) || cityInput.includes(c.name.split(' ')[0]));
    if (match) {
      lat = match.lat;
      lon = match.lon;
      tzOffset = match.tz;
      selectedCity = match;
    } else {
      // 默认北京
      lat = 39.90;
      lon = 116.40;
      tzOffset = 8;
    }
  }

  const [year, month, day] = dateVal.split('-').map(Number);
  const [hour, minute] = timeVal.split(':').map(Number);

  // 转换为UTC
  const localHour = hour + minute / 60;
  const utcHour = localHour - tzOffset;

  // 处理跨日
  let calcDay = day, calcMonth = month, calcYear = year;
  let finalUtcHour = utcHour;
  if (utcHour < 0) {
    finalUtcHour += 24;
    const d = new Date(year, month - 2, day - 1);
    calcDay = d.getDate();
    calcMonth = d.getMonth() + 1;
    calcYear = d.getFullYear();
  } else if (utcHour >= 24) {
    finalUtcHour -= 24;
    const d = new Date(year, month - 2, day + 1);
    calcDay = d.getDate();
    calcMonth = d.getMonth() + 1;
    calcYear = d.getFullYear();
  }

  // 儒略日
  const JD = julianDay(calcYear, calcMonth, calcDay, finalUtcHour);
  const T = (JD - 2451545.0) / 36525;

  // 黄赤交角
  const eps = obliquity(T);

  // 行星位置
  const planetLons = calculateAllPlanets(T);

  // 地方恒星时
  const RAMC = localSiderealTime(JD, lon);

  // 宫位计算
  const houseSystem = document.getElementById('houseSystem').value;
  let houses;
  if (houseSystem === 'whole') {
    const asc = calcASC(RAMC, lat, eps);
    houses = calcWholeSignHouses(asc);
  } else if (houseSystem === 'equal') {
    const asc = calcASC(RAMC, lat, eps);
    houses = calcEqualHouses(asc);
  } else {
    houses = calcPlacidusHouses(RAMC, lat, eps);
  }
  const asc = houses[0];
  const mc = houses[9];

  // 添加ASC和MC到行星位置
  planetLons.asc = asc;
  planetLons.mc = mc;

  // 计算行星所在宫位
  const planetKeys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  const planetHouses = {};
  for (const key of planetKeys) {
    planetHouses[key] = getHouse(planetLons[key], houses);
  }

  // 计算相位
  const aspects = calcAspects(Object.fromEntries(planetKeys.map(k => [k, planetLons[k]])));

  // 计算元素和模式分布
  const elementCount = {fire:0, earth:0, air:0, water:0};
  const qualityCount = {"开创":0, "固定":0, "变动":0};
  for (const key of planetKeys) {
    const signInfo = getSign(planetLons[key]);
    elementCount[signInfo.sign.element]++;
    qualityCount[signInfo.sign.quality]++;
  }

  // 渲染结果
  const sysName = {placidus:'Placidus（普拉西德）', whole:'Whole Sign（整宫制）', equal:'Equal（等宫制）'}[houseSystem];
  renderResults(planetLons, houses, asc, mc, planetHouses, aspects, elementCount, qualityCount, {nickname, dateVal, timeVal, unknownTime, cityInput: selectedCity ? selectedCity.name + (selectedCity.country ? `, ${selectedCity.country}` : '') : cityInput, sysName});

  // 保存数据到 localStorage
  localStorage.setItem('astro_last', JSON.stringify({nickname, date:dateVal, time:timeVal, unknownTime, city: cityInput, houseSystem, lat, lon, tz:tzOffset}));

  // 上报到 Supabase（匿名统计）
  try {
    const sSun = getSign(planetLons.sun).sign.name;
    const sMoon = getSign(planetLons.moon).sign.name;
    const sAsc = getSign(asc).sign.name;
    const sMc = getSign(mc).sign.name;
    reportToSupabase({
      nickname: nickname || '',
      birth_date: dateVal,
      birth_time: unknownTime ? '' : timeVal,
      unknown_time: !!unknownTime,
      city: selectedCity ? (selectedCity.name || '') : (cityInput || ''),
      country: selectedCity ? (selectedCity.country || '') : '',
      latitude: lat,
      longitude: lon,
      timezone: tzOffset,
      house_system: houseSystem,
      sun_sign: sSun,
      moon_sign: sMoon,
      asc_sign: sAsc,
      mc_sign: sMc,
      is_visit: false
    });
  } catch (e) { /* 静默失败 */ }
  } catch(e) {
    console.error('星盘计算错误:', e);
    alert('星盘计算出错，请检查输入信息后重试');
  }
}

function buildWelcomeMessage(sunSign, moonSign, ascSign, nickname) {
  const name = nickname ? `${nickname}，` : '';
  const relation = sunSign.sign.element === moonSign.sign.element
    ? '你的外在追求与内在需要常常同频，做自己时会格外有力量。'
    : '你会在“想成为什么样的人”与“真正需要什么”之间来回校准，这份反差也是你的层次感。';
  return `${name}欢迎来到属于你的星空。太阳${sunSign.sign.name}让你带着鲜明的生命方向，月亮${moonSign.sign.name}在心里保留了最真实的情绪需求；上升${ascSign.sign.name}则决定你如何与世界初次相遇。${relation}接下来，不妨从你最在意的人生领域开始阅读。`;
}

function renderResults(planetLons, houses, asc, mc, planetHouses, aspects, elementCount, qualityCount, birthInfo) {
  document.getElementById('results-section').style.display = 'block';

  // 太阳星座和上升星座
  const sunSign = getSign(planetLons.sun);
  const ascSign = getSign(asc);
  const moonSign = getSign(planetLons.moon);

  // Summary header
  const miniPlanets = [
    {key:'mercury', name:'水星', symbol:'☿'},
    {key:'venus', name:'金星', symbol:'♀'},
    {key:'mars', name:'火星', symbol:'♂'},
    {key:'jupiter', name:'木星', symbol:'♃'},
    {key:'saturn', name:'土星', symbol:'♄'},
    {key:'uranus', name:'天王星', symbol:'♅'},
    {key:'neptune', name:'海王星', symbol:'♆'},
    {key:'pluto', name:'冥王星', symbol:'♇'},
  ];
  let planetOverviewHTML = '<div class="planet-overview fade-in">';
  for (const p of miniPlanets) {
    const signInfo = getSign(planetLons[p.key]);
    planetOverviewHTML += `<div class="planet-mini"><span class="p-symbol">${p.symbol}</span><span class="p-sign">${p.name} ${signInfo.sign.name}</span><span class="p-deg">${signInfo.degree.toFixed(1)}°</span></div>`;
  }
  planetOverviewHTML += '</div>';

  document.getElementById('summary-header').innerHTML = `
    <h2>${birthInfo.nickname ? `${birthInfo.nickname}的星盘` : '你的星盘'}</h2>
    <div class="summary-sub">${birthInfo.dateVal} ${birthInfo.unknownTime ? '· 出生时间未知' : birthInfo.timeVal} · ${birthInfo.cityInput || '默认位置'} · ${birthInfo.sysName || 'Placidus（普拉西德）'}</div>
    ${birthInfo.unknownTime ? '<div class="time-notice">出生时间未知：已按中午 12:00 与整宫制呈现，涉及宫位与上升的内容仅供参考。</div>' : ''}
    <p class="cosmic-welcome">${buildWelcomeMessage(sunSign, moonSign, ascSign, birthInfo.nickname)}</p>
    <div class="big-three fade-in">
      <div class="big-three-card">
        <div class="label">太阳星座</div>
        <div class="symbol">${sunSign.sign.symbol}</div>
        <div class="value">${sunSign.sign.name}</div>
        <div class="degree-text">${sunSign.degree.toFixed(1)}°</div>
      </div>
      <div class="big-three-card">
        <div class="label">月亮星座</div>
        <div class="symbol">${moonSign.sign.symbol}</div>
        <div class="value">${moonSign.sign.name}</div>
        <div class="degree-text">${moonSign.degree.toFixed(1)}°</div>
      </div>
      <div class="big-three-card">
        <div class="label">上升星座</div>
        <div class="symbol">${ascSign.sign.symbol}</div>
        <div class="value">${ascSign.sign.name}</div>
        <div class="degree-text">${ascSign.degree.toFixed(1)}°</div>
      </div>
    </div>
    ${planetOverviewHTML}
  `;

  // SVG 星盘（出生时间未知时隐藏宫位线与四轴）
  document.getElementById('chart-container-inner').innerHTML = renderChart(planetLons, houses, asc, planetHouses, birthInfo.unknownTime);
  initChartInteractions();

  // 行星落座表格
  const planetKeys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  let tableHTML = '';
  for (let i = 0; i < planetKeys.length; i++) {
    const key = planetKeys[i];
    const signInfo = getSign(planetLons[key]);
    const elClass = ELEMENT_CLASS[signInfo.sign.element];
    const degStr = `${Math.floor(signInfo.degree)}°${Math.floor((signInfo.degree % 1) * 60)}'`;
    const houseNum = planetHouses[key];
    tableHTML += `<tr data-planet-row="${key}">
      <td>${PLANETS[i].symbol} ${PLANETS[i].name}</td>
      <td><span class="sign-badge ${elClass}">${signInfo.sign.symbol} ${signInfo.sign.name}</span></td>
      <td class="degree-text">${degStr}</td>
      <td>第${houseNum}宫</td>
    </tr>`;
  }
  // ASC & MC
  const ascInfo = getSign(asc);
  const mcInfo = getSign(mc);
  tableHTML += `<tr>
    <td>⬆ 上升点</td>
    <td><span class="sign-badge ${ELEMENT_CLASS[ascInfo.sign.element]}">${ascInfo.sign.symbol} ${ascInfo.sign.name}</span></td>
    <td class="degree-text">${Math.floor(ascInfo.degree)}°${Math.floor((ascInfo.degree%1)*60)}'</td>
    <td>第1宫</td>
  </tr>`;
  tableHTML += `<tr>
    <td>⬇ 天顶</td>
    <td><span class="sign-badge ${ELEMENT_CLASS[mcInfo.sign.element]}">${mcInfo.sign.symbol} ${mcInfo.sign.name}</span></td>
    <td class="degree-text">${Math.floor(mcInfo.degree)}°${Math.floor((mcInfo.degree%1)*60)}'</td>
    <td>第10宫</td>
  </tr>`;
  document.getElementById('planet-table-body').innerHTML = tableHTML;

  // 相位
  let aspectHTML = '';
  for (const asp of aspects) {
    const p1Idx = planetKeys.indexOf(asp.planet1);
    const p2Idx = planetKeys.indexOf(asp.planet2);
    if (p1Idx < 0 || p2Idx < 0) continue;
    aspectHTML += `<div class="aspect-item" data-p1="${asp.planet1}" data-p2="${asp.planet2}">
      <span>${PLANETS[p1Idx].symbol}</span>
      <span class="aspect-symbol aspect-${asp.type.cls}">${asp.type.symbol}</span>
      <span>${PLANETS[p2Idx].symbol}</span>
      <span class="degree-text">${asp.type.name} (${asp.orb}°)</span>
    </div>`;
  }
  if (!aspectHTML) aspectHTML = '<div class="degree-text">未发现主要相位</div>';
  document.getElementById('aspects-container').innerHTML = aspectHTML;
  initTableInteractions();

  // 记录本次星盘数据（供相位浮层 / 分享卡片 / 历史记录使用）
  lastChartData = {
    planetLons, houses, asc, mc, planetHouses, aspects, elementCount, qualityCount,
    nickname: birthInfo.nickname, dateVal: birthInfo.dateVal, timeVal: birthInfo.timeVal,
    unknownTime: birthInfo.unknownTime, city: birthInfo.cityInput, sysName: birthInfo.sysName,
    sun: sunSign.sign, moon: moonSign.sign, ascSign: ascSign.sign,
    houseSystem: document.getElementById('houseSystem').value,
    coreLine: (() => { const s = buildWelcomeMessage(sunSign, moonSign, ascSign, '').split('。').filter(Boolean); return (s[1] || s[0] || '') + '。'; })()
  };
  saveHistoryEntry({
    nickname: birthInfo.nickname, dateVal: birthInfo.dateVal, timeVal: birthInfo.timeVal,
    unknownTime: birthInfo.unknownTime, city: birthInfo.cityInput ? birthInfo.cityInput.split(',')[0] : '',
    houseSystem: lastChartData.houseSystem,
    sun: sunSign.sign.name, moon: moonSign.sign.name, asc: ascSign.sign.name, ts: Date.now()
  });

  // 结果区块依次入场
  document.querySelectorAll('#results-section .panel, #summary-header .big-three, #results-section .result-nav').forEach((el, i) => {
    el.classList.remove('stagger');
    void el.offsetWidth;
    el.style.animationDelay = `${i * 90}ms`;
    el.classList.add('stagger');
  });

  // 解读（带错误保护）
  try {
    renderInterpretation(planetLons, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, mc, birthInfo.nickname);
    renderFortunes(planetLons, houses, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, mc);
  } catch(e) {
    console.error('解读渲染错误:', e);
    document.getElementById('interp-cards').innerHTML = '<div class="panel" style="color:#e74c3c">解读加载失败，请刷新重试</div>';
  }
}

function renderInterpretation(planetLons, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, mc, nickname) {
  const planetKeys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  const signKeys = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
  const displayName = nickname ? `${nickname}，` : '';
  const signOf = key => getSign(planetLons[key]).sign.name;
  const copyBtn = `<div class="head-right"><button class="copy-btn" type="button" onclick="event.stopPropagation();copyCardText(this)">复制</button><span class="arrow">▼</span></div>`;

  // 主题视角卡片（默认视图）
  document.getElementById('theme-cards').innerHTML = buildThemeCards(planetLons, planetHouses, sunSign, moonSign, ascSign, mc, nickname);

  // Big Three（默认展开）
  const bigThreeHTML = `
    <div class="interp-card open">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>☉ 太阳 · 月亮 · 上升 — 性格铁三角<span class="card-sub">太阳${sunSign.sign.name} · 月亮${moonSign.sign.name} · 上升${ascSign.sign.name}</span></h3>
        ${copyBtn}
      </div>
      <div class="interp-card-body"><div class="interp-card-body-inner">
        <p data-planet-reading="sun"><strong>${displayName}太阳${sunSign.sign.name}（第${planetHouses.sun}宫）：</strong>太阳代表你的核心自我和生命目标。${PLANET_IN_SIGN.sun[signKeys[sunSign.signIndex]]}<br><span style="color:var(--text-dim)">宫位影响：</span>${PLANET_IN_HOUSE.sun[planetHouses.sun]}</p>
        <p data-planet-reading="moon"><strong>月亮${moonSign.sign.name}（第${planetHouses.moon}宫）：</strong>月亮代表你的内在情感世界和潜意识反应模式。${PLANET_IN_SIGN.moon[signKeys[moonSign.signIndex]]}<br><span style="color:var(--text-dim)">宫位影响：</span>${PLANET_IN_HOUSE.moon[planetHouses.moon]}</p>
        <p><strong>上升${ascSign.sign.name}：</strong>上升星座是你面对世界的第一张面具，决定了他人对你的第一印象以及你处理日常事务的方式。${ASC_IN_SIGN[signKeys[ascSign.signIndex]]}</p>
      </div></div>
    </div>
  `;

  const profileHTML = `
    <div class="interp-card profile-card open">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>✦ 你的星盘画像 — 优势 · 课题 · 方向<span class="card-sub">一张图看懂你的能量主轴</span></h3>
        ${copyBtn}
      </div>
      <div class="interp-card-body"><div class="interp-card-body-inner">
        ${buildProfileAnalysis(planetLons, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, nickname)}
      </div></div>
    </div>
  `;

  // Inner planets
  const innerPlanets = ['mercury','venus','mars'];
  let innerHTML = '<div class="interp-card-body"><div class="interp-card-body-inner">';
  for (const key of innerPlanets) {
    const idx = planetKeys.indexOf(key);
    const signInfo = getSign(planetLons[key]);
    const signKey = signKeys[signInfo.signIndex];
    const house = planetHouses[key];
    const houseInterp = PLANET_IN_HOUSE[key] && PLANET_IN_HOUSE[key][house] ? `<br><span style="color:var(--text-dim)">宫位影响：</span>${PLANET_IN_HOUSE[key][house]}` : '';
    innerHTML += `<p data-planet-reading="${key}"><strong>${PLANETS[idx].symbol} ${PLANETS[idx].name}在${signInfo.sign.name}（第${house}宫）：</strong>${PLANET_IN_SIGN[key][signKey]}${houseInterp}</p>`;
  }
  innerHTML += '</div></div>';

  const innerCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>☿ ♀ ♂ 内在行星 — 思维、爱情与行动<span class="card-sub">水星${signOf('mercury')} · 金星${signOf('venus')} · 火星${signOf('mars')}</span></h3>
        ${copyBtn}
      </div>
      ${innerHTML}
    </div>
  `;

  // Social planets
  const socialPlanets = ['jupiter','saturn'];
  let socialHTML = '<div class="interp-card-body"><div class="interp-card-body-inner">';
  for (const key of socialPlanets) {
    const idx = planetKeys.indexOf(key);
    const signInfo = getSign(planetLons[key]);
    const signKey = signKeys[signInfo.signIndex];
    const house = planetHouses[key];
    socialHTML += `<p data-planet-reading="${key}"><strong>${PLANETS[idx].symbol} ${PLANETS[idx].name}在${signInfo.sign.name}（第${house}宫）：</strong>${PLANET_IN_SIGN[key][signKey]}<br><span style="color:var(--text-dim)">落宫提示：</span>这颗行星会把成长、责任或现实考验带到${houseHeatName(house)}；观察你在这个领域如何把“知道”变成长期行动。</p>`;
  }
  socialHTML += '</div></div>';

  const socialCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>♃ ♄ 社会行星 — 成长与责任<span class="card-sub">木星${signOf('jupiter')} · 土星${signOf('saturn')}</span></h3>
        ${copyBtn}
      </div>
      ${socialHTML}
    </div>
  `;

  // Outer planets
  const outerPlanets = ['uranus','neptune','pluto'];
  let outerHTML = '<div class="interp-card-body"><div class="interp-card-body-inner">';
  for (const key of outerPlanets) {
    const idx = planetKeys.indexOf(key);
    const signInfo = getSign(planetLons[key]);
    const signKey = signKeys[signInfo.signIndex];
    const house = planetHouses[key];
    outerHTML += `<p data-planet-reading="${key}"><strong>${PLANETS[idx].symbol} ${PLANETS[idx].name}在${signInfo.sign.name}（第${house}宫）：</strong>${PLANET_IN_SIGN[key][signKey]}<br><span style="color:var(--text-dim)">个人化落点：</span>这份世代主题会通过${houseHeatName(house)}被你具体感受到；不必把它理解成宿命，更适合当作长期观察和主动选择的背景。</p>`;
  }
  outerHTML += '</div></div>';

  const outerCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>♅ ♆ ♇ 外行星 — 世代影响与深层转化<span class="card-sub">天王星${signOf('uranus')} · 海王星${signOf('neptune')} · 冥王星${signOf('pluto')}</span></h3>
        ${copyBtn}
      </div>
      ${outerHTML}
    </div>
  `;

  // ========== 日月升总论 ==========
  const elNames = {fire:"火",earth:"土",air:"风",water:"水"};
  const overviewHTML = `
    <div class="interp-card-body"><div class="interp-card-body-inner">
      <p><strong>日月升总论：</strong>你的太阳在${sunSign.sign.name}，月亮在${moonSign.sign.name}，上升在${ascSign.sign.name}。太阳决定核心方向，月亮左右内在情绪，上升塑造外在形象——三者的组合形成你独特的生命节奏。当太阳的意志、月亮的需求与上升的姿态相互配合时，你会感到内外一致、充满能量。</p>
      <p>你的太阳属于${elNames[sunSign.sign.element]}元素（${sunSign.sign.name}），月亮属于${elNames[moonSign.sign.element]}元素（${moonSign.sign.name}），${sunSign.sign.element === moonSign.sign.element ? '日月同元素强化了你的特质浓度，性格倾向鲜明而专注。' : '日月异元素带来内在张力，但也正是你适应力与丰富性的来源。'}</p>
    </div></div>
  `;
  const overviewCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>✦ 日月升总论<span class="card-sub">三股力量如何在你身上协作或拉扯</span></h3>
        ${copyBtn}
      </div>
      ${overviewHTML}
    </div>
  `;

  // ========== 能量分布：元素 / 模式 / 阴阳性 ==========
  const dominantElement = Object.entries(elementCount).sort((a,b) => b[1]-a[1])[0][0];
  const dominantQuality = Object.entries(qualityCount).sort((a,b) => b[1]-a[1])[0][0];
  const elColor = {fire:"#e74c3c",earth:"#2ecc71",air:"#f1c40f",water:"#3498db"};
  const elOrder = ['fire','earth','air','water'];
  let barHTML = '';
  for (const el of elOrder) {
    const cnt = elementCount[el];
    const pct = Math.round(cnt / planetKeys.length * 100);
    barHTML += `<div class="bar-row"><span>${elNames[el]}元素</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(6,pct)}%;background:${elColor[el]}"></div></div><span>${cnt}</span></div>`;
  }
  // 阴阳性
  const polarityOf = {fire:'阳',air:'阳',earth:'阴',water:'阴'};
  let yang = 0, yin = 0;
  for (const key of planetKeys) {
    const el = getSign(planetLons[key]).sign.element;
    if (polarityOf[el] === '阳') yang++; else yin++;
  }
  const polarityHTML = `
    <div class="polarity-grid">
      <div class="heat-cell active" style="--heat:.2"><span class="heat-num">阳 ${yang}</span><span class="heat-planets">主动 · 外放</span></div>
      <div class="heat-cell active" style="--heat:.14"><span class="heat-num">阴 ${yin}</span><span class="heat-planets">内敛 · 接纳</span></div>
    </div>`;

  let elHTML = `<div class="interp-card-body"><div class="interp-card-body-inner">`;
  elHTML += `<p><strong>元素分布：</strong>火${elementCount.fire} · 土${elementCount.earth} · 风${elementCount.air} · 水${elementCount.water}</p>`;
  elHTML += `<div class="analysis-visual"><div class="radar-wrap">${buildElementRadar(elementCount)}</div><div class="bar-rows">${barHTML}</div></div>`;
  elHTML += `<p>你的主导元素是<strong>${elNames[dominantElement]}元素</strong>。${ELEMENT_INTERP[dominantElement]}</p>`;
  elHTML += `<p><strong>模式分布：</strong>开创${qualityCount["开创"]} · 固定${qualityCount["固定"]} · 变动${qualityCount["变动"]}</p>`;
  elHTML += `<p>你的主导模式是<strong>${dominantQuality}星座</strong>。${QUALITY_INTERP[dominantQuality]}</p>`;
  elHTML += `<p><strong>阴阳性：</strong>${polarityHTML}</p>`;
  elHTML += `</div></div>`;

  const elCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>⚖ 能量分布 — 元素 · 模式 · 阴阳<span class="card-sub">主导${elNames[dominantElement]}元素 · ${dominantQuality}模式</span></h3>
        ${copyBtn}
      </div>
      ${elHTML}
    </div>
  `;

  // ========== 宫位能量分布（环形热力图） ==========
  const heat = Array.from({length:12}, () => []);
  for (const key of planetKeys) {
    const h = planetHouses[key];
    heat[h-1].push(PLANETS[planetKeys.indexOf(key)].symbol);
  }
  const heatCounts = heat.map(p => p.length);
  const focusHouseIdx = heatCounts.indexOf(Math.max(...heatCounts));
  const activeHouses = heatCounts.filter(c => c > 0).length;
  const heatHTML = `<div class="interp-card-body"><div class="interp-card-body-inner">
    <p style="color:var(--text-dim);font-size:.85rem">行星落入各宫的数量热力，扇区越亮代表该领域能量越集中。</p>
    <div class="house-wheel-wrap">${buildHouseWheel(heat)}</div>
    <p>${activeHouses} 个宫位有行星能量聚集，${heatCounts[focusHouseIdx] > 0 ? `能量最集中的是第${focusHouseIdx+1}宫（${houseHeatName(focusHouseIdx+1)}）。` : ''}</p>
  </div></div>`;
  const heatCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>▦ 宫位能量分布<span class="card-sub">能量最集中：第${focusHouseIdx+1}宫（${houseHeatName(focusHouseIdx+1)}）</span></h3>
        ${copyBtn}
      </div>
      ${heatHTML}
    </div>
  `;

  // Key aspects interpretation
  let aspHTML = '<div class="interp-card-body"><div class="interp-card-body-inner">';
  const keyAspects = aspects.filter(a => {
    const p1Idx = planetKeys.indexOf(a.planet1);
    const p2Idx = planetKeys.indexOf(a.planet2);
    return p1Idx <= 4 && p2Idx <= 4; // 只看个人行星之间的相位
  });
  if (keyAspects.length > 0) {
    for (const asp of keyAspects) {
      const p1Idx = planetKeys.indexOf(asp.planet1);
      const p2Idx = planetKeys.indexOf(asp.planet2);
      aspHTML += `<p><strong>${PLANETS[p1Idx].symbol} ${PLANETS[p1Idx].name} ${asp.type.symbol} ${PLANETS[p2Idx].name} ${PLANETS[p2Idx].symbol}（容许度${asp.orb}°）：</strong>${getAspectInterp(asp.planet1, asp.planet2, asp.type.name)}</p>`;
    }
  } else {
    aspHTML += `<p>个人行星之间未发现紧密的主要相位，表示你的内在能量分布较为均衡，各方面能力发展相对平衡。</p>`;
  }
  aspHTML += '</div></div>';

  const aspCard = `
    <div class="interp-card">
      <div class="interp-card-header" onclick="this.parentElement.classList.toggle('open')">
        <h3>△ 关键相位解读<span class="card-sub">${keyAspects.length ? `${keyAspects.length} 组行星间的紧密对话` : '行星能量分布均衡'}</span></h3>
        ${copyBtn}
      </div>
      ${aspHTML}
    </div>
  `;

  document.getElementById('big-three-container').innerHTML = bigThreeHTML;
  document.getElementById('interp-cards').innerHTML = profileHTML + overviewCard + innerCard + socialCard + outerCard + elCard + heatCard + aspCard;
  switchReadingMode('themes');
}

function houseHeatName(h) {
  const names = {1:'自我宫',2:'财帛宫',3:'沟通宫',4:'田宅宫',5:'恋爱宫',6:'奴仆宫',7:'夫妻宫',8:'疾厄宫',9:'迁移宫',10:'事业宫',11:'福德宫',12:'玄秘宫'};
  return names[h] || `第${h}宫`;
}

// ---------- 解读视图切换：主题视角 / 行星视角 ----------
function switchReadingMode(mode) {
  document.querySelectorAll('[data-reading-mode]').forEach(b => b.classList.toggle('active', b.dataset.readingMode === mode));
  const themes = document.getElementById('theme-cards');
  const bigThree = document.getElementById('big-three-container');
  const planets = document.getElementById('interp-cards');
  if (!themes || !bigThree || !planets) return;
  themes.classList.toggle('hidden', mode !== 'themes');
  bigThree.classList.toggle('hidden', mode !== 'planets');
  planets.classList.toggle('hidden', mode !== 'planets');
}

// ---------- 元素雷达图（SVG） ----------
function buildElementRadar(elementCount) {
  const els = ['fire','earth','air','water'];
  const names = {fire:'火',earth:'土',air:'风',water:'水'};
  const colors = {fire:'#d98a76',earth:'#8fb894',air:'#d6bd6a',water:'#86a8cc'};
  const max = Math.max(4, ...els.map(e => elementCount[e]));
  const cx = 105, cy = 105, R = 70;
  const pt = (i, r) => { const a = -Math.PI/2 + i * Math.PI/2; return [cx + r*Math.cos(a), cy + r*Math.sin(a)]; };
  let grid = '';
  [0.34, 0.67, 1].forEach(f => {
    grid += `<polygon points="${els.map((_,i) => pt(i, R*f).join(',')).join(' ')}" fill="none" stroke="rgba(201,168,76,${f === 1 ? 0.4 : 0.16})" stroke-width="1"/>`;
  });
  let axes = '', labels = '', dots = '';
  els.forEach((e, i) => {
    const [x, y] = pt(i, R);
    axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,.1)" stroke-width="1"/>`;
    const [lx, ly] = pt(i, R + 18);
    labels += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" fill="${colors[e]}" font-size="13" font-weight="700">${names[e]} ${elementCount[e]}</text>`;
    const r = Math.max(R * elementCount[e] / max, 3);
    const [dx, dy] = pt(i, r);
    dots += `<circle cx="${dx}" cy="${dy}" r="3.2" fill="${colors[e]}"/>`;
  });
  const poly = els.map((e, i) => { const r = Math.max(R * elementCount[e] / max, 3); return pt(i, r).join(','); }).join(' ');
  return `<svg viewBox="0 0 210 210" role="img" aria-label="四元素雷达图">${grid}${axes}<polygon points="${poly}" fill="rgba(201,168,76,.2)" stroke="#c9a84c" stroke-width="1.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// ---------- 宫位环形热力图（SVG） ----------
function buildHouseWheel(heat) {
  const cx = 140, cy = 140, rO = 118, rI = 46;
  const pt = (a, r) => [cx + r*Math.cos(a), cy + r*Math.sin(a)];
  let out = '';
  for (let i = 0; i < 12; i++) {
    const a0 = (-90 + i*30) * DEG, a1 = (-90 + (i+1)*30) * DEG;
    const n = heat[i].length;
    const op = n === 0 ? 0.03 : Math.min(0.45, 0.1 + n * 0.11);
    const [x1,y1] = pt(a0, rI), [x2,y2] = pt(a0, rO), [x3,y3] = pt(a1, rO), [x4,y4] = pt(a1, rI);
    out += `<path d="M${x1},${y1} L${x2},${y2} A${rO},${rO} 0 0 1 ${x3},${y3} L${x4},${y4} A${rI},${rI} 0 0 0 ${x1},${y1} Z" fill="rgba(201,168,76,${op})" stroke="rgba(201,168,76,.32)" stroke-width="1"><title>第${i+1}宫 ${heat[i].join(' ') || '无行星'}</title></path>`;
    const am = (-90 + i*30 + 15) * DEG;
    const [tx, ty] = pt(am, (rO + rI) / 2 - 13);
    out += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" fill="${n ? '#e8cf8a' : 'rgba(233,231,223,.42)'}" font-size="12" font-weight="700">${i+1}</text>`;
    if (n) {
      const [sx, sy] = pt(am, (rO + rI) / 2 + 13);
      out += `<text x="${sx}" y="${sy}" text-anchor="middle" dominant-baseline="central" fill="rgba(233,231,223,.88)" font-size="11">${heat[i].join('')}</text>`;
    }
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${rI - 8}" fill="none" stroke="rgba(201,168,76,.22)"/><circle cx="${cx}" cy="${cy}" r="${rO + 5}" fill="none" stroke="rgba(201,168,76,.38)"/>`;
  return `<svg viewBox="0 0 280 280" role="img" aria-label="宫位能量环形热力图">${out}</svg>`;
}

// ---------- 复制解读 / Toast ----------
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function copyCardText(btn) {
  const card = btn.closest('.interp-card');
  if (!card) return;
  const titleEl = card.querySelector('h3');
  const title = titleEl ? titleEl.childNodes[0].textContent.trim() : '星盘解读';
  const body = card.querySelector('.interp-card-body-inner');
  const text = `${title}\n\n${body ? body.innerText.trim() : ''}`;
  navigator.clipboard.writeText(text).then(
    () => showToast('解读已复制'),
    () => showToast('复制失败，请手动选择文字')
  );
}

function getElementTraits(element) {
  const traits = {
    fire: "热情自信、积极主动",
    earth: "稳重务实、脚踏实地",
    air: "理性灵活、善于交流",
    water: "感性细腻、直觉敏锐"
  };
  return traits[element];
}

function getQualityTraits(quality) {
  const traits = {
    "开创": "主动开拓、善于启动",
    "固定": "坚持稳定、深耕细作",
    "变动": "灵活适应、善于调整"
  };
  return traits[quality];
}

function buildProfileAnalysis(planetLons, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, nickname) {
  const elNames = {fire:'火',earth:'土',air:'风',water:'水'};
  const elTraits = {
    fire: {short:'热情行动型', strength:'你擅长启动、鼓舞和带动局面，面对机会时通常有先行一步的勇气。', challenge:'节奏过快时，容易先凭感觉冲出去，再回头补细节或处理他人的感受。', action:'把大目标拆成一周内能完成的动作；每次决定前，给自己留一晚检查成本与后果。'},
    earth: {short:'稳定建设型', strength:'你擅长把想法落到现实，耐心、可靠，适合长期经营资源、技能和关系。', challenge:'过度追求稳妥时，可能错过窗口，也容易把安全感等同于“不能改变”。', action:'为尝试设置小额、短周期的试验，不必一次性推翻旧秩序，也能持续更新。'},
    air: {short:'思考连接型', strength:'你擅长观察、学习、表达和建立连接，能从不同角度理解问题并快速找到信息。', challenge:'信息过多时容易分心，或用分析代替行动、用道理绕开真实情绪。', action:'每天只保留一个最重要的输出；重要沟通先说感受和需求，再说观点。'},
    water: {short:'感受共情型', strength:'你对氛围、情绪和潜台词很敏锐，具有共情、创作、疗愈和深度连接的天赋。', challenge:'边界模糊时容易吸收他人的压力，或因为害怕失望而回避直接表达。', action:'建立情绪边界清单：哪些是我的责任、哪些需要归还给对方，并用具体语言提出需求。'}
  };
  const qualityTraits = {
    '开创': {strength:'你善于开局和推动变化', challenge:'容易急于见效，后续收尾需要额外提醒', action:'为每个新计划同步设置负责人、截止日和复盘点。'},
    '固定': {strength:'你能长期坚持并形成稳定成果', challenge:'面对变化时可能先抗拒，再被迫调整', action:'保留一项稳定习惯，同时每月主动试一个小变化。'},
    '变动': {strength:'你适应快、学习快、能在复杂环境中转身', challenge:'方向过多时容易分散，难以沉淀长期成果', action:'用三个月为一个周期，只允许一个主线目标，其余想法进入备选清单。'}
  };
  const dominantElement = Object.entries(elementCount).sort((a,b)=>b[1]-a[1])[0][0];
  const dominantQuality = Object.entries(qualityCount).sort((a,b)=>b[1]-a[1])[0][0];
  const lowElements = Object.entries(elementCount).filter(([,count])=>count <= 1).map(([key])=>elNames[key]);
  const hardCount = aspects.filter(a=>['square','opposition'].includes(a.type.cls)).length;
  const softCount = aspects.filter(a=>['trine','sextile'].includes(a.type.cls)).length;
  const houseCounts = Array.from({length:12},()=>0);
  Object.values(planetHouses).forEach(h=>{if(h>=1&&h<=12) houseCounts[h-1]++;});
  const focusHouse = houseCounts.indexOf(Math.max(...houseCounts)) + 1;
  const focusName = houseHeatName(focusHouse);
  const name = nickname ? `${nickname}，` : '';
  const sunText = PLANET_IN_SIGN.sun[['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'][sunSign.signIndex]];
  const moonText = PLANET_IN_SIGN.moon[['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'][moonSign.signIndex]];
  const lead = `${name}这张星盘的主轴，是太阳${sunSign.sign.name}的自我方向、月亮${moonSign.sign.name}的情绪需求，以及上升${ascSign.sign.name}的外在应对方式。你不是单一标签的人：真正的状态取决于这三股力量能否被放在同一个生活节奏里。`;
  const context = `主导${elNames[dominantElement]}元素（${elTraits[dominantElement].short}）与${dominantQuality}模式共同构成你的行动底色；第${focusHouse}宫（${focusName}）目前是行星最集中的人生场域。${hardCount > softCount ? '盘中挑战相位较多，说明成长往往来自真实的压力与选择。' : softCount > hardCount ? '盘中支持相位较多，说明你有较自然的顺流感，但也要主动把天赋变成可复用的能力。' : '盘中顺逆相位较为均衡，发挥空间很大，关键在于稳定选择而不是等待状态。'}`;
  const strengths = [elTraits[dominantElement].strength, qualityTraits[dominantQuality].strength + '。', `太阳${sunSign.sign.name}的核心表达：${sunText.split('。')[0]}。`, `月亮${moonSign.sign.name}的内在资源：${moonText.split('。')[0]}。`];
  const challenges = [elTraits[dominantElement].challenge, qualityTraits[dominantQuality].challenge + '。', lowElements.length ? `盘中${lowElements.join('、')}元素偏少，面对${lowElements.join('、')}元素对应的节奏时，可能需要后天练习和外部工具补足。` : '四元素分布相对完整，主要课题不是缺少能力，而是如何在不同状态间切换。', hardCount ? `你有${hardCount}个主要挑战相位：它们不是“坏配置”，而是会反复提醒你的练习题，尤其要避免把压力解释成自我否定。` : '挑战相位不突出，需留意过度依赖舒适区，让潜力停留在“我本来可以”。'];
  const actions = [elTraits[dominantElement].action, qualityTraits[dominantQuality].action, `围绕第${focusHouse}宫建立一个可量化目标：每周记录一次投入、反馈和下一步，不用只凭情绪判断进展。`, '遇到关系或职业选择时，分别写下“我真正想要什么”“我能承担什么”“我需要向谁确认”，再做决定。'];
  const list = items => items.map(item=>`<li>${item}</li>`).join('');
  return `<div class="profile-lead"><div class="profile-eyebrow">PERSONAL MAP · 个性主轴</div><p class="profile-lead-text">${lead}</p><p class="profile-context">${context}</p></div>
    <div class="profile-columns">
      <section class="profile-column profile-strength"><h4>你的优势</h4><ul>${list(strengths)}</ul></section>
      <section class="profile-column profile-challenge"><h4>需要留意</h4><ul>${list(challenges)}</ul></section>
      <section class="profile-column profile-action"><h4>改进方向</h4><ul>${list(actions)}</ul></section>
    </div>`;
}

function buildThemeCards(planetLons, planetHouses, sunSign, moonSign, ascSign, mc, nickname) {
  const signKeys = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
  const name = nickname ? `${nickname}，` : '';
  const mcSign = getSign(mc).sign;
  const sentence = (planet, key) => (PLANET_IN_SIGN[planet][key] || '').split('。')[0] + '。';
  const houseName = h => ['自我','财富','沟通','家庭','创造','健康','关系','转化','探索','事业','社交','灵性'][h-1];
  const themes = [
    {icon:'☉', title:'自我与行动', anchor:`${name}你不是只会想的人，太阳${sunSign.sign.name}与上升${ascSign.sign.name}共同决定了你如何把意愿带到现实。`, text:`<strong>核心方向：</strong>太阳提示你的核心方向：${sentence('sun', signKeys[sunSign.signIndex])}<br><strong>行动方式：</strong>火星的行动方式是：${sentence('mars', signKeys[getSign(planetLons.mars).signIndex])} 它落在第${planetHouses.mars}宫（${houseName(planetHouses.mars)}），意味着你的执行力主要在${houseName(planetHouses.mars)}领域被激活。<br><strong>实践建议：</strong>当你感到卡住时，回到“我真正想创造什么”，比急着回应外界评价更有效。把太阳${sunSign.sign.name}的创造力和火星的行动力结合起来，你会找到最适合的突破口。`, tags:[`太阳第${planetHouses.sun}宫`,`火星第${planetHouses.mars}宫`,`上升${ascSign.sign.name}`]},
    {icon:'☽', title:'情感与关系', anchor:'你需要的不是形式上的陪伴，而是能让情绪被理解、需求被回应的关系。', text:`<strong>情绪底色：</strong>月亮描述你的情绪开关：${sentence('moon', signKeys[moonSign.signIndex])} 它落在第${planetHouses.moon}宫（${houseName(planetHouses.moon)}），意味着你的情感需求与${houseName(planetHouses.moon)}领域深度绑定，只有在这个领域获得满足，你才能真正感到安心。<br><strong>爱情表达：</strong>金星描述你的靠近方式：${sentence('venus', signKeys[getSign(planetLons.venus).signIndex])} 金星在第${planetHouses.venus}宫，暗示你最容易在${houseName(planetHouses.venus)}的场景中建立吸引力。<br><strong>关系功课：</strong>关系里最值得练习的，是把期待说清楚，而不是等待对方猜中。当你能清晰表达"我需要什么"而非"你应该怎样"，关系的质量会显著提升。`, tags:[`月亮第${planetHouses.moon}宫`,`金星第${planetHouses.venus}宫`,`上升${ascSign.sign.name}`]},
    {icon:'☿', title:'思维与沟通', anchor:'你表达的方式，就是别人理解你的入口。', text:`<strong>思维特质：</strong>水星告诉我们：${sentence('mercury', signKeys[getSign(planetLons.mercury).signIndex])}<br><strong>沟通场域：</strong>它落在第${planetHouses.mercury}宫（${houseName(planetHouses.mercury)}），意味着学习、表达与信息处理会在${houseName(planetHouses.mercury)}领域反复成为你的关键课题。你在这个领域有天然的表达欲和信息敏感度。<br><strong>提升方向：</strong>先确认彼此的意思，再追求说服，会让沟通更有力量。水星${getSign(planetLons.mercury).sign.name}的思维习惯是${getSign(planetLons.mercury).sign.element === 'fire' || getSign(planetLons.mercury).sign.element === 'air' ? '快速发散型' : '深度沉淀型'}，在重要对话前给自己整理思路的时间，表达会更精准有力。`, tags:[`水星第${planetHouses.mercury}宫`,`水星${getSign(planetLons.mercury).sign.name}`,`上升${ascSign.sign.name}`]},
    {icon:'♄', title:'事业与成就', anchor:`你的职业路径更适合“逐步建立”，而不是只追一次漂亮的起跑。`, text:`<strong>公众形象：</strong>天顶${mcSign.name}说明你希望被世界看见的方式——${mcSign.element === 'fire' ? '充满热情和创造力，渴望成为焦点和引领者' : mcSign.element === 'earth' ? '稳重可靠、以实绩说话，追求可衡量的成就' : mcSign.element === 'air' ? '善于沟通和连接，通过思想和交流建立影响力' : '敏感细腻、富有同理心，在关怀和深度连接中体现价值'}。<br><strong>成长路径：</strong>木星带来的成长路径是：${sentence('jupiter', signKeys[getSign(planetLons.jupiter).signIndex])} 它落在第${planetHouses.jupiter}宫，提示你在${houseName(planetHouses.jupiter)}领域最容易遇到贵人、机遇和扩展空间。<br><strong>现实约束：</strong>土星则提醒你：${sentence('saturn', signKeys[getSign(planetLons.saturn).signIndex])} 土星在第${planetHouses.saturn}宫，说明${houseName(planetHouses.saturn)}是你必须认真对待、长期经营的领域，逃避这个功课只会让它以更大的压力回来找你。<br><strong>核心建议：</strong>选一个值得长期投入的领域，持续留下作品和信用，会比短期爆发更重要。`, tags:[`天顶${mcSign.name}`,`木星第${planetHouses.jupiter}宫`,`土星第${planetHouses.saturn}宫`]},
    {icon:'◇', title:'财富与价值', anchor:'财富不只关乎收入，也关乎你是否相信自己的时间和能力值得被交换。', text:`<strong>价值来源：</strong>第2宫关联个人资源，第8宫关联共享资源与深层信任。你的金星在第${planetHouses.venus}宫（${houseName(planetHouses.venus)}），提示你容易通过品味、关系或审美建立价值感。${getSign(planetLons.venus).sign.element === 'earth' || getSign(planetLons.venus).sign.element === 'water' ? '你对物质和情感安全有天然的敏感度，适合从事需要审美判断或情感连接的工作。' : '你擅长通过沟通和创意来创造价值，信息、知识和人脉是你的隐形资产。'}<br><strong>消费心理：</strong>当消费、付出或承诺开始让你焦虑时，把“我在换取什么”说具体，会帮助你做出更稳的选择。金星${getSign(planetLons.venus).sign.name}的你需要${getSign(planetLons.venus).sign.element === 'fire' ? '在消费中感受到热情和活力，避免冲动购物后的空虚感' : getSign(planetLons.venus).sign.element === 'earth' ? '有形的回报和物质安全感，储蓄和稳健投资让你安心' : getSign(planetLons.venus).sign.element === 'air' ? '智力上的刺激和社交价值，为知识和人脉投资是明智的' : '情感上的共鸣和精神满足，为体验和感受付费是合理的'}。<br><strong>财富方向：</strong>木星在第${planetHouses.jupiter}宫，暗示你在${houseName(planetHouses.jupiter)}领域的扩张会带动整体财运。`, tags:[`金星第${planetHouses.venus}宫`,`木星第${planetHouses.jupiter}宫`,`第2宫：自我价值`,`第8宫：共享资源`]}
  ];
  return themes.map(theme => `<article class="theme-card"><div class="theme-card-title"><span>${theme.icon}</span><h3>${theme.title}</h3></div><p class="theme-anchor">${theme.anchor}</p><p>${theme.text}</p><div class="theme-tags">${theme.tags.map(tag=>`<span>${tag}</span>`).join('')}</div></article>`).join('');
}

function getAspectInterp(p1, p2, aspectType) {
  const names = {
    sun:"自我意识", moon:"情感世界", mercury:"思维方式",
    venus:"爱情审美", mars:"行动能量", jupiter:"成长扩展",
    saturn:"责任约束", uranus:"变革创新", neptune:"灵性直觉", pluto:"深层转化"
  };

  const interps = {
    "合相": `${names[p1]}与${names[p2]}紧密融合，形成强大的集中能量。这两股力量相互强化，成为你性格中突出的特质。`,
    "六合": `${names[p1]}与${names[p2]}之间存在自然的和谐流动，这种天赋支持你在相关领域顺畅发展。`,
    "刑相": `${names[p1]}与${names[p2]}之间存在内在张力，这种挑战促使你不断成长和突破。虽然可能带来内心矛盾，但也是力量的来源。`,
    "三合": `${names[p1]}与${names[p2]}之间形成和谐的共振，这是你的天赋所在，相关能力往往自然而然地展现。`,
    "对冲": `${names[p1]}与${names[p2]}之间存在对立统一的关系，需要你在两者之间找到平衡点。这种张力可以转化为强大的动力。`
  };

  return interps[aspectType] || "";
}

// ============================================================
// 运势分析模块（事业 · 情感 · 综合）—— 轻量级规则引擎
// ============================================================
function renderFortunes(planetLons, houses, planetHouses, aspects, elementCount, qualityCount, sunSign, moonSign, ascSign, mc) {
  const signKeys = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
  const names = {sun:'太阳',moon:'月亮',mercury:'水星',venus:'金星',mars:'火星',jupiter:'木星',saturn:'土星',uranus:'天王星',neptune:'海王星',pluto:'冥王星'};
  const symbols = {sun:'☉',moon:'☽',mercury:'☿',venus:'♀',mars:'♂',jupiter:'♃',saturn:'♄',uranus:'♅',neptune:'♆',pluto:'♇'};

  function starHtml(score) {
    const full = Math.floor(score);
    const half = score - full >= 0.5;
    let out = `<span class="stars" aria-label="${score.toFixed(1)}星">`;
    for (let i = 0; i < 5; i++) {
      const f = i < full ? 1 : (i === full && half ? 0.5 : 0);
      const fill = f === 1 ? '#e8cf8a' : (f === 0.5 ? 'url(#halfStarGrad)' : 'rgba(232,207,138,.08)');
      out += `<svg viewBox="0 0 24 24"><path d="M12 2.2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3 1.3-6.7-5-4.7 6.8-.8z" fill="${fill}" stroke="${f ? '#e8cf8a' : 'rgba(232,207,138,.35)'}" stroke-width="1.1"/></svg>`;
    }
    return out + '</span>';
  }

  // 每个行星的相位统计
  const benefic = ['trine','sextile'];
  const hard = ['square','opposition'];
  const pAspects = {};
  for (const a of aspects) {
    (pAspects[a.planet1] = pAspects[a.planet1] || []).push({other:a.planet2, type:a.type.cls});
    (pAspects[a.planet2] = pAspects[a.planet2] || []).push({other:a.planet1, type:a.type.cls});
  }
  function aspectScore(key) {
    let s = 0;
    for (const a of pAspects[key] || []) { if (benefic.includes(a.type)) s += 1; else if (hard.includes(a.type)) s -= 1; }
    return s;
  }
  function hasAspect(key, other) {
    return (pAspects[key] || []).some(a => a.other === other);
  }
  const angleH = [1,4,7,10];
  const houseWords = {1:'自我展现与个性表达',2:'财务与自我价值',3:'学习沟通与日常交流',4:'家庭根基与内心安全感',5:'恋爱创造与自我表达',6:'工作健康与日常服务',7:'伴侣合作与一对一关系',8:'深层资源与转化',9:'远行进修与信念',10:'事业成就与公众形象',11:'社交人脉与理想',12:'潜藏灵性与幕后'};

  // ---- 事业运势 ----
  function careerCard() {
    const sunH = planetHouses.sun, marsH = planetHouses.mars, jupH = planetHouses.jupiter, satH = planetHouses.saturn, merH = planetHouses.mercury;
    const sunSignName = sunSign.sign.name, marsSign = getSign(planetLons.mars).sign;
    let score = 3;
    if (angleH.includes(sunH)) score += 1;
    if (angleH.includes(marsH)) score += 0.5;
    if (jupH === 10 || sunH === 10) score += 1;
    if (satH === 10) score -= 0.5;
    score += aspectScore('jupiter') * 0.3 + aspectScore('saturn') * 0.3;
    score = Math.max(1, Math.min(5, score));

    const parts = [];
    parts.push(`<strong>核心动力：</strong>太阳落在第${sunH}宫（${houseWords[sunH]}），事业动力与人生方向集中在${houseWords[sunH]}领域。太阳${sunSignName}的你天生具备${sunSign.sign.element === 'fire' ? '开创热情和领导魄力' : sunSign.sign.element === 'earth' ? '务实稳健和持久耐力' : sunSign.sign.element === 'air' ? '沟通智慧和人际连接力' : '直觉敏锐和共情能力'}，这是你职业发展的核心燃料。`);
    parts.push(`<strong>行动风格：</strong>火星落第${marsH}宫（${houseWords[marsH]}），行动力在${houseWords[marsH]}方面最为突出。火星${marsSign.name}赋予你${marsSign.element === 'fire' ? '果断出击、迅速推进' : marsSign.element === 'earth' ? '稳扎稳打、持久作战' : marsSign.element === 'air' ? '灵活应变、策略先行' : '直觉驱动、顺势而为'}的行动风格，执行与推进主要靠这一领域发力。`);
    parts.push(`<strong>沟通优势：</strong>水星在第${merH}宫（${houseWords[merH]}），意味着你的思维方式天然与${houseWords[merH]}相关。在职场中，你擅长用${getSign(planetLons.mercury).sign.element === 'fire' || getSign(planetLons.mercury).sign.element === 'air' ? '清晰、有说服力的表达' : '深度、有洞察的分析'}来推进事务，沟通是你不可忽视的竞争力。`);
    if (satH === 10) parts.push('<strong>事业考验：</strong>土星正临事业宫（第10宫），职业上压力与责任并重。这不是阻碍，而是宇宙给你的“精英训练营”——只有经历过足够的打磨，你才能在这个领域建立起真正不可撼动的专业地位。');
    if (jupH === 10) parts.push('<strong>事业机遇：</strong>木星加持事业宫，贵人运与扩张机会明显。你容易遇到愿意提携你的前辈，或在关键时刻获得资源支持。职业发展有越做越大的潜力，但要注意不要贪多嚼不烂。');
    if (satH === 6) parts.push('<strong>日常工作：</strong>土星在第6宫暗示日常工作可能带来压力，但这也是培养专业纪律性的过程。你适合建立系统化的工作流程，把重复性任务变成你的护城河。');
    if (aspectScore('saturn') < 0) parts.push('<strong>现实阻力：</strong>土星受到挑战相位影响，职场中容易遇到延迟与阻力。这不是你能力不足，而是时机未到。宜先扎实基础再谈扩张，用作品和信用说话。');
    if (aspectScore('jupiter') > 0) parts.push('<strong>幸运加持：</strong>木星相位顺遂，事业上易获幸运加持。你容易在看似偶然的机会中抓住关键资源，把握合作与学习机会可事半功倍。');
    if (hasAspect('sun','jupiter')) parts.push('<strong>领袖气质：</strong>太阳与木星形成吉相，你具有天然的领袖魅力和扩张力。在团队中容易成为核心人物，适合承担需要影响力和资源整合的角色。');

    const basis = [];
    basis.push(`太阳第${sunH}宫（${sunSignName}） → 核心方向：${houseWords[sunH]}`);
    basis.push(`火星第${marsH}宫（${marsSign.name}） → 行动领域：${houseWords[marsH]}`);
    basis.push(`水星第${merH}宫 → 沟通优势：${houseWords[merH]}`);
    if (satH === 10 || jupH === 10) basis.push(`${satH === 10 ? '土星' : '木星'}落第10宫 → 事业${satH === 10 ? '考验' : '机遇'}`);
    if (hasAspect('sun','jupiter')) basis.push('日木吉相 → 领袖魅力');
    if (aspectScore('saturn') < 0) basis.push('土星受克 → 需稳扎稳打');
    if (aspectScore('jupiter') > 0) basis.push('木星顺遂 → 贵人加持');

    const careerAdvice = satH === 10 ? '把职业目标拆成可见的资历与作品，允许自己用时间换厚度。三年内专注一个领域，你会看到复利效应。' : jupH === 10 ? '主动展示成果、扩大合作半径，把机会变成可持续的资源。但要学会筛选，不是所有机会都值得投入。' : `把${houseWords[sunH]}领域的兴趣转译成一项能被别人看见的专业能力。找到你的独特定位，而不是在红海中和别人拼价格。`;
    const careerStage = angleH.includes(sunH) ? '你正处于需要“被看见”的阶段，主动争取曝光和主导权。' : sunH >= 4 && sunH <= 9 ? '你处于积累和深耕的阶段，静下心来打磨专业能力。' : '你处于探索和定位的阶段，多尝试不同方向，找到真正属于你的赛道。';

    return `<div class="fortune-card fade-in">
      <div class="fortune-head">
        <div class="fortune-title">${vintageIcon('mars')}<span>事业运势</span></div>
        ${starHtml(score)}
      </div>
      <p>${parts.slice(0,3).join('')}</p>
      <ul class="basis-list">${basis.slice(0,3).map(b => `<li>${b}</li>`).join('')}</ul>
      <div class="fortune-extra">
        <p>${parts.slice(3).join('')}</p>
        <div class="fortune-guidance"><div><b>优势</b> ${angleH.includes(sunH) ? '目标感和存在感较强，适合承担主责，容易成为团队核心。' : '你能在长期积累中形成自己的方法论，专业深度是你的壁垒。'}</div><div><b>留意</b> 不要只忙于证明自己，忽略节奏、边界和可持续性。学会说“不”也是职场必修课。</div><div><b>阶段提示</b> ${careerStage}</div><div><b>行动建议</b> ${careerAdvice}</div></div>
        ${basis.length > 3 ? `<ul class="basis-list">${basis.slice(3).map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>
      <button class="fortune-toggle" type="button" onclick="toggleFortune(this)">查看完整运势</button>
    </div>`;
  }

  // ---- 情感运势 ----
  function loveCard() {
    const venusH = planetHouses.venus, moonH = planetHouses.moon, marsH = planetHouses.mars;
    const venusSign = getSign(planetLons.venus).sign, moonSignName = moonSign.sign.name;
    let score = 3;
    if (venusH === 7 || venusH === 5) score += 1;
    if (moonH === 4 || moonH === 7) score += 0.5;
    if (hasAspect('venus','jupiter') || hasAspect('venus','moon')) score += 1;
    if (hasAspect('venus','saturn') || hasAspect('venus','pluto')) score -= 1;
    score += aspectScore('venus') * 0.2;
    score = Math.max(1, Math.min(5, score));

    const parts = [];
    parts.push(`<strong>爱情底色：</strong>金星落第${venusH}宫（${houseWords[venusH]}），你的爱情观与吸引力主要体现在${houseWords[venusH]}方面。金星在${venusSign.name}更添${getElementTraits(venusSign.element)}的底色——${venusSign.element === 'fire' ? '热烈直接、敢于追求' : venusSign.element === 'earth' ? '稳重踏实、重视质感' : venusSign.element === 'air' ? '轻松有趣、重视交流' : '温柔深沉、渴望灵魂共鸣'}。`);
    parts.push(`<strong>情感需求：</strong>月亮${moonSignName}落在第${moonH}宫（${houseWords[moonH]}），内在情感需求渴望${houseWords[moonH]}带来的安全感。只有当${houseWords[moonH]}这个领域稳定了，你才能真正放松下来投入感情。`);
    parts.push(`<strong>激情表达：</strong>火星在第${marsH}宫（${houseWords[marsH]}），你的欲望和激情在${houseWords[marsH]}领域最容易被点燃。火星${getSign(planetLons.mars).sign.name}的你在亲密关系中${getSign(planetLons.mars).sign.element === 'fire' ? '主动热情，喜欢征服与被征服的张力' : getSign(planetLons.mars).sign.element === 'earth' ? '稳重持久，用行动而非言语表达爱意' : getSign(planetLons.mars).sign.element === 'air' ? ' playful且好奇，喜欢智力上的挑逗和刺激' : '直觉敏锐，渴望深度情感融合'}。`);
    if (venusH === 7) parts.push('<strong>关系舞台：</strong>金星正临伴侣宫（第7宫），亲密关系是你人生的重要舞台。你不是那种可以随意恋爱的人，一旦进入关系就会认真对待。魅力在长期相处中愈发凸显，但也需要注意不要把伴侣理想化。');
    if (venusH === 5) parts.push('<strong>恋爱天赋：</strong>金星落恋爱宫（第5宫），浪漫细胞活跃，恋爱中充满热情与表现欲。你喜欢追逐与被追逐的感觉，恋爱对你来说是一场充满创意的游戏。');
    if (hasAspect('venus','saturn')) parts.push('<strong>现实考验：</strong>金星与土星形成挑战相位，感情中易有现实压力或责任牵绊。你可能在感情中过于谨慎，或因现实因素而压抑真实感受。需要学会信任与放手，不要让恐惧阻止你体验爱。');
    if (hasAspect('venus','jupiter')) parts.push('<strong>感情幸运：</strong>金星与木星吉相，爱情运常有贵人祝福，关系发展顺遂而丰盛。你容易遇到条件优越的伴侣，或在感情中获得意想不到的礼物和机会。');
    if (hasAspect('moon','pluto')) parts.push('<strong>深度转化：</strong>月亮与冥王星形成相位，你的情感世界深刻而强烈。你不满足于表面的关系，渴望灵魂层面的融合。这种深度让你在感情中极具魅力，但也容易因过度执着而受伤。');
    if (moonH === 4) parts.push('<strong>家庭根基：</strong>月亮在第4宫，你对家庭的情感需求极为强烈。一个温馨、安全的家庭环境是你情感满足的基础。在选择伴侣时，家庭观念的契合度对你至关重要。');

    const basis = [];
    basis.push(`金星第${venusH}宫（${venusSign.name}） → ${houseWords[venusH]}`);
    basis.push(`月亮第${moonH}宫（${moonSignName}） → 情感需求：${houseWords[moonH]}`);
    basis.push(`火星第${marsH}宫（${getSign(planetLons.mars).sign.name}） → 激情表达：${houseWords[marsH]}`);
    if (hasAspect('venus','jupiter')) basis.push('金木吉相 → 感情幸运');
    if (hasAspect('venus','saturn')) basis.push('金土挑战 → 需经营');
    if (hasAspect('mars','venus')) basis.push('金火互动 → 激情在线');
    if (hasAspect('moon','pluto')) basis.push('月冥相位 → 深度情感');

    const loveAdvice = venusH === 7 ? '把伴侣当作平等的合作者，定期沟通共同目标与边界。不要让“应该”取代“想要”。' : venusH === 5 ? '享受恋爱的过程，但不要把激情等同于承诺。给关系一点时间沉淀，你会发现真正的兼容性。' : `在${houseWords[venusH]}之外，为关系保留稳定的陪伴时间，不要只用忙碌或付出来表达爱。学习用对方需要的方式去爱，而不是你习惯的方式。`;
    const lovePattern = moonSign.sign.element === venusSign.element ? '你的情感需求（月亮）和爱情表达（金星）同频，一旦找到对的人，你会感到内外一致、非常自在。' : '你的情感需求（月亮）和爱情表达（金星）存在差异——你可能喜欢某类人，但和这类人在一起时内心的安全感却不够。这种张力需要你有意识地整合。';

    return `<div class="fortune-card fade-in">
      <div class="fortune-head">
        <div class="fortune-title">${vintageIcon('venus')}<span>情感运势</span></div>
        ${starHtml(score)}
      </div>
      <p>${parts.slice(0,3).join('')}</p>
      <ul class="basis-list">${basis.slice(0,3).map(b => `<li>${b}</li>`).join('')}</ul>
      <div class="fortune-extra">
        <p>${parts.slice(3).join('')}</p>
        <div class="fortune-guidance"><div><b>优势</b> ${hasAspect('venus','jupiter') ? '容易在关系中感受到支持和欣赏，感情运势整体顺畅。' : '你有明确的喜好，也愿意用实际方式投入关系，这种真诚是感情的基石。'}</div><div><b>内在模式</b> ${lovePattern}</div><div><b>留意</b> 不要把猜测、牺牲或冷处理当成安全感，重要感受需要被说出来。沉默不是金，在关系中它是锈。</div><div><b>改进</b> ${loveAdvice}</div></div>
        ${basis.length > 3 ? `<ul class="basis-list">${basis.slice(3).map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>
      <button class="fortune-toggle" type="button" onclick="toggleFortune(this)">查看完整运势</button>
    </div>`;
  }

  // ---- 综合运势 ----
  function overallCard() {
    let score = 3;
    const elNames = {fire:'火',earth:'土',air:'风',water:'水'};
    let beneficCount = 0, hardCount = 0;
    for (const a of aspects) { if (benefic.includes(a.type.cls)) beneficCount++; else if (hard.includes(a.type.cls)) hardCount++; }
    score += (beneficCount - hardCount) * 0.3;
    const domEl = Object.entries(elementCount).sort((a,b)=>b[1]-a[1])[0][0];
    const secEl = Object.entries(elementCount).sort((a,b)=>b[1]-a[1])[1] ? Object.entries(elementCount).sort((a,b)=>b[1]-a[1])[1][0] : domEl;
    if (elementCount[domEl] >= 4) score += 0.5;
    score = Math.max(1, Math.min(5, score));

    const parts = [];
    parts.push(`<strong>核心架构：</strong>太阳${sunSign.sign.name} × 月亮${moonSign.sign.name} × 上升${ascSign.sign.name}构成你的核心能量三角。太阳决定核心方向，月亮左右内在情绪，上升塑造外在形象——三者的组合形成你独特的生命节奏。当太阳的意志、月亮的需求与上升的姿态相互配合时，你会感到内外一致、充满能量。`);
    parts.push(`<strong>能量底色：</strong>主导元素为${elNames[domEl]}元素，星盘整体气质偏${getElementTraits(domEl)}。${domEl === 'fire' ? '你是那种需要目标和热情来驱动的人，没有使命感的日子会让你感到空虚。' : domEl === 'earth' ? '你是那种需要稳定和可预见性来安心的人，过于混乱的环境会消耗你的能量。' : domEl === 'air' ? '你是那种需要交流和新知来保持活力的人，被孤立或重复会让你窒息。' : '你是那种需要情感连接和深度体验来感到充实的人，表面的社交无法满足你。'}${secEl !== domEl ? `同时${elNames[secEl]}元素也不弱，这让你兼具${getElementTraits(secEl)}的特质，在处理问题时可以从多个维度切入。` : ''}`);
    parts.push(`<strong>相位格局：</strong>${beneficCount > hardCount ? `本命盘吉相位多于挑战相位（吉${beneficCount} : 硬${hardCount}），整体运势底色偏顺遂。你像是顺风航行的船，遇到困难也较易化解或有贵人相助。但顺境中也有隐患——太容易得到的东西，你可能不会珍惜。` : hardCount > beneficCount ? `本命盘挑战相位偏多（吉${beneficCount} : 硬${hardCount}），成长课题较重。你的人生更像是一场修炼，每一次突破都会带来深刻的自我提升。这些挑战不是惩罚，而是宇宙为你定制的成长课程。` : `本命盘吉凶相位相当（吉${beneficCount} : 硬${hardCount}），运势起伏均衡。你既有顺遂的时候，也有需要咬牙坚持的时刻。关键在于发挥自主性——你的选择比星象更能决定结局。`}`);
    if (elementCount[domEl] >= 5) parts.push(`<strong>能量集中：</strong>${elNames[domEl]}元素在星盘中极度集中，你的性格特质非常鲜明，容易在擅长的领域做出突出成绩。但也要警惕盲点——过度依赖${domEl === 'fire' ? '冲动和直觉' : domEl === 'earth' ? '保守和固执' : domEl === 'air' ? '理智而忽略感受' : '情绪而忽略现实'}可能让你错失其他维度的成长。`);
    if (Object.values(elementCount).some(c => c === 0)) {
      const missing = Object.entries(elementCount).find(([k,v]) => v === 0)[0];
      parts.push(`<strong>能量缺口：</strong>${elNames[missing]}元素在星盘中缺席，这意味着${missing === 'fire' ? '你可能缺乏主动出击的勇气，需要刻意练习自我激励和冒险精神' : missing === 'earth' ? '你可能不太擅长落地执行，需要建立系统化的方法来把想法变成现实' : missing === 'air' ? '你可能在社交和沟通中感到吃力，有意识地扩展人际圈对你很重要' : '你可能在情感表达上有所保留，学习识别和表达感受是你的成长方向'}。这不是缺陷，而是你需要有意识补充的能量。`);
    }

    const basis = [];
    basis.push(`主导元素：${elNames[domEl]}${secEl !== domEl ? ' + ' + elNames[secEl] : ''}`);
    basis.push(`吉凶相位：${beneficCount} 吉 / ${hardCount} 硬`);
    basis.push(`日月升：${sunSign.sign.name} · ${moonSign.sign.name} · ${ascSign.sign.name}`);
    basis.push(`模式分布：开创${qualityCount["开创"]} · 固定${qualityCount["固定"]} · 变动${qualityCount["变动"]}`);
    if (Object.values(elementCount).some(c => c === 0)) {
      const missing = Object.entries(elementCount).find(([k,v]) => v === 0)[0];
      basis.push(`缺${elNames[missing]}元素 → 刻意补充`);
    }

    const overallAdvice = hardCount > beneficCount ? '一次只处理一个核心课题，把压力转化为具体习惯，不要同时要求自己完成所有改变。你的星盘在考验你，也在锻造你。' : beneficCount > hardCount ? '不要只等待顺势而为；选择一个最重要的天赋，持续输出并接受真实反馈。顺境中最大的风险是 complacency（自满）。' : '关键在于平衡——既不要被好运冲昏头脑，也不要被挑战吓退。培养一个稳定的日常routine，它会在起伏中给你锚定。';
    const lifeTheme = sunSign.sign.element === moonSign.sign.element ? '你的内外需求相对一致，做自己时最有力量。人生的功课不是“成为谁”，而是“活出自己”。' : '你的内外需求存在张力，外在追求和内在感受有时会打架。这种张力也是你丰富性的来源——你比单一元素的人更有适应力和层次感。';

    return `<div class="fortune-card fade-in">
      <div class="fortune-head">
        <div class="fortune-title">${vintageIcon('sun')}<span>综合运势</span></div>
        ${starHtml(score)}
      </div>
      <p>${parts.slice(0,2).join('')}</p>
      <ul class="basis-list">${basis.slice(0,3).map(b => `<li>${b}</li>`).join('')}</ul>
      <div class="fortune-extra">
        <p>${parts.slice(2).join('')}</p>
        <div class="fortune-guidance"><div><b>优势</b> 你拥有可被整合的天赋组合，关键时刻能调动不同面向解决问题。星盘是你的资源库，不是判决书。</div><div><b>人生主题</b> ${lifeTheme}</div><div><b>留意</b> 评分只是当前结构的摘要，不能替代你的选择，也不意味着事情一定会发生。你是自己命运的作者，星盘只是笔墨。</div><div><b>改进</b> ${overallAdvice}</div></div>
        ${basis.length > 3 ? `<ul class="basis-list">${basis.slice(3).map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>
      <button class="fortune-toggle" type="button" onclick="toggleFortune(this)">查看完整运势</button>
    </div>`;
  }

  const container = document.getElementById('fortune-container');
  if (container) {
    container.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="halfStarGrad"><stop offset="50%" stop-color="#e8cf8a"/><stop offset="50%" stop-color="rgba(232,207,138,.08)"/></linearGradient></defs></svg><div class="fortune-grid">${careerCard()}${loveCard()}${overallCard()}</div>`;
  }
}

function toggleFortune(btn) {
  const card = btn.closest('.fortune-card');
  const open = card.classList.toggle('expanded');
  btn.textContent = open ? '收起运势' : '查看完整运势';
}

// ============================================================
// 结果区二级视图
// ============================================================
function switchResultView(view) {
  document.querySelectorAll('[data-result-view]').forEach(btn => btn.classList.toggle('active', btn.dataset.resultView === view));
  document.querySelectorAll('[data-result-panel]').forEach(panel => panel.classList.toggle('active', panel.dataset.resultPanel === view));
}

function switchInsightView(view) {
  document.querySelectorAll('[data-insight-view]').forEach(btn => {
    if (btn.dataset.insightView === view) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  document.querySelectorAll('[data-insight-panel]').forEach(panel => {
    if (panel.dataset.insightPanel === view) panel.classList.add('active');
    else panel.classList.remove('active');
  });
}

// ============================================================
// 城市搜索
// ============================================================
const cityInput = document.getElementById('cityInput');
const cityDropdown = document.getElementById('cityDropdown');

cityInput.addEventListener('input', function() {
  const query = this.value.trim().toLowerCase();
  if (query.length < 1) {
    cityDropdown.classList.remove('show');
    return;
  }
  const matches = CITIES.filter(c => c.name.toLowerCase().includes(query) || (c.country && c.country.toLowerCase().includes(query))).slice(0, 8);
  if (matches.length === 0) {
    cityDropdown.classList.remove('show');
    return;
  }
  cityDropdown.innerHTML = matches.map(c => `<div data-idx="${CITIES.indexOf(c)}">${c.name} <span style="color:var(--text-dim);font-size:0.8rem">${c.country || ''} (${c.lat.toFixed(1)}°, ${c.lon.toFixed(1)}°, UTC${c.tz>=0?'+':''}${c.tz})</span></div>`).join('');
  cityDropdown.classList.add('show');
});

cityDropdown.addEventListener('click', function(e) {
  const item = e.target.closest('div[data-idx]');
  if (!item) return;
  const idx = parseInt(item.dataset.idx);
  selectedCity = CITIES[idx];
  cityInput.value = selectedCity.name;
  cityDropdown.classList.remove('show');
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.city-input-wrap')) {
    cityDropdown.classList.remove('show');
  }
});

// ============================================================
// 示例数据 & 初始化
// ============================================================
function loadExample() {
  document.getElementById('nickname').value = '小月';
  document.getElementById('birthDate').value = '1990-06-15';
  document.getElementById('birthTime').value = '14:30';
  syncPickersFromInputs();
  selectedCity = CITIES.find(c => c.name === '北京');
  cityInput.value = '北京';
  generateChart();
}

// 检查 localStorage 恢复上次数据
(function() {
  const last = localStorage.getItem('astro_last');
  if (last) {
    try {
      const data = JSON.parse(last);
      document.getElementById('nickname').value = data.nickname || '';
      document.getElementById('birthDate').value = data.date;
      document.getElementById('birthTime').value = data.time;
      syncPickersFromInputs();
      cityInput.value = data.city || '';
      if (data.houseSystem) {
        document.getElementById('houseSystem').value = data.houseSystem;
        syncHouseCards();
        updateHouseSystemHint();
      }
    } catch(e) {}
  }
})();

// ============================================================
// 历史记录
// ============================================================
const HISTORY_KEY = 'astro_history';
function getHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch(e) { return []; }
}
function saveHistoryEntry(entry) {
  let list = getHistory().filter(h => !(h.nickname === entry.nickname && h.dateVal === entry.dateVal && h.timeVal === entry.timeVal && h.city === entry.city));
  list.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 10)));
  renderHistoryList();
}
function renderHistoryList() {
  const list = getHistory();
  const sec = document.getElementById('history-section');
  const box = document.getElementById('history-list');
  if (!sec || !box) return;
  if (!list.length) { sec.hidden = true; return; }
  sec.hidden = false;
  box.innerHTML = list.map((h, i) => `<div class="history-item">
    <span class="h-name">${h.nickname || '未命名'}</span>
    <span class="h-meta">${h.dateVal} ${h.unknownTime ? '时间未知' : h.timeVal} · ${h.city || ''}</span>
    <span class="h-signs">日${h.sun || ''} · 月${h.moon || ''} · 升${h.asc || ''}</span>
    <button type="button" onclick="loadHistory(${i})">载入</button>
    <button type="button" class="h-del" onclick="deleteHistory(${i})" aria-label="删除该记录">✕</button>
  </div>`).join('');
}
function loadHistory(i) {
  const h = getHistory()[i];
  if (!h) return;
  document.getElementById('nickname').value = h.nickname || '';
  document.getElementById('birthDate').value = h.dateVal;
  document.getElementById('birthTime').value = h.timeVal;
  document.getElementById('unknownTime').checked = !!h.unknownTime;
  updateUnknownTimeState();
  syncPickersFromInputs();
  const match = CITIES.find(c => h.city && (c.name === h.city || c.name.startsWith(h.city) || h.city.startsWith(c.name.split(' ')[0])));
  if (match) { selectedCity = match; cityInput.value = match.name; } else { selectedCity = null; cityInput.value = h.city || ''; }
  if (h.houseSystem && !h.unknownTime) {
    document.getElementById('houseSystem').value = h.houseSystem;
    syncHouseCards();
    updateHouseSystemHint();
  }
  generateChart(400);
}
function deleteHistory(i) {
  const list = getHistory();
  list.splice(i, 1);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  renderHistoryList();
  showToast('已删除该记录');
}
renderHistoryList();

// ============================================================
// 生成流程：Loading 动画 + 滚动到结果
// ============================================================
const origGenerate = generateChart;
generateChart = function(minMs = 1200) {
  const loading = document.getElementById('chart-loading');
  const t0 = Date.now();
  loading.classList.add('show');
  loading.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    origGenerate();
    const wait = Math.max(0, minMs - (Date.now() - t0));
    setTimeout(() => {
      loading.classList.remove('show');
      loading.setAttribute('aria-hidden', 'true');
      if (document.getElementById('results-section').style.display !== 'none') {
        document.getElementById('results-section').scrollIntoView({behavior:'smooth', block:'start'});
      }
    }, wait);
  }, 60);
};

// ============================================================
// 聚焦星盘浮层
// ============================================================
const focusOverlay = document.getElementById('chart-focus-overlay');
function closeFocusOverlay() {
  focusOverlay.classList.remove('show');
  focusOverlay.setAttribute('aria-hidden', 'true');
}
document.getElementById('chart-focus-button').addEventListener('click', () => {
  const inner = document.getElementById('chart-container-inner');
  if (!inner.querySelector('svg')) { showToast('请先生成星盘'); return; }
  document.getElementById('chart-focus-content').innerHTML = inner.innerHTML;
  focusOverlay.classList.add('show');
  focusOverlay.setAttribute('aria-hidden', 'false');
});
document.getElementById('chart-focus-close').addEventListener('click', closeFocusOverlay);
focusOverlay.addEventListener('click', e => { if (e.target === focusOverlay) closeFocusOverlay(); });

// ============================================================
// 回到星盘 & 阅读进度
// ============================================================
const backBtn = document.getElementById('back-to-top');
const progressBar = document.getElementById('reading-progress-bar');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  backBtn.classList.toggle('show', y > 600);
  const doc = document.documentElement;
  const total = doc.scrollHeight - doc.clientHeight;
  if (progressBar) progressBar.style.width = `${total > 0 ? Math.min(100, y / total * 100) : 0}%`;
}, {passive: true});
backBtn.addEventListener('click', () => {
  const target = document.getElementById('results-section').style.display !== 'none'
    ? document.getElementById('chart-panel') : document.getElementById('input-section');
  if (target) target.scrollIntoView({behavior:'smooth', block:'center'});
});

// ============================================================
// 分享卡片（纯 SVG 生成 + PNG 导出）
// ============================================================
function buildShareSvg() {
  const d = lastChartData;
  const W = 600, H = 800;
  const planetKeys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  const elColor = {fire:'#d98a76',earth:'#8fb894',air:'#d6bd6a',water:'#86a8cc'};
  const cx = 300, cy = 505, rOut = 128, rIn = 100, rP = 76;
  const xy = (lon, r) => {
    const rad = (lon - d.asc + 180) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  };
  let mini = `<circle cx="${cx}" cy="${cy}" r="${rOut + 10}" fill="rgba(201,168,76,.04)" stroke="rgba(201,168,76,.5)" stroke-width="1.2"/>`;
  mini += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="none" stroke="rgba(201,168,76,.3)" stroke-width="1"/>`;
  for (let i = 0; i < 12; i++) {
    const [x1, y1] = xy(i * 30, rOut + 10), [x2, y2] = xy(i * 30, rIn);
    mini += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(201,168,76,.3)" stroke-width=".7"/>`;
    const [tx, ty] = xy(i * 30 + 15, (rOut + rIn) / 2 + 8);
    mini += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" fill="${elColor[SIGNS[i].element]}" font-size="15">${SIGNS[i].symbol}</text>`;
  }
  const positions = planetKeys.map(k => ({key: k, lon: d.planetLons[k], base: d.planetLons[k]})).sort((a, b) => a.lon - b.lon);
  for (let i = 1; i < positions.length; i++) if (positions[i].lon - positions[i-1].lon < 14) positions[i].lon = positions[i-1].lon + 14;
  for (const p of positions) {
    const [px, py] = xy(p.lon % 360, rP);
    const col = elColor[getSign(d.planetLons[p.key]).sign.element];
    mini += `<text x="${px}" y="${py}" text-anchor="middle" dominant-baseline="central" fill="${col}" font-size="15" font-weight="700">${PLANET_SYMBOLS[p.key]}</text>`;
  }
  const three = [
    ['太阳', d.sun.symbol, d.sun.name], ['月亮', d.moon.symbol, d.moon.name], ['上升', d.ascSign.symbol, d.ascSign.name]
  ];
  let bigThree = '';
  three.forEach(([label, sym, name], i) => {
    const x = 130 + i * 170;
    bigThree += `<text x="${x}" y="296" text-anchor="middle" fill="#9a9789" font-size="13" letter-spacing="4">${label}</text>
      <text x="${x}" y="340" text-anchor="middle" fill="#e8cf8a" font-size="34">${sym}</text>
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
    <text x="300" y="128" text-anchor="middle" fill="#fbf7ec" font-size="30" font-weight="700" font-family="Songti SC,SimSun,serif">${d.nickname ? escapeAttr(d.nickname) + '的星盘' : '我的星盘'}</text>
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
  const ov = document.getElementById('share-overlay');
  ov.classList.add('show');
  ov.setAttribute('aria-hidden', 'false');
}
function closeShareOverlay() {
  const ov = document.getElementById('share-overlay');
  ov.classList.remove('show');
  ov.setAttribute('aria-hidden', 'true');
}
document.getElementById('share-close').addEventListener('click', closeShareOverlay);
document.getElementById('share-overlay').addEventListener('click', e => { if (e.target.id === 'share-overlay') closeShareOverlay(); });
function copyShareText() {
  if (!lastChartData) return;
  const d = lastChartData;
  const text = `✦ ${d.nickname ? d.nickname + '的' : '我的'}星盘档案 ✦\n${d.dateVal}${d.unknownTime ? '（出生时间未知）' : ' ' + d.timeVal} · ${(d.city || '').split(',')[0]}\n太阳 ${d.sun.name} ${d.sun.symbol} · 月亮 ${d.moon.name} ${d.moon.symbol} · 上升 ${d.ascSign.name} ${d.ascSign.symbol}\n${d.coreLine}\n—— 来自「星盘查询器」`;
  navigator.clipboard.writeText(text).then(() => showToast('文案已复制'), () => showToast('复制失败'));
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

// ============================================================
// 首次使用引导
// ============================================================
const GUIDE_STEPS = [
  {icon:'✦', title:'欢迎来到星盘查询器', text:'输入你的出生日期、时间与城市，就能生成一张专属于你的本命星盘。不知道确切时间也可以，勾选「时间未知」即可。'},
  {icon:'☉', title:'看懂你的星盘图', text:'星盘图展示十颗行星的位置与彼此的能量连线。点击任意行星，页面会自动跳到它的详细解读。'},
  {icon:'☽', title:'阅读解读与运势', text:'「主题视角」按自我、情感、思维、事业、财富五个领域讲述；「行星视角」保留完整的占星细节，适合深入探索。'}
];
let guideIdx = 0;
function renderGuideStep() {
  const s = GUIDE_STEPS[guideIdx];
  document.getElementById('guide-icon').textContent = s.icon;
  document.getElementById('guide-title').textContent = s.title;
  document.getElementById('guide-text').textContent = s.text;
  document.getElementById('guide-dots').innerHTML = GUIDE_STEPS.map((_, i) => `<i class="${i === guideIdx ? 'on' : ''}"></i>`).join('');
  document.getElementById('guide-next').textContent = guideIdx === GUIDE_STEPS.length - 1 ? '开始体验' : '下一步';
}
function closeGuide() {
  document.getElementById('guide-overlay').classList.remove('show');
  try { localStorage.setItem('astro_guided', '1'); } catch(e) {}
}
document.getElementById('guide-skip').addEventListener('click', closeGuide);
document.getElementById('guide-next').addEventListener('click', () => {
  if (guideIdx < GUIDE_STEPS.length - 1) { guideIdx++; renderGuideStep(); } else closeGuide();
});
window.addEventListener('load', () => {
  try {
    if (!localStorage.getItem('astro_guided')) {
      guideIdx = 0;
      renderGuideStep();
      setTimeout(() => document.getElementById('guide-overlay').classList.add('show'), 700);
    }
  } catch(e) {}
});

// ESC 关闭所有浮层
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeFocusOverlay();
    closeShareOverlay();
    hideAspectPopover();
  }
});

// 如果 URL 带 ?demo=1，自动加载示例（用于预览/截图）
if (location.search.includes('demo')) {
  window.addEventListener('load', () => setTimeout(loadExample, 300));
}
