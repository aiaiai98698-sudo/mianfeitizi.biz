<template>
  <nav class="ft-mobile-bar" aria-label="移动端快捷入口">
    <a href="/free/" class="ft-mobile-item">
      <span class="ft-mobile-icon">🧭</span>
      <span>免费梯子</span>
    </a>
    <a href="/services/" class="ft-mobile-item">
      <span class="ft-mobile-icon">🗂️</span>
      <span>服务库</span>
    </a>
    <a href="/trials/" class="ft-mobile-item">
      <span class="ft-mobile-icon">⏱️</span>
      <span>免费试用</span>
    </a>
    <a href="/safety/" class="ft-mobile-item">
      <span class="ft-mobile-icon">🛡️</span>
      <span>隐私风险</span>
    </a>
    <a href="/alternatives/" class="ft-mobile-item ft-mobile-highlight">
      <span class="ft-mobile-icon">⚡</span>
      <span>低价替代</span>
    </a>
  </nav>
</template>

<style scoped>
.ft-mobile-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 40;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  background: rgba(250, 249, 244, 0.96);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--ft-border);
  padding: 6px 4px env(safe-area-inset-bottom, 6px);
}

@media (min-width: 768px) {
  .ft-mobile-bar {
    display: none;
  }
}

.ft-mobile-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  text-decoration: none;
  color: var(--ft-ink-muted);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 2px;
  border-radius: 8px;
}

.ft-mobile-icon {
  font-size: 15px;
  line-height: 1;
}

.ft-mobile-highlight {
  color: var(--ft-primary);
}
</style>
