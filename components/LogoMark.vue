<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; size?: number; iconOnly?: boolean }>(), {
  light: false,
  size: 18,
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
      viewBox="0 0 582 582"
      fill="none"
      aria-hidden="true"
      class="lexbell-icon-mark"
    >
      <path d="M16,122 H106 A16,16 0 0 1 122,138 V444 A16,16 0 0 0 138,460 H444 A16,16 0 0 1 460,476 V566 A16,16 0 0 1 444,582 H16 A16,16 0 0 1 0,566 V138 A16,16 0 0 1 16,122 Z" fill="currentColor" />
      <path d="M190,0 H566 A16,16 0 0 1 582,16 V392 A16,16 0 0 1 566,408 H476 A16,16 0 0 1 460,392 V138 A16,16 0 0 0 444,122 H190 A16,16 0 0 1 174,106 V16 A16,16 0 0 1 190,0 Z" class="lexbell-mark-accent" />
    </svg>
    <span v-if="!iconOnly" class="lexbell-text">Lexbell</span>
    <span v-else class="sr-only">Lexbell</span>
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
  fill: #2260C4;
}
</style>
