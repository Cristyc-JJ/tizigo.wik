<script setup lang="ts">
defineProps<{
  title?: string
  type?: 'info' | 'sage' | 'warn'
}>()
</script>

<template>
  <div class="tz-callout" :class="type || 'sage'">
    <div v-if="title" class="tz-callout-title">{{ title }}</div>
    <div class="tz-callout-body"><slot /></div>
  </div>
</template>

<style scoped>
.tz-callout-body :deep(p:first-child) {
  margin-top: 0;
}
.tz-callout-body :deep(p:last-child) {
  margin-bottom: 0;
}
</style>
