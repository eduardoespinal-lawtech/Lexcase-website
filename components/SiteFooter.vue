<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { openModal } = useCookieConsent()

const year = new Date().getFullYear()

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const productLinks = computed(() => [
  { to: localePath('features'), label: t('nav.features') },
  { to: localePath('pricing'), label: t('nav.pricing') },
  { to: localePath('alternativa-clio'), label: t('footer.clioAlt') }
])

const solutionLinks = computed(() => [
  { to: localePath('solutions'), label: t('footer.litigation') },
  { to: localePath('solutions'), label: t('footer.administrative') },
  { to: localePath('solutions'), label: t('footer.immigration') },
  { to: localePath('solutions'), label: t('footer.realEstate') },
  { to: localePath('solutions'), label: t('footer.corporate') }
])

const resourceLinks = computed(() => [
  { to: localePath('calculadora-plazos'), label: t('footer.calculator') },
  { to: localePath('blog'), label: t('nav.blog') },
  { to: localePath('faq'), label: t('nav.faq') },
  { to: localePath('/blog/secreto-profesional-abogados-nube-seguridad/'), label: t('footer.guide') }
])

const legalLinks = computed(() => [
  { href: 'mailto:support@lex-bell.com', label: t('nav.contact') },
  { to: localePath('support'), label: t('nav.support') },
  { to: localePath('terms'), label: t('nav.termsOfUse') },
  { to: localePath('privacy'), label: t('nav.privacyPolicy') },
  { to: localePath('cookies'), label: t('nav.cookiePolicy') },
  { isAction: true, label: t('nav.manageCookies'), action: openModal }
])
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <button
        type="button"
        class="footer-top-btn"
        :aria-label="locale === 'en' ? 'Back to top' : 'Volver arriba'"
        :title="locale === 'en' ? 'Back to top' : 'Volver arriba'"
        @click="scrollToTop"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="6" y1="5" x2="18" y2="5" />
          <line x1="12" y1="19" x2="12" y2="9.5" />
          <polyline points="8 13.5 12 9.5 16 13.5" />
        </svg>
      </button>

      <!-- Grid Principal: Identidad de Marca + 4 Columnas de Enlaces -->
      <div class="site-footer-top">
        <!-- Columna de Marca -->
        <div class="footer-brand-col">
          <NuxtLink :to="localePath('index')" class="footer-brand-link" :aria-label="t('common.brand')">
            <LogoMark :size="44" icon-only />
          </NuxtLink>
        </div>

        <!-- Columnas de Enlaces -->
        <div class="footer-links-grid">
          <!-- Col 1: Producto -->
          <div class="footer-col">
            <h4 class="footer-col-title">{{ t('footer.product') }}</h4>
            <ul class="footer-col-list">
              <li v-for="link in productLinks" :key="link.to">
                <NuxtLink :to="link.to" class="footer-link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Col 2: Soluciones -->
          <div class="footer-col">
            <h4 class="footer-col-title">{{ t('footer.solutions') }}</h4>
            <ul class="footer-col-list">
              <li v-for="(link, idx) in solutionLinks" :key="idx">
                <NuxtLink :to="link.to" class="footer-link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Col 3: Recursos -->
          <div class="footer-col">
            <h4 class="footer-col-title">{{ t('footer.resources') }}</h4>
            <ul class="footer-col-list">
              <li v-for="link in resourceLinks" :key="link.to">
                <NuxtLink :to="link.to" class="footer-link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Col 4: Legal & Soporte -->
          <div class="footer-col">
            <h4 class="footer-col-title">{{ t('footer.legal') }}</h4>
            <ul class="footer-col-list">
              <li v-for="link in legalLinks" :key="link.label">
                <button
                  v-if="link.isAction"
                  type="button"
                  @click="link.action"
                  class="footer-link footer-btn"
                >
                  {{ link.label }}
                </button>
                <a v-else-if="link.href" :href="link.href" class="footer-link">{{ link.label }}</a>
                <NuxtLink v-else :to="link.to" class="footer-link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <hr class="footer-divider" />

      <!-- Sub-Footer: Copyright + Redes Sociales + Selector de Idioma (Estilo Big Tech) -->
      <div class="site-footer-bottom">
        <div class="footer-bottom-left">
          <div class="footer-copyright">
            © {{ year }} Lexbell Technologies. {{ t('footer.rights') }}
          </div>
          <div class="footer-socials" aria-label="Redes sociales">
          <a
            href="https://www.instagram.com/golexbell/"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-social-btn"
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <button
            type="button"
            class="footer-social-btn"
            aria-label="X"
            @click.prevent
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
          <button
            type="button"
            class="footer-social-btn"
            aria-label="LinkedIn"
            @click.prevent
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
            </svg>
          </button>
          </div>
        </div>

        <div class="footer-bottom-right">
          <LangSwitcher />
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--bg-elevated);
  color: var(--text-muted);
  font-size: 13.5px;
  line-height: 1.5;
  border-top: 1px solid var(--border);
}

.site-footer-inner {
  position: relative;
  max-width: var(--sap-max-width);
  margin: 0 auto;
  padding: 56px var(--sap-gutter) 32px;
}

.site-footer-top {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-right: 48px;
}

@media (min-width: 960px) {
  .site-footer-top {
    grid-template-columns: 220px 1fr;
    gap: 48px;
  }
}

/* Columna de Marca */
.footer-brand-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.footer-brand-link {
  display: inline-flex;
  text-decoration: none;
}

/* Grid de Enlaces */
.footer-links-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 24px;
}

@media (min-width: 640px) {
  .footer-links-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 28px;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
}

.footer-col-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text);
  margin: 0 0 14px;
}

.footer-col-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  color: #354a5f;
  font-size: 13.5px;
  text-decoration: none;
  text-underline-offset: 3px;
  text-decoration-thickness: 1.5px;
  transition: color 0.2s ease;
}

.footer-link:hover,
.footer-link:focus-visible {
  color: var(--link-hover);
  text-decoration: underline;
}

.footer-btn {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  font-size: 13.5px;
  cursor: pointer;
  text-align: left;
}

/* Divisor */
.footer-divider {
  border: 0;
  border-top: 1px solid var(--border);
  margin: 44px 0 24px;
}

/* Sub-footer */
.site-footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  font-size: 13px;
  color: #354a5f;
}

.footer-bottom-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.footer-bottom-right {
  display: flex;
  align-items: center;
}

.footer-socials {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.06);
  border-radius: 6px;
  color: #223548;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.footer-social-btn:hover {
  color: var(--accent);
  background: #f8fafc;
  border-color: var(--border-dark);
}

.footer-top-btn {
  position: absolute;
  top: 44px;
  right: var(--sap-gutter);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: var(--accent-hover);
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-top-btn:hover {
  color: var(--link-hover);
  transform: translateY(-2px);
}
</style>
