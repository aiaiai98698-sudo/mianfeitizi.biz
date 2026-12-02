<script setup lang="ts">
import { computed, ref } from 'vue'

const monthlyNeedGb = ref(45)
const hourlyValueYuan = ref(30)
const freeSearchHoursPerMonth = ref(1.5)

const freeTimeCost = computed(() => Math.round(hourlyValueYuan.value * freeSearchHoursPerMonth.value))
const gsyYearlyMonthlyCost = 8.25
const gsySpeedMonthlyCost = 25

const verdict = computed(() => {
  if (monthlyNeedGb.value <= 10 && freeTimeCost.value < 15) {
    return '当前流量需求极低且维护耗时少，可继续使用官方免费层级。'
  }
  if (monthlyNeedGb.value <= 69) {
    return `免费方案每月隐性时间成本约 ¥${freeTimeCost.value}；光速云轻量版（¥99/年，折合 ¥8.25/月，69GB/月）更具时间性价比。`
  }
  return `月需求 ${monthlyNeedGb.value}GB 已超出轻度门槛，建议直接评估光速云极速版（¥25/月，168GB/月）或流光版（¥34/月，268GB/月）。`
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>3. 免费与付费成本计算器</strong>
      <small>对比“免费方案时间损耗成本”与“低价付费套餐现金成本”</small>
    </div>

    <div class="ft-cost-grid">
      <label>
        <span>月流量需求 (GB)</span>
        <input v-model.number="monthlyNeedGb" type="number" min="1" max="500" class="ft-input" />
      </label>
      <label>
        <span>个人时间价值 (元/小时)</span>
        <input v-model.number="hourlyValueYuan" type="number" min="0" max="500" class="ft-input" />
      </label>
      <label>
        <span>每月找节点/排错耗时 (小时)</span>
        <input v-model.number="freeSearchHoursPerMonth" type="number" min="0" max="20" step="0.5" class="ft-input" />
      </label>
    </div>

    <div class="ft-cost-result">
      <div class="ft-cost-cards">
        <div><small>免费方案隐性时间成本</small><strong>¥{{ freeTimeCost }} / 月</strong></div>
        <div><small>光速云轻量版折算</small><strong>¥{{ gsyYearlyMonthlyCost }} / 月</strong></div>
        <div><small>光速云极速版月付</small><strong>¥{{ gsySpeedMonthlyCost }} / 月</strong></div>
      </div>
      <p style="margin: 12px 0 0; font-size: 13px;">{{ verdict }}</p>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-cost-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin: 14px 0; }
.ft-cost-grid label { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--ft-ink-muted); }
.ft-input { padding: 8px 10px; border-radius: 8px; border: 1px solid var(--ft-border); background: var(--ft-bg); color: var(--ft-ink); font-size: 14px; }
.ft-cost-result { background: var(--ft-bg); border: 1px solid var(--ft-border); border-radius: 12px; padding: 14px; }
.ft-cost-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.ft-cost-cards small { display: block; font-size: 11px; color: var(--ft-ink-muted); }
.ft-cost-cards strong { font-size: 18px; color: var(--ft-primary); font-family: var(--vp-font-family-mono); }
</style>
