<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

definePageMeta({ name: 'support' })

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Help Center & Technical Support — Lexbell'
    : 'Centro de Ayuda y Soporte Técnico — Lexbell'
  const desc = isEn
    ? 'Direct technical assistance, guides, and support for Lexbell users and modern law firms on Mac and Windows.'
    : 'Asistencia técnica directa, manuales y resolución de dudas para usuarios y despachos jurídicos en Lexbell.'

  return {
    title,
    meta: [
      { name: 'description', content: desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc }
    ]
  }
})
</script>

<template>
  <div class="support-page">
    <section class="sap-page-hero">
      <div class="apple-wrap text-center">
        <h1 class="h-display">{{ t('support.title') }}</h1>
        <p class="subtitle mt-4 mx-auto" style="max-width: 680px;">{{ t('support.subtitle') }}</p>
      </div>
    </section>

    <section class="section section-gray">
      <div class="apple-wrap grid gap-6 md:grid-cols-2">
        <article class="support-card">
          <span class="support-num">01</span>
          <h2 class="support-title">{{ t('support.selfTitle') }}</h2>
          <p class="support-body">{{ t('support.selfBody') }}</p>
          <NuxtLink :to="localePath('faq')" class="support-link mt-5">
            {{ t('support.selfLink') }} →
          </NuxtLink>
        </article>

        <article class="support-card">
          <span class="support-num">02</span>
          <h2 class="support-title">{{ t('support.emailTitle') }}</h2>
          <p class="support-body">{{ t('support.emailBody') }}</p>
          <a href="mailto:support@lex-bell.com" class="support-link mt-5">
            {{ t('support.emailLabel') }} (support@lex-bell.com) →
          </a>
        </article>

        <article class="support-card md:col-span-2">
          <span class="support-num">03</span>
          <h2 class="support-title">{{ t('support.compatTitle') }}</h2>
          <ul class="support-list mt-3">
            <li>✓ {{ t('support.compatItem1') }}</li>
            <li>✓ {{ t('support.compatItem2') }}</li>
            <li>✓ {{ t('support.compatItem3') }}</li>
            <li>✓ {{ t('support.compatItem4') }}</li>
          </ul>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.support-page {
  background: var(--bg);
  color: var(--text);
}

.support-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease;
}

.support-card:hover {
  border-color: var(--border-dark);
}

.support-num {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--accent);
  margin-bottom: 14px;
}

.support-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text);
  margin: 0 0 10px;
}

.support-body {
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0;
}

.support-link {
  color: var(--accent);
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.support-link:hover {
  text-decoration: underline;
}

.support-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  font-size: 14.5px;
  color: var(--text-muted);
}

@media (min-width: 640px) {
  .support-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
