<script setup lang="ts">
import { ref, computed } from 'vue'
import { providers, pickProviderUrl, type ProviderArchive } from '../../../data/providers'

function onOfficialClick(e: MouseEvent, p: ProviderArchive) {
  const el = e.currentTarget as HTMLAnchorElement | null
  if (el) el.href = pickProviderUrl(p)
}

const props = defineProps<{
  defaultCategory?: string
  showFilter?: boolean
}>()

const categories = ['全部', '综合', '好用', '稳定', '高速', '便宜', '性价比', '新手', '月付', '年付', 'AI', '流媒体', '多设备', '节点']
const active = ref(props.defaultCategory || '全部')

const filtered = computed(() => {
  if (active.value === '全部') return providers
  return providers.filter((p) => p.category.includes(active.value))
})
</script>

<template>
  <div class="tz-ranking">
    <div v-if="showFilter !== false" class="tz-filter-bar" role="tablist" aria-label="按需求筛选">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        class="tz-filter-pill"
        :class="{ active: active === cat }"
        @click="active = cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="tz-table-wrap">
      <table class="tz-table">
        <thead>
          <tr>
            <th>品牌 / 定位</th>
            <th>参考价格 / 最低折算</th>
            <th>线路与节点</th>
            <th>适合场景</th>
            <th>优惠 / 状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filtered" :key="p.slug" :class="{ 'is-primary-row': p.isPrimary }">
            <td>
              <div class="tz-brand-cell">
                <img :src="p.logo" :alt="`${p.name} Logo`" class="tz-brand-logo" width="38" height="38" loading="lazy" />
                <div>
                  <div class="tz-name">
                    {{ p.name }}
                    <span class="tz-en">{{ p.enName }}</span>
                    <span v-if="p.isPrimary" class="tz-tag tz-tag-accent">主推</span>
                  </div>
                  <div class="tz-sub">
                    <span v-for="tag in p.category.slice(0, 3)" :key="tag" class="tz-tag tz-tag-muted">{{ tag }}</span>
                  </div>
                </div>
              </div>
            </td>
            <td>
              <div v-if="p.lowestRef" class="tz-lowest-price">{{ p.lowestRef }}</div>
              <div class="tz-price-main">{{ p.monthlyRef }}</div>
              <div class="tz-muted">{{ p.trafficRef }}</div>
            </td>
            <td>
              <div>{{ p.lineType }}</div>
              <div class="tz-muted">{{ p.nodesCount }} · {{ p.regions.slice(0, 4).join('/') }}</div>
            </td>
            <td>{{ p.bestFor }}</td>
            <td>
              <span class="tz-tag" :class="p.isPrimary ? 'tz-tag-accent' : 'tz-tag-muted'">{{ p.status }}</span>
              <div v-if="p.coupon" class="tz-coupon">{{ p.coupon }}</div>
              <div class="tz-muted">核验：{{ p.lastChecked }}</div>
            </td>
            <td>
              <div class="tz-row-actions">
                <a
                  v-if="p.officialUrl"
                  :href="p.officialUrl"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  class="tz-go-btn"
                  :class="{ primary: p.isPrimary }"
                  @click="(e) => onOfficialClick(e, p)"
                  @auxclick="(e) => onOfficialClick(e, p)"
                >
                  前往官网 ↗
                </a>
                <a class="tz-detail-link" :href="`/reviews/${p.slug}.html`">查看评测 →</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="tz-note">
      披露说明：本站仅主推<strong>边缘节点（EdgeNova）</strong>，其余 11 家为对比收录品牌；标注优惠与折算价均注明计费条件（例如 ¥5.9/月 45G 为年付用券折算价，首次试用建议选 ¥15 限时体验月付）。所有推广注册链接均已添加 <code>rel="sponsored"</code>。详见 <a href="/about/disclosure.html">推广披露</a>。
    </p>
  </div>
</template>

<style scoped>
.tz-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.tz-filter-pill {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg-elev);
  color: var(--tz-ink-body);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
}
.tz-filter-pill:hover {
  border-color: var(--tz-champagne);
  color: var(--tz-primary-deep);
}
.tz-filter-pill.active {
  background: var(--tz-ink);
  border-color: var(--tz-ink);
  color: #FFFFFF;
}
.dark .tz-filter-pill.active {
  background: var(--tz-champagne);
  border-color: var(--tz-champagne);
  color: #1A1917;
}
.is-primary-row td {
  background: rgba(244, 240, 232, 0.55) !important;
}
.dark .is-primary-row td {
  background: rgba(47, 42, 34, 0.45) !important;
}
.tz-brand-cell {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.tz-brand-logo {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--tz-border);
  background: #FFFFFF;
  flex-shrink: 0;
}
.tz-name {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: var(--tz-ink);
  margin-bottom: 4px;
}
.tz-en {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--tz-ink-muted);
}
.tz-sub {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.tz-lowest-price {
  font-weight: 700;
  color: var(--tz-primary-deep);
  font-size: 0.92rem;
  margin-bottom: 2px;
}
.tz-price-main {
  font-weight: 600;
  color: var(--tz-ink);
  font-size: 0.88rem;
}
.tz-coupon {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--tz-primary-deep);
  margin-top: 4px;
}
.tz-muted {
  font-size: 0.79rem;
  color: var(--tz-ink-muted);
  margin-top: 2px;
}
.tz-row-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
}
.tz-go-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 0.81rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  border: 1px solid var(--tz-silver);
  background: var(--tz-bg-elev);
  color: var(--tz-ink) !important;
  transition: transform 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}
.tz-go-btn:hover {
  border-color: var(--tz-champagne);
  transform: translateY(-1px);
}
.tz-go-btn.primary {
  background: var(--tz-ink);
  border-color: var(--tz-ink);
  color: #FFFFFF !important;
}
.dark .tz-go-btn.primary {
  background: var(--tz-champagne);
  border-color: var(--tz-champagne);
  color: #1A1917 !important;
}
.tz-detail-link {
  color: var(--tz-primary);
  font-size: 0.83rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.tz-detail-link:hover {
  text-decoration: underline;
}
.tz-note {
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
  margin-top: 10px;
  line-height: 1.65;
}
</style>
