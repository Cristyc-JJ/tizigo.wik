<script setup lang="ts">
import { providers, pickProviderUrl } from '../../../data/providers'

const brand = providers.find((p) => p.isPrimary)!

function onOfficialClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLAnchorElement | null
  if (el) el.href = pickProviderUrl(brand)
}
</script>

<template>
  <aside class="tz-edge-promo" aria-label="全站唯一主推：边缘节点">
    <div class="tz-edge-top">
      <img
        :src="brand.logo"
        :alt="`${brand.name} Logo`"
        class="tz-edge-logo"
        width="48"
        height="48"
      />
      <div class="tz-edge-info">
        <div class="tz-edge-badges">
          <span class="tz-tag tz-tag-accent">全站唯一主推</span>
          <span class="tz-tag tz-tag-muted">全线 IPLC 专线 · 1x 倍率 · 不限设备</span>
          <span class="tz-tag tz-tag-muted">含推广链接</span>
        </div>
        <div class="tz-edge-title">
          {{ brand.name }} <span>{{ brand.enName }}</span>
        </div>
        <p class="tz-edge-desc">
          200+ 全球节点覆盖香港、台湾、日本、新加坡、美国与欧洲。既有低门槛真实月付试水，也有超低年付用券折算入门档与不限时流量包。
        </p>
      </div>
    </div>

    <div class="tz-edge-prices">
      <div class="tz-edge-pill is-highlight">
        <span>最低折算价</span>
        <strong>¥5.9 / 月 · 45G</strong>
        <small>年付用券折算</small>
      </div>
      <div class="tz-edge-pill">
        <span>限时体验月付</span>
        <strong>¥15 / 月</strong>
        <small>真实月付低门槛</small>
      </div>
      <div class="tz-edge-pill">
        <span>标准 / 不限时</span>
        <strong>¥22/月 · ¥168/200G</strong>
        <small>120G 月付 / 累计包</small>
      </div>
    </div>

    <div class="tz-edge-actions">
      <a
        :href="brand.officialUrl"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="tz-btn tz-btn-primary"
        @click="onOfficialClick"
        @auxclick="onOfficialClick"
      >
        直达边缘节点官网 ↗
      </a>
      <a :href="`/reviews/${brand.slug}.html`" class="tz-btn tz-btn-secondary">
        查看完整评测
      </a>
      <a href="/ranking/" class="tz-edge-more">12 家横向对比 →</a>
    </div>

    <p class="tz-edge-note">
      披露说明：¥5.9/月（45G）为年付叠加优惠券折算价；首次试用建议选 ¥15「限时体验月付」。推广链接已标注 <code>rel="sponsored"</code>，详见 <a href="/about/disclosure.html">推广披露</a>。
    </p>
  </aside>
</template>

<style scoped>
.tz-edge-promo {
  margin: 34px 0 12px;
  padding: 20px 22px;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-top: 3px solid var(--tz-champagne);
  border-radius: var(--tz-radius-md);
  box-shadow: var(--tz-shadow-sm);
}
.tz-edge-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 14px;
}
.tz-edge-logo {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  border: 1px solid var(--tz-border);
  background: #FFFFFF;
  object-fit: cover;
  flex-shrink: 0;
}
.tz-edge-info {
  min-width: 0;
  flex: 1;
}
.tz-edge-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}
.tz-edge-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--tz-ink);
  line-height: 1.3;
  margin-bottom: 4px;
}
.tz-edge-title span {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--tz-ink-muted);
  margin-left: 4px;
}
.tz-edge-desc {
  margin: 0 !important;
  font-size: 0.89rem;
  line-height: 1.62;
  color: var(--tz-ink-body);
}
.tz-edge-prices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.tz-edge-pill {
  background: var(--tz-bg-soft);
  border: 1px solid var(--tz-border);
  border-radius: 8px;
  padding: 9px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tz-edge-pill.is-highlight {
  background: var(--tz-champagne-soft);
  border-color: var(--tz-silver);
}
.tz-edge-pill span {
  font-size: 0.74rem;
  color: var(--tz-ink-muted);
  font-weight: 600;
}
.tz-edge-pill strong {
  font-size: 0.98rem;
  color: var(--tz-ink);
}
.tz-edge-pill small {
  font-size: 0.74rem;
  color: var(--tz-primary);
}
.tz-edge-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.tz-edge-more {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--tz-primary);
  text-decoration: none;
  margin-left: 4px;
}
.tz-edge-more:hover {
  text-decoration: underline;
}
.tz-edge-note {
  margin: 12px 0 0 !important;
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--tz-ink-muted);
}
.tz-edge-note a {
  color: var(--tz-primary);
}
@media (max-width: 600px) {
  .tz-edge-promo {
    padding: 16px;
  }
}
</style>
