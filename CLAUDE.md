# Project: junpingkoch-web.github.io（个人作品集主站）

个人作品集首页，以 bento 卡片网格展示并链接到一系列小型免费网页工具（各自独立仓库），
通过 GitHub Pages 部署。零构建静态站点：没有 npm/构建/测试命令。

## Commands
- 本地预览：无独立命令，用共享的 dev-server 配置（见下方"预览"章节）
- 部署：改完直接 `git push`，GitHub Pages 自动重新发布，没有构建步骤

## 文件结构
- `index.html` — 首页，双入口分流 Hero + 平衡 Bento 卡片网格（14 项一览与下方卡片 100% 对应）
- `site.css` / `site.js` — 2026-12-20 新增零构建共享样式与控制器（瑞士极简风配色令牌、手动 `[data-theme]` 浅/深色切换、`DE / EN / ZH` 三语切换 `siteLang` 持久化与浏览器语言自动匹配兜底 `de`、移动端汉堡菜单、单语响应式 Cookie 横幅）
- `about.html` / `tech-sales.html` / `contact.html` / `privacy.html` / `terms.html` / `impressum.html` — 共享 `site.css` + `site.js` 的核心静态子页；统一页脚含 `LinkedIn` / `GitHub` / `Email` / `Buy Me a Coffee`（`https://www.buymeacoffee.com/junping.koch`）
- `images/` — 卡片配图（统一 3:2 比例；`personal-finance-planner.jpg` 为 2026-12-20 生成的瑞士极简桌面摄影封面）
- `ads.txt` — 真实 AdSense publisher 行，可直接复用，不是占位符
- `sitemap.xml` — **不要手工编辑**，改用 `generate_sitemap.py` 重新生成（见下）
- `llms.txt` — 同步记录全部 14 项工具与博客入口（新增工具或扩展 `zodiac-stars` 年份时同步更新）
- `generate_sitemap.py` — 2026-09-02 新增，一键重生成 `sitemap.xml`。这是全站唯一真正生效的
  sitemap（`robots.txt` 只声明了根仓库这份 + `watch-guide-blog` 自己 Hugo 生成的那份，其余每个
  sibling 工具仓库自己的 `sitemap.xml` 都没被任何 robots.txt 引用，等于死文件，不用管）。
  脚本按 `git remote get-url origin` 解析每个 sibling 仓库的真实部署 slug，**不是拿本地文件夹名**
  ——`watch-valuator` 文件夹实际部署在 `Secondhand-Watch-Valuator/`，两者不一致。新增一个工具/
  给某个工具加子页面（如 `countdown-timer-app/pomodoro/`）后，改脚本顶部的 `SIBLING_REPOS`/
  `SUB_PAGES` 列表再跑一遍，不要手改 XML。
- `check_dead_links.py` — 2026-09-02 新增，全站死链/失效图片排查（`python check_dead_links.py`，
  需要 `pip install beautifulsoup4`）。跟 `generate_sitemap.py` 一样知道所有 sibling 仓库路径，
  同样的坑也同样适用：**根相对路径链接（`/xxx`）不管写在哪个仓库的 HTML 里，都不能按本地文件系统
  解析**——哪怕是这个根仓库自己的首页，链接到 `/ai-resume-builder/` 这类其他工具时，那个路径也只在
  线上共享域名层面成立，本地并不存在这个子目录，第一版脚本把这个当本地死链报了 37 条假阳性。
  外部链接检测对 LinkedIn/Outlook 这类站点会有已知误报（未登录的自动化请求会被重定向到登录页，
  不代表链接真的失效），报告里标了"疑似"的要在真实浏览器里点开确认，不要直接当真死链处理。
- `geo_audit.py` — 2026-09-02 新增，全站 GEO/技术 SEO 健康看板（`python geo_audit.py`，
  纯标准库无需装包）。检查线上域名的 robots.txt（AI 爬虫是否被屏蔽）、sitemap.xml 格式、
  每个页面的 canonical/meta description 长度（用 `.claude/skills/adsense-portfolio-maintenance`
  里那份 CJK 宽度公式）、工具页的 FAQPage/WebApplication schema、法律页可访问性，按
  Critical/High/Medium/Low 生成一份**纯静态**的 `geo_audit_dashboard.html`（已加进
  `.gitignore`，每次跑都会覆盖，不提交）。没有后台服务，复查就是重新跑脚本+刷新文件，
  不支持页面内一键重新检测。**解析线上 HTML 时正则要同时兼容带引号和不带引号的属性值**
  ——`watch-guide-blog` 是 Hugo 构建，压缩输出会把没有空格的属性值（如 `name=description`、
  `href=<url>`）的引号去掉，只匹配 `name="description"` 这种带引号写法会对这个仓库产生假阳性
  （第一版就踩了这个坑，报了"缺 canonical"和"缺 description"两条假问题，其实都在，只是没加引号）。

## 首页 Bento 卡片约定
详细结构规则见 `.claude/rules/bento-card-structure.md`（按路径作用域只在改 `index.html` 时加载）。

## 预览
本地预览服务器配置在**共享文件** `C:\Users\junpi\.claude\.claude\launch.json` 里
（每个 sibling 仓库一个 Python `http.server` 配置块，端口从 5500 递增），
不是这个仓库自己的 `.claude/launch.json`——加新配置要改共享文件。

## 部署流程
1. 改完直接 commit + push 到 `main`
2. GitHub Pages 自动重新发布，无需手动触发
3. Commit 作者身份用 `Junping Koch <junping.koch@gmail.com>`——这是每个仓库单独设置的，不是全局 git config

## Sibling 工具生态
这个仓库是家族站点的入口，链接到一系列独立仓库（watch-price-tracker、alpine-route-planner、
swiss-city-guide、ai-resume-builder 等），每个工具都是零构建静态站，部署在
`https://junpingkoch-web.github.io/<repo-name>/`。给首页加新工具卡片时，要先确认对应工具仓库已经存在并已发布。

## 明确禁止的事
- 不要引入构建工具/框架/npm 依赖——保持零构建静态站的定位，这是整个工具家族的统一约定
- 不要把 `ca-pub-XXXXXXXXXXXXXXX` 占位符误当成真实 ID 替换掉，除非用户明确要求换真实 AdSense 单元
- 新增图片前先在浏览器里视觉确认（截图或用 Read 工具查看图片本身），不要只信 WebFetch 的文字描述——
  之前多次把图标网格描述成"彩色骰子"这类幻觉
- 二维码类图片（如 `images/qr-navigation-poster-a4*.png`）改完之后不要只看着好看就上线——必须实际
  解码验证每个码都指向正确链接（见下方"二维码海报生成流程"），肉眼看着像 QR 码不等于真的能扫

## Claude 工作方式
- **改动前先读一遍相关章节的记忆**（`portfolio-site-bento-redesign`、`junpingkoch-web-tool-ecosystem`），
  避免重新踩已经踩过的坑（如 `align-items:start` 的图片对齐问题、`hidden` 属性被 `display:flex` 覆盖的坑）
- **颜色/视觉方向的选择权在用户**：如果要改配色，提供 3-4 个带 hex 值的命名方案通过选择题问用户，不要单方面替用户决定
- **下载任何素材前需要用户明确同意**：说明文件名、来源、大小，在浏览器里截图确认后再保存到本地
- **零 JS 折叠/展开交互，用 checkbox+label 技巧**：导航栏汉堡菜单（`#nav-toggle`）和首页简介折叠
  （`#bio-toggle`）都是这个模式——`<input type="checkbox">` 放在 `<body>` 早期位置，配对的
  `<label for="...">` 当触发器，用 `~` 兄弟选择器控制目标区域的 `display`。checkbox 要用
  "视觉隐藏但可聚焦"的写法（`position:absolute; width:1px; height:1px; clip:rect(0,0,0,0);`），
  不要直接 `display:none`——否则键盘用户 Tab 不到，无法用空格键触发
- **法律页面（Impressum 等）联系方式含哪些信息，要先问用户**：姓名/邮箱/地址暴露程度是用户自己的
  隐私决定，不要替用户决定要不要公开地址
- **Unsplash 浏览器自动化时好时坏**：曾经出现连续多次 `navigate` 被拒绝、标签页无故关闭、
  截图超时（"Browser pane is not displayed"）。别在同一个方法上反复重试烧掉很多轮——试 2-3 次
  同一种手法不行，就直接跟用户提"要不要改用纯 CSS/SVG 图标（不依赖外部图片，现在就能上线）"这个
  备选方案，别硬耗。纯 SVG 图标要用 `currentColor` 继承颜色，配色复用站点自己的 CSS 变量
  （`--accent`/`--accent-strong`/`--bg`/`--border`），不要写死颜色值

## 二维码海报生成流程（`images/qr-navigation-poster-a4*.png`）
这类"文字+若干真实二维码"的印刷级图片，没有可编辑源文件时按下面流程重新生成，不要直接在图片编辑器里
拼贴或让 AI 画"看起来像"二维码的图案（那种码扫不出来）。两种生成方法都可以，选更顺手的那个，
**但第 5 步"必须验证解码"对两种方法都是硬性要求，不能因为改了生成方法就跳过**：

**方法 A（HTML + 无头 Chrome 截图，适合自定义程度高的布局）：**
1. 用 `api.qrserver.com/v1/create-qr-code/?size=600x600&data=<url>` 给每个真实链接下载一张真二维码 PNG
2. 转 base64 内嵌进一个自包含的 HTML 模板，配色复用站点自己的 CSS 变量（`--bg`/`--surface`/`--border` 等）
3. 用本机 Chrome 的无头截图模式渲染成精确像素尺寸（A4@300dpi = 2480×3508px）：
   `chrome.exe --headless=new --disable-gpu --screenshot="<绝对路径>.png" --window-size=2480,3508 --force-device-scale-factor=1 file:///<绝对路径>.html`
   ——**`--screenshot` 的输出路径必须是绝对路径**，相对路径在这个环境里会报 `Access denied`
4. 内容自然高度几乎不会正好等于目标高度，不要凭 CSS 数值手算——往页面末尾插一个 marker 元素，
   用无头 Chrome 的 `--dump-dom` 读它的 `getBoundingClientRect().bottom` 拿到真实高度，
   再用 `transform: scale(目标高度/实际高度)` 包一层、`margin-left` 居中，保证输出正好是目标像素尺寸

**方法 B（纯 Python，更简单，2026-08-13 起用于海报+单独二维码两种输出，实测两者都可行）：**
`qrcode` 库本地编码（`qr.add_data(url); qr.make(fit=True); qr.make_image(fill_color=..., back_color=...)`，
配色同样取站点的 `--accent-strong`/`--surface`）+ `PIL` 直接在画布上拼版/加文字标签，`img.save(path, dpi=(300,300))`
控制打印尺寸。不用下载第三方生成的图也不用起浏览器，链接本身也不会被上传到任何第三方服务。中文/德语（含
变音符号）加粗标签统一用 `C:\Windows\Fonts\msyhbd.ttc`（微软雅黑粗体）——Windows 默认没有覆盖 CJK 的粗体衬线字体。
标签换行不要硬编码分割点，按空格贪心换行，遇到单个词还是太宽再逐步调小字号重排。

5. **上线前必须验证二维码真的能扫，不管用哪种方法生成的**：
   - 方法 A 的原生做法：用 `getBoundingClientRect()` 拿到每个码在最终图片里的精确坐标，起本地
     `http.server`（file:// 协议下 canvas 会因为跨域被"污染"读不出像素），页面里用 jsQR
     （`cdn.jsdelivr.net/npm/jsqr`）逐个裁剪解码
   - 方法 B 更简单：Python `opencv-python` 的 `cv2.QRCodeDetector().detectAndDecode(img)`（单个文件）
     或 `.detectAndDecodeMulti(img)`（一张图里有多个码，比如整张海报）直接解码，逐一比对解码结果和期望
     URL 是否完全一致——**`cv2.imread` 不支持含中文的路径会静默返回 `None`，要用
     `cv2.imdecode(np.fromfile(path, dtype=np.uint8), cv2.IMREAD_COLOR)` 代替**
   - 2026-08-13 的教训：生成了一整套海报+单独二维码发给用户之后才想起来做这一步验证——这次解码全部
     正确，但流程上属于事后补救，不是本该有的顺序。**验证必须在"发给用户/推送仓库"之前完成，不是之后**
- 需要多语言版本时（如德语版海报/二维码标签），标题/说明文字翻译要贴合各工具在 `index.html` 里已经用过的
  德语措辞（Startseite / Uhren-Blog / Europa-Reise Uhren-Steuerfrei-Rechner / Gebrauchtuhren-Wertschätzer /
  Uhren-Preistrends / Alpen-Routenplaner / Schweizer Stadtreiseführer / KI-Lebenslauf-Generator /
  Tierkreiszeichen-Rechner / Countdown Studio / Zeitzonen-Planer / Zufallsgruppen-Generator），
  不要另起一套新译法造成站内不一致

## 持续维护
每次你需要重复纠正 Claude 同一件事三次以上，就把结论补进这个文件对应章节。
