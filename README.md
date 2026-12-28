# 星盘查询器 · Astrolabe

作者　牛衣古柳卖黄瓜

中文本命星盘和行运日历，使用原生 HTML、CSS 和 JavaScript。排盘、解读、行运和图片导出都在浏览器里完成。项目直接使用本地素材，无须构建。

## 打开与试读

双击 [index.html](index.html) 或 [星盘查询器.html](星盘查询器.html)。两个文件旁边都需要完整的 `assets/` 目录。也可以在项目根目录运行本地服务。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

- [首页](http://127.0.0.1:8080/) 首次打开自动显示使用指南。之后可以从右上角重新打开。宫位系统旁有「展开说明」，可直接比较三种分宫方式。
- 「查看示例」在弹窗中试读小月的星盘，提供自我、关系和今日行运三个片段。关闭后保留原表单。
- [完整示例报告](http://127.0.0.1:8080/?demo=1) 供调试报告页使用。两种示例均不会保存历史、覆盖上次排盘或向 Supabase 提交记录。

## 阅读报告

- **星盘总览**提供日月升合读、十颗行星和主要相位。点行星或表格行直达对应解读，点相位线查看两颗行星的关系。放大后支持两倍缩放和局部滚动。
- **深度解读**涵盖自我、关系、沟通、事业、金钱、家庭、创作与朋友。每个主题都附有练习，出生时间已知时可以继续阅读相关宫位。十二宫内容包含宫头、落入的行星、宫主星去向和对宫。
- **行星详解与本命倾向**涵盖 120 组落座、120 组落宫以及 45 对行星的相位场景。可展开查看事业、情感与综合倾向的星级依据。星级来自固定的本命盘规则，不随日期变化。
- **行运预测**可选 7 天或 30 天。每天优先显示角差最小的三组相位，其余可以展开。点击「生活场景与日内变化」对比四次采样。时段主题按涉及同一本命点的日期去重计数。从精选日期进入时，对应解读会排在当天首位。
- **历史与分享**支持回看和删除本地记录、复制解读和分享文案、下载 1200 × 1600 的 PNG。

## 计算范围

内置 114 个城市，使用固定 UTC 偏移，不包含历史夏令时及历史时区变更。支持 Placidus、整宫制和等宫制。出生时间不详时按出生地正午估算，隐藏四轴、落宫及依赖宫位的星级，仍可阅读太阳与月亮的合读、元素分布和性格画像。月亮星座及相关相位可能有偏差。

行运按设备当地时间每天 0、6、12、18 点采样。行运月亮的容许度为 2.5°，天王星、海王星及冥王星为 1°，其他行星为 2°。本命目标为日、月、水、金、火、木、土、上升点及天顶。出生时间不详时排除本命月亮、上升点和天顶。

本工具使用简化天文算法估算星体位置。采样可能遗漏短时变化，显示的时刻仅指采样时间。占星解读仅供娱乐与自我观察。

## 数据说明

点击「生成我的星盘」成功排盘，或从历史记录重新生成时，页面会尝试向项目的 Supabase 表 `chart_records` 提交记录。内容包括昵称、出生日期、出生时间、时间不详标记、城市、国家或地区、经纬度、时区、分宫方式、太阳星座、月亮星座、上升星座、天顶星座和记录类型，共 15 个字段。时间不详时出生时间字段为空，星座按当地正午估算。数据库另记提交时间。统计请求失败不影响报告。浏览示例、切换章节、查看行运或分享均不发起统计请求。

浏览器通过 `astro_last` 和 `astro_history` 保存上次正式生成时的资料及最近 10 条星盘。删除本地记录不会删除已提交的数据。分享卡片和文案含昵称及出生资料，分享前请确认内容。

`astro_guide_seen` 只记录是否展示过使用指南。优先使用本地存储，无法使用时尝试会话存储。所有存储都被禁用时，刷新可能重新显示。更换浏览器、清理站点数据或切换本地文件入口也可能重新引导。想复测首次访问时，只需清除这个标记，保留出生资料和历史。

## 按修改目标找文件

| 修改目标 | 相关文件 |
| --- | --- |
| 页面结构、作者署名、使用指南、宫位说明和隐私文案 | [index.html](index.html) |
| 表单、历史记录、正式生成入口 | [assets/app.js](assets/app.js) |
| 首访判断和示例弹窗 | [guide.js](assets/guide.js)、[guide.css](assets/guide.css) |
| 全站排版、移动布局和配色 | [styles.css](assets/styles.css) |
| 星空、月亮与图标 | [assets/media/](assets/media/)、[sky.js](assets/sky.js)、[素材制作记录](docs/artwork.md) |
| 城市、行星落座与上升 | [cities.js](assets/content/cities.js)、[placements.js](assets/content/placements.js) |
| 日月升合读、主题、相位和落宫文案 | [portrait.js](assets/content/portrait.js)、[themes.js](assets/content/themes.js)、[aspects.js](assets/content/aspects.js)、[houses.js](assets/content/houses.js) |
| 事业与关系文案、倾向评分 | [content/patterns.js](assets/content/patterns.js)、[patterns.js](assets/patterns.js) |
| 排盘计算、分宫与相位 | [astro.js](assets/astro.js) |
| 组合本命解读、绘制星盘、展示报告 | [readings.js](assets/readings.js)、[chart.js](assets/chart.js)、[report.js](assets/report.js) |
| 行运文案、每日练习、行运采样 | [content/transits.js](assets/content/transits.js)、[transits.js](assets/transits.js) |
| 行运日历交互和版式 | [forecast.js](assets/forecast.js)、[forecast.css](assets/forecast.css) |
| 分享卡片与导出 | [share.js](assets/share.js) |
| 前端统计字段和请求 | [services/statistics.js](assets/services/statistics.js) |
| Supabase 表和策略定义 | [backend/supabase/schema.sql](backend/supabase/schema.sql) |

网页采用按顺序加载的 `defer` 脚本，便于通过本地文件直接打开。文案在 `assets/content/`，计算函数只组合资料和盘面，页面负责生成可读的 HTML。替换同名图片或修改已有条目时，只改对应文件即可。新增脚本时在 `index.html` 中把数据放在使用它的脚本之前。数据库定义单独管理，本地编辑 SQL 或切换 Git 版本不会自动修改线上数据库。

## 验证与版本管理

只编辑 `index.html` 这一份页面模板。修改后运行同步脚本更新中文入口，再运行 Node.js 18 或更新版本的测试。

```sh
node scripts/sync-entry.cjs
node --test tests/*.test.cjs
git diff --check
```

浏览器回归测试需要本机 Chrome 和 Node.js 能加载的 Playwright。测试在独立浏览器环境中运行，模拟统计接口并拦截外部请求。覆盖首次打开、试读、历史与分享、星盘交互、长昵称、解读、行运、存储受限及 26 种视口宽度。用 `ASTRO_SCREENSHOTS` 指定可选的截图目录。

```sh
node tests/browser.cjs
```

原版保留在 `main` 的 `aca1521`，上一版在 `feature/astrolabe-readings` 的 `e7d6468`。本次在 `feature/guided-readings` 上开发。可按目录查看独立的改动历史。

```sh
git log --oneline e7d6468..HEAD
git log --oneline -- assets/content
git log --oneline -- assets/media
git log --oneline -- backend/supabase assets/services
git diff e7d6468..HEAD -- assets/content
```

现有 `deploy.sh` 会修改远程仓库配置并推送 `main` 或 `master`。在功能分支上执行它不会自动发布当前改版。日常本地预览和测试不需要部署。
