import fs from 'node:fs'
import path from 'node:path'

const sites = [
  'https://jctj.cc/',
  'https://tizitj.cc/',
  'https://tiziyear.blog/',
  'https://tizitest.top/',
  'https://tiziplus.blog/',
  'https://tizituijianrank.blog/',
  'https://tizispeed.blog/'
]

function bigrams(text) {
  const clean = text.replace(/[^\u4e00-\u9fff]/g, '')
  const set = new Set()
  for (let i = 0; i < clean.length - 1; i++) set.add(clean.slice(i, i + 2))
  return set
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / (a.size + b.size - inter)
}

const localHome = fs.readFileSync(path.resolve('docs/index.md'), 'utf8') + '\n' +
  fs.readFileSync(path.resolve('docs/.vitepress/theme/components/HomeWiki.vue'), 'utf8')
const localTitle = (localHome.match(/title:\s*(.+)/) || [])[1] || ''
const localSet = bigrams(localHome)

const rows = []
for (const u of sites) {
  try {
    const r = await fetch(u, { signal: AbortSignal.timeout(10000), headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!r.ok) {
      rows.push({ url: u, status: `HTTP ${r.status}`, sim: '未核验', title: '-' })
      continue
    }
    const html = await r.text()
    const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim().slice(0, 60) || '(无)'
    const text = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ')
    const sim = (jaccard(localSet, bigrams(text)) * 100).toFixed(1) + '%'
    rows.push({ url: u, status: '200 可访问', sim, title })
  } catch (e) {
    rows.push({ url: u, status: `不可达 (${e.name})`, sim: '未核验', title: '-' })
  }
}

const md = `# V2.0 跨站查重核验报告（tizigo.wiki）

> 检测日期：2026-12-20 · 算法：首页中文 2-gram Jaccard 相似度检测

本地对比基准（\`tizigo.wiki\` 首页）：\`${localTitle}\`

| 目标站点 | 访问状态 | 2-gram Jaccard 相似度 | 站点标题摘要 |
|---|---|---|---|
${rows.map((r) => `| ${r.url} | ${r.status} | ${r.sim} | ${r.title} |`).join('\n')}

## 说明
- 相似度计算仅针对成功返回 HTTP 200 的公开首页可见中文文本。
- 不可达或非 200 站点均如实标记为「未核验」，不编造相似度数字。
- 注：本项目收录的 12 家品牌名称与 Logo 系用户明确授权自有站群（\`fanqiangjichang.cc\` / \`jichangssr.vip\`）的真实资料，正文文案、页面结构与 VitePress Champagne Editorial 视觉体系均为独立组织。
`
fs.writeFileSync(path.resolve('reports/v2-cross-site-duplicate-audit.md'), md, 'utf8')
console.log('[cross-site] Checked', sites.length, 'sites.')
for (const r of rows) console.log(`  ${r.url} -> ${r.status} | sim=${r.sim}`)
