<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface SearchResultItem {
  url: string
  meta?: { title?: string }
  excerpt?: string
}

const open = ref(false)
const query = ref('')
const results = ref<SearchResultItem[]>([])
const loading = ref(false)
const hint = ref('输入关键词搜索全站文章、教程与百科')
let pagefind: any = null

async function ensurePagefind() {
  if (pagefind) return pagefind
  try {
    const pfPath = '/pagefind/pagefind.js'
    const dynamicImport = new Function('u', 'return import(u)')
    const mod = await dynamicImport(pfPath)
    if (mod?.init) await mod.init()
    pagefind = mod
    return mod
  } catch {
    hint.value = '本地开发模式下请先运行 npm run build 生成 Pagefind 索引后再试'
    return null
  }
}

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    hint.value = '输入关键词搜索全站文章、教程与百科'
    return
  }
  loading.value = true
  const pf = await ensurePagefind()
  if (!pf) {
    loading.value = false
    return
  }
  try {
    const res = await pf.search(q)
    const items = await Promise.all(res.results.slice(0, 10).map((r: any) => r.data()))
    results.value = items
    hint.value = items.length ? `找到 ${items.length} 条相关结果` : '未找到匹配内容，可尝试更短的关键词'
  } catch {
    hint.value = '搜索索引读取失败'
  } finally {
    loading.value = false
  }
}

function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
  } else if (e.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="tz-search-wrap">
    <button type="button" class="tz-search-btn" @click="open = true" aria-label="搜索本站">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span class="tz-search-label">搜索百科</span>
      <kbd class="tz-search-kbd">⌘K</kbd>
    </button>

    <Teleport to="body">
      <div v-if="open" class="tz-search-backdrop" @click.self="open = false">
        <div class="tz-search-modal" role="dialog" aria-modal="true" aria-label="全站搜索">
          <div class="tz-search-head">
            <input
              v-model="query"
              type="search"
              class="tz-search-input"
              placeholder="搜索：梯子推荐、IEPL、Clash Verge Rev、ChatGPT..."
              autofocus
              @input="runSearch"
            />
            <button type="button" class="tz-search-close" @click="open = false">关闭</button>
          </div>
          <div class="tz-search-status">{{ loading ? '正在检索...' : hint }}</div>
          <ul v-if="results.length" class="tz-search-list">
            <li v-for="item in results" :key="item.url">
              <a :href="item.url" @click="open = false">
                <div class="tz-search-title">{{ item.meta?.title || item.url }}</div>
                <div class="tz-search-excerpt" v-html="item.excerpt" />
              </a>
            </li>
          </ul>
          <div class="tz-search-quick">
            <span>常用入口：</span>
            <a href="/ranking/" @click="open = false">排行榜</a>
            <a href="/guide/best/" @click="open = false">好用梯子</a>
            <a href="/clients/" @click="open = false">客户端</a>
            <a href="/ai/" @click="open = false">AI 工具</a>
            <a href="/troubleshooting/" @click="open = false">故障排查</a>
            <a href="/tools/" @click="open = false">单价计算器</a>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.tz-search-wrap {
  display: flex;
  align-items: center;
  margin-right: 12px;
}
.tz-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 11px;
  border-radius: 6px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg-elev);
  color: var(--tz-ink-muted);
  font-size: 0.85rem;
  cursor: pointer;
}
.tz-search-btn:hover {
  border-color: var(--tz-primary);
  color: var(--tz-primary);
}
.tz-search-kbd {
  font-size: 0.72rem;
  padding: 1px 5px;
  border: 1px solid var(--tz-border);
  border-radius: 4px;
  background: var(--tz-bg-soft);
}
@media (max-width: 960px) {
  .tz-search-label,
  .tz-search-kbd {
    display: none;
  }
  .tz-search-btn {
    padding: 0 8px;
  }
}
.tz-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(51, 51, 51, 0.36);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 64px 16px 24px;
}
.tz-search-modal {
  width: min(680px, 100%);
  max-height: 80vh;
  overflow: auto;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
}
.tz-search-head {
  display: flex;
  gap: 10px;
}
.tz-search-input {
  flex: 1;
  min-width: 0;
  height: 42px;
  padding: 0 12px;
  border: 1px solid var(--tz-border);
  border-radius: 6px;
  background: var(--tz-bg);
  color: var(--tz-ink);
  font-size: 0.95rem;
}
.tz-search-input:focus {
  outline: 2px solid var(--tz-primary);
  outline-offset: 0;
}
.tz-search-close {
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg-soft);
  color: var(--tz-ink);
  cursor: pointer;
  white-space: nowrap;
}
.tz-search-status {
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
  margin: 10px 0 8px;
}
.tz-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--tz-border);
}
.tz-search-list li a {
  display: block;
  padding: 10px 6px;
  border-bottom: 1px solid var(--tz-border);
  text-decoration: none;
  color: var(--tz-ink);
}
.tz-search-list li a:hover {
  background: var(--tz-bg-soft);
}
.tz-search-title {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--tz-primary);
}
.tz-search-excerpt {
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
  margin-top: 3px;
}
.tz-search-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-top: 14px;
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
}
.tz-search-quick a {
  color: var(--tz-primary);
  text-decoration: none;
}
.tz-search-quick a:hover {
  text-decoration: underline;
}
</style>
