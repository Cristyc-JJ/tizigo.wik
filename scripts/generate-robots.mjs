import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const robots = `User-agent: *
Allow: /

Sitemap: https://tizigo.wiki/sitemap.xml
`
fs.mkdirSync(DIST_DIR, { recursive: true })
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robots, 'utf8')
console.log('[robots] Generated robots.txt.')
