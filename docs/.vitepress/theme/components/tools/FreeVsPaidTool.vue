<script setup lang="ts">
import { computed, ref } from 'vue'
import affiliateJson from '../../../../../data/affiliate/links.json'

const selectedPlan = ref<'yearly99' | 'monthly25' | 'onetime147'>('yearly99')

const planDetails = computed(() => {
  switch (selectedPlan.value) {
    case 'monthly25':
      return {
        name: '光速云 · 极速版（月付）',
        price: '¥25 / 月',
        quota: '168GB / 月',
        fit: '适合月度高频视频、短期项目试水',
      }
    case 'onetime147':
      return {
        name: '光速云 · 147永久套餐（一次性）',
        price: '¥147 一次性',
        quota: '247GB 总量（非每月重置）',
        fit: '适合低频备用、不想每月浪费月费的用户',
      }
    default:
      return {
        name: '光速云 · 轻量版（年付）',
        price: '¥99 / 年（折合 ¥8.25/月）',
        quota: '69GB / 月',
        fit: '适合日常 AI 办公、查资料与轻度视频入门',
      }
  }
})
</script>

<template>
  <div class="ft-tool-box">
    <div class="ft-tool-head">
      <strong>8. 免费服务与付费替代比较器</strong>
      <small>直连 `data/affiliate/links.json`（第一主推付费替代：{{ affiliateJson.primaryAlternative.name }}）</small>
    </div>

    <div class="ft-tabs">
      <button type="button" class="ft-tab" :class="{ active: selectedPlan === 'yearly99' }" @click="selectedPlan = 'yearly99'">对比 ¥99/年 轻量版</button>
      <button type="button" class="ft-tab" :class="{ active: selectedPlan === 'monthly25' }" @click="selectedPlan = 'monthly25'">对比 ¥25/月 极速版</button>
      <button type="button" class="ft-tab" :class="{ active: selectedPlan === 'onetime147' }" @click="selectedPlan = 'onetime147'">对比 ¥147 一次性总量</button>
    </div>

    <div class="ft-compare-grid">
      <div class="ft-compare-col">
        <span class="ft-col-badge">免费服务典型上限</span>
        <h4>官方免费层级 / 试用</h4>
        <ul>
          <li>费用：¥0（绑卡试用需防自动续费）</li>
          <li>流量：常见 2–10GB/月或一次性小额</li>
          <li>设备：多数限 1 台设备</li>
          <li>速度：晚高峰共享拥堵/限速</li>
        </ul>
      </div>
      <div class="ft-compare-col ft-compare-paid">
        <span class="ft-col-badge">付费替代方案（非免费）</span>
        <h4>{{ planDetails.name }}</h4>
        <ul>
          <li>价格：<strong>{{ planDetails.price }}</strong></li>
          <li>流量：<strong>{{ planDetails.quota }}</strong></li>
          <li>协议与客户端：VLESS · 自研 + Clash/Shadowrocket 订阅</li>
          <li>适用：{{ planDetails.fit }}</li>
        </ul>
        <div style="margin-top: 12px;">
          <a
            :href="affiliateJson.primaryAlternative.url"
            :target="affiliateJson.primaryAlternative.target"
            :rel="affiliateJson.primaryAlternative.rel"
            class="ft-btn ft-btn-primary"
            style="padding: 8px 14px; font-size: 13px;"
          >
            前往光速云官网（优惠码 {{ affiliateJson.primaryAlternative.promoCode }}）↗
          </a>
        </div>
      </div>
    </div>

    <div class="ft-disclosure" style="margin-top: 12px;">
      {{ affiliateJson.disclosure }}
    </div>
  </div>
</template>

<style scoped>
.ft-tool-box { background: var(--ft-surface); border: 1px solid var(--ft-border); border-radius: 16px; padding: 20px; margin: 20px 0; }
.ft-tool-head strong { display: block; color: var(--ft-primary); font-size: 16px; }
.ft-tool-head small { color: var(--ft-ink-muted); font-size: 12px; }
.ft-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; }
.ft-tab { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--ft-border); background: var(--ft-bg); font-size: 13px; font-weight: 600; cursor: pointer; color: var(--ft-ink-muted); }
.ft-tab.active { background: var(--ft-primary); color: #FAF9F4; border-color: var(--ft-primary); }
.ft-compare-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
.ft-compare-col { border: 1px solid var(--ft-border); border-radius: 12px; padding: 16px; background: var(--ft-bg); }
.ft-compare-paid { border-color: var(--ft-secondary); background: #F5F8F2; }
.ft-col-badge { display: inline-block; font-size: 11px; font-weight: 700; color: var(--ft-secondary); margin-bottom: 6px; }
.ft-compare-col h4 { margin: 0 0 10px; color: var(--ft-primary); font-size: 16px; }
.ft-compare-col ul { margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.7; color: var(--ft-ink-muted); }
</style>
