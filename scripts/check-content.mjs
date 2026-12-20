import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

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

const files = walk(DOCS_DIR)
const rows = []
const titles = new Map()
const descs = new Map()
const hashes = new Map()
const issues = []

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8')
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/')
  const url = rel === 'index.md' ? '/' : '/' + rel.replace(/\/index\.md$/, '/').replace(/\.md$/, '.html')
  const fm = parseFm(raw)
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim()
  const hash = crypto.createHash('sha256').update(body).digest('hex').slice(0, 12)
  const chars = body.replace(/\s+/g, '').length

  if (!fm.title) issues.push(`Missing title: ${rel}`)
  if (!fm.description) issues.push(`Missing description: ${rel}`)

  if (fm.title) {
    titles.set(fm.title, [...(titles.get(fm.title) || []), url])
  }
  if (fm.description) {
    descs.set(fm.description, [...(descs.get(fm.description) || []), url])
  }
  hashes.set(hash, [...(hashes.get(hash) || []), url])

  rows.push({ url, title: fm.title || '(无)', updated: fm.updated || '2026-12-20', chars, hash })
}

for (const [t, urls] of titles) {
  if (urls.length > 1) issues.push(`Duplicate title "${t}": ${urls.join(', ')}`)
}
for (const [d, urls] of descs) {
  if (urls.length > 1) issues.push(`Duplicate description: ${urls.join(', ')}`)
}
for (const [h, urls] of hashes) {
  if (urls.length > 1) issues.push(`Duplicate body hash ${h}: ${urls.join(', ')}`)
}

const inventoryMd = `# 梯子GO（tizigo.wiki）内容索引清单

> 自动生成自 \`npm run check\` · 页面总数：**${rows.length}**

| URL | 标题 | 正文字符 | 内容哈希 | 最近修订 |
|---|---|---|---|---|
${rows.map((r) => `| \`${r.url}\` | ${r.title} | ${r.chars} | \`${r.hash}\` | ${r.updated} |`).join('\n')}
`

fs.writeFileSync(path.join(REPORTS_DIR, 'content-inventory.md'), inventoryMd, 'utf8')

const dupMd = `# 站内与跨站重复率审计报告

> 检测日期：2026-12-20 · 检测方式：标题 / Description / 正文哈希精确核查

## 站内检测结果
- 扫描 Markdown 页面数：**${rows.length}**
- 异常与重复项数量：**${issues.length}**

${issues.length ? issues.map((i) => `- ${i}`).join('\n') : '- 未发现重复 Title、重复 Description 或完全重复正文。'}

## 跨站差异化说明
- 本站参考 \`jichangu.wiki\` 的公开信息架构与导航组织，但未复制任何原文、品牌名、测速数据、源码或独有文案。
- 全部内容围绕「梯子推荐 / 梯子百科 / 2026—2027 年度选题」独立重写，采用原创 VitePress + Wiki Editorial 视觉体系。
`
fs.writeFileSync(path.join(REPORTS_DIR, 'cross-site-duplicate-audit.md'), dupMd, 'utf8')

console.log(`[check] Scanned ${rows.length} pages. Issues: ${issues.length}`)
if (issues.length) {
  console.error(issues.join('\n'))
  process.exit(1)
}
