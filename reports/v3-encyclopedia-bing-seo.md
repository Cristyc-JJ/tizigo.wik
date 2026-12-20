# 梯子GO（tizigo.wiki）30 篇百科扩建与 Bing / Google SEO 验收报告

> 实测日期：2026-12-20 · 技能执行：\`bing-blog-seo\`（\`overlap.mjs\` + \`check.mjs\`）

## 1. 核心实测结果
- **全站页面总数**：**116** 页（新增 **30** 篇 \`/network/\` 深度百科词条，6 大分区 × 5 篇）
- **全站有效纯中文字符总数**：**160,479** 字
- **达到 ≥ 4,000 纯中文字符的独立文章**：**30** 篇（新写 30 篇全部位于 **4,203–6,348** 纯中文字符之间）
- **\`bing-blog-seo/scripts/overlap.mjs\`（\`docs/network/\`，38 文件）**：\`duplicateTitles: []\`、\`repeatedParagraphs: []\`
- **\`bing-blog-seo/scripts/check.mjs\`（\`docs/.vitepress/dist\`）**：\`html: 116\`、\`reachable: 116\`、\`xmlFiles: 1\`、\`mappedFiles: 116\`、\`findings: 0\`、\`issues: []\`
- **\`npm.cmd run check / build / audit\`**：116/116 Canonical、116/116 JSON-LD、0 警告、0 死链、Pagefind 索引 **116 页 / 42,736 词**

## 2. 按 \`bing-blog-seo\` 分级汇报

### 必须修复
- **无**。静态 HTML 可达性（116/116）、Sitemap 映射（116/116）、Canonical（116/116）、JSON-LD（116/116）、重复标题与长段落（0）、站内死链（0）全部通过。

### 建议优化
- 其余存量 80 篇页面（选购、排障、客户端、AI 单页等）后续可按搜索表现分批扩充至 2,000–4,000 字以上。
- 生产部署后建议在 Cloudflare Pages / Apache 复核 \`X-Robots-Tag\`、HTTPS 301 与尾斜线规范化，并确保 \`https://tizigo.wiki/sitemap.xml\` 返回 \`200 application/xml\`。

### 需后台确认（无授权未代操作）
- **Bing Webmaster Tools**：部署后提交 \`https://tizigo.wiki/sitemap.xml\`，并在 URL Inspection 抽检首页、\`/ranking/\`、\`/network/\` 及首批重点百科词条。
- **Google Search Console**：部署后验证域名并提交 \`sitemap.xml\`。
- **IndexNow**：如需启用，请提供真实 \`INDEXNOW_KEY\` 并运行 \`npm.cmd run indexnow\`，上线后仅提交新增或实质更新的 URL。

## 3. 上线后 7 天抓取与 28 天曝光观察清单
- **第 1–7 天（抓取阶段）**：确认 \`robots.txt\` 与 \`sitemap.xml\` 均返回 200；观察 Bing / Google 后台 Crawl Stats 是否有 404/5xx；抽查 5–10 篇新词条是否进入“已发现/已抓取”。
- **第 8–28 天（索引与曝光阶段）**：记录哪些主题词条率先获得展示（如协议对比、CN2 GIA/AS9929、Fake-IP、DNS 泄漏、AI 地区检测），根据真实查询词补强内链与 FAQ。
- 声明：提交 Sitemap / IndexNow 不等于必然收录，本报告不承诺排名或流量。
