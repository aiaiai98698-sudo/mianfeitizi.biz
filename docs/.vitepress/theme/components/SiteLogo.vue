<template>
  <span class="ft-logo-wrap">
    <img
      src="/avatar.jpg"
      alt="免费梯子 FREE TIZI"
      width="28"
      height="28"
      style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--ft-border);"
    />
    <span class="ft-logo-text">
      <strong>免费梯子</strong>
      <small>FREE TIZI</small>
    </span>
  </span>
</template>

<style scoped>
.ft-logo-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.ft-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.ft-logo-text strong {
  font-size: 15px;
  color: var(--ft-primary);
}

.ft-logo-text small {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--ft-secondary);
  font-weight: 700;
}
</style>
