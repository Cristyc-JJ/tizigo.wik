import fs from 'node:fs'
import path from 'node:path'

const HOST = 'tizigo.wiki'
const KEY = (process.env.INDEXNOW_KEY || '2d9184e2b52f4fcfa82afbfb05ee5e8f').trim()
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const DIST_DIR = path.resolve('docs/.vitepress/dist')
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml')

if (!KEY) {
  console.error('[indexnow] Missing INDEXNOW_KEY.')
  process.exit(1)
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('[indexnow] sitemap.xml not found in dist/. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])

console.log(`[indexnow] Verifying live key file: ${KEY_LOCATION}`)
const keyRes = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(15000) })
const keyText = (await keyRes.text()).trim()
if (!keyRes.ok || keyText !== KEY) {
  console.error(`[indexnow] Key file not live/matched yet (HTTP ${keyRes.status}). Wait for deploy to finish, then re-run npm run indexnow.`)
  process.exit(2)
}

console.log(`[indexnow] Key verified! Submitting ${urlList.length} URLs to api.indexnow.org...`)
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList
  }),
  signal: AbortSignal.timeout(20000)
})

const body = await res.text()
console.log(`[indexnow] HTTP ${res.status} ${res.statusText}${body ? ` | ${body}` : ''}`)
if (res.status !== 200 && res.status !== 202) {
  process.exit(1)
}
