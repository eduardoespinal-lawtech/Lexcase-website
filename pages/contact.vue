<script setup lang="ts">
const { t, locale } = useI18n()

definePageMeta({ name: 'contact' })

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Contact & User Support — Lexbell'
    : 'Contacto y Atención al Usuario — Lexbell'
  const desc = isEn
    ? 'Reach out directly to the Lexbell team for technical inquiries, law firm licensing, or feature requests.'
    : 'Comunícate directamente con el equipo de Lexbell para consultas técnicas, licencias de despacho o sugerencias.'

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
  <div class="contact-page">
    <section class="sap-page-hero">
      <div class="apple-wrap text-center">
        <h1 class="h-display">{{ t('contact.title') }}</h1>
        <p class="subtitle mt-4 mx-auto" style="max-width: 680px;">{{ t('contact.subtitle') }}</p>
      </div>
    </section>

    <section class="section section-gray">
      <div class="apple-wrap grid gap-6 md:grid-cols-2">
        <a href="mailto:support@lex-bell.com" class="contact-card contact-card-link">
          <span class="contact-num">01</span>
          <p class="contact-eyebrow">{{ t('contact.emailTitle') }}</p>
          <p class="contact-email">support@lex-bell.com</p>
          <p class="contact-hint">{{ t('contact.emailHint') }}</p>
        </a>

        <div class="contact-card">
          <span class="contact-num">02</span>
          <p class="contact-eyebrow">{{ t('contact.responseTitle') }}</p>
          <p class="contact-body">{{ t('contact.responseBody') }}</p>
        </div>

        <div class="contact-card md:col-span-2">
          <div class="contact-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <p class="contact-eyebrow">{{ t('contact.developerTitle') }}</p>
          <p class="contact-body">{{ t('contact.developerBody') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  background: var(--bg);
  color: var(--text);
}

.contact-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 32px 28px;
  transition: border-color 0.2s ease;
}

.contact-card-link {
  text-decoration: none;
  display: block;
}

.contact-card-link:hover {
  border-color: var(--border-dark);
}

.contact-num {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--accent);
  margin-bottom: 14px;
}

.contact-eyebrow {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-light);
  margin: 0 0 10px;
}

.contact-email {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--accent);
  margin: 0;
  word-break: normal;
  overflow-wrap: anywhere;
}

.contact-hint {
  margin-top: 8px;
  font-size: 14.5px;
  color: var(--text-muted);
}

.contact-body {
  font-size: 15px;
  line-height: 1.6;
  color: var(--text);
  margin: 0;
}
</style>
