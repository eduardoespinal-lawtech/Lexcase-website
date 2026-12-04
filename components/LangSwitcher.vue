<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <div class="lang-switch-pill" role="group" :aria-label="locale === 'es' ? 'Selector de idioma' : 'Language switcher'">
    <span class="lang-icon" aria-hidden="true">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    </span>
    <NuxtLink
      :to="switchLocalePath('es')"
      class="lang-pill-btn"
      :class="{ 'is-active': locale === 'es' }"
      :aria-current="locale === 'es' ? 'true' : undefined"
    >
      ES
    </NuxtLink>
    <NuxtLink
      :to="switchLocalePath('en')"
      class="lang-pill-btn"
      :class="{ 'is-active': locale === 'en' }"
      :aria-current="locale === 'en' ? 'true' : undefined"
    >
      EN
    </NuxtLink>
  </div>
</template>

<style scoped>
.lang-switch-pill {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 32px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2px 3px 2px 7px;
  user-select: none;
}

.lang-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--icon-color);
  margin-right: 2px;
}

.lang-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 24px;
  padding: 0 6px;
  border-radius: 4px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  line-height: 1;
  letter-spacing: 0.02em;
  transition: all 0.15s ease;
}

.lang-pill-btn:hover {
  color: var(--text);
}

.lang-pill-btn.is-active {
  background: var(--bg-elevated);
  color: var(--text);
  font-weight: 600;
  border: 1px solid var(--border);
}
</style>
