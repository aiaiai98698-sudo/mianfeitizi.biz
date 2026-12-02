<script setup lang="ts">
import { computed } from 'vue'
import historyJson from '../../../../../data/free-services/history.json'
import servicesJson from '../../../../../data/free-services/services.json'
import ServiceStatusBadge from '../ServiceStatusBadge.vue'

const enrichedEvents = computed(() => {
  return historyJson.events.map((ev) => {
    const svc = servicesJson.items.find((s) => s.id === ev.serviceId)
    return {
      ...ev,
      serviceName: svc ? svc.name : ev.serviceId,
    }
  })
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>7. 免费服务历史状态追踪</strong>
      <small>直连 `data/free-services/history.json`（保留状态变更记录，不因单次波动草率下架）</small>
    </div>

    <div class="ft-history-list">
      <div v-for="ev in enrichedEvents" :key="ev.eventId" class="ft-history-item">
        <div class="ft-history-top">
          <strong>{{ ev.serviceName }}</strong>
          <span class="ft-mono" style="font-size: 12px; color: var(--ft-ink-muted);">{{ ev.changedAt }}</span>
        </div>
        <div style="margin: 6px 0; display: flex; align-items: center; gap: 8px; font-size: 12px;">
          <span>状态变更：{{ ev.previousStatus ?? '初始建库' }} →</span>
          <ServiceStatusBadge :status="(ev.newStatus as any)" />
        </div>
        <p style="margin: 0; font-size: 13px; color: var(--ft-ink-muted);">{{ ev.reason }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-history-list { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.ft-history-item { border: 1px solid var(--ft-border); border-left: 4px solid var(--ft-secondary); border-radius: 10px; padding: 12px 14px; background: var(--ft-bg); }
.ft-history-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
</style>
