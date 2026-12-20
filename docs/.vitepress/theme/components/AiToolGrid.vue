<script setup lang="ts">
import { aiTools } from '../../../data/ai-tools'
</script>

<template>
  <div class="tz-ai-grid">
    <article v-for="t in aiTools" :key="t.slug" class="tz-ai-card">
      <div class="tz-ai-top">
        <img :src="t.logo" :alt="`${t.name} 官方 Logo`" class="tz-ai-real-logo" width="42" height="42" loading="lazy" />
        <div>
          <div class="tz-ai-name">{{ t.name }}</div>
          <div class="tz-ai-vendor">{{ t.vendor }}</div>
        </div>
      </div>
      <p class="tz-ai-desc">{{ t.summary }}</p>
      <div class="tz-ai-meta">
        <div><strong>地区要求：</strong>{{ t.regionNote }}</div>
        <div><strong>网络要点：</strong>{{ t.networkFocus }}</div>
      </div>
      <ul class="tz-ai-issues">
        <li v-for="iss in t.commonIssues" :key="iss">{{ iss }}</li>
      </ul>
      <div class="tz-ai-foot">
        <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="tz-ai-link">访问官网 ↗</a>
        <a :href="t.detailUrl" class="tz-ai-link muted">排查指南 →</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.tz-ai-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  margin: 18px 0;
}
.tz-ai-card {
  display: flex;
  flex-direction: column;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 18px;
  box-shadow: var(--tz-shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.tz-ai-card:hover {
  transform: translateY(-2px);
  border-color: var(--tz-champagne);
  box-shadow: var(--tz-shadow-md);
}
.tz-ai-top {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
}
.tz-ai-real-logo {
  width: 42px;
  height: 42px;
  border-radius: 9px;
  object-fit: contain;
  background: #FFFFFF;
  border: 1px solid var(--tz-border);
  padding: 5px;
  flex-shrink: 0;
}
.tz-ai-link.muted {
  color: var(--tz-ink-body);
  font-weight: 500;
}
.tz-ai-badge {
  width: 42px;
  height: 42px;
  border-radius: 9px;
  color: #FAF9F4;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.92rem;
  flex-shrink: 0;
}
.tz-ai-name {
  font-size: 1.04rem;
  font-weight: 700;
  color: var(--tz-ink);
}
.tz-ai-vendor {
  font-size: 0.8rem;
  color: var(--tz-ink-muted);
}
.tz-ai-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--tz-ink-muted);
  margin: 4px 0 10px;
}
.tz-ai-meta {
  font-size: 0.84rem;
  line-height: 1.6;
  background: var(--tz-bg);
  border: 1px solid var(--tz-border);
  border-radius: 6px;
  padding: 8px 10px;
}
.tz-ai-issues {
  margin: 10px 0 12px;
  padding-left: 18px;
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
  line-height: 1.55;
}
.tz-ai-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--tz-border);
}
.tz-ai-link {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--tz-primary);
  text-decoration: none;
}
.tz-ai-link:hover {
  text-decoration: underline;
}
.tz-ai-date {
  font-size: 0.78rem;
  color: var(--tz-ink-muted);
}
</style>
