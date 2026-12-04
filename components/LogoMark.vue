<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; size?: number }>(), {
  light: false,
  size: 20
})
</script>

<template>
  <span
    class="lexbell-wordmark select-none"
    :class="light ? 'text-white' : 'text-[var(--text)]'"
  >
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 464 464"
      fill="none"
      aria-hidden="true"
      class="lexbell-icon-mark"
    >
      <path d="M0 0 H104 V360 H338 V464 H0 Z" fill="currentColor" />
      <path d="M126 0 H464 V464 H360 V104 H126 Z" class="lexbell-mark-accent" />
    </svg>
    <span>Lexbell</span>
  </span>
</template>

<style scoped>
.lexbell-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
}

.lexbell-icon-mark {
  flex-shrink: 0;
  display: block;
}

.lexbell-mark-accent {
  fill: #1D5FD6;
}

:root.dark .lexbell-mark-accent {
  fill: #3b82f6;
}
</style>
