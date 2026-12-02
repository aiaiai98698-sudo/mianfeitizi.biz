<script setup lang="ts">
import { computed, ref } from 'vue'
import FreeQuotaBar from '../FreeQuotaBar.vue'

const videoHours = ref(1)
const aiWebHours = ref(2)
const downloadGb = ref(4)

const monthlyGb = computed(() => Math.round((videoHours.value * 1.2 + aiWebHours.value * 0.12) * 30 + downloadGb.value))
const free10Percent = computed(() => Math.min(100, Math.round((10 / Math.max(1, monthlyGb.value)) * 100)))
const gsy69Percent = computed(() => Math.min(100, Math.round((69 / Math.max(1, monthlyGb.value)) * 100)))
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <div>
        <strong>2. 免费流量需求计算器</strong>
        <small>根据日常习惯估算月度总流量，并对照典型免费额度与光速云入门档位</small>
      </div>
    </div>

    <div class="ft-calc-controls">
      <label class="ft-range">
        <span>每日高清视频时长：<strong>{{ videoHours }} 小时</strong></span>
        <input v-model.number="videoHours" type="range" min="0" max="6" step="0.5" />
      </label>
      <label class="ft-range">
        <span>每日网页 / AI 办公：<strong>{{ aiWebHours }} 小时</strong></span>
        <input v-model.number="aiWebHours" type="range" min="0" max="10" step="0.5" />
      </label>
      <label class="ft-range">
        <span>每月文件同步 / 下载：<strong>{{ downloadGb }} GB</strong></span>
        <input v-model.number="downloadGb" type="range" min="0" max="80" step="2" />
      </label>
    </div>

    <div class="ft-calc-summary">
      <div>预估月度需求：<strong>{{ monthlyGb }} GB / 月</strong></div>
      <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 10px;">
        <FreeQuotaBar label="典型免费额度（10GB/月 参考线）覆盖率" :quotaText="`${free10Percent}%`" :percent="free10Percent" tone="warning" />
        <FreeQuotaBar label="光速云轻量版（69GB/月 · ¥99/年）覆盖率" :quotaText="`${gsy69Percent}%`" :percent="gsy69Percent" tone="primary" />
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
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-calc-controls { display: flex; flex-direction: column; gap: 12px; margin: 16px 0; }
.ft-range { display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
.ft-range input { accent-color: var(--ft-primary); }
.ft-calc-summary { background: var(--ft-bg); border: 1px solid var(--ft-border); border-radius: 12px; padding: 14px; }
</style>
