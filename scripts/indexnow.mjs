import fs from 'node:fs'
import path from 'node:path'

const key = process.env.INDEXNOW_KEY?.trim()
const DIST_DIR = path.resolve('docs/.vitepress/dist')

if (!key) {
  console.log('[indexnow] INDEXNOW_KEY not provided. Skipping key file creation and submission.')
  console.log('[indexnow] To enable later, set INDEXNOW_KEY=<your-real-key> and re-run npm run indexnow.')
  process.exit(0)
}

if (fs.existsSync(DIST_DIR)) {
  fs.writeFileSync(path.join(DIST_DIR, `${key}.txt`), key, 'utf8')
  console.log(`[indexnow] Created ${key}.txt in dist/.`)
} else {
  console.log('[indexnow] dist/ not found; run npm run build first.')
}
