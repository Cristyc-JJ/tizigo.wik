<script setup lang="ts">
import { clients } from '../../../data/clients'

defineProps<{
  filterKind?: '全部' | '客户端' | '代理内核'
}>()
</script>

<template>
  <div class="tz-card-grid">
    <article
      v-for="c in clients.filter((item) => !filterKind || filterKind === '全部' || item.kind === filterKind)"
      :key="c.slug"
      class="tz-item-card"
    >
      <div class="tz-item-top">
        <img :src="c.logo" :alt="`${c.name} 官方 Logo`" class="tz-real-logo" width="44" height="44" loading="lazy" />
        <div class="tz-item-head">
          <div class="tz-item-title">{{ c.name }}</div>
          <div class="tz-item-badges">
            <span class="tz-tag" :class="c.kind === '代理内核' ? 'tz-tag-accent' : ''">{{ c.kind }}</span>
            <span class="tz-tag tz-tag-muted">{{ c.license }}</span>
          </div>
        </div>
      </div>
      <p class="tz-item-desc">{{ c.summary }}</p>
      <div class="tz-item-meta">
        <div><strong>平台：</strong>{{ c.platforms.join(' / ') }}</div>
        <div><strong>内核：</strong>{{ c.core }}</div>
        <div class="tz-store-note">{{ c.storeNote }}</div>
      </div>
      <div class="tz-item-actions">
        <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" class="tz-link-btn">官方主页 ↗</a>
        <a v-if="c.releaseUrl" :href="c.releaseUrl" target="_blank" rel="noopener noreferrer" class="tz-link-btn secondary">发布页 ↗</a>
        <a :href="c.detailUrl" class="tz-link-btn secondary">使用教程 →</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.tz-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
  margin: 18px 0;
}
.tz-item-card {
  display: flex;
  flex-direction: column;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 18px;
  box-shadow: var(--tz-shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.tz-item-card:hover {
  transform: translateY(-2px);
  border-color: var(--tz-champagne);
  box-shadow: var(--tz-shadow-md);
}
.tz-item-top {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
}
.tz-real-logo {
  width: 44px;
  height: 44px;
  border-radius: 9px;
  object-fit: contain;
  background: #FFFFFF;
  border: 1px solid var(--tz-border);
  padding: 4px;
  flex-shrink: 0;
}
.tz-logo-badge {
  width: 44px;
  height: 44px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FAF9F4;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}
.tz-item-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--tz-ink);
  margin-bottom: 4px;
}
.tz-item-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.tz-item-desc {
  margin: 6px 0 10px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--tz-ink-muted);
}
.tz-item-meta {
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--tz-ink);
  background: var(--tz-bg);
  border: 1px solid var(--tz-border);
  border-radius: 6px;
  padding: 8px 10px;
  margin-top: auto;
}
.tz-store-note {
  color: var(--tz-ink-muted);
  margin-top: 4px;
  font-size: 0.8rem;
}
.tz-item-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.tz-link-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 0.83rem;
  font-weight: 600;
  text-decoration: none;
  background: var(--tz-ink);
  color: #FFFFFF !important;
  transition: background-color 0.16s ease, transform 0.16s ease;
}
.tz-link-btn:hover {
  background: var(--tz-primary-deep);
  transform: translateY(-1px);
}
.tz-link-btn.secondary {
  background: var(--tz-bg-soft);
  color: var(--tz-ink) !important;
  border: 1px solid var(--tz-border);
}
</style>
