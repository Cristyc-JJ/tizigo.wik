import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://tizigo.wiki'
const DOCS_DIR = path.resolve('docs')
const DIST_DIR = path.resolve('docs/.vitepress/dist')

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
      const k = line.slice(0, idx).trim()
      const v = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
      fm[k] = v
    }
  }
  return fm
}

function xmlEscape(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const files = walk(DOCS_DIR)
const items = files.map((file) => {
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/')
  const urlPath = rel === 'index.md'
    ? '/'
    : '/' + rel.replace(/\/index\.md$/, '/').replace(/\.md$/, '.html')
  const fm = parseFm(fs.readFileSync(file, 'utf8'))
  return {
    title: fm.title || urlPath,
    description: fm.description || '',
    link: `${SITE_URL}${urlPath}`,
    date: fm.updated || '2026-12-20'
  }
}).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 50)

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>梯子GO（tizigo.wiki）</title>
    <link>${SITE_URL}/</link>
    <description>梯子推荐知识百科、品牌档案与网络技术教程</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items.map((it) => `    <item>
      <title>${xmlEscape(it.title)}</title>
      <link>${xmlEscape(it.link)}</link>
      <guid>${xmlEscape(it.link)}</guid>
      <description>${xmlEscape(it.description)}</description>
      <pubDate>${new Date(it.date + 'T00:00:00Z').toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>
`

fs.mkdirSync(DIST_DIR, { recursive: true })
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rss, 'utf8')
console.log(`[rss] Generated rss.xml with ${items.length} items.`)
