<script setup lang="ts">
defineProps<{
  type: 'litigation' | 'administrative' | 'immigration' | 'real-estate' | 'corporate' | string
}>()
</script>

<template>
  <div class="sol-stage" aria-hidden="true">
    <div class="sol-stage-grid" />

    <!-- 1. LITIGATION: CONCEPTUAL PROCEDURAL BALANCE & CHRONOLOGY -->
    <svg v-if="type === 'litigation'" viewBox="0 0 480 340" fill="none" class="sol-svg">
      <defs>
        <linearGradient id="litGrad" x1="80" y1="60" x2="400" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Subtle architectural circles -->
      <circle cx="240" cy="170" r="118" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 6" />
      <circle cx="240" cy="170" r="78" stroke="#DCE3EC" stroke-width="1" />
      <!-- Central vertical pillar -->
      <line x1="240" y1="64" x2="240" y2="276" stroke="#1E293B" stroke-width="1.5" />
      <line x1="184" y1="276" x2="296" y2="276" stroke="#1E293B" stroke-width="2" />
      <!-- Horizontal balance beam -->
      <line x1="112" y1="126" x2="368" y2="126" stroke="url(#litGrad)" stroke-width="2.5" />
      <circle cx="240" cy="126" r="7" fill="#FFFFFF" stroke="#0057D2" stroke-width="2.5" />
      <!-- Left suspended geometric plate -->
      <line x1="128" y1="126" x2="104" y2="196" stroke="#94A3B8" stroke-width="1.2" />
      <line x1="128" y1="126" x2="152" y2="196" stroke="#94A3B8" stroke-width="1.2" />
      <rect x="92" y="196" width="72" height="10" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
      <rect x="104" y="176" width="48" height="14" rx="2" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2" />
      <!-- Right suspended geometric plate -->
      <line x1="352" y1="126" x2="328" y2="196" stroke="#94A3B8" stroke-width="1.2" />
      <line x1="352" y1="126" x2="376" y2="196" stroke="#94A3B8" stroke-width="1.2" />
      <rect x="316" y="196" width="72" height="10" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
      <rect x="328" y="176" width="48" height="14" rx="2" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.2" />
      <!-- Nodes on beam -->
      <circle cx="128" cy="126" r="4" fill="#2563EB" />
      <circle cx="352" cy="126" r="4" fill="#6232C9" />
    </svg>

    <!-- 2. ADMINISTRATIVE & TAX: CONCEPTUAL LAYERED TIERS & FLOW -->
    <svg v-else-if="type === 'administrative'" viewBox="0 0 480 340" fill="none" class="sol-svg">
      <defs>
        <linearGradient id="admGrad" x1="90" y1="70" x2="390" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Orthogonal routing lines -->
      <path d="M96 106 H156 M324 106 H384 V170 H348 M132 170 H96 V234 H156" stroke="#CBD5E1" stroke-width="1.5" />
      <path d="M240 132 V146 M240 194 V208" stroke="url(#admGrad)" stroke-width="2" />
      <!-- Top tier -->
      <rect x="156" y="82" width="168" height="50" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <line x1="176" y1="101" x2="254" y2="101" stroke="#94A3B8" stroke-width="2" />
      <line x1="176" y1="114" x2="224" y2="114" stroke="#CBD5E1" stroke-width="2" />
      <circle cx="300" cy="107" r="5" fill="#CBD5E1" />
      <!-- Middle active tier -->
      <rect x="132" y="146" width="216" height="48" rx="4" fill="#EFF6FF" stroke="url(#admGrad)" stroke-width="1.8" />
      <rect x="148" y="160" width="20" height="20" rx="3" fill="#0057D2" />
      <line x1="184" y1="165" x2="296" y2="165" stroke="#1E3A8A" stroke-width="2.2" />
      <line x1="184" y1="177" x2="256" y2="177" stroke="#60A5FA" stroke-width="2" />
      <!-- Bottom tier -->
      <rect x="156" y="208" width="168" height="50" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
      <line x1="176" y1="227" x2="270" y2="227" stroke="#1E293B" stroke-width="2" />
      <line x1="176" y1="240" x2="232" y2="240" stroke="#94A3B8" stroke-width="2" />
      <circle cx="300" cy="233" r="5" fill="#6232C9" />
      <!-- Precision corner nodes -->
      <circle cx="96" cy="106" r="3.5" fill="#94A3B8" />
      <circle cx="384" cy="170" r="3.5" fill="#2563EB" />
      <circle cx="96" cy="234" r="3.5" fill="#6232C9" />
    </svg>

    <!-- 3. IMMIGRATION: CONCEPTUAL MERIDIAN GLOBE & CONNECTED ORBITS -->
    <svg v-else-if="type === 'immigration'" viewBox="0 0 480 340" fill="none" class="sol-svg">
      <defs>
        <linearGradient id="migGrad" x1="120" y1="70" x2="360" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="100%" stop-color="#7E3FD6" />
        </linearGradient>
      </defs>
      <!-- Wireframe meridian globe -->
      <circle cx="240" cy="170" r="96" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <ellipse cx="240" cy="170" rx="48" ry="96" stroke="#DCE3EC" stroke-width="1.2" />
      <ellipse cx="240" cy="170" rx="96" ry="34" stroke="#DCE3EC" stroke-width="1.2" />
      <line x1="144" y1="170" x2="336" y2="170" stroke="#CBD5E1" stroke-width="1.2" />
      <line x1="240" y1="74" x2="240" y2="266" stroke="#CBD5E1" stroke-width="1.2" />
      <!-- Trajectory arc -->
      <path d="M116 218 C 166 96, 314 96, 364 134" stroke="url(#migGrad)" stroke-width="2.5" stroke-linecap="round" />
      <!-- Linked origin & destination nodes -->
      <circle cx="116" cy="218" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2" />
      <circle cx="116" cy="218" r="3" fill="#1E293B" />
      <circle cx="240" cy="124" r="6" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" />
      <circle cx="364" cy="134" r="9" fill="#F3F0FF" stroke="#6232C9" stroke-width="2.2" />
      <circle cx="364" cy="134" r="3.5" fill="#6232C9" />
    </svg>

    <!-- 4. REAL ESTATE: CONCEPTUAL ARCHITECTURAL BLUEPRINT -->
    <svg v-else-if="type === 'real-estate'" viewBox="0 0 480 340" fill="none" class="sol-svg">
      <defs>
        <linearGradient id="reGrad" x1="120" y1="80" x2="360" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Outer blueprint plot -->
      <rect x="96" y="76" width="288" height="188" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <!-- Dimension lines -->
      <line x1="96" y1="58" x2="384" y2="58" stroke="#94A3B8" stroke-width="1" />
      <line x1="96" y1="53" x2="96" y2="63" stroke="#94A3B8" stroke-width="1" />
      <line x1="384" y1="53" x2="384" y2="63" stroke="#94A3B8" stroke-width="1" />
      <!-- Architectural partitions -->
      <rect x="116" y="96" width="128" height="148" rx="2" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.5" />
      <rect x="256" y="96" width="108" height="72" rx="2" fill="#EFF6FF" stroke="url(#reGrad)" stroke-width="1.8" />
      <rect x="256" y="180" width="108" height="64" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2" />
      <!-- Internal structural geometry -->
      <line x1="116" y1="168" x2="244" y2="168" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4" />
      <path d="M180 168 A 28 28 0 0 1 208 140" stroke="#2563EB" stroke-width="1.5" />
      <circle cx="256" cy="96" r="4" fill="#0057D2" />
      <circle cx="364" cy="168" r="4" fill="#6232C9" />
    </svg>

    <!-- 5. CORPORATE: CONCEPTUAL CONSTELLATION & ENTITY NETWORK -->
    <svg v-else viewBox="0 0 480 340" fill="none" class="sol-svg">
      <defs>
        <linearGradient id="corpGrad" x1="110" y1="70" x2="370" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Outer ring -->
      <circle cx="240" cy="170" r="106" stroke="#DCE3EC" stroke-width="1.2" stroke-dasharray="4 6" />
      <!-- Connecting edges -->
      <line x1="240" y1="170" x2="146" y2="112" stroke="#CBD5E1" stroke-width="1.5" />
      <line x1="240" y1="170" x2="338" y2="112" stroke="url(#corpGrad)" stroke-width="2" />
      <line x1="240" y1="170" x2="146" y2="234" stroke="url(#corpGrad)" stroke-width="2" />
      <line x1="240" y1="170" x2="338" y2="234" stroke="#CBD5E1" stroke-width="1.5" />
      <line x1="146" y1="112" x2="338" y2="112" stroke="#E2E8F0" stroke-width="1.2" />
      <line x1="146" y1="234" x2="338" y2="234" stroke="#E2E8F0" stroke-width="1.2" />
      <!-- Satellite geometric nodes -->
      <rect x="128" y="94" width="36" height="36" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
      <rect x="320" y="94" width="36" height="36" rx="4" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6" />
      <rect x="128" y="216" width="36" height="36" rx="4" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.6" />
      <rect x="320" y="216" width="36" height="36" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5" />
      <!-- Central hub -->
      <rect x="212" y="142" width="56" height="56" rx="6" fill="#FFFFFF" stroke="url(#corpGrad)" stroke-width="2.2" />
      <rect x="228" y="158" width="24" height="24" rx="3" fill="url(#corpGrad)" />
    </svg>
  </div>
</template>

<style scoped>
.sol-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 480 / 340;
  background: #F6F8FB;
  border: 1px solid var(--border);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.sol-stage-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}

.sol-svg {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: block;
}
</style>
