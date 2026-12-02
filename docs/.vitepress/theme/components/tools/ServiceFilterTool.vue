<script setup lang="ts">
import { computed, ref } from 'vue'
import servicesJson from '../../../../../data/free-services/services.json'
import ServiceStatusBadge from './../ServiceStatusBadge.vue'

const keyword = ref('')
const selectedFreeType = ref('全部')
const selectedStatus = ref('全部')
const onlyNoCard = ref(false)

const freeTypes = computed(() => {
  const set = new Set(servicesJson.items.map((item) => item.freeType))
  return ['全部', ...Array.from(set)]
})

const statuses = ['全部', 'Available', 'Trial', 'Limited', 'Expired', 'Unverified', 'Not Tested']

const filteredItems = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return servicesJson.items.filter((item) => {
    if (selectedFreeType.value !== '全部' && item.freeType !== selectedFreeType.value) return false
    if (selectedStatus.value !== '全部' && item.verificationStatus !== selectedStatus.value) return false
    if (onlyNoCard.value && item.paymentMethodRequired) return false
    if (q) {
      const hay = `${item.name} ${item.provider} ${item.freeType} ${item.officialSource}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetFilters() {
  keyword.value = ''
  selectedFreeType.value = '全部'
  selectedStatus.value = '全部'
  onlyNoCard.value = false
}
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <div>
        <strong>1. 免费服务智能筛选器</strong>
        <small>直连 `data/free-services/services.json`（共 {{ servicesJson.items.length }} 条记录）</small>
      </div>
      <button type="button" class="ft-btn ft-btn-outline" style="padding: 6px 12px; font-size: 12px;" @click="resetFilters">
        重置筛选
      </button>
    </div>

    <div class="ft-tool-filters">
      <input v-model="keyword" type="search" class="ft-input" placeholder="搜索名称、提供方或来源..." aria-label="搜索免费服务" />
      <select v-model="selectedFreeType" class="ft-select" aria-label="按免费类型筛选">
        <option v-for="t in freeTypes" :key="t" :value="t">类型：{{ t }}</option>
      </select>
      <select v-model="selectedStatus" class="ft-select" aria-label="按核实状态筛选">
        <option v-for="s in statuses" :key="s" :value="s">状态：{{ s }}</option>
      </select>
      <label class="ft-check">
        <input v-model="onlyNoCard" type="checkbox" />
        <span>仅看免绑卡</span>
      </label>
    </div>

    <div v-if="filteredItems.length === 0" class="ft-empty">
      未找到匹配条件的服务记录，请放宽筛选条件或点击“重置筛选”。
    </div>

    <div v-else class="ft-tool-list">
      <div v-for="item in filteredItems" :key="item.id" class="ft-tool-row">
        <div>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <strong>{{ item.name }}</strong>
            <ServiceStatusBadge :status="(item.verificationStatus as any)" />
          </div>
          <p class="ft-row-meta">
            类型：{{ item.freeType }} · 额度：{{ item.quotaPeriod }} · 来源：{{ item.officialSource }}
          </p>
        </div>
        <div class="ft-row-tags">
          <span>{{ item.registrationRequired ? '需注册' : '免注册' }}</span>
          <span>{{ item.paymentMethodRequired ? '需绑卡' : '免绑卡' }}</span>
          <span>{{ item.autoRenewal ? '含自动续费' : '无自动续费' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box {
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  border-radius: 16px;
  padding: 20px;
  margin: 20px 0;
}
.ft-tool-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.ft-tool-head strong {
  display: block;
  color: var(--ft-primary);
  font-size: 16px;
}
.ft-tool-head small {
  color: var(--ft-ink-muted);
  font-size: 12px;
}
.ft-tool-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}
.ft-input, .ft-select {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--ft-border);
  background: var(--ft-bg);
  color: var(--ft-ink);
  font-size: 13px;
}
.ft-input {
  flex: 1 1 200px;
}
.ft-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--ft-ink);
}
.ft-tool-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ft-tool-row {
  border: 1px solid var(--ft-border);
  border-radius: 12px;
  padding: 12px 14px;
  background: var(--ft-bg);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
}
.ft-row-meta {
  font-size: 12px;
  color: var(--ft-ink-muted);
  margin: 6px 0 0;
}
.ft-row-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.ft-row-tags span {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
}
.ft-empty {
  padding: 20px;
  text-align: center;
  font-size: 13px;
  color: var(--ft-ink-muted);
  background: var(--ft-surface-muted);
  border-radius: 10px;
}
</style>
