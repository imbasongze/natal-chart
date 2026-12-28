// 两个离线入口只维护一份模板。检查改名、移动素材时容易遗漏的相对路径。
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');

test('两个入口保持一致，页面 ID 唯一，控件都指向实际存在的内容',()=>{
  assert.equal(html,fs.readFileSync(path.join(root,'星盘查询器.html'),'utf8'),'请运行 node scripts/sync-entry.cjs');
  const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),match=>match[1]);
  const targets=new Set(ids);
  assert.equal(targets.size,ids.length);
  for(const [,id] of html.matchAll(/(?:aria-controls="|aria-labelledby="|aria-describedby="|href="#|for=")([^"]+)"/g)) {
    assert.ok(targets.has(id),'找不到控件所引用的元素 '+id);
  }
});

test('离线入口的脚本、样式和图片路径存在，所有脚本可解析',()=>{
  const refs = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map(match=>match[1]);
  assert.ok(refs.length>0);
  const files = new Set(refs);
  // 在大小写不敏感的文件系统上也核对实际文件名。
  for(const file of files) {
    let current=root;
    for(const segment of file.split('/')){
      assert.ok(fs.readdirSync(current).includes(segment),'找不到资源 '+file);
      current=path.join(current,segment);
    }
    assert.ok(fs.statSync(current).size>0,'空文件 '+file);
    if(file.endsWith('.js')) new vm.Script(fs.readFileSync(current,'utf8'),{filename:file});
    if(file.endsWith('.css')){
      for(const [,url] of fs.readFileSync(current,'utf8').matchAll(/url\(['"]?([^'")]+)['"]?\)/g)){
        if(!/^(#|data:)/.test(url)) files.add(path.posix.join(path.posix.dirname(file),url));
      }
    }
  }
});
