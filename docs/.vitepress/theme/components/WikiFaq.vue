<script setup lang="ts">
import { ref } from 'vue'

export interface FaqItem {
  q: string
  a: string
}

const props = defineProps<{
  items: FaqItem[]
  openFirst?: boolean
}>()

const active = ref<number | null>(props.openFirst ? 0 : null)
function toggle(idx: number) {
  active.value = active.value === idx ? null : idx
}
</script>

<template>
  <div class="tz-faq">
    <div v-for="(item, idx) in items" :key="item.q" class="tz-faq-item">
      <button
        type="button"
        class="tz-faq-q"
        :aria-expanded="active === idx"
        @click="toggle(idx)"
      >
        <span>{{ item.q }}</span>
        <span class="tz-faq-icon" aria-hidden="true">{{ active === idx ? '−' : '+' }}</span>
      </button>
      <div v-show="active === idx" class="tz-faq-a">
        <p>{{ item.a }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-faq {
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  background: var(--tz-bg-elev);
  overflow: hidden;
  margin: 16px 0;
}
.tz-faq-item + .tz-faq-item {
  border-top: 1px solid var(--tz-border);
}
.tz-faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-align: left;
  padding: 14px 18px;
  background: transparent;
  border: none;
  color: var(--tz-ink);
  font-size: 0.96rem;
  font-weight: 600;
  cursor: pointer;
}
.tz-faq-q:hover {
  background: var(--tz-bg-soft);
}
.tz-faq-icon {
  font-size: 1.2rem;
  color: var(--tz-primary);
  flex-shrink: 0;
}
.tz-faq-a {
  padding: 0 18px 16px;
  color: var(--tz-ink-muted);
  font-size: 0.93rem;
  line-height: 1.72;
}
.tz-faq-a p {
  margin: 0;
}
</style>
