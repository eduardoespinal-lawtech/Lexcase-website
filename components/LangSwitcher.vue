<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const currentLabel = computed(() => (locale.value === 'en' ? 'English' : 'Español'))

const onClickOutside = (e: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="rootRef" class="lang-dropdown">
    <button
      type="button"
      class="lang-trigger"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :aria-label="locale === 'es' ? 'Cambiar idioma' : 'Change language'"
      @click="open = !open"
    >
      <svg class="lang-globe" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span class="lang-current">{{ currentLabel }}</span>
      <svg class="lang-chevron" :class="{ 'is-open': open }" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <Transition name="lang-pop">
      <div v-if="open" class="lang-menu" role="listbox">
        <NuxtLink
          :to="switchLocalePath('es')"
          class="lang-option"
          :class="{ 'is-active': locale === 'es' }"
          role="option"
          :aria-selected="locale === 'es'"
          @click="open = false"
        >
          <span>Español</span>
          <svg v-if="locale === 'es'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </NuxtLink>
        <NuxtLink
          :to="switchLocalePath('en')"
          class="lang-option"
          :class="{ 'is-active': locale === 'en' }"
          role="option"
          :aria-selected="locale === 'en'"
          @click="open = false"
        >
          <span>English</span>
          <svg v-if="locale === 'en'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </NuxtLink>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.lang-dropdown {
  position: relative;
  display: inline-block;
  user-select: none;
}

.lang-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 6px;
  color: #223548;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.lang-trigger:hover {
  color: var(--accent);
  border-color: var(--border-dark);
  background: #f8fafc;
}

.lang-globe {
  flex-shrink: 0;
  opacity: 0.85;
}

.lang-current {
  line-height: 1;
}

.lang-chevron {
  flex-shrink: 0;
  opacity: 0.7;
  transition: transform 0.2s ease;
}

.lang-chevron.is-open {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  min-width: 152px;
  padding: 5px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lang-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 5px;
  font-size: 13.5px;
  font-weight: 500;
  color: #223548;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-option:hover {
  background: var(--bg-subtle);
  color: var(--accent);
}

.lang-option.is-active {
  color: var(--accent);
  font-weight: 600;
  background: var(--accent-soft);
}

.lang-pop-enter-active,
.lang-pop-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.lang-pop-enter-from,
.lang-pop-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
