<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; size?: number; iconOnly?: boolean }>(), {
  light: false,
  size: 26,
  iconOnly: false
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
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      class="lexbell-icon-mark"
    >
      <path d="M28,112 H124 A28,28 0 0 1 152,140 V428 A20,20 0 0 0 172,448 H410 A28,28 0 0 1 438,476 V572 A28,28 0 0 1 410,600 H28 A28,28 0 0 1 0,572 V140 A28,28 0 0 1 28,112 Z" fill="currentColor" />
      <path d="M190,0 H572 A28,28 0 0 1 600,28 V460 A28,28 0 0 1 572,488 H476 A28,28 0 0 1 448,460 V172 A20,20 0 0 0 428,152 H190 A28,28 0 0 1 162,124 V28 A28,28 0 0 1 190,0 Z" class="lexbell-mark-accent" />
    </svg>
    <span v-if="!iconOnly" class="lexbell-text">Lexbell</span>
    <span v-else class="sr-only">Lexbell</span>
  </span>
</template>

<style scoped>
.lexbell-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  line-height: 1;
}

.lexbell-icon-mark {
  flex-shrink: 0;
  display: block;
}

.lexbell-text {
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  transform: translateY(1px);
}

.lexbell-mark-accent {
  fill: #1664D4;
}
</style>
