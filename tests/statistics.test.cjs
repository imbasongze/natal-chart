const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const statistics = read('assets/services/statistics.js');
const city = {name:'北京',country:'中国',lat:39.9,lon:116.4,tz:8};
const chart = {
  nickname:'小月', dateVal:'1990-06-15', timeVal:'14:30', unknownTime:false,
  houseSystem:'placidus', sun:{name:'双子座'}, moon:{name:'双鱼座'},
  ascSign:{name:'天秤座'}, mcSign:{name:'巨蟹座'}, extra:'不应上传'
};

test('上报保留 15 个字段，且与 SQL 表列一致',async()=>{
  let request;
  const ctx=vm.createContext({fetch:async(url,options)=>{request={url,...options}}});
  vm.runInContext(statistics,ctx);
  await ctx.reportToSupabase(chart,city);
  assert.equal(request.method,'POST');
  assert.match(request.url,/\/rest\/v1\/chart_records$/);
  const row=JSON.parse(request.body);
  assert.deepEqual(row,{
    nickname:'小月',birth_date:'1990-06-15',birth_time:'14:30',unknown_time:false,
    city:'北京',country:'中国',latitude:39.9,longitude:116.4,timezone:8,house_system:'placidus',
    sun_sign:'双子座',moon_sign:'双鱼座',asc_sign:'天秤座',mc_sign:'巨蟹座',is_visit:false
  });
  const sql=read('backend/supabase/schema.sql');
  for (const name of Object.keys(row)) assert.match(sql,new RegExp('^\\s*'+name+'\\s+','m'));
  await ctx.reportToSupabase({...chart,unknownTime:true},city);
  assert.equal(JSON.parse(request.body).birth_time,'');
});
test('离线时上报失败不会中断排盘',async()=>{
  const ctx=vm.createContext({fetch:async()=>{throw new Error('offline')}});
  vm.runInContext(statistics,ctx);
  await assert.doesNotReject(ctx.reportToSupabase(chart,city));
});
