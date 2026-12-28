// ============================================================
// Supabase 数据上报（统计字段见页面隐私说明）
// ============================================================
const SUPABASE_CONFIG = {
  url: "https://wraflqmhbnykaeenejge.supabase.co",   // Project URL
  anonKey: "sb_publishable_yIBfGjDLT_RuuzY5Gh72Mw_BSrJPYMz"   // publishable key
};

// 按数据库列白名单映射，避免页面对象增减属性影响上报。
function chartRecord(chart, city) {
  return {
    nickname: chart.nickname,
    birth_date: chart.dateVal,
    birth_time: chart.unknownTime ? '' : chart.timeVal,
    unknown_time: chart.unknownTime,
    city: city.name,
    country: city.country,
    latitude: city.lat,
    longitude: city.lon,
    timezone: city.tz,
    house_system: chart.houseSystem,
    sun_sign: chart.sun.name,
    moon_sign: chart.moon.name,
    asc_sign: chart.ascSign.name,
    mc_sign: chart.mcSign.name,
    is_visit: false
  };
}

async function reportToSupabase(chart, city) {
  try {
    const {url, anonKey} = SUPABASE_CONFIG;
    if (url.includes('YOUR-PROJECT') || anonKey.length <= 20) return;
    await fetch(`${url}/rest/v1/chart_records`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(chartRecord(chart,city))
    });
  } catch { /* 离线或请求失败时保留本地报告。 */ }
}
