<script setup lang="ts">
const props = defineProps<{
  slug: string
  index: number
}>()

const variant = computed(() => {
  if (props.slug.includes('conflictos')) return 'network'
  if (props.slug.includes('honorarios')) return 'finance'
  if (props.slug.includes('respaldos')) return 'backup'
  if (props.slug.includes('audiencias')) return 'courtroom'
  if (props.slug.includes('plazos')) return 'deadlines'
  if (props.slug.includes('secreto') || props.slug.includes('privacidad')) return 'privacy'
  if (props.slug.includes('programas') || props.slug.includes('organizar') || props.slug.includes('expedientes')) return 'software'
  const fallbacks = ['deadlines', 'privacy', 'software', 'network', 'finance', 'backup', 'courtroom']
  return fallbacks[props.index % fallbacks.length]
})
</script>

<template>
  <div class="blog-cover" aria-hidden="true">
    <!-- 1. DEADLINES / PROCEDURAL CALENDAR -->
    <svg v-if="variant === 'deadlines'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcDeadBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1E3A8A" />
          <stop offset="52%" stop-color="#3B49DF" />
          <stop offset="100%" stop-color="#6D28D9" />
        </linearGradient>
        <radialGradient id="bcDeadGlow" cx="78%" cy="22%" r="60%">
          <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#93C5FD" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcDeadBg)" />
      <rect width="480" height="270" fill="url(#bcDeadGlow)" />
      <!-- Fine architectural grid -->
      <g stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="1">
        <line x1="80" y1="0" x2="80" y2="270" />
        <line x1="160" y1="0" x2="160" y2="270" />
        <line x1="240" y1="0" x2="240" y2="270" />
        <line x1="320" y1="0" x2="320" y2="270" />
        <line x1="400" y1="0" x2="400" y2="270" />
        <line x1="0" y1="90" x2="480" y2="90" />
        <line x1="0" y1="180" x2="480" y2="180" />
      </g>
      <!-- Glass calendar matrix -->
      <rect x="114" y="54" width="252" height="162" rx="10" fill="#FFFFFF" fill-opacity="0.12" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5" />
      <line x1="114" y1="92" x2="366" y2="92" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.2" />
      <rect x="136" y="112" width="44" height="28" rx="4" fill="#FFFFFF" fill-opacity="0.16" />
      <rect x="196" y="112" width="44" height="28" rx="4" fill="#FFFFFF" fill-opacity="0.24" />
      <rect x="256" y="156" width="44" height="28" rx="4" fill="#FFFFFF" fill-opacity="0.24" />
      <rect x="310" y="156" width="38" height="28" rx="4" fill="#93C5FD" fill-opacity="0.55" stroke="#FFFFFF" stroke-width="1.5" />
      <path d="M158 126 H218 C242 126, 250 170, 278 170 H329" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="158" cy="126" r="5" fill="#FFFFFF" />
      <circle cx="329" cy="170" r="6" fill="#FFFFFF" />
    </svg>

    <!-- 2. PRIVACY / ENCRYPTED LOCAL VAULT -->
    <svg v-else-if="variant === 'privacy'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcPrivBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0F172A" />
          <stop offset="55%" stop-color="#1E3A8A" />
          <stop offset="100%" stop-color="#4C1D95" />
        </linearGradient>
        <radialGradient id="bcPrivGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcPrivBg)" />
      <rect width="480" height="270" fill="url(#bcPrivGlow)" />
      <!-- Concentric shield rings -->
      <circle cx="240" cy="135" r="106" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1.2" stroke-dasharray="5 6" />
      <circle cx="240" cy="135" r="76" fill="#FFFFFF" fill-opacity="0.08" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.6" />
      <circle cx="240" cy="135" r="46" fill="#FFFFFF" fill-opacity="0.12" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.6" />
      <!-- Minimalist vault lock -->
      <rect x="223" y="132" width="34" height="26" rx="5" fill="#FFFFFF" fill-opacity="0.92" />
      <path d="M230 132 V122 A10 10 0 0 1 250 122 V132" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
      <circle cx="240" cy="145" r="3" fill="#1E3A8A" />
      <!-- Orbit nodes -->
      <circle cx="134" cy="135" r="4.5" fill="#93C5FD" />
      <circle cx="346" cy="135" r="4.5" fill="#C4B5FD" />
    </svg>

    <!-- 4. NETWORK / CONFLICT OF INTEREST TOPOLOGY -->
    <svg v-else-if="variant === 'network'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcNetBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1E293B" />
          <stop offset="50%" stop-color="#2B45B8" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcNetBg)" />
      <circle cx="240" cy="135" r="96" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="4 6" />
      <line x1="138" y1="84" x2="240" y2="135" stroke="#93C5FD" stroke-width="2" />
      <line x1="342" y1="84" x2="240" y2="135" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.6" />
      <line x1="138" y1="186" x2="240" y2="135" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.6" />
      <line x1="342" y1="186" x2="240" y2="135" stroke="#C4B5FD" stroke-width="2" />
      <circle cx="138" cy="84" r="14" fill="#FFFFFF" fill-opacity="0.18" stroke="#93C5FD" stroke-width="2" />
      <circle cx="342" cy="84" r="14" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.8" />
      <circle cx="138" cy="186" r="14" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.8" />
      <circle cx="342" cy="186" r="14" fill="#FFFFFF" fill-opacity="0.18" stroke="#C4B5FD" stroke-width="2" />
      <circle cx="240" cy="135" r="24" fill="#FFFFFF" fill-opacity="0.22" stroke="#FFFFFF" stroke-width="2.2" />
      <circle cx="240" cy="135" r="8" fill="#FFFFFF" />
    </svg>

    <!-- 5. FINANCE / FEES & DISBURSEMENTS LEDGER -->
    <svg v-else-if="variant === 'finance'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcFinBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1D4ED8" />
          <stop offset="55%" stop-color="#3730A3" />
          <stop offset="100%" stop-color="#581C87" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcFinBg)" />
      <line x1="96" y1="210" x2="384" y2="210" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.6" />
      <rect x="128" y="156" width="38" height="54" rx="5" fill="#FFFFFF" fill-opacity="0.2" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.2" />
      <rect x="188" y="128" width="38" height="82" rx="5" fill="#FFFFFF" fill-opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.2" />
      <rect x="248" y="102" width="38" height="108" rx="5" fill="#93C5FD" fill-opacity="0.42" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.4" />
      <rect x="308" y="74" width="38" height="136" rx="5" fill="#FFFFFF" fill-opacity="0.88" />
      <path d="M147 142 L207 114 L267 88 L327 60" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round" />
      <circle cx="327" cy="60" r="5" fill="#FFFFFF" />
    </svg>

    <!-- 6. BACKUP / 3-2-1 LOCAL RESILIENCE -->
    <svg v-else-if="variant === 'backup'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcBakBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0F172A" />
          <stop offset="50%" stop-color="#1E40AF" />
          <stop offset="100%" stop-color="#6D28D9" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcBakBg)" />
      <!-- Three stacked encrypted disk layers -->
      <rect x="136" y="64" width="208" height="38" rx="8" fill="#FFFFFF" fill-opacity="0.22" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.6" />
      <rect x="136" y="116" width="208" height="38" rx="8" fill="#FFFFFF" fill-opacity="0.16" stroke="#93C5FD" stroke-opacity="0.6" stroke-width="1.5" />
      <rect x="136" y="168" width="208" height="38" rx="8" fill="#FFFFFF" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.55" stroke-width="1.5" />
      <circle cx="164" cy="83" r="5" fill="#FFFFFF" />
      <circle cx="164" cy="135" r="5" fill="#93C5FD" />
      <circle cx="164" cy="187" r="5" fill="#C4B5FD" />
      <line x1="184" y1="83" x2="316" y2="83" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round" />
      <line x1="184" y1="135" x2="292" y2="135" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2.5" stroke-linecap="round" />
      <line x1="184" y1="187" x2="276" y2="187" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" />
    </svg>

    <!-- 7. COURTROOM / OFFLINE ACCESS -->
    <svg v-else-if="variant === 'courtroom'" viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcCrtBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="55%" stop-color="#4338CA" />
          <stop offset="100%" stop-color="#7E22CE" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcCrtBg)" />
      <!-- Minimalist legal pillars & scales geometry -->
      <line x1="126" y1="210" x2="354" y2="210" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
      <line x1="240" y1="62" x2="240" y2="210" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" />
      <line x1="152" y1="102" x2="328" y2="102" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="240" cy="102" r="7" fill="#FFFFFF" />
      <rect x="128" y="148" width="56" height="14" rx="4" fill="#FFFFFF" fill-opacity="0.24" stroke="#FFFFFF" stroke-width="1.5" />
      <rect x="296" y="148" width="56" height="14" rx="4" fill="#FFFFFF" fill-opacity="0.24" stroke="#FFFFFF" stroke-width="1.5" />
      <line x1="156" y1="102" x2="140" y2="148" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.3" />
      <line x1="156" y1="102" x2="172" y2="148" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.3" />
      <line x1="324" y1="102" x2="308" y2="148" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.3" />
      <line x1="324" y1="102" x2="340" y2="148" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.3" />
    </svg>

    <!-- 3. SOFTWARE / ARCHITECTURE & MODULAR SYSTEMS -->
    <svg v-else viewBox="0 0 480 270" fill="none" class="blog-cover-svg">
      <defs>
        <linearGradient id="bcSoftBg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="50%" stop-color="#4F46E5" />
          <stop offset="100%" stop-color="#7C3AED" />
        </linearGradient>
        <radialGradient id="bcSoftGlow" cx="20%" cy="20%" r="65%">
          <stop offset="0%" stop-color="#BFDBFE" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#BFDBFE" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bcSoftBg)" />
      <rect width="480" height="270" fill="url(#bcSoftGlow)" />
      <!-- Layered modular panes -->
      <rect x="92" y="54" width="150" height="162" rx="8" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.5" />
      <rect x="256" y="54" width="132" height="74" rx="8" fill="#FFFFFF" fill-opacity="0.2" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="1.5" />
      <rect x="256" y="142" width="132" height="74" rx="8" fill="#FFFFFF" fill-opacity="0.12" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.5" />
      <!-- Abstract content geometry -->
      <line x1="114" y1="86" x2="206" y2="86" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="3" stroke-linecap="round" />
      <line x1="114" y1="108" x2="188" y2="108" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" />
      <line x1="114" y1="128" x2="174" y2="128" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" />
      <rect x="114" y="156" width="104" height="38" rx="5" fill="#FFFFFF" fill-opacity="0.16" />
      <circle cx="282" cy="91" r="10" fill="#FFFFFF" fill-opacity="0.88" />
      <line x1="304" y1="87" x2="364" y2="87" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="2.5" stroke-linecap="round" />
      <line x1="304" y1="99" x2="348" y2="99" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round" />
      <path d="M276 194 L302 174 L328 184 L366 160" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="366" cy="160" r="4.5" fill="#FFFFFF" />
    </svg>
  </div>
</template>

<style scoped>
.blog-cover {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #1e3a8a;
}

.blog-cover-svg {
  width: 100%;
  height: 100%;
  display: block;
  transition: transform 0.35s ease;
}
</style>
