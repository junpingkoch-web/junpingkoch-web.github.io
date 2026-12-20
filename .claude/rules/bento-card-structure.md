---
paths:
  - "index.html"
---

# Bento 卡片结构约定

新增/修改首页工具卡片时必须遵守：

## DOM 结构（2026-12-20 瑞士极简版更新）
`.bento-card`（放进对应 `.bento-category` 下的 `.bento-grid--2` 或 `.bento-grid--3`）：
- 封面 `.bento-thumb-link`（`<a>` 包 `<img>`，统一 `aspect-ratio: 3/2`，`object-fit: cover`）——不要留空占位或用与摄影卡片风格脱节的简陋占位图
- `.bento-body` 内含：`.bento-meta-row`（单语 `.bento-caption` + `.lang-badge`）→ `<h3 class="bento-title">`（单语 `[data-lang="de|en|zh"]` 切换，无多余 Emoji）→ 单语 `.bento-desc` → `.bento-actions`（`.btn-primary` 主按钮，`#2C2A29` 浅色 + 白字 / `#C6A154` 深色 + `#171512` 深字，确保对比度 ≥ 7:1）→ `<details class="bento-details">` 包住完整三语说明与使用步骤
- 标题层级：卡片标题必须是 `<h3>`（分类标题是 `<h2>`，页面标题是 `<h1>`）

## 三语切换与防闪白机制
- 全站所有 DE/EN/ZH 文本保留在真实 HTML `[data-lang="de|en|zh"]` 区块中（保证爬虫与 AdSense 完整索引）
- 用 `:root[data-lang="x"] [data-lang]:not([data-lang="x"]) { display: none !important; }` 控制显示（`!important` 防止 `display: flex` 覆盖隐藏）
- `<head>` 中 Google Consent Mode 默认拒绝脚本必须严格位于 `gtag/js` 之前；内联同步启动脚本在 `site.css` 之前读取 `siteLang` / `siteTheme` 防闪烁

## 分类顺序（用户明确要求的固定顺序，不要改）
1. Featured Mini Tools（`.bento-grid--2`：AI Resume Builder 在左，Zodiac & Stars 在右）
2. Everyday & Productivity Tools（`.bento-grid--2`，4 卡 2×2：Random Group Generator、World Meeting Time Planner、Countdown Studio 含 Pomodoro/Christmas 子入口、Personal Finance Planner）
3. Travel Tools（`.bento-grid--2`）
4. Watch Tools（`.bento-grid--3`）
5. Blog（永远最后，宽幅 `.blog-feature` 双栏主卡片 + 下方紧凑 `.qr-strip` 二维码海报条）

## 高度对齐与防拉伸（2026-12-20 确认规则）
- 因为所有卡片共享统一 `aspect-ratio: 3/2` 封面，`.bento-grid` 使用 **`align-items: start`**：折叠态视觉齐整，且展开某张卡的 `<details>` 时不会把同排邻近卡片拉高出大片空白
- `2` 卡分类使用 `.bento-grid--2`，`3` 卡分类使用 `.bento-grid--3`，消除右侧孤立空列
- 如果将来某张卡片没有 3:2 封面图，先补图再上线，避免同行高度错位

## 图片来源
- 来自 Unsplash（免授权费，无需署名），下载前必须先视觉确认（截图或用 Read 工具查看图片本身），
  不要只信 WebFetch 对图片的文字描述——曾把社交图标网格描述成"彩色骰子"
- 下载任何图片前需要用户明确同意（文件名/来源/大小）
