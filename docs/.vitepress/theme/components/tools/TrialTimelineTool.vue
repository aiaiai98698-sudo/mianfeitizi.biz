<script setup lang="ts">
import { computed, ref } from 'vue'
import expData from '../../../../../data/free-trials/expiration.json'

const startDate = ref(new Date().toISOString().slice(0, 10))
const trialDays = ref(7)
const autoRenew = ref(true)

const endDateStr = computed(() => {
  const d = new Date(startDate.value)
  if (Number.isNaN(d.getTime())) return '日期无效'
  d.setDate(d.getDate() + trialDays.value)
  return d.toISOString().slice(0, 10)
})

const safeCancelDateStr = computed(() => {
  const d = new Date(startDate.value)
  if (Number.isNaN(d.getTime())) return '日期无效'
  d.setDate(d.getDate() + Math.max(0, trialDays.value - 2))
  return d.toISOString().slice(0, 10)
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>5. 免费试用期限计算器</strong>
      <small>结合 `data/free-trials/expiration.json` 计算安全取消窗口（避开 24 小时预扣款期）</small>
    </div>

    <div class="ft-trial-inputs">
      <label>
        <span>试用开始日期</span>
        <input v-model="startDate" type="date" class="ft-input" />
      </label>
      <label>
        <span>试用天数</span>
        <input v-model.number="trialDays" type="number" min="1" max="90" class="ft-input" />
      </label>
      <label class="ft-check">
        <input v-model="autoRenew" type="checkbox" />
        <span>已绑定支付方式（自动续费）</span>
      </label>
    </div>

    <div class="ft-trial-timeline">
      <div><small>试用到期日</small><strong class="ft-mono">{{ endDateStr }}</strong></div>
      <div>
        <small>建议最晚取消日</small>
        <strong class="ft-mono" style="color: var(--ft-warning);">{{ autoRenew ? safeCancelDateStr : '无需取消（未绑卡）' }}</strong>
      </div>
    </div>

    <div class="ft-rules-mini">
      <div v-for="r in expData.expirationRules" :key="r.ruleId" class="ft-rule-item">
        <strong>[{{ r.riskLevel }}风险] {{ r.title }}</strong>：{{ r.description }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-trial-inputs { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; margin: 14px 0; }
.ft-trial-inputs label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--ft-ink-muted); }
.ft-trial-inputs .ft-check { flex-direction: row; align-items: center; gap: 6px; padding-bottom: 8px; color: var(--ft-ink); font-size: 13px; }
.ft-input { padding: 8px 10px; border-radius: 8px; border: 1px solid var(--ft-border); background: var(--ft-bg); color: var(--ft-ink); font-size: 13px; }
.ft-trial-timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; background: var(--ft-bg); border: 1px solid var(--ft-border); border-radius: 12px; padding: 14px; }
.ft-trial-timeline small { display: block; font-size: 11px; color: var(--ft-ink-muted); }
.ft-trial-timeline strong { font-size: 18px; color: var(--ft-primary); }
.ft-rules-mini { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--ft-ink-muted); }
</style>
