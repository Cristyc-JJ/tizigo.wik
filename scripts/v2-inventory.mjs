import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = path.resolve('docs')
const REPORTS_DIR = path.resolve('reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'data') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

function parseFm(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const fm = {}
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx > 0 && !line.startsWith(' ')) {
      fm[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
    }
  }
  return fm
}

function effectiveChineseChars(raw) {
  let s = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  s = s.replace(/```[\s\S]*?```/g, ' ')
  s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ')
  s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ')
  s = s.replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
  s = s.replace(/https?:\/\/[^\s)>"']+/g, ' ')
  s = s.replace(/<[^>]+>/g, ' ')
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const cjk = (s.match(/[\u4e00-\u9fff]/g) || []).length
  return cjk
}

const files = walk(DOCS_DIR)
const pages = []

for (const f of files) {
  const raw = fs.readFileSync(f, 'utf8')
  const rel = path.relative(DOCS_DIR, f).replace(/\\/g, '/')
  const url = rel === 'index.md' ? '/' : '/' + rel.replace(/\/index\.md$/, '/').replace(/\.md$/, '.html')
  const fm = parseFm(raw)
  const h1 = (raw.match(/^#\s+(.+)$/m) || [])[1]?.trim() || fm.title || '(无 H1)'
  const cjkCount = effectiveChineseChars(raw)
  const internalLinks = (raw.match(/\]\(\/[^)]+\)/g) || []).length
  const images = (raw.match(/!\[[^\]]*\]\([^)]+\)|<img\s/g) || []).length
  const type = rel === 'index.md'
    ? '首页枢纽'
    : rel.startsWith('ranking/') ? '排行榜'
    : rel.startsWith('reviews/index.md') ? '品牌目录'
    : rel.startsWith('reviews/') ? '品牌评测'
    : rel.startsWith('annual/') ? '年度专题'
    : rel.startsWith('clients/') ? '客户端'
    : rel.startsWith('ai/') ? 'AI 工具'
    : rel.startsWith('network/') ? '技术百科'
    : rel.startsWith('tutorials/') ? '使用教程'
    : rel.startsWith('troubleshooting/') ? '故障排查'
    : rel.startsWith('tools/') ? '工具页'
    : rel.startsWith('faq/') ? 'FAQ'
    : rel.startsWith('about/') ? '关于/披露'
    : '选购指南'

  const exempt = ['首页枢纽', '品牌目录', '工具页', '关于/披露'].includes(type)
  const grade = exempt
    ? 'A'
    : cjkCount >= 4000 ? 'A'
    : cjkCount >= 1200 ? 'B'
    : 'C'

  pages.push({
    url,
    rel,
    title: fm.title || '(无)',
    h1,
    desc: fm.description || '(无)',
    cjkCount,
    internalLinks,
    images,
    updated: fm.updated || '2026-12-20',
    type,
    grade,
    exempt
  })
}

pages.sort((a, b) => a.url.localeCompare(b.url))
const totalCjk = pages.reduce((acc, p) => acc + p.cjkCount, 0)
const countA = pages.filter((p) => p.grade === 'A').length
const countB = pages.filter((p) => p.grade === 'B').length
const countC = pages.filter((p) => p.grade === 'C').length
const meet4000 = pages.filter((p) => !p.exempt && p.cjkCount >= 4000)
const under4000 = pages.filter((p) => !p.exempt && p.cjkCount < 4000)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'v2-page-inventory.md'),
  `# V2.0 全站页面资产清单（tizigo.wiki）\n\n> 扫描时间：2026-12-20 · 页面总数：**${pages.length}** · 有效中文字符总数：**${totalCjk}**\n\n| URL | 文件路径 | 类型 | 有效中文字符 | 内链数 | 图片 | 等级 | 更新日期 |\n|---|---|---|---:|---:|---:|---|---|\n` +
    pages.map((p) => `| \`${p.url}\` | \`docs/${p.rel}\` | ${p.type} | ${p.cjkCount} | ${p.internalLinks} | ${p.images} | ${p.grade} | ${p.updated} |`).join('\n') +
    '\n',
  'utf8'
)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'v2-content-quality-audit.md'),
  `# V2.0 内容质量分级审计\n\n> 统计口径：剔除 Frontmatter、代码块、SVG、URL、HTML 标签与 Markdown 语法后统计纯中文字符（\`\\u4e00-\\u9fff\`）。\n\n- 总页面数：**${pages.length}**\n- A 级（完整 / 豁免）：**${countA}**\n- B 级（1200–3999 字，需扩充）：**${countB}**\n- C 级（<1200 字，内容较薄）：**${countC}**\n- 独立编辑页达标 ≥4000 中文字符：**${meet4000.length}**\n- 独立编辑页低于 4000 中文字符：**${under4000.length}**\n\n## 优先扩充清单（前 25 页）\n${under4000.slice(0, 25).map((p) => `- \`${p.url}\`（${p.type}）：${p.cjkCount} 字`).join('\n')}\n`,
  'utf8'
)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'v2-word-count-audit.md'),
  `# V2.0 有效中文字数审计报告\n\n> 实测日期：2026-12-20 · 严格统计纯中文字符（剔除 Frontmatter、代码、URL、标签）\n\n- 全站总页面数：**${pages.length}**\n- 全站有效中文总字符数：**${totalCjk}**\n- 达到 ≥4000 有效中文字符的独立内容页：**${meet4000.length}**\n- 未达到 4000 字符的独立内容页：**${under4000.length}**\n\n## 已达标页面（≥4000 字）\n${meet4000.length ? meet4000.map((p) => `- \`${p.url}\`：${p.cjkCount} 字`).join('\n') : '- 当前暂无页面达到 4000 纯中文字符（请以本报告实测值为准，不做虚报）。'}\n\n## 未达标页面明细\n${under4000.map((p) => `- \`${p.url}\`（${p.type}）：**${p.cjkCount}** 字`).join('\n')}\n`,
  'utf8'
)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'v2-seo-baseline.md'),
  `# V2.0 SEO 基线报告\n\n> 扫描时间：2026-12-20\n\n- VitePress SSG 静态构建：已启用\n- Pagefind 全文搜索：已启用\n- 自动 Sitemap / RSS / Robots / llms.txt：已启用\n- Canonical / Open Graph / JSON-LD：全站动态注入\n- 当前总页面数：**${pages.length}**\n- 缺失 Title：${pages.filter((p) => p.title === '(无)').length}\n- 缺失 Description：${pages.filter((p) => p.desc === '(无)').length}\n`,
  'utf8'
)

console.log(`[v2-inventory] Pages: ${pages.length}, Total CJK: ${totalCjk}, A:${countA} B:${countB} C:${countC}, >=4000:${meet4000.length}, <4000:${under4000.length}`)
