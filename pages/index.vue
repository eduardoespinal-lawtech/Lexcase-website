<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

const activeTab = ref(0)
const showcaseTabs = computed(() => {
  const isEn = locale.value === 'en'
  return [
    {
      id: 'cases',
      label: isEn ? 'Case Files' : 'Expedientes',
      title: isEn ? 'Every case detail in one structured view' : 'Todo tu expediente en una sola vista estructurada',
      desc: isEn
        ? 'Courts, procedural steps, opposing parties, and linked contacts organized locally.'
        : 'Tribunales, trámites, partes procesales y contactos vinculados con claridad instantánea.',
      img: '/screenshots/showcase-tribunal.webp'
    },
    {
      id: 'calendar',
      label: isEn ? 'Calendar' : 'Calendario',
      title: isEn ? 'Never miss a hearing or statutory deadline' : 'Control visual de audiencias y plazos fatales',
      desc: isEn
        ? 'Monthly court calendar with native alerts that work even without internet.'
        : 'Vista mensual de audiencias y términos procesales con alertas nativas sin conexión.',
      img: '/screenshots/showcase-calendar-month.webp'
    },
    {
      id: 'docs',
      label: isEn ? 'Documents' : 'Documentos',
      title: isEn ? 'Folders and instant PDF previews on your disk' : 'Carpetas y vista previa de PDFs directo en tu disco',
      desc: isEn
        ? 'Organize pleadings, deeds, and exhibits locally without uploading client files to the cloud.'
        : 'Organiza escritos, certificaciones y anexos sin subir los documentos de tus clientes a la nube.',
      img: '/screenshots/showcase-docs.webp'
    },
    {
      id: 'billing',
      label: isEn ? 'Billing' : 'Facturación',
      title: isEn ? 'Track fees, expenses, and pending balances' : 'Control total de honorarios, gastos y saldos',
      desc: isEn
        ? 'Monitor collected fees, client advances, and pending balances in USD or DOP.'
        : 'Visualiza honorarios cobrados, suplidos y cuentas por cobrar por expediente en DOP o USD.',
      img: '/screenshots/showcase-billing.webp'
    },
    {
      id: 'tasks',
      label: isEn ? 'Tasks' : 'Tareas',
      title: isEn ? 'Procedural checklists grouped by case' : 'Diligencias y tareas pendientes por caso',
      desc: isEn
        ? 'Keep every filing, notification, and court follow-up tracked to completion.'
        : 'No dejes ninguna notificación, depósito o gestión procesal pendiente en el día a día.',
      img: '/screenshots/showcase-tasks.webp'
    },
    {
      id: 'connections',
      label: isEn ? 'Conflict Map' : 'Conexiones',
      title: isEn ? 'Visual network of cases, companies, and parties' : 'Mapa visual de relaciones y conflictos de interés',
      desc: isEn
        ? 'Spot connections between clients, counterparties, and related cases in seconds.'
        : 'Detecta vínculos entre clientes, empresas y contrapartes antes de aceptar un nuevo caso.',
      img: '/screenshots/showcase-connections.webp'
    }
  ]
})

const faqs = computed(() => [
  { q: t('faq.q1'), a: t('faq.a1') },
  { q: t('faq.q2'), a: t('faq.a2') },
  { q: t('faq.q3'), a: t('faq.a3') },
  { q: t('faq.q4'), a: t('faq.a4') }
])

const comparisonRows = computed(() => [
  { title: t('home.cRow1Title'), lexbell: t('home.cRow1Lexbell'), cloud: t('home.cRow1Cloud'), manual: t('home.cRow1Manual'), manualType: 'cross' },
  { title: t('home.cRow2Title'), lexbell: t('home.cRow2Lexbell'), cloud: t('home.cRow2Cloud'), manual: t('home.cRow2Manual'), manualType: 'partial' },
  { title: t('home.cRow3Title'), lexbell: t('home.cRow3Lexbell'), cloud: t('home.cRow3Cloud'), manual: t('home.cRow3Manual'), manualType: 'cross' },
  { title: t('home.cRow4Title'), lexbell: t('home.cRow4Lexbell'), cloud: t('home.cRow4Cloud'), manual: t('home.cRow4Manual'), manualType: 'cross' },
  { title: t('home.cRow5Title'), lexbell: t('home.cRow5Lexbell'), cloud: t('home.cRow5Cloud'), manual: t('home.cRow5Manual'), manualType: 'partial' },
  { title: t('home.cRow6Title'), lexbell: t('home.cRow6Lexbell'), cloud: t('home.cRow6Cloud'), manual: t('home.cRow6Manual'), manualType: 'partial' },
  { title: t('home.cRow7Title'), lexbell: t('home.cRow7Lexbell'), cloud: t('home.cRow7Cloud'), manual: t('home.cRow7Manual'), manualType: 'partial' }
])

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Lexbell: Legal Practice Management Software for Mac & Windows'
    : 'Lexbell: Software de Gestión de Casos para Abogados (Mac y Windows)'
  const desc = isEn
    ? 'Private desktop legal practice management software for Mac & Windows. Manage cases, court deadlines, clients, and documents 100% offline on your device.'
    : 'Software privado de gestión de expedientes para abogados en Mac y Windows. Organiza casos, clientes, plazos judiciales y documentos 100% locales en tu equipo.'
  const heroImg = '/screenshots/showcase-tribunal.webp?v=1.1.22'

  return {
    title,
    meta: [
      { name: 'description', content: desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: desc }
    ],
    link: [
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: heroImg,
        fetchpriority: 'high'
      }
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.value.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a
            }
          }))
        })
      }
    ]
  }
})

const openFaq = ref<number | null>(null)
const toggleFaq = (idx: number) => {
  openFaq.value = openFaq.value === idx ? null : idx
}
</script>

<template>
  <div class="notion-landing">
    <!-- =================== 1. HERO SECTION =================== -->
    <section class="ms-hero-section" id="descargar">
      <div class="ms-hero-inner">
        <!-- Columna Izquierda: Mensaje Directo + Tiendas Oficiales -->
        <div class="ms-hero-content">
          <h1 class="ms-hero-title">
            {{ t('home.heroTitle') }}
          </h1>

          <p class="ms-hero-subtitle">
            {{ t('home.heroSubtitle') }}
          </p>

          <!-- Botones oficiales de las tiendas -->
          <div class="ms-hero-downloads">
            <AppDownload />
            <p class="hero-trust-note">
              {{ locale === 'en' ? 'Free up to 50 cases · No credit card · Works 100% offline' : 'Gratis hasta 50 casos · Sin tarjeta · Funciona 100% sin internet' }}
            </p>
          </div>
        </div>

        <!-- Columna Derecha: Captura de la aplicación con elementos legales flotantes estilo Internxt -->
        <div class="hero-app-col">
          <!-- 1. Carpeta azul flotante (superior izquierda) -->
          <div class="hero-float hero-float-folder" aria-hidden="true">
            <svg width="58" height="48" viewBox="0 0 64 52" fill="none">
              <defs>
                <linearGradient id="folderBack" x1="0" y1="0" x2="64" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#38BDF8" />
                  <stop offset="100%" stop-color="#0284C7" />
                </linearGradient>
                <linearGradient id="folderFront" x1="0" y1="10" x2="64" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#7DD3FC" />
                  <stop offset="100%" stop-color="#38BDF8" />
                </linearGradient>
              </defs>
              <path d="M4 10C4 6.68629 6.68629 4 10 4H24.3431C25.9344 4 27.4606 4.63214 28.5858 5.75736L32.2426 9.41421C32.6177 9.78929 33.1264 10 33.6569 10H54C57.3137 10 60 12.6863 60 16V42C60 45.3137 57.3137 48 54 48H10C6.68629 48 4 45.3137 4 42V10Z" fill="url(#folderBack)" />
              <rect x="4" y="14" width="56" height="34" rx="6" fill="url(#folderFront)" />
              <line x1="8" y1="18" x2="56" y2="18" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.2" stroke-linecap="round" />
            </svg>
          </div>

          <!-- 2. Documento PDF flotante (superior derecha) -->
          <div class="hero-float hero-float-pdf" aria-hidden="true">
            <span class="float-doc-badge is-pdf">PDF</span>
            <span class="float-doc-line w-full" />
            <span class="float-doc-line w-3/4" />
          </div>

          <!-- 3. Tarjeta flotante de archivo local (inferior izquierda, estilo Internxt) -->
          <div class="hero-float hero-float-card" aria-hidden="true">
            <div class="float-card-thumb">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </div>
            <div class="float-card-info">
              <span class="float-card-name">{{ locale === 'en' ? 'Motion_Brief.pdf' : 'Escrito_Demanda.pdf' }}</span>
              <span class="float-card-meta">{{ locale === 'en' ? '100% local · 2.4 MB' : '100% local · 2.4 MB' }}</span>
            </div>
          </div>

          <!-- 4. Tile DOCX flotante (inferior derecha) -->
          <div class="hero-float hero-float-doc" aria-hidden="true">
            <span class="float-doc-badge is-doc">DOC</span>
            <span class="float-doc-line w-full" />
            <span class="float-doc-line w-2/3" />
          </div>

          <div class="hero-glass-bezel">
            <div class="hero-app-frame">
              <img
                src="/screenshots/hero-app-v2.png"
                :alt="locale === 'en' ? 'Lexbell Desktop App Interface' : 'Interfaz de la aplicación Lexbell'"
                class="hero-app-img"
                width="960"
                height="568"
                loading="eager"
                fetchpriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================== 1.5 PRODUCT SHOWCASE INTERACTIVO (ESTILO SAP EDITORIAL) =================== -->
    <section class="showcase-section" id="producto">
      <div class="showcase-wide-wrap">
        <div class="max-w-3xl mb-12">
          <h2 class="h-section">{{ locale === 'en' ? 'Built for clarity, speed, and zero clutter' : 'Diseñada para trabajar con claridad y rapidez' }}</h2>
          <p class="subtitle mt-3">
            {{ locale === 'en'
              ? 'Select a module to see how Lexbell organizes your entire legal practice locally.'
              : 'Recorre cada módulo y descubre cómo Lexbell organiza tu oficina legal sin depender de la nube.' }}
          </p>
        </div>

        <!-- SAP Split: Rail vertical izquierdo limpio + Ventana grande limpia derecha -->
        <div class="ms-showcase-split">
          <div class="ms-accordion" role="tablist" aria-label="Módulos de Lexbell">
            <div
              v-for="(tab, idx) in showcaseTabs"
              :key="tab.id"
              class="ms-acc-item"
              :class="{ 'is-active': activeTab === idx }"
            >
              <button
                type="button"
                role="tab"
                :aria-selected="activeTab === idx"
                class="ms-acc-trigger"
                @click="activeTab = idx"
              >
                <span class="ms-acc-heading">{{ tab.title }}</span>
              </button>
              <div v-show="activeTab === idx" class="ms-acc-body">
                <p class="ms-acc-desc">{{ tab.desc }}</p>
                <NuxtLink :to="localePath('features')" class="ms-acc-link">
                  {{ locale === 'en' ? 'Explore features' : 'Ver características' }}
                  <span aria-hidden="true">›</span>
                </NuxtLink>
              </div>
            </div>
          </div>

          <div class="ms-studio-stage">
            <div class="ms-3d-frame">
              <img
                :key="showcaseTabs[activeTab].id"
                :src="showcaseTabs[activeTab].img"
                :alt="showcaseTabs[activeTab].title"
                class="showcase-img"
                width="2000"
                height="1185"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- =================== 2. TABLA COMPARATIVA DE ARQUITECTURA =================== -->
    <section class="section section-gray">
      <div class="apple-wrap compare-wrap">
        <div class="max-w-2xl mb-12">
          <h2 class="h-section">{{ t('home.compareTitle') }}</h2>
          <p class="subtitle mt-3">{{ t('home.compareSubtitle') }}</p>
        </div>

        <div class="compare-table-wrap">
          <table class="compare-table" :aria-label="locale === 'en' ? 'Comparison of Lexbell versus cloud software and spreadsheets' : 'Comparativa de Lexbell frente a la nube y hojas de cálculo'">
            <thead>
              <tr>
                <th class="compare-th-feature" style="width: 22%;">{{ t('home.compareColFeature') }}</th>
                <th class="lexbell-col" style="width: 30%;">
                  <span class="compare-brand-pill">Lexbell</span>
                </th>
                <th style="width: 24%;">{{ t('home.compareColCloud') }}</th>
                <th style="width: 24%;">{{ t('home.compareColManual') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, idx) in comparisonRows" :key="idx">
                <td class="compare-feature-cell">{{ row.title }}</td>
                <td class="lexbell-col">
                  <div class="compare-cell">
                    <span class="compare-badge is-check" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>
                    </span>
                    <span class="compare-lexbell-text">{{ row.lexbell }}</span>
                  </div>
                </td>
                <td>
                  <div class="compare-cell">
                    <span class="compare-badge is-cross" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7"/></svg>
                    </span>
                    <span>{{ row.cloud }}</span>
                  </div>
                </td>
                <td>
                  <div class="compare-cell">
                    <span class="compare-badge" :class="row.manualType === 'partial' ? 'is-partial' : 'is-cross'" aria-hidden="true">
                      <svg v-if="row.manualType === 'partial'" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 8h8"/></svg>
                      <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7"/></svg>
                    </span>
                    <span>{{ row.manual }}</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- =================== 3. PREGUNTAS FRECUENTES (ESTILO SAP) =================== -->
    <section class="section" id="faq">
      <div class="apple-wrap">
        <SapFaqList :title="t('faq.title')" :items="faqs" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* === NOTION LANDING WRAPPER === */
.notion-landing {
  background: var(--bg);
  color: var(--text);
}

/* === HERO SECTION (SAP EXACT MARGINS, SCALE & MULTI-TONE MESH) === */
.ms-hero-section {
  position: relative;
  min-height: clamp(580px, 74vh, 720px);
  display: flex;
  align-items: center;
  background-color: #2B45B8;
  background-image:
    radial-gradient(ellipse 65% 75% at 0% 0%, #6E9DF5 0%, rgba(110, 157, 245, 0) 62%),
    radial-gradient(ellipse 60% 70% at 100% 30%, #A970F2 0%, rgba(169, 112, 242, 0) 60%),
    radial-gradient(ellipse 65% 75% at 58% 12%, #6232C9 0%, rgba(98, 50, 201, 0) 65%),
    radial-gradient(ellipse 60% 75% at 88% 100%, #7E3FD6 0%, rgba(126, 63, 214, 0) 62%),
    radial-gradient(ellipse 70% 80% at 18% 95%, #2345B8 0%, rgba(35, 69, 184, 0) 68%),
    linear-gradient(115deg, #3A6BE0 0%, #4E39C4 48%, #6B39CC 100%);
  border-bottom: 1px solid rgba(15, 23, 42, 0.12);
  overflow: hidden;
  padding: clamp(56px, 6.5vw, 88px) 0;
}

.ms-hero-inner {
  width: 100%;
  max-width: var(--sap-max-width);
  margin: 0 auto;
  padding: 0 var(--sap-gutter);
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: clamp(36px, 4.5vw, 64px);
}

@media (min-width: 960px) {
  .ms-hero-inner {
    grid-template-columns: 1fr 1.08fr;
  }
}

.ms-hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.ms-hero-title {
  font-family: var(--font-display);
  font-size: clamp(36px, 3.8vw, 54px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.028em;
  color: #ffffff;
  margin: 0 0 22px;
  max-width: 600px;
  text-wrap: balance;
}

.ms-hero-subtitle {
  font-family: var(--font-sans);
  font-size: clamp(18px, 1.55vw, 22px);
  font-weight: 400;
  line-height: 1.48;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.94);
  margin: 0 0 32px;
  max-width: 580px;
  text-wrap: pretty;
}

.ms-hero-downloads {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
}

.hero-trust-note {
  margin: 4px 0 0;
  font-family: var(--font-sans);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

/* Columna Derecha: Captura de la aplicación con cascada asimétrica izquierda estilo Internxt */
.hero-app-col {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

@media (min-width: 1024px) {
  .hero-app-col {
    padding-left: 64px;
  }
}

.hero-glass-bezel {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 700px;
  padding: 10px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 28px 60px -14px rgba(10, 22, 68, 0.45);
}

.hero-float {
  display: none;
  position: absolute;
  pointer-events: none;
  user-select: none;
  z-index: 3;
  will-change: transform;
}

@media (min-width: 1024px) {
  .hero-float {
    display: flex;
  }
}

.hero-float-folder {
  top: -16px;
  left: -6px;
  filter: drop-shadow(0 16px 24px rgba(10, 22, 68, 0.34));
  animation: lexbellFloatA 7.2s ease-in-out infinite;
}

.hero-float-pdf,
.hero-float-doc {
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 52px;
  padding: 9px 8px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 34px -8px rgba(10, 22, 68, 0.36);
}

.hero-float-pdf {
  top: 52px;
  left: 28px;
  animation: lexbellFloatB 8s ease-in-out infinite;
}

.hero-float-doc {
  top: 120px;
  left: 0px;
  animation: lexbellFloatA 6.8s ease-in-out infinite reverse;
}

.float-doc-badge {
  display: inline-block;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 2px 5px;
  border-radius: 4px;
  color: #ffffff;
  line-height: 1.1;
}

.float-doc-badge.is-pdf {
  background: #dc2626;
}

.float-doc-badge.is-doc {
  background: #0057d2;
}

.float-doc-line {
  display: block;
  height: 3.5px;
  border-radius: 99px;
  background: #e2e8f0;
}

.hero-float-card {
  bottom: 24px;
  left: 14px;
  align-items: center;
  gap: 11px;
  padding: 11px 14px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 22px 42px -10px rgba(10, 22, 68, 0.38);
  animation: lexbellFloatB 8.5s ease-in-out infinite;
}

.float-card-thumb {
  width: 40px;
  height: 40px;
  border-radius: 9px;
  background: #eff6ff;
  color: #0057d2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.float-card-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
}

.float-card-name {
  font-size: 12.5px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
  white-space: nowrap;
}

.float-card-meta {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
  line-height: 1.2;
  white-space: nowrap;
}

@keyframes lexbellFloatA {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -7px, 0); }
}

@keyframes lexbellFloatB {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, 6px, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .hero-float-folder,
  .hero-float-pdf,
  .hero-float-doc,
  .hero-float-card {
    animation: none;
  }
}

.hero-app-frame {
  position: relative;
  z-index: 1;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  background: transparent;
}

.hero-app-img {
  display: block;
  width: 100%;
  height: auto;
  transform: scale(1.006);
}

/* SECCIONES BASE */
.section {
  padding: clamp(60px, 8vw, 96px) 0;
}

.section-gray {
  background: var(--bg-section);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.apple-wrap {
  max-width: var(--sap-max-width);
  margin: 0 auto;
  padding-left: var(--sap-gutter);
  padding-right: var(--sap-gutter);
}

.eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 8px;
}

.h-section {
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--text);
  margin: 0;
  text-wrap: balance;
}

.subtitle {
  font-size: clamp(17px, 1.75vw, 20px);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.01em;
  color: var(--text-muted);
  margin: 0;
  text-wrap: pretty;
}

/* TABLA COMPARATIVA */
.compare-wrap {
  max-width: var(--sap-max-width);
}

.compare-table-wrap {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--card-bg);
  box-shadow: var(--shadow-card);
}

.compare-table {
  width: 100%;
  min-width: 960px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13.5px;
  background: var(--card-bg);
}

.compare-table th {
  padding: 16px 20px;
  text-align: left;
  font-weight: 600;
  font-size: 13px;
  letter-spacing: -0.01em;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
  vertical-align: middle;
}

.compare-table td {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
  vertical-align: middle;
  line-height: 1.5;
}

.compare-table tr:last-child td {
  border-bottom: none;
}

.compare-th-feature {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-light) !important;
}

.compare-feature-cell {
  font-weight: 600;
  color: var(--text) !important;
}

.compare-table th.lexbell-col {
  background: var(--accent-soft);
  border-left: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

.compare-brand-pill {
  font-size: 18px;
  font-weight: 700;
  color: var(--accent);
}

.compare-table td.lexbell-col {
  background: var(--bg-elevated);
  border-left: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

.compare-cell {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.compare-lexbell-text {
  font-weight: 600;
  color: var(--text);
}

.compare-badge {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.compare-badge svg {
  width: 14px;
  height: 14px;
}

.compare-badge.is-check {
  color: var(--accent);
}

.compare-badge.is-cross,
.compare-badge.is-partial {
  color: var(--text-light);
  opacity: 0.65;
}

/* PRODUCT SHOWCASE (SAP EDITORIAL RAIL + CLEAN VISUAL STAGE) */
.showcase-section {
  padding: clamp(64px, 7.5vw, 96px) 0;
  background: var(--bg);
}

.showcase-wide-wrap {
  width: 100%;
  max-width: var(--sap-max-width);
  margin: 0 auto;
  padding: 0 var(--sap-gutter);
}

.ms-showcase-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: center;
}

@media (min-width: 960px) {
  .ms-showcase-split {
    grid-template-columns: 0.78fr 1.32fr;
    gap: clamp(36px, 4.5vw, 64px);
  }
}

.ms-accordion {
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--border);
}

.ms-acc-item {
  position: relative;
  margin-left: -1.5px;
  padding: 13px 0 13px 22px;
  border-left: 2.5px solid transparent;
  transition: border-color 0.22s ease;
}

.ms-acc-item.is-active {
  border-left-color: var(--accent);
  padding-top: 16px;
  padding-bottom: 18px;
}

.ms-acc-trigger {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
}

.ms-acc-heading {
  display: block;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: var(--text);
  transition: color 0.2s ease;
}

.ms-acc-trigger:hover .ms-acc-heading {
  color: var(--accent);
}

.ms-acc-item.is-active .ms-acc-heading {
  color: var(--accent);
}

.ms-acc-body {
  margin-top: 10px;
}

.ms-acc-desc {
  font-size: 14.5px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.6;
  text-wrap: pretty;
}

.ms-acc-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  text-underline-offset: 3px;
  text-decoration-thickness: 1.5px;
  transition: color 0.25s ease, gap 0.2s ease;
}

.ms-acc-link:hover {
  color: var(--link-hover);
  gap: 8px;
  text-decoration: underline;
}

.ms-studio-stage {
  position: relative;
  width: 100%;
}

.ms-3d-frame {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: transparent;
  box-shadow:
    0 0 0 1px rgba(15, 23, 42, 0.08),
    0 20px 50px -14px rgba(15, 23, 42, 0.16);
}

.showcase-img {
  display: block;
  width: 100%;
  height: auto;
  transform: scale(1.005);
  animation: showcaseFadeIn 0.25s ease-out;
}

@keyframes showcaseFadeIn {
  from {
    opacity: 0.45;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

</style>
