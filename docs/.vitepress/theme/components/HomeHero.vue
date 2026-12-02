<script setup lang="ts">
import { ref } from 'vue'
import ServiceStatusBadge from './ServiceStatusBadge.vue'
import FreeQuotaBar from './FreeQuotaBar.vue'

const spotlightPos = ref({ x: 50, y: 50 })

function onMouseMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  spotlightPos.value = {
    x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
    y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
  }
}

function openSearch() {
  const btn = document.querySelector<HTMLButtonElement>('.VPNavBarSearch .DocSearch-Button, .VPNavBarSearch button')
  if (btn) btn.click()
}
</script>

<template>
  <section
    class="ft-hero"
    :style="{
      '--mx': `${spotlightPos.x}%`,
      '--my': `${spotlightPos.y}%`,
    }"
    @mousemove="onMouseMove"
  >
    <div class="ft-hero-inner">
      <div class="ft-hero-copy ft-reveal">
        <div class="ft-hero-pill">
          <span class="ft-pill-dot"></span>
          <span>FREE TIZI · 免费梯子资源与网络服务消费决策平台</span>
        </div>
        <h1 class="ft-hero-title">
          免费开始，<br />
          <span class="ft-hero-accent">理性选择。</span>
        </h1>
        <p class="ft-hero-desc">
          不堆砌未经核实的失效节点，不把付费套餐包装成免费产品。我们系统整理官方免费服务、限时试用条件、月度流量额度、隐私政策评级与低价付费替代方案，帮你看清免费边界后再做决定。
        </p>

        <div class="ft-hero-actions">
          <a href="/services/" class="ft-btn ft-btn-primary">浏览免费服务库</a>
          <a href="/free/" class="ft-btn ft-btn-accent">免费梯子评估指南</a>
          <button type="button" class="ft-btn ft-btn-outline" @click="openSearch">
            🔍 搜索免费方案 / 限制
          </button>
        </div>

        <div class="ft-hero-metrics">
          <div class="ft-metric">
            <strong>9 大专题</strong>
            <span>覆盖免费梯子、VPN、试用与隐私</span>
          </div>
          <div class="ft-metric">
            <strong>5 级评级</strong>
            <span>A / B / C / D / U 资料核实体系</span>
          </div>
          <div class="ft-metric">
            <strong>透明边界</strong>
            <span>区分开源客户端、免费额度与付费服务</span>
          </div>
        </div>
      </div>

      <div class="ft-hero-panel ft-reveal ft-reveal-delay-2">
        <div class="ft-panel-header">
          <span class="ft-panel-title">免费服务决策仪表盘 · 样本结构预览</span>
          <ServiceStatusBadge status="Limited" />
        </div>

        <p class="ft-panel-note">
          以下为常见免费模式的核心限制对照模型（具体服务数据正在方案 2 免费服务数据库阶段逐条核实入库）：
        </p>

        <div class="ft-quota-list">
          <FreeQuotaBar label="官方永久免费额度型（限速 / 限地区）" quotaText="通常 2GB–10GB / 月" :percent="28" tone="primary" />
          <FreeQuotaBar label="限时免费试用型（需关注自动续费）" quotaText="通常 3–7 天或定量体验" :percent="45" tone="accent" />
          <FreeQuotaBar label="广告支持型（隐私政策需重点审查）" quotaText="不限或分段额度 · 含广告" :percent="60" tone="warning" />
          <FreeQuotaBar label="付费低价替代参考（光速云轻量版）" quotaText="¥99/年 · 69GB/月（付费）" :percent="90" tone="primary" />
        </div>

        <div class="ft-panel-footer">
          <span>⚠️ 开源软件（如 Clash Verge Rev）≠ 免费网络服务</span>
          <a href="/compare/">查看免费与付费对比 →</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ft-hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--ft-border);
  background:
    radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(184, 217, 92, 0.14), transparent 60%),
    linear-gradient(180deg, #FAF9F4 0%, #F4F5ED 100%);
}

.ft-hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 64px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: center;
}

@media (min-width: 960px) {
  .ft-hero-inner {
    grid-template-columns: 1.15fr 0.85fr;
    padding: 72px 24px 80px;
  }
}

.ft-hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  font-size: 12px;
  font-weight: 700;
  color: var(--ft-primary);
  margin-bottom: 20px;
}

.ft-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ft-accent);
  box-shadow: 0 0 0 3px rgba(184, 217, 92, 0.3);
}

.ft-hero-title {
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--ft-primary);
  margin: 0 0 18px;
}

.ft-hero-accent {
  color: var(--ft-secondary);
  position: relative;
}

.ft-hero-desc {
  font-size: 16px;
  line-height: 1.75;
  color: var(--ft-ink-muted);
  margin: 0 0 28px;
  max-width: 580px;
}

.ft-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 32px;
}

.ft-hero-metrics {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 14px;
  padding-top: 22px;
  border-top: 1px solid var(--ft-border);
}

@media (min-width: 640px) {
  .ft-hero-metrics {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ft-metric {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ft-metric strong {
  font-size: 16px;
  color: var(--ft-primary);
}

.ft-metric span {
  font-size: 12px;
  color: var(--ft-ink-muted);
}

.ft-hero-panel {
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 18px 40px -20px rgba(38, 61, 55, 0.16);
}

.ft-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.ft-panel-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--ft-primary);
}

.ft-panel-note {
  font-size: 13px;
  line-height: 1.6;
  color: var(--ft-ink-muted);
  margin: 0 0 18px;
}

.ft-quota-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

.ft-panel-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px dashed var(--ft-border);
  font-size: 12px;
  color: var(--ft-ink-muted);
}

.ft-panel-footer a {
  color: var(--ft-primary);
  font-weight: 700;
  text-decoration: none;
}
</style>
