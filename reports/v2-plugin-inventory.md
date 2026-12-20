# V2.0 插件、技能与 MCP 盘点报告

> 扫描时间：2026-12-20 · 仅记录当前环境真实存在并核验的 Skills 与 MCP

## 1. 已安装相关 SEO / 设计 / 工程 Skills
| 技能名称 | 用途 | 本轮状态 |
|---|---|---|
| `bing-blog-seo` | 中文博客 Bing/Google 选题、抓取检查、去重 | 可用（优先级高于 `zh-blog-seo`） |
| `zh-blog-seo` | 补充意图分析与内链规划 | 可用（按需） |
| `seo-audit` | 技术 SEO 与结构化审计原则 | 可用 |
| `schema` | JSON-LD 类型与合规核验 | 可用 |
| `ai-seo` | AI 搜索引用与 llms.txt 策略 | 可用 |
| `content-strategy` | 内容集群与关键词归属 | 可用 |
| `site-architecture` | URL 层级与内链架构 | 可用 |
| `impeccable` | 前端视觉与排版一致性 | 可用 |

## 2. 已连接 MCP 服务
| MCP 服务 | 状态 | 用途 |
|---|---|---|
| `chrome-devtools` | 已连接 | 浏览器渲染、截图、视口溢出检查与计算样式验证 |
| `astro-docs` | 已连接 | 仅用于 Astro 项目（本项目为 VitePress，本轮无需调用） |

## 3. 外部授权平台状态
- Bing Webmaster Tools：未授权接入 API（本轮不声称已提交或已收录）
- Google Search Console：未授权接入 API（本轮不声称已提交或已收录）
- IndexNow：已内置 `scripts/indexnow.mjs`（需用户提供真实 `INDEXNOW_KEY` 后生效）
