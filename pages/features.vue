<script setup lang="ts">
const { t, locale } = useI18n()

definePageMeta({ name: 'features' })

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Features: Case Management, Deadlines & Clients — Lexbell'
    : 'Características: Gestión de Casos, Plazos y Clientes — Lexbell'
  const desc = isEn
    ? 'Complete case management, automatic court deadline calculation, client records, and offline documents for Mac and Windows.'
    : 'Gestión integral de expedientes, cálculo automático de plazos procesales, control de clientes y documentos en Mac y Windows.'

  return {
    title,
    meta: [
      { name: 'description', content: desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc }
    ]
  }
})

const caseTypes = computed(() => [
  { name: t('features.sp1TypeJudicial') },
  { name: t('features.sp1TypeAdmin') },
  { name: t('features.sp1TypeMig') },
  { name: t('features.sp1TypeEmp') },
  { name: t('features.sp1TypeAlq') },
  { name: t('features.sp1TypeCv') }
])

const tiles = computed(() => [
  { icon: 'search',    title: t('features.tile1Title'), body: t('features.tile1Body') },
  { icon: 'keyboard',  title: t('features.tile2Title'), body: t('features.tile2Body') },
  { icon: 'users',     title: t('features.tile3Title'), body: t('features.tile3Body') },
  { icon: 'backup',    title: t('features.tile4Title'), body: t('features.tile4Body') },
  { icon: 'notes',     title: t('features.tile5Title'), body: t('features.tile5Body') },
  { icon: 'design',    title: t('features.tile6Title'), body: t('features.tile6Body') }
])
</script>

<template>
  <div class="features-page">
    <!-- HERO -->
    <section class="sap-page-hero">
      <div class="apple-wrap text-center">
        <h1 class="h-display">{{ t('features.title') }}</h1>
        <p class="subtitle mt-5 mx-auto" style="max-width: 680px;">{{ t('features.subtitle') }}</p>
      </div>
    </section>

    <!-- ========= SPOTLIGHT 1 · Expedientes ========= -->
    <section id="expedientes" class="section section-gray scroll-mt-16">
      <div class="apple-wrap-wide grid gap-12 items-center lg:grid-cols-2">
        <div>
          <span class="module-eyebrow">{{ t('features.sp1Eyebrow') }}</span>
          <h2 class="h-section mt-2">{{ t('features.sp1Title') }}</h2>
          <p class="subtitle mt-4">{{ t('features.sp1Body') }}</p>
          <div class="mt-6 flex flex-wrap gap-2">
            <span v-for="tt in caseTypes" :key="tt.name" class="type-pill">
              {{ tt.name }}
            </span>
          </div>
        </div>
        <div class="apple-window-box">
          <img
            src="/screenshots/showcase-cases.webp?v=1.1.19"
            :alt="locale === 'en' ? 'Cases in Lexbell' : 'Expedientes en Lexbell'"
            class="apple-app-img"
            loading="lazy"
            width="2000"
            height="1185"
          />
        </div>
      </div>
    </section>

    <!-- ========= SPOTLIGHT 2 · Plazos y audiencias ========= -->
    <section id="agenda" class="section scroll-mt-16">
      <div class="apple-wrap-wide grid gap-12 items-center lg:grid-cols-2">
        <div class="lg:order-2">
          <span class="module-eyebrow">{{ t('features.sp2Eyebrow') }}</span>
          <h2 class="h-section mt-2">{{ t('features.sp2Title') }}</h2>
          <p class="subtitle mt-4">{{ t('features.sp2Body') }}</p>
        </div>
        <div class="apple-window-box lg:order-1">
          <img
            src="/screenshots/showcase-calendar-month.webp?v=1.1.19"
            :alt="locale === 'en' ? 'Procedural Calendar in Lexbell' : 'Agenda Procesal en Lexbell'"
            class="apple-app-img"
            loading="lazy"
            width="2000"
            height="1185"
          />
        </div>
      </div>
    </section>

    <!-- ========= SPOTLIGHT 3 · Documentos y respaldos ========= -->
    <section id="documentos" class="section section-gray scroll-mt-16">
      <div class="apple-wrap-wide grid gap-12 items-center lg:grid-cols-2">
        <div>
          <span class="module-eyebrow">{{ t('features.sp3Eyebrow') }}</span>
          <h2 class="h-section mt-2">{{ t('features.sp3Title') }}</h2>
          <p class="subtitle mt-4">{{ t('features.sp3Body') }}</p>
        </div>
        <div class="apple-window-box">
          <img
            src="/screenshots/showcase-docs.webp?v=1.1.19"
            :alt="locale === 'en' ? 'Document Vault in Lexbell' : 'Bóveda de Documentos en Lexbell'"
            class="apple-app-img"
            loading="lazy"
            width="2000"
            height="1185"
          />
        </div>
      </div>
    </section>

    <!-- ========= SPOTLIGHT 4 · Mapa de vínculos ========= -->
    <section id="conflictos" class="section scroll-mt-16">
      <div class="apple-wrap-wide grid gap-12 items-center lg:grid-cols-2">
        <div class="lg:order-2">
          <span class="module-eyebrow">{{ t('features.sp5Eyebrow') }}</span>
          <h2 class="h-section mt-2">{{ t('features.sp5Title') }}</h2>
          <p class="subtitle mt-4">{{ t('features.sp5Body') }}</p>
        </div>
        <div class="apple-window-box lg:order-1">
          <img
            src="/screenshots/showcase-connections.webp?v=1.1.19"
            :alt="locale === 'en' ? 'Relationship and Conflict Map in Lexbell' : 'Mapa de Vínculos y Conflictos en Lexbell'"
            class="apple-app-img"
            loading="lazy"
            width="2000"
            height="1185"
          />
        </div>
      </div>
    </section>

    <!-- ========= SPOTLIGHT 5 · Facturación y Honorarios ========= -->
    <section class="section section-gray">
      <div class="apple-wrap-wide grid gap-12 items-center lg:grid-cols-2">
        <div>
          <span class="module-eyebrow">{{ locale === 'en' ? 'FEES & EXPENSES' : 'HONORARIOS Y GASTOS' }}</span>
          <h2 class="h-section mt-2">{{ locale === 'en' ? 'Control fees, advances, and pending balances.' : 'Controla honorarios, gastos y saldos por cobrar.' }}</h2>
          <p class="subtitle mt-4">
            {{ locale === 'en'
              ? 'Keep track of collected fees, client disbursements, and overdue balances per case in USD or DOP without complex accounting software.'
              : 'Visualiza al instante cuánto has cobrado, los gastos reembolsables y el saldo pendiente de cada expediente en DOP o USD, sin programas contables complejos.' }}
          </p>
        </div>
        <div class="apple-window-box">
          <img
            src="/screenshots/showcase-billing.webp?v=1.1.19"
            :alt="locale === 'en' ? 'Billing and Fees Control in Lexbell' : 'Facturación y Control de Honorarios en Lexbell'"
            class="apple-app-img"
            loading="lazy"
            width="2000"
            height="1185"
          />
        </div>
      </div>
    </section>

    <!-- ========= TILES · Y todo lo demás ========= -->
    <section class="section section-gray">
      <div class="apple-wrap text-center">
        <span class="eyebrow">{{ t('features.moreEyebrow') }}</span>
        <h2 class="h-section mt-2">{{ t('features.moreTitle') }}</h2>
      </div>

      <div class="apple-wrap-wide mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2">
        <article v-for="(tile, i) in tiles" :key="i" class="ft-tile">
          <span class="ft-tile-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="ft-tile-title">{{ tile.title }}</h3>
          <p class="ft-tile-body">{{ tile.body }}</p>
        </article>
      </div>
    </section>

    <!-- ========= CTA FINAL DE DESCARGA ========= -->
    <section class="section">
      <div class="apple-wrap">
        <div class="sap-cta-banner">
          <h2 class="h-section">{{ locale === 'en' ? 'Download Lexbell for free' : 'Descarga Lexbell gratis ahora' }}</h2>
          <p class="subtitle mt-4 mx-auto" style="max-width: 560px;">
            {{ locale === 'en'
              ? 'Start with up to 50 active cases on Mac or Windows. 100% local, offline, and no subscription required to start.'
              : 'Comienza con hasta 50 expedientes activos en Mac o Windows. 100% local, sin internet y sin suscripción obligatoria para empezar.' }}
          </p>
          <div class="mt-8 flex justify-center">
            <AppDownload center />
          </div>
          <p class="mt-3 text-[13px] font-medium text-[var(--text-light)]">
            {{ locale === 'en' ? 'Free up to 50 cases · No credit card required' : 'Gratis hasta 50 casos · Sin tarjeta de crédito' }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.features-page {
  background: var(--bg);
  color: var(--text);
}

.module-eyebrow {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 8px;
}

.type-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  font-size: 13px;
  font-weight: 500;
  color: var(--text);
}

.apple-window-box {
  width: 100%;
  border-radius: 6px;
  line-height: 0;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.12),
    0 12px 30px -4px rgba(0, 0, 0, 0.16),
    0 32px 64px -14px rgba(0, 0, 0, 0.28);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.apple-window-box:hover {
  transform: translateY(-2px);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.15),
    0 16px 36px -4px rgba(0, 0, 0, 0.20),
    0 40px 75px -14px rgba(0, 0, 0, 0.32);
}

.apple-app-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 6px;
}

/* === Lista editorial numerada === */
.ft-tile {
  text-align: left;
  border-top: 1px solid var(--border);
  padding-top: 20px;
}
.ft-tile-num {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--accent);
  margin-bottom: 10px;
}
.ft-tile-title {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text);
  margin: 0 0 8px;
}
.ft-tile-body {
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0;
}
</style>
