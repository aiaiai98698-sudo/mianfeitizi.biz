<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    quotaText: string
    percent: number
    tone?: 'primary' | 'accent' | 'warning'
  }>(),
  {
    tone: 'primary',
  }
)

const clamped = computed(() => Math.min(100, Math.max(4, props.percent)))
const barColor = computed(() => {
  if (props.tone === 'warning') return 'var(--ft-warning)'
  if (props.tone === 'accent') return 'var(--ft-accent)'
  return 'var(--ft-secondary)'
})
</script>

<template>
  <div class="ft-quota-item">
    <div class="ft-quota-head">
      <span class="ft-quota-label">{{ label }}</span>
      <span class="ft-quota-val">{{ quotaText }}</span>
    </div>
    <div class="ft-quota-track" role="progressbar" :aria-valuenow="clamped" aria-valuemin="0" aria-valuemax="100">
      <div class="ft-quota-fill" :style="{ width: `${clamped}%`, background: barColor }"></div>
    </div>
  </div>
</template>

<style scoped>
.ft-quota-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ft-quota-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.ft-quota-label {
  font-weight: 600;
  color: var(--ft-ink);
}

.ft-quota-val {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--ft-ink-muted);
}

.ft-quota-track {
  height: 8px;
  background: var(--ft-surface-muted);
  border: 1px solid var(--ft-border);
  border-radius: 999px;
  overflow: hidden;
}

.ft-quota-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
