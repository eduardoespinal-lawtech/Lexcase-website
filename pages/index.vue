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

        <!-- Columna Derecha: Captura de la aplicación con marco traslúcido estilo SAP -->
        <div class="hero-app-col">
          <div class="hero-glass-bezel">
            <div class="hero-app-frame">
              <img
                src="/screenshots/showcase-tribunal.webp?v=1.1.22"
                :alt="locale === 'en' ? 'Lexbell Desktop App Interface' : 'Interfaz de la aplicación Lexbell'"
                class="hero-app-img"
                width="2000"
                height="1185"
                loading="eager"
                fetchpriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================== 1.5 PRODUCT SHOWCASE INTERACTIVO (MICROSOFT 365 STYLE) =================== -->
    <section class="showcase-section" id="producto">
      <div class="showcase-wide-wrap">
        <div class="max-w-2xl mb-10">
          <h2 class="h-section">{{ locale === 'en' ? 'Built for clarity, speed, and zero clutter' : 'Diseñada para trabajar con claridad y rapidez' }}</h2>
          <p class="subtitle mt-3">
            {{ locale === 'en'
              ? 'Select a module to see how Lexbell organizes your entire legal practice locally.'
              : 'Recorre cada módulo y descubre cómo Lexbell organiza tu oficina legal sin depender de la nube.' }}
          </p>
        </div>

        <!-- Microsoft 365 Split: Acordeón Izquierda + Escenario 3D Azul Derecha -->
        <div class="ms-showcase-split">
          <div class="ms-accordion" role="tablist" aria-label="Módulos de Lexbell">
            <button
              v-for="(tab, idx) in showcaseTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activeTab === idx"
              class="ms-acc-item"
              :class="{ 'is-active': activeTab === idx }"
              @click="activeTab = idx"
            >
              <div class="ms-acc-header">
                <span class="ms-acc-label-wrap">
                  <span class="ms-acc-num">{{ String(idx + 1).padStart(2, '0') }}</span>
                  <span class="ms-acc-label">{{ tab.label }}</span>
                </span>
                <svg class="ms-acc-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
              <div v-show="activeTab === idx" class="ms-acc-body">
                <h3 class="ms-acc-title">{{ tab.title }}</h3>
                <p class="ms-acc-desc">{{ tab.desc }}</p>
              </div>
            </button>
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

    <!-- =================== 2. FLUJOS CLAVE (BAND GRIS SUAVE ESTILO SAP) =================== -->
    <section class="section section-gray">
      <div class="apple-wrap">
        <div class="max-w-2xl mb-12">
          <h2 class="h-section">
            {{ locale === 'en' ? 'Every deadline and party under control' : 'Control absoluto sobre plazos y partes procesales' }}
          </h2>
          <p class="subtitle mt-3">
            {{ locale === 'en'
              ? 'Built around the real daily workflows of independent litigation and legal practice.'
              : 'Diseñado alrededor del trabajo real del litigio y la práctica jurídica diaria.' }}
          </p>
        </div>

        <!-- Bento Grid de 2 Columnas (Plazos y Contactos) -->
        <div class="bento-grid">
          <div class="bento-card">
            <div class="bento-copy">
              <span class="bento-tag">{{ locale === 'en' ? 'DEADLINE ALERTS' : 'PLAZOS FATALES' }}</span>
              <h3 class="bento-title">{{ locale === 'en' ? 'See upcoming hearings at a glance' : 'Anticipa cada vencimiento en días exactos' }}</h3>
              <p class="bento-desc">
                {{ locale === 'en'
                  ? 'Chronological list highlighting deadlines in 3, 4, or 5 days so nothing slips through.'
                  : 'Vista cronológica con alertas visuales ("En 3 días", "En 4 días") para que ningún término te tome por sorpresa.' }}
              </p>
              <NuxtLink :to="localePath('features')" class="sap-chevron-link">
                <span>{{ locale === 'en' ? 'Explore features' : 'Conocer más' }}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </NuxtLink>
            </div>
            <div class="bento-media">
              <img
                src="/screenshots/showcase-calendar-list.webp"
                :alt="locale === 'en' ? 'Lexbell chronological deadline list' : 'Lista cronológica de audiencias y vencimientos en Lexbell'"
                class="bento-img"
                width="2000"
                height="1185"
                loading="lazy"
              />
            </div>
          </div>

          <div class="bento-card">
            <div class="bento-copy">
              <span class="bento-tag">{{ locale === 'en' ? 'CLIENT DIRECTORY' : 'DIRECTORIO LEGAL' }}</span>
              <h3 class="bento-title">{{ locale === 'en' ? 'Every party linked to their cases' : 'Clientes y contrapartes vinculados a sus casos' }}</h3>
              <p class="bento-desc">
                {{ locale === 'en'
                  ? 'Instant search across clients, opposing parties, and attorneys with full case history.'
                  : 'Encuentra al instante clientes, contrapartes y abogados relacionados junto a todos sus expedientes.' }}
              </p>
              <NuxtLink :to="localePath('solutions')" class="sap-chevron-link">
                <span>{{ locale === 'en' ? 'View legal solutions' : 'Ver soluciones' }}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </NuxtLink>
            </div>
            <div class="bento-media">
              <img
                src="/screenshots/showcase-contacts.webp"
                :alt="locale === 'en' ? 'Lexbell contacts and parties directory' : 'Directorio de clientes y contrapartes en Lexbell'"
                class="bento-img"
                width="2000"
                height="1185"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================== 3. TABLA COMPARATIVA DE ARQUITECTURA =================== -->
    <section class="section">
      <div class="apple-wrap compare-wrap">
        <div class="max-w-2xl mb-12">
          <h2 class="h-section">{{ t('home.compareTitle') }}</h2>
          <p class="subtitle mt-3">{{ t('home.compareSubtitle') }}</p>
        </div>

        <div class="compare-table-wrap">
          <table class="compare-table" :aria-label="locale === 'en' ? 'Comparison of Lexbell versus cloud software and spreadsheets' : 'Comparativa de Lexbell frente a la nube y hojas de cálculo'">
            <thead>
              <tr>
                <th style="width: 22%;">{{ t('home.compareColFeature') }}</th>
                <th class="lexbell-col" style="width: 30%;">{{ t('home.compareColLexbell') }}</th>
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

    <!-- =================== 4. PREGUNTAS FRECUENTES (SPLIT 2 COLUMNAS) =================== -->
    <section class="section section-gray" id="faq">
      <div class="apple-wrap">
        <div class="faq-split-layout">
          <div class="faq-split-intro">
            <h2 class="h-section">{{ t('faq.title') }}</h2>
            <p class="subtitle mt-3">{{ t('faq.subtitle') }}</p>
            <NuxtLink :to="localePath('faq')" class="sap-chevron-link mt-5">
              <span>{{ locale === 'en' ? 'View all questions' : 'Ver todas las preguntas' }}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </NuxtLink>
          </div>

          <div class="faq-accordion">
            <div
              v-for="(item, idx) in faqs"
              :key="idx"
              class="faq-item"
              :class="{ 'is-open': openFaq === idx }"
            >
              <button
                type="button"
                class="faq-question-btn"
                :aria-expanded="openFaq === idx"
                @click="toggleFaq(idx)"
              >
                <span>{{ item.q }}</span>
                <svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div v-show="openFaq === idx" class="faq-answer">
                <p>{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================== 5. CTA FINAL HORIZONTAL (ESTILO SAP) =================== -->
    <section class="final-cta-section">
      <div class="apple-wrap">
        <div class="final-cta-box">
          <div class="final-cta-copy">
            <h2 class="final-cta-title">
              {{ locale === 'en' ? 'Bring order to your legal practice today' : 'Pon orden en tu oficina legal hoy mismo' }}
            </h2>
            <p class="final-cta-sub">
              {{ locale === 'en'
                ? 'Download Lexbell for Mac or Windows. Up to 50 active cases free, 100% local and private.'
                : 'Descarga Lexbell para Mac o Windows. Hasta 50 expedientes activos gratis, 100% local y privado.' }}
            </p>
            <p class="final-cta-note">
              {{ locale === 'en' ? 'Installs in under 1 minute · No credit card required' : 'Instalación en menos de 1 minuto · Sin tarjeta de crédito' }}
            </p>
          </div>
          <div class="final-cta-downloads">
            <AppDownload />
          </div>
        </div>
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

/* === HERO SECTION (SAP CORPORATE ENTERPRISE BLUE) === */
.ms-hero-section {
  position: relative;
  min-height: calc(100vh - 64px);
  min-height: calc(100svh - 64px);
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
  padding: clamp(44px, 5.5vw, 72px) clamp(24px, 4vw, 48px);
}

.ms-hero-inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: clamp(32px, 4vw, 56px);
}

@media (min-width: 960px) {
  .ms-hero-inner {
    grid-template-columns: 0.88fr 1.28fr;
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
  font-size: clamp(36px, 4.1vw, 50px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin: 0 0 18px;
  max-width: 540px;
  text-wrap: balance;
}

.ms-hero-subtitle {
  font-family: var(--font-sans);
  font-size: clamp(17px, 1.7vw, 19.5px);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.88);
  margin: 0 0 28px;
  max-width: 500px;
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

/* Columna Derecha: Captura de la aplicación con iluminación ambiental suave */
.hero-app-col {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.hero-glass-bezel {
  width: 100%;
  max-width: 700px;
  padding: 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 28px 60px -14px rgba(10, 22, 68, 0.45);
}

.hero-app-frame {
  position: relative;
  z-index: 1;
  width: 100%;
  border-radius: 4px;
  overflow: hidden;
  background: var(--card-bg);
  border: 1px solid rgba(15, 23, 42, 0.08);
}

.hero-app-img {
  display: block;
  width: 100%;
  height: auto;
}

/* SECCIONES BASE */
.section {
  padding: clamp(60px, 8vw, 96px) 24px;
}

.section-gray {
  background: var(--bg-section);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.apple-wrap {
  max-width: 1280px;
  margin: 0 auto;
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
  max-width: 1280px;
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
  transition: background-color 0.15s ease;
}

.compare-table tbody tr:hover td {
  background: var(--bg-subtle);
}

.compare-table tbody tr:hover td.lexbell-col {
  background: var(--bg-elevated);
}

.compare-table tr:last-child td {
  border-bottom: none;
}

.compare-feature-cell {
  font-weight: 600;
  color: var(--text) !important;
}

.compare-table th.lexbell-col {
  background: var(--bg-elevated);
  color: var(--text);
  font-weight: 700;
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
  box-shadow: inset 0 2px 0 var(--text);
}

.compare-table td.lexbell-col {
  background: var(--bg-elevated);
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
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
  color: var(--text);
}

.compare-badge.is-cross,
.compare-badge.is-partial {
  color: var(--text-light);
  opacity: 0.65;
}

/* FAQ SPLIT 2 COLUMNAS */
.faq-split-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: start;
}

@media (min-width: 900px) {
  .faq-split-layout {
    grid-template-columns: 0.42fr 0.58fr;
    gap: 64px;
  }
}

.faq-accordion {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.faq-item {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
  transition: border-color 0.15s ease;
}

.faq-item.is-open {
  border-color: var(--border-dark);
}

.faq-question-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 15.5px;
  font-weight: 600;
  color: var(--text);
  gap: 16px;
}

.faq-chevron {
  transition: transform 0.2s ease;
  flex-shrink: 0;
  color: var(--icon-color);
}

.faq-item.is-open .faq-chevron {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 22px 20px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-muted);
}

.faq-answer p {
  margin: 0;
}

/* PRODUCT SHOWCASE (MICROSOFT 365 SPLIT + 3D STUDIO) */
.showcase-section {
  padding: clamp(56px, 7vw, 88px) clamp(24px, 4vw, 48px);
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.showcase-wide-wrap {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

.ms-showcase-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: center;
}

@media (min-width: 960px) {
  .ms-showcase-split {
    grid-template-columns: 0.72fr 1.55fr;
    gap: clamp(28px, 3.5vw, 48px);
  }
}

.ms-accordion {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border);
}

.ms-acc-item {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  border-left: 3px solid transparent;
  padding: 16px 18px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ms-acc-item:hover {
  background: var(--bg-subtle);
}

.ms-acc-item.is-active {
  border-left-color: var(--accent);
  background: var(--accent-soft);
}

.ms-acc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ms-acc-label-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 12px;
}

.ms-acc-num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-light);
}

.ms-acc-item.is-active .ms-acc-num {
  color: var(--accent);
}

.ms-acc-label {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: -0.015em;
}

.ms-acc-item.is-active .ms-acc-label {
  color: var(--accent);
}

.ms-acc-chevron {
  color: var(--icon-color);
  transition: transform 0.2s ease, color 0.2s ease;
  flex-shrink: 0;
}

.ms-acc-item.is-active .ms-acc-chevron {
  transform: rotate(180deg);
  color: var(--accent);
}

.ms-acc-body {
  margin-top: 10px;
}

.ms-acc-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text);
  margin: 0 0 4px;
  line-height: 1.35;
}

.ms-acc-desc {
  font-size: 13.5px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.5;
  text-wrap: pretty;
}

.ms-studio-stage {
  position: relative;
  border-radius: 6px;
  padding: clamp(16px, 2.5vw, 28px);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  overflow: hidden;
}

.ms-3d-frame {
  position: relative;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid var(--border-dark);
  background: var(--card-bg);
}

.showcase-img {
  display: block;
  width: 100%;
  height: auto;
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

/* BENTO GRID */
.bento-grid {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

@media (min-width: 820px) {
  .bento-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.bento-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 28px 28px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.bento-copy {
  margin-bottom: 22px;
}

.bento-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
}

.bento-title {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: -0.02em;
  margin: 0 0 8px;
  line-height: 1.25;
}

.bento-desc {
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-muted);
  margin: 0;
  text-wrap: pretty;
}

.bento-media {
  border-radius: 5px 5px 0 0;
  padding: 20px 20px 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-bottom: none;
  background: var(--bg-elevated);
}

.bento-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 4px 4px 0 0;
  border: 1px solid var(--border);
  border-bottom: none;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}

.sap-chevron-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 12px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  transition: gap 0.15s ease, opacity 0.15s ease;
}

.sap-chevron-link:hover {
  gap: 8px;
  text-decoration: underline;
}

/* FINAL CTA SECTION (SAP HORIZONTAL PALE-BLUE BANNER) */
.final-cta-section {
  padding: clamp(56px, 6.5vw, 84px) 0;
  background: var(--bg);
}

.final-cta-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  text-align: left;
  background: #F0F6FF;
  border: 1px solid rgba(0, 102, 204, 0.18);
  border-radius: 6px;
  padding: clamp(32px, 4.5vw, 48px);
}

@media (min-width: 960px) {
  .final-cta-box {
    flex-direction: row;
    align-items: center;
  }
}

.final-cta-copy {
  max-width: 580px;
}

.final-cta-title {
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin: 0 0 10px;
  text-wrap: balance;
}

.final-cta-sub {
  font-size: 16px;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.55;
}

.final-cta-downloads {
  display: flex;
  flex-shrink: 0;
}

.final-cta-note {
  margin: 12px 0 0;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-light);
}
</style>
