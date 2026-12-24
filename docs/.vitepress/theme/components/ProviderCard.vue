<script setup lang="ts">
import { computed } from 'vue'
import { providers, pickProviderUrl } from '../../../data/providers'

const props = defineProps<{
  slug: string
}>()

const item = computed(() => providers.find((p) => p.slug === props.slug))

function onOfficialClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLAnchorElement | null
  if (el && item.value) el.href = pickProviderUrl(item.value)
}
</script>

<template>
  <div v-if="item" class="tz-dossier" :class="{ 'is-primary': item.isPrimary }">
    <div class="tz-dossier-head">
      <div class="tz-dossier-brand">
        <img :src="item.logo" :alt="`${item.name} Logo`" class="tz-dossier-logo" width="60" height="60" />
        <div>
          <div class="tz-dossier-badges">
            <span v-if="item.featuredTag" class="tz-tag tz-tag-accent">{{ item.featuredTag }}</span>
            <span class="tz-tag">{{ item.lineType }}</span>
            <span class="tz-tag tz-tag-muted">{{ item.nodesCount }}</span>
            <span v-if="item.isSponsored" class="tz-tag tz-tag-muted">含推广链接</span>
          </div>
          <h3 class="tz-dossier-title">{{ item.name }} <small>{{ item.enName }}</small></h3>
          <p class="tz-dossier-summary">{{ item.summary }}</p>
        </div>
      </div>

      <div class="tz-dossier-cta">
        <div v-if="item.lowestRef" class="tz-cta-price">{{ item.lowestRef }}</div>
        <div v-if="item.coupon" class="tz-cta-coupon">{{ item.coupon }}</div>
        <a
          v-if="item.officialUrl"
          :href="item.officialUrl"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="tz-btn tz-btn-primary"
          @click="onOfficialClick"
          @auxclick="onOfficialClick"
        >
          前往 {{ item.name }} 官网 ↗
        </a>
        <div class="tz-cta-date">核验日期：{{ item.lastChecked }}</div>
      </div>
    </div>

    <div class="tz-dossier-grid">
      <div><strong>月付参考：</strong>{{ item.monthlyRef }}</div>
      <div><strong>流量范围：</strong>{{ item.trafficRef }}</div>
      <div><strong>真实月付：</strong>{{ item.hasMonthly }}</div>
      <div><strong>地区覆盖：</strong>{{ item.regions.join('、') }}</div>
      <div><strong>客户端兼容：</strong>{{ item.clients.join('、') }}</div>
      <div><strong>适合人群：</strong>{{ item.bestFor }}</div>
    </div>

    <div class="tz-table-wrap" style="margin-top: 14px;">
      <table class="tz-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>价格</th>
            <th>流量</th>
            <th>说明与倍率</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="plan in item.plans" :key="plan.name">
            <td><strong>{{ plan.name }}</strong></td>
            <td>{{ plan.billing }}</td>
            <td>{{ plan.price }}</td>
            <td>{{ plan.traffic }}</td>
            <td>{{ plan.multiplierNote }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="tz-pc-grid">
      <div class="tz-pc-box pros">
        <div class="tz-pc-title">核心优点</div>
        <ul>
          <li v-for="pro in item.pros" :key="pro">{{ pro }}</li>
        </ul>
      </div>
      <div class="tz-pc-box cons">
        <div class="tz-pc-title">限制与购买注意</div>
        <ul>
          <li v-for="con in item.cons" :key="con">{{ con }}</li>
        </ul>
      </div>
    </div>

    <div class="tz-callout warn" style="margin-bottom: 0;">
      <div class="tz-callout-title">核验与披露说明</div>
      <p style="margin: 0; font-size: 0.91rem;">
        {{ item.caveats }} 资料来源：{{ item.sourceNote }}。推广链接已按规范添加 <code>rel="sponsored noopener noreferrer"</code>。
      </p>
    </div>
  </div>
</template>

<style scoped>
.tz-dossier {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 24px;
  margin: 18px 0;
  box-shadow: var(--tz-shadow-sm);
}
.tz-dossier.is-primary {
  border-top: 3px solid var(--tz-champagne);
}
.tz-dossier-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--tz-border);
}
.tz-dossier-brand {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  flex: 1;
  min-width: 260px;
}
.tz-dossier-logo {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  border: 1px solid var(--tz-border);
  background: #FFFFFF;
  object-fit: cover;
  flex-shrink: 0;
}
.tz-dossier-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.tz-dossier-title {
  margin: 4px 0 6px !important;
  font-size: 1.32rem;
}
.tz-dossier-title small {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--tz-ink-muted);
}
.tz-dossier-summary {
  margin: 0 !important;
  color: var(--tz-ink-body);
  font-size: 0.94rem;
  line-height: 1.7;
}
.tz-dossier-cta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  background: var(--tz-bg-soft);
  padding: 14px 16px;
  border-radius: 8px;
  min-width: 220px;
}
.tz-cta-price {
  font-weight: 700;
  font-size: 1rem;
  color: var(--tz-primary-deep);
}
.tz-cta-coupon {
  font-size: 0.84rem;
  color: var(--tz-ink);
  font-weight: 600;
}
.tz-cta-date {
  font-size: 0.78rem;
  color: var(--tz-ink-muted);
}
.tz-dossier-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px 16px;
  padding: 14px 0;
  font-size: 0.92rem;
  color: var(--tz-ink-body);
}
.tz-pc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin: 16px 0;
}
.tz-pc-box {
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg);
}
.tz-pc-box.pros {
  border-top: 2px solid var(--tz-champagne);
}
.tz-pc-box.cons {
  border-top: 2px solid var(--tz-ink-muted);
}
.tz-pc-title {
  font-weight: 700;
  margin-bottom: 6px;
  font-size: 0.93rem;
  color: var(--tz-ink);
}
.tz-pc-box ul {
  margin: 0;
  padding-left: 18px;
  font-size: 0.9rem;
  color: var(--tz-ink-body);
}
</style>
