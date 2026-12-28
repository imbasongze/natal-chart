// 保留两份可离线打开的入口和各自已有的浏览器存储，模板只编辑 index.html。
const fs = require('node:fs');
const path = require('node:path');
const src = path.resolve(__dirname,'../index.html');
const dest = path.resolve(__dirname,'../星盘查询器.html');
if (!fs.existsSync(dest) || !fs.readFileSync(src).equals(fs.readFileSync(dest))) {
  fs.copyFileSync(src,dest);
}
