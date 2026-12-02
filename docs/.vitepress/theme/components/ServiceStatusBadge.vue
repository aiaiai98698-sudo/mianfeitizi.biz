<script setup lang="ts">
import { computed } from 'vue'

export type ServiceStatus =
  | 'Available'
  | 'Trial'
  | 'Limited'
  | 'Expired'
  | 'Unverified'
  | 'Not Tested'

const props = defineProps<{
  status: ServiceStatus
}>()

const meta = computed(() => {
  switch (props.status) {
    case 'Available':
      return { label: 'Available · 正常可用', dot: '#4C9A8A', bg: 'rgba(76, 154, 138, 0.12)', text: '#1F5C50' }
    case 'Trial':
      return { label: 'Trial · 限时试用', dot: '#6D8F2B', bg: 'rgba(184, 217, 92, 0.25)', text: '#2E4010' }
    case 'Limited':
      return { label: 'Limited · 存在限制', dot: '#D59A42', bg: 'rgba(213, 154, 66, 0.16)', text: '#734B10' }
    case 'Expired':
      return { label: 'Expired · 已失效', dot: '#B84A39', bg: 'rgba(184, 74, 57, 0.14)', text: '#7A271B' }
    case 'Not Tested':
      return { label: 'Not Tested · 暂未实测', dot: '#6E7C74', bg: 'rgba(110, 124, 116, 0.14)', text: '#3F4B44' }
    default:
      return { label: 'Unverified · 待核实', dot: '#8D9891', bg: 'rgba(141, 152, 145, 0.15)', text: '#4B5650' }
  }
})
</script>

<template>
  <span class="ft-badge" :style="{ backgroundColor: meta.bg, color: meta.text }">
    <span class="ft-dot" :style="{ backgroundColor: meta.dot }"></span>
    <span>{{ meta.label }}</span>
  </span>
</template>

<style scoped>
.ft-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>
