<script setup lang="ts">
import { ref, computed } from 'vue'

// 1. 真实每 GB 单价计算器
const price = ref(20)
const traffic = ref(150)
const months = ref(1)
const multiplier = ref(1)

const realMonthlyPrice = computed(() => {
  if (months.value <= 0) return 0
  return price.value / months.value
})
const effectiveGB = computed(() => {
  if (multiplier.value <= 0) return 0
  return traffic.value / multiplier.value
})
const unitPrice = computed(() => {
  const totalGB = effectiveGB.value * (months.value > 0 ? months.value : 1)
  // 若按总价/总流量：这里提供"每月重置型"口径
  if (effectiveGB.value <= 0) return 0
  return realMonthlyPrice.value / effectiveGB.value
})

// 2. 月度流量估算器
const webHours = ref(2)
const aiQueries = ref(30)
const videoHours = ref(1)
const videoQuality = ref(1.5) // GB/hour
const downloadsGB = ref(10)

const estimatedMonthlyGB = computed(() => {
  const web = webHours.value * 0.08 * 30
  const ai = aiQueries.value * 0.002 * 30
  const video = videoHours.value * videoQuality.value * 30
  return Math.ceil(web + ai + video + downloadsGB.value)
})

// 3. 月付 vs 年付风险对比
const mPrice = ref(20)
const yPrice = ref(168)
const yMonthlyEq = computed(() => yPrice.value / 12)
const savingPct = computed(() => {
  if (mPrice.value <= 0) return 0
  return Math.round(((mPrice.value * 12 - yPrice.value) / (mPrice.value * 12)) * 100)
})
const breakEvenMonths = computed(() => {
  if (mPrice.value <= 0) return 0
  return (yPrice.value / mPrice.value).toFixed(1)
})
</script>

<template>
  <div class="tz-tools">
    <section class="tz-tool-card">
      <h3>1. 真实每 GB 单价计算器（按每月重置流量口径）</h3>
      <p class="tz-tool-sub">把年付总价与节点倍率折算进来，避免只看宣传页「低至 ¥X/月」的错觉。</p>
      <div class="tz-form-grid">
        <label>
          <span>实付总价（元）</span>
          <input v-model.number="price" type="number" min="0" step="1" />
        </label>
        <label>
          <span>账单周期（月）</span>
          <input v-model.number="months" type="number" min="1" step="1" />
        </label>
        <label>
          <span>每月账面流量（GB）</span>
          <input v-model.number="traffic" type="number" min="1" step="10" />
        </label>
        <label>
          <span>常用节点倍率（如 1 / 1.5 / 2）</span>
          <input v-model.number="multiplier" type="number" min="0.1" step="0.1" />
        </label>
      </div>
      <div class="tz-result-row">
        <div class="tz-res"><span>折合月价</span><strong>¥{{ realMonthlyPrice.toFixed(2) }}/月</strong></div>
        <div class="tz-res"><span>等效可用流量</span><strong>{{ effectiveGB.toFixed(1) }} GB/月</strong></div>
        <div class="tz-res highlight"><span>真实每 GB 单价</span><strong>¥{{ unitPrice.toFixed(3) }}/GB</strong></div>
      </div>
    </section>

    <section class="tz-tool-card">
      <h3>2. 月度流量需求估算器</h3>
      <p class="tz-tool-sub">估算日常网页、AI 对话、海外视频与文件下载的大致流量占用（按 30 天估算）。</p>
      <div class="tz-form-grid">
        <label>
          <span>每天浏览网页/查资料（小时）</span>
          <input v-model.number="webHours" type="number" min="0" step="0.5" />
        </label>
        <label>
          <span>每天 AI 文本问答（次）</span>
          <input v-model.number="aiQueries" type="number" min="0" step="5" />
        </label>
        <label>
          <span>每天海外视频（小时）</span>
          <input v-model.number="videoHours" type="number" min="0" step="0.5" />
        </label>
        <label>
          <span>视频清晰度估算</span>
          <select v-model.number="videoQuality">
            <option :value="0.7">720P（约 0.7 GB/小时）</option>
            <option :value="1.5">1080P（约 1.5 GB/小时）</option>
            <option :value="4">4K（约 4 GB/小时）</option>
          </select>
        </label>
        <label>
          <span>每月大文件/软件更新（GB）</span>
          <input v-model.number="downloadsGB" type="number" min="0" step="5" />
        </label>
      </div>
      <div class="tz-result-row">
        <div class="tz-res highlight"><span>估算月均需求</span><strong>约 {{ estimatedMonthlyGB }} GB/月</strong></div>
        <div class="tz-res"><span>建议预留档位</span><strong>{{ estimatedMonthlyGB <= 60 ? '60–100GB' : estimatedMonthlyGB <= 150 ? '150–200GB' : estimatedMonthlyGB <= 300 ? '300GB+' : '500GB+ 或双订阅' }}</strong></div>
      </div>
    </section>

    <section class="tz-tool-card">
      <h3>3. 月付 vs 年付风险回本计算</h3>
      <p class="tz-tool-sub">比较省下的折扣与提前锁定的资金窗口，判断何时才适合转为长周期。</p>
      <div class="tz-form-grid">
        <label>
          <span>月付价格（元/月）</span>
          <input v-model.number="mPrice" type="number" min="1" step="1" />
        </label>
        <label>
          <span>年付总价（元/年）</span>
          <input v-model.number="yPrice" type="number" min="1" step="1" />
        </label>
      </div>
      <div class="tz-result-row">
        <div class="tz-res"><span>年付折合月价</span><strong>¥{{ yMonthlyEq.toFixed(2) }}/月</strong></div>
        <div class="tz-res"><span>理论上节省比例</span><strong>{{ savingPct }}%</strong></div>
        <div class="tz-res highlight"><span>风险回本周期</span><strong>约 {{ breakEvenMonths }} 个月</strong></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tz-tools {
  display: grid;
  gap: 18px;
  margin: 18px 0;
}
.tz-tool-card {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 22px;
  box-shadow: var(--tz-shadow-sm);
}
.tz-tool-card h3 {
  margin: 0 0 6px !important;
  font-size: 1.12rem;
}
.tz-tool-sub {
  margin: 0 0 14px !important;
  font-size: 0.9rem;
  color: var(--tz-ink-muted);
}
.tz-form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}
.tz-form-grid label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.85rem;
  color: var(--tz-ink-muted);
  font-weight: 500;
}
.tz-form-grid input,
.tz-form-grid select {
  height: 38px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg);
  color: var(--tz-ink);
  font-size: 0.95rem;
}
.tz-result-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 10px;
  margin-top: 16px;
}
.tz-res {
  background: var(--tz-bg-soft);
  border-radius: 8px;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.tz-res.highlight {
  background: var(--tz-champagne-soft);
  border: 1px solid var(--tz-silver);
}
.tz-res span {
  font-size: 0.8rem;
  color: var(--tz-ink-muted);
}
.tz-res strong {
  font-size: 1.15rem;
  color: var(--tz-ink);
}
</style>
