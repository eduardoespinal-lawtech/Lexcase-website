<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

definePageMeta({ name: 'pricing' })

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Pricing: Free Plan & Pro Unlimited — Lexbell'
    : 'Precios: Plan Gratuito y Pro Ilimitado — Lexbell'
  const desc = isEn
    ? 'Transparent pricing for legal case management. 15-day free Pro trial without credit card. Free forever up to 50 cases.'
    : 'Precios transparentes para gestión de expedientes legales. 15 días de prueba Pro gratis sin tarjeta. Gratis para siempre hasta 50 casos.'

  return {
    title,
    meta: [
      { name: 'description', content: desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc }
    ]
  }
})

const isEn = computed(() => locale.value === 'en')
const billingCycle = ref<'annual' | 'monthly'>('annual')
const onlyDiffs = ref(false)

interface CompareRow {
  label: string
  free: boolean | string
  pro: boolean | string
}

interface CompareGroup {
  id: string
  title: string
  rows: CompareRow[]
}

const openGroups = ref<Record<string, boolean>>({
  cases: true,
  calendar: true,
  privacy: true,
  billing: true
})

const toggleGroup = (id: string) => {
  openGroups.value[id] = !openGroups.value[id]
}

const compareGroups = computed<CompareGroup[]>(() => {
  if (isEn.value) {
    return [
      {
        id: 'cases',
        title: 'Case Files & Practice Management',
        rows: [
          { label: 'Case files (active + archived)', free: 'Up to 50', pro: 'Unlimited' },
          { label: 'Multi-country immigration matters', free: 'Base country', pro: 'Multi-country' },
          { label: 'Visual relationship & conflict-of-interest map', free: false, pro: true },
          { label: 'Client & counterparty directory', free: true, pro: true },
          { label: 'Basic case notes', free: true, pro: true },
          { label: 'Rich notes with embedded images', free: false, pro: true },
          { label: 'Instant local full-text search', free: true, pro: true }
        ]
      },
      {
        id: 'calendar',
        title: 'Court Calendar, Hearings & Deadlines',
        rows: [
          { label: 'Monthly & chronological hearing agenda', free: true, pro: true },
          { label: 'Automatic business-day deadline calculation', free: true, pro: true },
          { label: 'Native offline desktop notifications', free: true, pro: true },
          { label: 'Procedural task checklists per case', free: true, pro: true }
        ]
      },
      {
        id: 'privacy',
        title: 'Documents, Attachments & Security',
        rows: [
          { label: '100% local on-disk storage & offline mode', free: true, pro: true },
          { label: 'Document & image attachments', free: 'Up to 50 MB', pro: 'No size limit' },
          { label: 'Video attachments inside cases', free: false, pro: true },
          { label: 'App lock (PIN / password protection)', free: false, pro: true },
          { label: 'Zero third-party cloud & zero telemetry', free: true, pro: true }
        ]
      },
      {
        id: 'billing',
        title: 'Billing, Backups & Integrations',
        rows: [
          { label: 'Fees, disbursements & balances (USD / DOP)', free: true, pro: true },
          { label: 'Manual full local backup export', free: true, pro: true },
          { label: 'Automatic scheduled backups', free: false, pro: true },
          { label: 'MCP integration (AI & external clients)', free: false, pro: true }
        ]
      }
    ]
  }

  return [
    {
      id: 'cases',
      title: 'Expedientes y Gestión Jurídica',
      rows: [
        { label: 'Expedientes (activos + archivados)', free: 'Hasta 50', pro: 'Ilimitados' },
        { label: 'Expedientes de Migración multipaís', free: 'País base', pro: 'Multipaís' },
        { label: 'Mapa visual de relaciones y conflictos', free: false, pro: true },
        { label: 'Directorio de clientes y contrapartes', free: true, pro: true },
        { label: 'Notas básicas por expediente', free: true, pro: true },
        { label: 'Notas enriquecidas con imágenes', free: false, pro: true },
        { label: 'Búsqueda local instantánea', free: true, pro: true }
      ]
    },
    {
      id: 'calendar',
      title: 'Agenda, Audiencias y Plazos',
      rows: [
        { label: 'Calendario mensual y vista cronológica', free: true, pro: true },
        { label: 'Cálculo automático de plazos en días hábiles', free: true, pro: true },
        { label: 'Alertas nativas sin conexión a internet', free: true, pro: true },
        { label: 'Listas de tareas y diligencias por caso', free: true, pro: true }
      ]
    },
    {
      id: 'privacy',
      title: 'Documentos, Adjuntos y Seguridad',
      rows: [
        { label: 'Almacenamiento 100% local y modo offline', free: true, pro: true },
        { label: 'Adjuntos de documentos e imágenes', free: 'Hasta 50 MB', pro: 'Sin límite' },
        { label: 'Adjuntos de video en expedientes', free: false, pro: true },
        { label: 'Bloqueo de la app (seguridad adicional)', free: false, pro: true },
        { label: 'Cero servidores en la nube y cero telemetría', free: true, pro: true }
      ]
    },
    {
      id: 'billing',
      title: 'Honorarios, Respaldos e Integraciones',
      rows: [
        { label: 'Control de honorarios, gastos y saldos (DOP / USD)', free: true, pro: true },
        { label: 'Exportación manual de respaldo completo', free: true, pro: true },
        { label: 'Copias de seguridad automáticas', free: false, pro: true },
        { label: 'Integración MCP (conexión con clientes IA)', free: false, pro: true }
      ]
    }
  ]
})

const visibleGroups = computed<CompareGroup[]>(() => {
  if (!onlyDiffs.value) return compareGroups.value
  return compareGroups.value
    .map(group => ({
      ...group,
      rows: group.rows.filter(r => r.free !== r.pro)
    }))
    .filter(group => group.rows.length > 0)
})

const pricingFaqs = computed(() => {
  if (isEn.value) {
    return [
      {
        q: 'Do I need to enter a credit card to try the 15-day Pro trial?',
        a: 'No. You can download Lexbell directly from the Mac App Store or Microsoft Store and begin your 15-day Pro trial immediately with zero payment information required.'
      },
      {
        q: 'What happens when my 15-day trial ends?',
        a: 'If you handle 50 cases or fewer, you can continue using Lexbell 100% free forever. If you manage more than 50 cases, you can upgrade to Pro for just US$4.16/month (billed annually at US$49.99) or US$7.99/month. Your files and database remain completely safe on your local disk.'
      },
      {
        q: 'How does billing work through Apple and Microsoft stores?',
        a: 'Subscriptions are processed securely by Apple (Mac App Store) or Microsoft (Microsoft Store) using the payment method in your official operating system account. You can cancel or manage your plan at any time with one click.'
      },
      {
        q: 'Can I keep my data if I cancel my Pro subscription?',
        a: 'Yes, absolutely. Because Lexbell is local-first, all your case files and documents are stored directly on your computer. You never lose access to your records.'
      }
    ]
  }
  return [
    {
      q: '¿Necesito ingresar tarjeta de crédito para iniciar la prueba de 15 días?',
      a: 'No. Puedes descargar Lexbell directamente desde la Mac App Store o Microsoft Store e iniciar tu prueba Pro de 15 días inmediatamente sin ingresar ningún dato de pago.'
    },
    {
      q: '¿Qué ocurre al terminar los 15 días de prueba?',
      a: 'Si manejas 50 expedientes o menos, puedes continuar usando Lexbell 100% gratis para siempre. Si superas los 50 casos, puedes activar Pro por solo US$4.16/mes (facturado anualmente a US$49.99) o US$7.99/mes. Tus archivos y base de datos nunca se bloquean.'
    },
    {
      q: '¿Cómo funciona la facturación en las tiendas de Apple y Microsoft?',
      a: 'Las suscripciones se gestionan de forma 100% oficial y segura mediante Apple (Mac App Store) o Microsoft (Microsoft Store) con el método de pago vinculado a tu cuenta del sistema operativo. Puedes cancelar con un solo clic cuando lo desees.'
    },
    {
      q: '¿Puedo conservar mis expedientes si decido cancelar Pro?',
      a: 'Sí, totalmente. Al ser una aplicación local, todos tus expedientes y documentos se guardan directamente en tu propio ordenador. Nunca pierdes el acceso a tu información.'
    }
  ]
})
</script>

<template>
  <div class="pricing-page">
    <!-- Header Hero -->
    <section class="sap-page-hero">
      <div class="pricing-wrap text-center max-w-3xl mx-auto">
        <h1 class="pricing-hero-title">{{ t('home.pricingTitle') }}</h1>
        <p class="pricing-hero-subtitle mt-4">
          {{ t('home.pricingSubtitle') }}
        </p>
      </div>
    </section>

    <!-- Cards de Precios (Estilo Proton adaptado a paleta clara Lexbell) -->
    <section class="pricing-cards-section">
      <div class="pricing-wrap">
        <div class="pricing-cards-container">
          <!-- Selector Mensual / Anual -->
          <div class="billing-toggle-row">
            <div class="billing-toggle" role="group" :aria-label="isEn ? 'Billing cycle' : 'Ciclo de facturación'">
              <button
                type="button"
                class="billing-toggle-btn"
                :class="{ 'is-active': billingCycle === 'monthly' }"
                @click="billingCycle = 'monthly'"
              >
                {{ isEn ? 'Monthly' : 'Mensual' }}
              </button>
              <button
                type="button"
                class="billing-toggle-btn"
                :class="{ 'is-active': billingCycle === 'annual' }"
                @click="billingCycle = 'annual'"
              >
                <span>{{ isEn ? 'Annual' : 'Anual' }}</span>
                <span class="billing-save-pill">-47%</span>
              </button>
            </div>
          </div>

          <!-- Grid 2 Tarjetas Limpias -->
          <div class="pricing-grid">
            <!-- Plan Gratuito -->
            <div class="pricing-card">
              <div class="pricing-card-body">
                <div class="pricing-card-head">
                  <h2 class="pricing-name">{{ t('home.freePlanTitle') }}</h2>
                </div>
                <p class="pricing-desc">{{ t('home.freePlanDesc') }}</p>

                <div class="pricing-price-line">
                  <span class="pricing-price">US$0</span>
                  <span class="pricing-unit">{{ isEn ? '/ forever' : '/ para siempre' }}</span>
                </div>

                <a :href="localePath('index') + '#descargar'" class="pricing-btn pricing-btn-outline">
                  {{ t('home.freePlanCTA') }}
                </a>

                <p class="pricing-intro">{{ isEn ? 'Includes these features:' : 'Incluye estas funciones:' }}</p>
                <ul class="pricing-features">
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>
                    <span>{{ isEn ? 'Up to 50 cases (active + archived)' : 'Hasta 50 expedientes (activos + archivados)' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                    <span>{{ isEn ? 'Calendar, deadlines, tasks & basic notes' : 'Calendario, plazos, tareas y notas básicas' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                    <span>{{ isEn ? 'Fees, expenses & balances tracking' : 'Control de honorarios, gastos y saldos' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><polyline points="14 2 14 8 20 8" /></svg>
                    <span>{{ isEn ? 'Document & image attachments up to 50 MB' : 'Adjuntos de documentos e imágenes hasta 50 MB' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                    <span>{{ isEn ? '100% local & offline on Mac and Windows' : '100% local y sin internet en Mac y Windows' }}</span>
                  </li>
                </ul>

                <div class="pricing-card-foot">
                  {{ isEn ? 'Free forever up to 50 cases. No credit card required.' : 'Gratis para siempre hasta 50 casos. Sin tarjeta de crédito.' }}
                </div>
              </div>
            </div>

            <!-- Plan Pro (Destacado estilo Proton) -->
            <div class="pricing-card is-featured">
              <div class="pricing-featured-bar">
                {{ isEn ? 'RECOMMENDED' : 'RECOMENDADO' }}
              </div>
              <div class="pricing-card-body">
                <div class="pricing-card-head">
                  <h2 class="pricing-name">Lexbell Pro</h2>
                  <span v-if="billingCycle === 'annual'" class="pricing-discount-tag">-47%</span>
                </div>
                <p class="pricing-desc">
                  {{ billingCycle === 'annual' ? t('home.proAnnualDesc') : t('home.proMonthlyDesc') }}
                </p>

                <div class="pricing-price-line">
                  <span class="pricing-price">{{ billingCycle === 'annual' ? 'US$4.16' : 'US$7.99' }}</span>
                  <span class="pricing-unit">{{ isEn ? '/ month' : '/ al mes' }}</span>
                </div>

                <a :href="localePath('index') + '#descargar'" class="pricing-btn pricing-btn-primary">
                  {{ t('home.proCTA') }}
                </a>

                <p class="pricing-intro">{{ t('home.proFeaturesIntro') }}</p>
                <ul class="pricing-features">
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5" /><path d="M3 12a9 3 0 0 0 18 0" /></svg>
                    <span>{{ isEn ? 'Unlimited case files & clients' : 'Expedientes y clientes ilimitados' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                    <span>{{ isEn ? 'Multi-country immigration matters' : 'Migración multipaís' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3Z" /></svg>
                    <span>{{ isEn ? 'Unlimited attachments, video & rich notes with images' : 'Adjuntos sin límite, video y notas con imágenes' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="19" r="2.5" /><circle cx="19" cy="19" r="2.5" /><line x1="10.8" y1="7.2" x2="6.2" y2="16.8" /><line x1="13.2" y1="7.2" x2="17.8" y2="16.8" /><line x1="7.5" y1="19" x2="16.5" y2="19" /></svg>
                    <span>{{ isEn ? 'Visual relationship & conflict-of-interest map' : 'Mapa de relaciones y detección de conflictos' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                    <span>{{ isEn ? 'App lock security protection' : 'Bloqueo de la app con seguridad adicional' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" /><path d="M16 16h5v5" /></svg>
                    <span>{{ isEn ? 'Automatic scheduled backups' : 'Copias de seguridad automáticas' }}</span>
                  </li>
                  <li>
                    <svg class="feat-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                    <span>{{ isEn ? 'MCP integration for AI & external clients' : 'Integración MCP para conectar clientes de IA' }}</span>
                  </li>
                </ul>

                <div class="pricing-card-foot">
                  <template v-if="billingCycle === 'annual'">
                    {{ isEn ? 'Billed US$49.99 for 12 months via Mac App Store or Microsoft Store.' : 'Se paga US$49.99 por 12 meses en Mac App Store o Microsoft Store.' }}
                  </template>
                  <template v-else>
                    {{ isEn ? 'Billed US$7.99 monthly. Cancel anytime from your store.' : 'Se paga US$7.99 al mes. Cancela cuando quieras desde tu tienda.' }}
                  </template>
                </div>
              </div>
            </div>
          </div>

          <!-- Barra inferior de tarjetas (Comparar planes + Garantía) -->
          <div class="pricing-meta-bar">
            <a href="#comparar-planes" class="compare-jump-link">
              <span>{{ isEn ? 'Compare plans' : 'Comparar planes' }}</span>
              <span aria-hidden="true">›</span>
            </a>
            <span class="pricing-meta-note">
              {{ isEn ? '15-day free Pro trial · No credit card required' : '15 días de prueba Pro gratis · Sin tarjeta de crédito' }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparador de Planes (Estilo Proton) -->
    <section id="comparar-planes" class="compare-plans-section">
      <div class="pricing-wrap">
        <div class="compare-header-bar">
          <h2 class="compare-section-title">
            {{ isEn ? 'Compare our plans' : 'Compara nuestros planes' }}
          </h2>

          <div class="compare-controls">
            <div class="billing-toggle" role="group" :aria-label="isEn ? 'Billing cycle' : 'Ciclo de facturación'">
              <button
                type="button"
                class="billing-toggle-btn"
                :class="{ 'is-active': billingCycle === 'monthly' }"
                @click="billingCycle = 'monthly'"
              >
                {{ isEn ? 'Monthly' : 'Mensual' }}
              </button>
              <button
                type="button"
                class="billing-toggle-btn"
                :class="{ 'is-active': billingCycle === 'annual' }"
                @click="billingCycle = 'annual'"
              >
                <span>{{ isEn ? 'Annual' : 'Anual' }}</span>
                <span class="billing-save-pill">-47%</span>
              </button>
            </div>

            <label class="diff-switch-label">
              <span>{{ isEn ? 'Show differences only' : 'Mostrar solo las diferencias' }}</span>
              <button
                type="button"
                role="switch"
                :aria-checked="onlyDiffs"
                class="diff-switch"
                :class="{ 'is-on': onlyDiffs }"
                @click="onlyDiffs = !onlyDiffs"
              >
                <span class="diff-switch-thumb" />
              </button>
            </label>
          </div>
        </div>

        <div class="compare-matrix-box">
          <table class="compare-matrix-table">
            <thead>
              <tr class="matrix-head-row">
                <th class="matrix-col-feature"></th>
                <th class="matrix-col-plan">
                  <div class="matrix-plan-name">{{ t('home.freePlanTitle') }}</div>
                  <div class="matrix-plan-price">
                    <strong>US$0</strong>
                    <span>{{ isEn ? '/ forever' : '/ para siempre' }}</span>
                  </div>
                  <a :href="localePath('index') + '#descargar'" class="matrix-cta matrix-cta-outline">
                    {{ t('home.freePlanCTA') }}
                  </a>
                </th>
                <th class="matrix-col-plan is-pro">
                  <div class="matrix-plan-name">Lexbell Pro</div>
                  <div class="matrix-plan-price">
                    <strong>{{ billingCycle === 'annual' ? 'US$4.16' : 'US$7.99' }}</strong>
                    <span>{{ isEn ? '/ month' : '/ al mes' }}</span>
                  </div>
                  <a :href="localePath('index') + '#descargar'" class="matrix-cta matrix-cta-primary">
                    {{ t('home.proCTA') }}
                  </a>
                </th>
              </tr>
            </thead>

            <tbody v-for="group in visibleGroups" :key="group.id">
              <tr class="matrix-group-row">
                <td colspan="3">
                  <button
                    type="button"
                    class="matrix-group-trigger"
                    :aria-expanded="openGroups[group.id]"
                    @click="toggleGroup(group.id)"
                  >
                    <span class="matrix-group-title">{{ group.title }}</span>
                    <span class="matrix-group-toggle" aria-hidden="true">
                      {{ openGroups[group.id] ? '−' : '+' }}
                    </span>
                  </button>
                </td>
              </tr>

              <tr
                v-for="(row, rIdx) in group.rows"
                v-show="openGroups[group.id]"
                :key="`${group.id}-${rIdx}`"
                class="matrix-data-row"
              >
                <td class="matrix-label-cell">{{ row.label }}</td>
                <td class="matrix-value-cell">
                  <span v-if="row.free === true" class="matrix-icon is-yes" :aria-label="isEn ? 'Included' : 'Incluido'">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" /></svg>
                  </span>
                  <span v-else-if="row.free === false" class="matrix-icon is-no" :aria-label="isEn ? 'Not included' : 'No incluido'">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7" /></svg>
                  </span>
                  <span v-else class="matrix-text-val">{{ row.free }}</span>
                </td>
                <td class="matrix-value-cell is-pro-cell">
                  <span v-if="row.pro === true" class="matrix-icon is-yes" :aria-label="isEn ? 'Included' : 'Incluido'">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" /></svg>
                  </span>
                  <span v-else-if="row.pro === false" class="matrix-icon is-no" :aria-label="isEn ? 'Not included' : 'No incluido'">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7" /></svg>
                  </span>
                  <span v-else class="matrix-text-val is-strong">{{ row.pro }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- FAQ de Precios (Estilo SAP) -->
    <section class="pricing-faq-section">
      <div class="pricing-wrap">
        <SapFaqList
          :title="isEn ? 'Frequently asked questions' : 'Preguntas frecuentes'"
          :items="pricingFaqs"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.pricing-page {
  background: var(--bg);
  color: var(--text);
}

.pricing-wrap {
  max-width: var(--sap-max-width);
  margin: 0 auto;
  padding: 0 var(--sap-gutter);
}

.pricing-hero-title {
  font-size: clamp(32px, 4.5vw, 48px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin: 0;
  text-wrap: balance;
}

.pricing-hero-subtitle {
  font-size: clamp(16px, 1.8vw, 19px);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.88);
  margin: 0;
  text-wrap: pretty;
}

/* === CARDS SECTION === */
.pricing-cards-section {
  padding: clamp(44px, 5vw, 68px) 0 clamp(60px, 7vw, 84px);
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
}

.pricing-cards-container {
  max-width: 960px;
  margin: 0 auto;
}

.billing-toggle-row {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 28px;
}

.billing-toggle {
  display: inline-flex;
  align-items: center;
  padding: 4px;
  background: #ffffff;
  border: 1px solid var(--border-dark);
  border-radius: 999px;
  gap: 4px;
}

.billing-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--text-muted);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.billing-toggle-btn.is-active {
  background: var(--bg-elevated);
  color: var(--text);
}

.billing-save-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
}

.pricing-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: stretch;
}

@media (min-width: 820px) {
  .pricing-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
  }
}

.pricing-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
}

.pricing-card.is-featured {
  border: 2px solid var(--accent);
  box-shadow: 0 14px 36px rgba(0, 87, 210, 0.12);
}

.pricing-featured-bar {
  background: var(--accent);
  color: #ffffff;
  text-align: center;
  padding: 8px 16px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.pricing-card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 30px 28px 24px;
}

.pricing-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.pricing-name {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  margin: 0;
}

.pricing-discount-tag {
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}

.pricing-desc {
  font-size: 14.5px;
  color: var(--text-muted);
  margin: 8px 0 22px;
  line-height: 1.5;
}

.pricing-price-line {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 22px;
}

.pricing-price {
  font-family: var(--font-display);
  font-size: clamp(36px, 4vw, 44px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--text);
}

.pricing-unit {
  font-size: 14px;
  color: var(--text-muted);
  font-weight: 500;
}

.pricing-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 13px 20px;
  border-radius: 999px;
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}

.pricing-btn-primary {
  background: var(--accent);
  color: #ffffff;
  border: 1.5px solid var(--accent);
}

.pricing-btn-primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

.pricing-btn-outline {
  background: #ffffff;
  color: var(--accent);
  border: 1.5px solid var(--accent);
}

.pricing-btn-outline:hover {
  background: var(--accent-soft);
  color: var(--accent-hover);
}

.pricing-intro {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text);
  margin: 26px 0 14px;
}

.pricing-features {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.pricing-features li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  line-height: 1.48;
  color: #334155;
}

.feat-icon {
  flex-shrink: 0;
  color: var(--accent);
}

.pricing-card-foot {
  margin-top: auto;
  padding-top: 22px;
  margin-top: 28px;
  border-top: 1px solid var(--border);
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--text-light);
  text-align: center;
}

.pricing-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  padding-top: 4px;
}

.compare-jump-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  text-underline-offset: 3px;
}

.compare-jump-link:hover {
  color: var(--link-hover);
  text-decoration: underline;
}

.pricing-meta-note {
  font-size: 13.5px;
  color: var(--text-muted);
}

/* === COMPARADOR DE PLANES (PROTON STYLE) === */
.compare-plans-section {
  padding: clamp(64px, 7.5vw, 96px) 0;
  background: var(--bg);
}

.compare-header-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
}

.compare-section-title {
  font-family: var(--font-display);
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--text);
  margin: 0;
}

.compare-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
}

.diff-switch-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
}

.diff-switch {
  position: relative;
  width: 40px;
  height: 22px;
  border-radius: 999px;
  border: 1px solid var(--border-dark);
  background: var(--bg-elevated);
  padding: 2px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.diff-switch.is-on {
  background: var(--accent);
  border-color: var(--accent);
}

.diff-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25);
  transition: transform 0.2s ease;
}

.diff-switch.is-on .diff-switch-thumb {
  transform: translateX(18px);
}

.compare-matrix-box {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
}

.compare-matrix-table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  text-align: left;
}

.matrix-head-row th {
  padding: 28px 24px;
  border-bottom: 1px solid var(--border);
  vertical-align: top;
  background: #ffffff;
}

.matrix-col-feature {
  width: 44%;
}

.matrix-col-plan {
  width: 28%;
  border-left: 1px solid var(--border);
}

.matrix-col-plan.is-pro {
  background: #f8fbff;
}

.matrix-plan-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
}

.matrix-col-plan.is-pro .matrix-plan-name {
  color: var(--accent);
}

.matrix-plan-price {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-bottom: 18px;
}

.matrix-plan-price strong {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--text);
}

.matrix-plan-price span {
  font-size: 13px;
  color: var(--text-muted);
}

.matrix-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.matrix-cta-outline {
  background: #ffffff;
  color: var(--accent);
  border: 1.5px solid var(--accent);
}

.matrix-cta-outline:hover {
  background: var(--accent-soft);
}

.matrix-cta-primary {
  background: var(--accent);
  color: #ffffff;
  border: 1.5px solid var(--accent);
}

.matrix-cta-primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

.matrix-group-row td {
  padding: 0;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
}

.matrix-group-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
}

.matrix-group-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text);
}

.matrix-group-toggle {
  font-size: 20px;
  font-weight: 400;
  line-height: 1;
  color: var(--accent);
}

.matrix-data-row td {
  padding: 16px 24px;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.matrix-label-cell {
  font-size: 14px;
  color: var(--text);
  font-weight: 500;
}

.matrix-value-cell {
  text-align: center;
  border-left: 1px solid var(--border);
}

.matrix-value-cell.is-pro-cell {
  background: #fafcff;
}

.matrix-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
}

.matrix-icon.is-yes {
  background: var(--accent);
  color: #ffffff;
}

.matrix-icon.is-no {
  background: var(--bg-elevated);
  color: var(--text-light);
}

.matrix-text-val {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-muted);
}

.matrix-text-val.is-strong {
  font-weight: 700;
  color: var(--accent);
}

/* === FAQ DE PRECIOS === */
.pricing-faq-section {
  padding: clamp(60px, 7vw, 84px) 0;
  background: var(--bg);
  border-top: 1px solid var(--border);
}
</style>
