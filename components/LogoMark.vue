<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; size?: number }>(), {
  light: false,
  size: 18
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
    <span class="lexbell-text">Lexbell</span>
  </span>
</template>

<style scoped>
.lexbell-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  line-height: 1;
}

.lexbell-icon-mark {
  flex-shrink: 0;
  display: block;
}

.lexbell-text {
  font-size: 18.5px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1;
}

.lexbell-mark-accent {
  fill: #1D5FD6;
}

:root.dark .lexbell-mark-accent {
  fill: #3b82f6;
}
</style>
