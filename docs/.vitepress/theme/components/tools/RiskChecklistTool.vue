<script setup lang="ts">
import { computed, ref } from 'vue'
import riskData from '../../../../../data/privacy/risk-records.json'

const checks = ref([
  { id: 'c1', label: '安装包来自官网、GitHub 官方 Releases 或正规商店官方开发者账号', checked: false },
  { id: 'c2', label: '已查看并确认存在清晰的隐私政策与日志说明（非无主体匿名应用）', checked: false },
  { id: 'c3', label: '应用未索取通讯录、短信、相册等与代理无关的敏感权限', checked: false },
  { id: 'c4', label: '已确认是否需要绑卡及自动续费开关位置（防止到期误扣费）', checked: false },
  { id: 'c5', label: '未在公共群聊或不可信网页粘贴个人订阅链接', checked: false },
])

const passedCount = computed(() => checks.value.filter((c) => c.checked).length)
const riskSummary = computed(() => {
  if (passedCount.value === checks.value.length) return '已通过全部 5 项基础安全自查，仍建议避免在免费通道传输极度敏感数据。'
  if (passedCount.value >= 3) return '存在部分未核查项，建议补齐隐私政策与官方来源核对后再使用。'
  return '当前风险暴露较高，请先核实下载来源与权限设置。'
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>4. 免费服务风险检查表</strong>
      <small>结合 `data/privacy/risk-records.json`（已收录 {{ riskData.riskRecords.length }} 条公开风险提示）</small>
    </div>

    <div class="ft-checklist">
      <label v-for="c in checks" :key="c.id" class="ft-check-item">
        <input v-model="c.checked" type="checkbox" />
        <span>{{ c.label }}</span>
      </label>
    </div>

    <div class="ft-risk-status">
      <strong>自查进度：{{ passedCount }} / {{ checks.length }}</strong>
      <p style="margin: 6px 0 0; font-size: 13px;">{{ riskSummary }}</p>
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-checklist { display: flex; flex-direction: column; gap: 10px; margin: 14px 0; }
.ft-check-item { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; line-height: 1.5; cursor: pointer; }
.ft-risk-status { background: var(--ft-warning-bg); border: 1px solid rgba(213, 154, 66, 0.4); border-radius: 10px; padding: 12px; color: #5C4315; }
</style>
