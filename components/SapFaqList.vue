<script setup lang="ts">
export interface FaqItem {
  q: string
  a: string
}

const props = withDefaults(defineProps<{
  items: FaqItem[]
  title?: string
}>(), {
  title: ''
})

const openIdx = ref<number | null>(null)
const toggle = (idx: number) => {
  openIdx.value = openIdx.value === idx ? null : idx
}
</script>

<template>
  <div class="sap-faq">
    <h2 v-if="title" class="sap-faq-title">{{ title }}</h2>

    <div class="sap-faq-list">
      <div
        v-for="(item, idx) in props.items"
        :key="idx"
        class="sap-faq-item"
        :class="{ 'is-open': openIdx === idx }"
      >
        <button
          type="button"
          class="sap-faq-trigger"
          :aria-expanded="openIdx === idx"
          @click="toggle(idx)"
        >
          <svg
            class="sap-faq-chevron"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 6 15 12 9 18" />
          </svg>
          <span class="sap-faq-q">{{ item.q }}</span>
        </button>

        <div v-show="openIdx === idx" class="sap-faq-answer">
          <p>{{ item.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sap-faq {
  width: 100%;
}

.sap-faq-title {
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 38px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--text);
  margin: 0 0 28px;
  text-align: left;
}

.sap-faq-list {
  display: flex;
  flex-direction: column;
}

.sap-faq-item {
  border-bottom: 1px solid var(--border);
}

.sap-faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 20px 12px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  color: var(--text);
  transition: color 0.2s ease;
}

.sap-faq-trigger:hover .sap-faq-q {
  color: var(--accent);
}

.sap-faq-chevron {
  flex-shrink: 0;
  color: var(--accent);
  transition: transform 0.2s ease;
}

.sap-faq-item.is-open .sap-faq-chevron {
  transform: rotate(90deg);
}

.sap-faq-q {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: var(--text);
  transition: color 0.2s ease;
}

.sap-faq-answer {
  padding: 0 24px 22px 46px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-muted);
  max-width: 880px;
}

.sap-faq-answer p {
  margin: 0;
}
</style>
