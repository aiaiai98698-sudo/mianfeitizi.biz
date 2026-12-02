<script setup lang="ts">
import { computed, ref } from 'vue'
import clientsData from '../../../../../data/clients/clients.json'
import ServiceStatusBadge from '../ServiceStatusBadge.vue'

const selectedPlatform = ref('Windows')
const formatKeyword = ref('')

const platformNames = computed(() => clientsData.platforms.map((p) => p.platform))

const currentClients = computed(() => {
  const plat = clientsData.platforms.find((p) => p.platform === selectedPlatform.value)
  if (!plat) return []
  const q = formatKeyword.value.trim().toLowerCase()
  return plat.clients.filter((c) => {
    if (!q) return true
    const hay = `${c.name} ${c.core} ${c.subscriptionFormats.join(' ')} ${c.pricing}`.toLowerCase()
    return hay.includes(q)
  })
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>6. 客户端兼容性查询</strong>
      <small>直连 `data/clients/clients.json`（覆盖 6 大操作系统；客户端免费 ≠ 网络服务免费）</small>
    </div>

    <div class="ft-tabs">
      <button
        v-for="p in platformNames"
        :key="p"
        type="button"
        class="ft-tab"
        :class="{ active: p === selectedPlatform }"
        @click="selectedPlatform = p"
      >
        {{ p }}
      </button>
    </div>

    <input v-model="formatKeyword" type="search" class="ft-input" placeholder="按客户端名、内核（Mihomo/sing-box/Xray）或订阅格式过滤..." aria-label="过滤客户端" />

    <div class="ft-client-grid">
      <div v-for="c in currentClients" :key="c.name" class="ft-client-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <strong>{{ c.name }}</strong>
          <ServiceStatusBadge :status="(c.status as any)" />
        </div>
        <div class="ft-client-meta">
          <span>内核：{{ c.core }}</span>
          <span>费用：{{ c.pricing }}</span>
          <span>支持格式：{{ c.subscriptionFormats.join(' / ') }}</span>
          <span>来源：{{ c.sourceType }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 10px; }
.ft-tab { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--ft-border); background: var(--ft-bg); font-size: 13px; font-weight: 600; cursor: pointer; color: var(--ft-ink-muted); }
.ft-tab.active { background: var(--ft-primary); color: #FAF9F4; border-color: var(--ft-primary); }
.ft-input { width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--ft-border); background: var(--ft-bg); color: var(--ft-ink); font-size: 13px; margin-bottom: 14px; }
.ft-client-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; }
.ft-client-card { border: 1px solid var(--ft-border); border-radius: 12px; padding: 12px; background: var(--ft-bg); }
.ft-client-meta { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; font-size: 12px; color: var(--ft-ink-muted); }
</style>
