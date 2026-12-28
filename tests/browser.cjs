// 使用独立的 Chrome 上下文。测试期间在页面内替换 fetch，不访问统计数据库。
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const fs = require('node:fs');
const base = name=>pathToFileURL(path.join(__dirname,'..',name)).href;
const out = process.env.ASTRO_SCREENSHOTS;
if (out) fs.mkdirSync(out,{recursive:true});
const errors = [];
let browser;
async function pageFor(width,height,mobile=false){
  const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
  page.setDefaultTimeout(4000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  await page.route(/^https?:/,route=>route.abort());
  await page.addInitScript(()=>{
    window.testRecords=[];
    window.fetch=async (url,options)=>{
      if(!url.endsWith('/chart_records')) throw new Error('Unexpected fetch');
      window.testRecords.push(JSON.parse(options.body));
      return new Response('',{status:201});
    };
  });
  return page;
}
async function snapshot(page,name) {
  await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished.catch(()=>{}))));
  const size = await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  assert.equal(...size,name+' has horizontal overflow');
  const overflow = await page.evaluate(()=>[...document.querySelectorAll(
    'dialog[open],.panel,.chapter-index,.chapters,.result-nav,.summary-header,.event,.day-summary,.day-readings,#day-picker,#day-picker button,.samples,.samples li,#period-themes,#systems,.example-overview,.topbar,.history-item,.share-actions-row,.aspect-popover,.city-input-wrap,.segmented,.chart-tooltip'
  )].filter(el=>el.clientWidth && el.scrollWidth>el.clientWidth+1).map(el=>el.id||el.className));
  assert.deepEqual(overflow,[],name+' inner overflow: '+overflow.join(', '));
  assert.doesNotMatch(await page.locator('body').innerText(),/undefined|NaN|\[object Object\]/);
  if(out) await page.screenshot({path:path.join(out,name+'.png'),fullPage:!/^(help|selected|popover|houses)-/.test(name)&&!await page.locator('dialog[open]').count()});
}
async function preview(page,suffix='') {
  const state = ()=>page.evaluate(()=>({
    saved:{...localStorage}, records:testRecords, url:location.href,
    fields:Array.from(document.querySelectorAll('#birth-form input, #birth-form select'),el=>[el.value,el.checked,el.disabled])
  }));
  const before = await state();
  await page.locator('.form-heading button').click();
  await page.locator('#example-preview').waitFor();
  assert.ok(await page.locator('#results-section').isHidden());
  assert.equal(await page.locator('#example-signs dd').count(),3);
  assert.equal(await page.locator('#example-wheel [role=button]').count(),0);
  await snapshot(page,'example'+suffix);
  for (const key of ['love','today']) {
    const previous = await page.locator('#example-reading').innerText();
    await page.locator('[data-preview='+key+']').click();
    assert.notEqual(await page.locator('#example-reading').innerText(),previous);
  }
  if (suffix) await page.locator('#example-preview form button').click();
  else await page.keyboard.press('Escape');
  assert.ok(await page.locator('#example-preview').isHidden());
  assert.deepEqual(await state(),before);
}
async function checkChart(page) {
  assert.equal(await page.locator('.planet-node').count(),10);
  const clearance = await page.evaluate(()=>{
    const nodes = [...document.querySelectorAll('.planet-node circle')].map(el=>el.getBoundingClientRect());
    return Math.min(...nodes.flatMap((n,i)=>nodes.slice(i+1).map(m=>Math.hypot(n.x-m.x,n.y-m.y)-n.width)));
  });
  assert.ok(clearance>=0,'planet glyphs overlap');
}
async function checkBreakpoints() {
  const page=await pageFor(1024,720);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Disabled','SecurityError')}});
  });
  await page.goto(base('index.html')+'?demo=1');
  assert.ok(await page.locator('#guide-overlay').isHidden());
  await page.goto(base('index.html'));
  await page.locator('#guide-overlay').waitFor();
  await page.keyboard.press('Escape');
  await page.reload();
  assert.ok(await page.locator('#guide-overlay').isHidden(),'sessionStorage fallback');
  await page.fill('#cityInput','北京');
  await page.locator('.generate').click();
  await page.locator('#results-section').waitFor();
  const widths=[360,374,375,376,414,500,560,561,680,681,810,811,1000,1001,1020,1021];
  for (const width of widths) {
    await page.setViewportSize({width,height:740});
    const issues=await page.evaluate(()=>{
      const problems=[];
      const inspect=label=>{
        const nodes=document.querySelectorAll('.panel,.row,.topbar,.brand,.result-nav,.segmented,.chapter-index,.chapters,#day-picker button,.summary-header,.example-overview,dialog[open],.calendar-toolbar,.intro,.disclosure');
        for(const el of [document.documentElement,...nodes]){
          if(el.clientWidth && el.scrollWidth>el.clientWidth+1) problems.push(label+' '+(el.id||el.className||el.tagName));
        }
      };
      const click=selector=>document.querySelector(selector).click();
      click('.report-toolbar button');
      inspect('home');
      click('.form-heading button');
      inspect('example');
      click('#example-preview .close');
      click('.generate');
      inspect('overview');
      click('[data-result-view="insights"]');
      inspect('themes');
      click('[data-reading-mode="houses"]');
      inspect('houses');
      click('[data-result-view="fortune"]');
      click('[data-range="30"]');
      inspect('calendar');
      return problems;
    });
    assert.deepEqual(issues,[],width+' px '+issues.join(', '));
  }
  await page.close();
  console.log('Storage fallback and '+widths.length+' additional breakpoint widths OK');
}
async function verify() {
  assert.equal(fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),fs.readFileSync(path.join(__dirname,'../星盘查询器.html'),'utf8'));
  browser=await chromium.launch({channel:'chrome',headless:true});
  const p=await pageFor(1440,900);
  const click=selector=>p.locator(selector).first().click();
  const field=id=>p.locator('#'+id);
  const esc=()=>p.keyboard.press('Escape');
  await p.goto(base('index.html'));
  await field('guide-overlay').waitFor();
  await snapshot(p,'guide');
  await click('#guide-overlay form button');
  await p.reload();
  assert.ok(await field('guide-overlay').isHidden());
  assert.equal(await p.locator('.brand small').innerText(),'牛衣古柳卖黄瓜');
  await snapshot(p,'home');
  for(const dialog of ['guide-overlay','history-section','privacy']){
    const opener={'guide-overlay':'.topbar nav button:last-child','history-section':'.topbar nav button:first-child',privacy:'.disclosure button'}[dialog];
    await click(opener);
    assert.ok(await field(dialog).isVisible());
    await esc();
  }
  await click('.generate');
  assert.ok(await field('form-error').innerText());
  await field('birthYear').selectOption('2024');
  await field('birthMonth').selectOption('1');
  await field('birthDay').selectOption('31');
  await field('birthMonth').selectOption('2');
  assert.equal(await field('birthDay').inputValue(),'29');
  await field('birthYear').selectOption('2023');
  assert.equal(await field('birthDay').inputValue(),'28');
  await click('[data-value=equal]');
  await click('.help');
  assert.equal(await p.locator('.help').getAttribute('aria-expanded'),'true');
  assert.ok(await field('systems').isVisible());
  await click('.help');
  assert.equal(await p.locator('.help').getAttribute('aria-expanded'),'false');
  assert.ok(await field('systems').isHidden());
  await field('unknownTime').check();
  assert.ok(await field('birthHour').isDisabled());
  await field('unknownTime').uncheck();
  assert.equal(await field('houseSystem').inputValue(),'equal');
  assert.equal(await field('birthHour').inputValue(),'14');
  await field('cityInput').fill('上海');
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Enter');
  await field('cityInput').fill('不在库里的城市');
  await click('.generate');
  assert.equal(await p.evaluate(()=>window.testRecords.length),0);
  await field('cityInput').fill('London');
  await field('nickname').fill('小月<&照');
  await click('.generate');
  await field('results-section').waitFor();
  await checkChart(p);
  const record=await p.evaluate(()=>window.testRecords[0]);
  assert.deepEqual(Object.keys(record).sort(),['nickname','birth_date','birth_time','unknown_time','city','country','latitude','longitude','timezone','house_system','sun_sign','moon_sign','asc_sign','mc_sign','is_visit'].sort());
  assert.equal(record.city,'伦敦 London');
  assert.equal(record.nickname,'小月<&照');
  assert.equal(record.house_system,'equal');
  assert.match(await field('summary-header').innerText(),/小月<&照/);
  assert.match(await field('portrait').innerText(),/日月升合读/);
  await click('.aspect-item');
  assert.ok(await field('aspect-popover').isVisible());
  await esc();
  await click('#chart-focus-button');
  await field('chart-focus-overlay').waitFor();
  await click('#chart-zoom');
  assert.ok(await field('chart-focus-content').evaluate(el=>el.scrollWidth>el.clientWidth*1.9));
  await click('#chart-zoom');
  await click('.planet-node[data-planet=venus]');
  assert.ok(await p.locator('[data-planet-reading=venus]').isVisible());
  await click('[data-result-view=overview]');
  await click('[data-planet-row=moon] button');
  assert.ok(await p.locator('[data-planet-reading=moon]').isVisible());
  assert.equal(await p.locator('[data-planet-reading]').count(),10);
  await click('[data-reading-mode=houses]');
  assert.equal(await p.locator('#house-readings article').count(),12);
  await click('#house-readings [data-chapter="11"]');
  assert.match(await field('house-readings').innerText(),/第12宫/);
  assert.match(await field('house-readings').innerText(),/对宫 · 第6宫/);
  assert.equal(await p.locator('.house-wheel-label').textContent(),'第12宫');
  await snapshot(p,'houses');
  await click('[data-reading-mode=patterns]');
  assert.equal(await p.locator('.stars svg').count(),15);
  await click('.fortune-toggle');
  assert.ok(await p.locator('.fortune-extra').first().isVisible());
  await click('.score-details summary');
  assert.match(await p.locator('.score-details').first().innerText(),/按半星取整/);
  await snapshot(p,'patterns');
  await click('[data-reading-mode=themes]');
  assert.equal(await p.locator('#theme-cards article').count(),8);
  await click('#theme-cards [data-chapter="6"]');
  await click('#theme-cards article:visible .copy-btn');
  await field('toast').waitFor();
  await click('#theme-cards article:visible .related-house');
  assert.match(await p.locator('#house-readings article:visible').innerText(),/第5宫 · 创作与恋爱/);
  await click('[data-result-view=fortune]');
  const first=await field('daily').innerText();
  assert.equal(await p.locator('[data-day]').count(),7);
  await click('[data-day="4"]');
  assert.notEqual(await field('daily').innerText(),first);
  await click('[data-range="30"]');
  assert.equal(await p.locator('[data-day]').count(),30);
  await click('[data-shift="1"]');
  assert.notEqual(await field('daily').innerText(),first);
  await click('#today');
  assert.equal(await field('daily').innerText(),first);
  assert.equal(await p.locator('#period-themes section').count(),2);
  for (const event of await p.locator('#upcoming button').all()) {
    const key=await event.getAttribute('data-contact');
    await event.click();
    const top=p.locator('.day-readings section').first();
    assert.equal(await top.getAttribute('data-contact'),key);
    assert.equal(await top.locator('details[open] .samples li').count(),4);
  }
  assert.equal(await p.evaluate(()=>window.testRecords.length),1);
  await click('#share-card-btn');
  await field('share-overlay').waitFor();
  const [file]=await Promise.all([p.waitForEvent('download'),click('#share-overlay .btn-primary')]);
  assert.equal(path.extname(file.suggestedFilename()),'.png');
  const png=fs.readFileSync(await file.path());
  assert.equal(png.readUInt32BE(16),1200);
  assert.equal(png.readUInt32BE(20),1600);
  await esc();
  await click('.report-toolbar button:first-child');
  await field('unknownTime').check();
  await click('.generate');
  await field('results-section').waitFor();
  assert.equal(await p.locator('.big-three>div').count(),2);
  assert.match(await field('portrait').innerText(),/太阳与月亮合读/);
  assert.equal(await p.locator('.related-house').count(),0);
  assert.equal(await p.locator('#planet-table-body tr').count(),10);
  assert.doesNotMatch(await field('results-section').textContent(),/第\s*\d+\s*宫|上升星座|本命月亮 ·/);
  await click('#share-card-btn');
  assert.doesNotMatch(await field('share-preview').textContent(),/上升/);
  await esc();
  assert.equal(await p.evaluate(()=>testRecords[1].birth_time),'');
  await p.reload();
  assert.ok(await field('unknownTime').isChecked());
  await click('.topbar nav button:first-child');
  assert.equal(await p.locator('.history-item').count(),2);
  await click('.history-item button:first-child');
  await field('results-section').waitFor();
  assert.equal(await p.locator('.big-three>div').count(),2);
  await click('.topbar nav button:first-child');
  await click('.delete');
  assert.equal(await p.locator('.history-item').count(),1);
  await esc();
  await click('.report-toolbar button:first-child');
  await preview(p);
  await p.goto(base('index.html')+'?demo=1');
  assert.equal(await p.evaluate(()=>testRecords.length),0);
  assert.equal(await p.locator('.big-three>div').count(),3);
  await snapshot(p,'overview');
  await click('[data-result-view=insights]');
  await snapshot(p,'reading');
  await click('[data-result-view=fortune]');
  await snapshot(p,'forecast');
  console.log('Desktop, form, privacy fields, history, overlays, unknown-time, chart interactions, export and forecasts OK');
  for (const width of [320,390,568,639,768,900,901,1024,1280]){
    const mobile=await pageFor(width,width===639?846:width===568?320:width<600?844:800,width<=768);
    await mobile.emulateMedia({reducedMotion:'reduce'});
    await mobile.goto(base('星盘查询器.html'));
    await mobile.locator('#guide-overlay').waitFor();
    await snapshot(mobile,'guide-'+width);
    await mobile.keyboard.press('Escape');
    await snapshot(mobile,'home-'+width);
    await mobile.locator('.help').click();
    await mobile.locator('#systems').evaluate(el=>el.scrollIntoView({block:'center'}));
    await snapshot(mobile,'help-'+width);
    await preview(mobile,'-'+width);
    await mobile.goto(base('星盘查询器.html')+'?demo=1');
    await mobile.locator('#results-section').waitFor();
    assert.equal(await mobile.evaluate(()=>testRecords.length),0);
    if (width===320 || width===639) {
      await mobile.locator('.report-toolbar button:first-child').click();
      await mobile.fill('#nickname','W'.repeat(20));
      await mobile.fill('#cityInput','London');
      await mobile.locator('.generate').click();
      await mobile.locator('#results-section').waitFor();
      await snapshot(mobile,'long-name-'+width);
      await mobile.locator('.topbar nav button:first-child').click();
      await snapshot(mobile,'history-'+width);
      await mobile.keyboard.press('Escape');
      await mobile.locator('[data-result-view=insights]').click();
      await mobile.locator('[data-reading-mode=planets]').click();
      await mobile.locator('.interp-card').evaluateAll(nodes=>nodes.forEach(node=>node.open=true));
      await snapshot(mobile,'all-planets-'+width);
      await mobile.locator('[data-reading-mode=patterns]').click();
      for (const button of await mobile.locator('.fortune-toggle').all()) await button.click();
      await mobile.locator('.score-details').evaluateAll(nodes=>nodes.forEach(node=>node.open=true));
      await snapshot(mobile,'patterns-'+width);
      await mobile.locator('[data-reading-mode=houses]').click();
      await mobile.locator('#house-readings [data-chapter="11"]').click();
      await snapshot(mobile,'houses-'+width);
      await mobile.reload();
    }
    await snapshot(mobile,'chart-'+width);
    await checkChart(mobile);
    if ([320,568,639].includes(width)){
      await mobile.locator('#share-card-btn').click();
      await snapshot(mobile,'share-'+width);
      await mobile.keyboard.press('Escape');
      await mobile.locator('.aspect-item').first().click();
      await snapshot(mobile,'popover-'+width);
      const inside=await mobile.locator('#aspect-popover').evaluate(el=>{
        const r=el.getBoundingClientRect();
        return r.width>0 && r.height>0 && r.left>=0 && r.top>=0 && r.right<=innerWidth && r.bottom<=innerHeight;
      });
      assert.ok(inside,'popover at '+width);
      await mobile.keyboard.press('Escape');
      await mobile.locator('#back-to-top').click();
      await mobile.waitForFunction(()=>scrollY===0);
    }
    for (const tab of ['insights','fortune']) {
      await mobile.locator('[data-result-view='+tab+']').click();
      await snapshot(mobile,tab+'-'+width);
    }
    await mobile.locator('[data-range="30"]').click();
    await mobile.locator('[data-day="29"]').click();
    await snapshot(mobile,'month-'+width);
    await mobile.locator('#upcoming button').first().click();
    await snapshot(mobile,'selected-'+width);
    await mobile.close();
    console.log('Width '+width+' OK');
  }
  await checkBreakpoints();
  assert.deepEqual(errors,[]);
}
verify().catch(e=>{console.error(e,errors);process.exitCode=1}).finally(()=>browser?.close());
