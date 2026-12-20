import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const REPORTS_DIR = path.resolve('reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

if (!fs.existsSync(DIST_DIR)) {
  console.error('[audit] dist/ not found. Run npm run build first.')
  process.exit(1)
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'assets' || entry.name === 'pagefind') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (entry.name.endsWith('.html')) out.push(full)
  }
  return out
}

const htmlFiles = walk(DIST_DIR)
const warnings = []
const brokenLinks = []
let withCanonical = 0
let withJsonLd = 0
let withDesc = 0

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
  if (rel === '404.html') continue
  const html = fs.readFileSync(file, 'utf8')
  if (/<link[^>]+rel="canonical"/.test(html)) withCanonical++
  else warnings.push(`Missing canonical: ${rel}`)

  if (/<script[^>]+type="application\/ld\+json"/.test(html)) withJsonLd++
  else warnings.push(`Missing JSON-LD: ${rel}`)

  if (/<meta[^>]+name="description"/.test(html)) withDesc++
  else warnings.push(`Missing meta description: ${rel}`)

  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1])
  for (const href of hrefs) {
    if (href.startsWith('/assets/') || href.startsWith('/pagefind/') || href === '/favicon.svg' || href === '/logo.svg' || href === '/og-default.svg' || href === '/sitemap.xml' || href === '/rss.xml' || href === '/llms.txt') continue
    const targetPath = href.endsWith('/')
      ? path.join(DIST_DIR, href, 'index.html')
      : path.join(DIST_DIR, href)
    const targetAlt = href.endsWith('.html') ? targetPath : path.join(DIST_DIR, href, 'index.html')
    if (!fs.existsSync(targetPath) && !fs.existsSync(targetAlt)) {
      brokenLinks.push(`${rel} -> ${href}`)
    }
  }
}

const checks = {
  sitemap: fs.existsSync(path.join(DIST_DIR, 'sitemap.xml')),
  robots: fs.existsSync(path.join(DIST_DIR, 'robots.txt')),
  rss: fs.existsSync(path.join(DIST_DIR, 'rss.xml')),
  pagefind: fs.existsSync(path.join(DIST_DIR, 'pagefind/pagefind.js')),
  htaccess: fs.existsSync(path.join(DIST_DIR, '.htaccess')),
  llms: fs.existsSync(path.join(DIST_DIR, 'llms.txt'))
}

const totalPages = htmlFiles.filter((f) => path.basename(f) !== '404.html').length
const report = `# 技术 SEO 审计报告（tizigo.wiki）

> 审计时间：2026-12-20 · 构建产物目录：\`docs/.vitepress/dist\`

## 1. 核心指标
- 构建 HTML 页面数（不含 404）：**${totalPages}**
- 含 Canonical 页面数：**${withCanonical} / ${totalPages}**
- 含 Meta Description 页面数：**${withDesc} / ${totalPages}**
- 含 JSON-LD 结构化数据页面数：**${withJsonLd} / ${totalPages}**
- 异常警告数：**${warnings.length}**
- 站内死链数：**${brokenLinks.length}**

## 2. 必备静态产物
| 文件 | 状态 |
|---|---|
| \`sitemap.xml\` | ${checks.sitemap ? '已生成' : '缺失'} |
| \`robots.txt\` | ${checks.robots ? '已生成' : '缺失'} |
| \`rss.xml\` | ${checks.rss ? '已生成' : '缺失'} |
| \`pagefind/pagefind.js\` | ${checks.pagefind ? '已生成' : '缺失'} |
| \`.htaccess\` | ${checks.htaccess ? '已就绪' : '缺失'} |
| \`llms.txt\` | ${checks.llms ? '已就绪' : '缺失'} |

## 3. 异常明细
${warnings.length ? warnings.map((w) => `- [WARN] ${w}`).join('\n') : '- 无元数据缺失警告。'}
${brokenLinks.length ? brokenLinks.map((b) => `- [DEAD LINK] ${b}`).join('\n') : '- 未检测到站内死链。'}
`

fs.writeFileSync(path.join(REPORTS_DIR, 'technical-seo.md'), report, 'utf8')
console.log(`[audit] Pages: ${totalPages}, Canonical: ${withCanonical}, JSON-LD: ${withJsonLd}, Warnings: ${warnings.length}, Broken links: ${brokenLinks.length}`)
console.log('[audit] Assets:', JSON.stringify(checks))
if (brokenLinks.length > 0) {
  console.error('BROKEN LINKS:\n' + [...new Set(brokenLinks)].slice(0, 30).join('\n'))
  process.exit(1)
}
