<script setup lang="ts">
defineProps<{
  type: 'cases' | 'calendar' | 'documents' | 'connections' | 'billing' | 'tasks'
}>()
</script>

<template>
  <div class="feat-stage" aria-hidden="true">
    <div class="feat-stage-grid" />

    <!-- 1. CASES: CONCEPTUAL MODULAR DOSSIER & INDEX ARCHITECTURE -->
    <svg v-if="type === 'cases'" viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featCasesGrad" x1="90" y1="60" x2="390" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Subtle architectural guides -->
      <circle cx="240" cy="170" r="126" stroke="#DCE3EC" stroke-width="1" stroke-dasharray="4 6" />
      <!-- Back stacked folder layers -->
      <rect x="132" y="68" width="216" height="164" rx="5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3" />
      <rect x="116" y="84" width="248" height="164" rx="5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4" />
      <!-- Front primary dossier frame -->
      <path
        d="M100 112 C100 107.6 103.6 104 108 104 H176 L192 120 H372 C376.4 120 380 123.6 380 128 V256 C380 260.4 376.4 264 372 264 H108 C103.6 264 100 260.4 100 256 V112 Z"
        fill="#FFFFFF"
        stroke="url(#featCasesGrad)"
        stroke-width="2"
      />
      <!-- Abstract structural geometry inside dossier -->
      <rect x="124" y="142" width="88" height="98" rx="4" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4" />
      <line x1="140" y1="164" x2="196" y2="164" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" />
      <line x1="140" y1="180" x2="184" y2="180" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" />
      <line x1="140" y1="196" x2="190" y2="196" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" />
      <circle cx="148" cy="220" r="6" fill="#0057D2" />
      <circle cx="168" cy="220" r="6" fill="#6232C9" fill-opacity="0.25" stroke="#6232C9" stroke-width="1.4" />

      <!-- Right modular category nodes -->
      <rect x="230" y="142" width="126" height="26" rx="3" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" />
      <rect x="230" y="178" width="126" height="26" rx="3" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.4" />
      <rect x="230" y="214" width="126" height="26" rx="3" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" />

      <circle cx="246" cy="155" r="4" fill="#2563EB" />
      <line x1="258" y1="155" x2="336" y2="155" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" />

      <circle cx="246" cy="191" r="4" fill="#6232C9" />
      <line x1="258" y1="191" x2="322" y2="191" stroke="#6232C9" stroke-width="2" stroke-linecap="round" />

      <circle cx="246" cy="227" r="4" fill="#1E293B" />
      <line x1="258" y1="227" x2="310" y2="227" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" />

      <!-- Precision corner anchors -->
      <circle cx="100" cy="112" r="3.5" fill="#0057D2" />
      <circle cx="380" cy="256" r="3.5" fill="#6232C9" />
    </svg>

    <!-- 2. CALENDAR: CONCEPTUAL PROCEDURAL TIMELINE & CHRONOMETER -->
    <svg v-else-if="type === 'calendar'" viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featCalGrad" x1="88" y1="80" x2="392" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#7E3FD6" />
        </linearGradient>
      </defs>
      <!-- Precision matrix grid frame -->
      <rect x="92" y="76" width="296" height="188" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <!-- Top calendar header strip -->
      <line x1="92" y1="112" x2="388" y2="112" stroke="#E2E8F0" stroke-width="1.4" />
      <line x1="154" y1="64" x2="154" y2="88" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <line x1="326" y1="64" x2="326" y2="88" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />

      <!-- Internal matrix lines -->
      <line x1="166" y1="112" x2="166" y2="264" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="240" y1="112" x2="240" y2="264" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="314" y1="112" x2="314" y2="264" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="92" y1="162" x2="388" y2="162" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="92" y1="212" x2="388" y2="212" stroke="#F1F5F9" stroke-width="1.2" />

      <!-- Highlighted business-day cells -->
      <rect x="104" y="122" width="50" height="30" rx="3" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2" />
      <rect x="178" y="172" width="50" height="30" rx="3" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4" />
      <rect x="252" y="172" width="50" height="30" rx="3" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.4" />
      <rect x="326" y="222" width="50" height="30" rx="3" fill="#F3F0FF" stroke="#7E3FD6" stroke-width="1.6" />

      <!-- Procedural deadline trajectory arc -->
      <path
        d="M129 137 C 174 137, 178 187, 203 187 H 277 C 310 187, 326 237, 351 237"
        stroke="url(#featCalGrad)"
        stroke-width="2.6"
        stroke-linecap="round"
      />

      <!-- Milestone nodes -->
      <circle cx="129" cy="137" r="6" fill="#FFFFFF" stroke="#0057D2" stroke-width="2.2" />
      <circle cx="203" cy="187" r="5" fill="#2563EB" />
      <circle cx="277" cy="187" r="5" fill="#6232C9" />
      <!-- Target deadline pulse rings -->
      <circle cx="351" cy="237" r="14" stroke="#6232C9" stroke-width="1.2" stroke-dasharray="3 3" />
      <circle cx="351" cy="237" r="7" fill="#6232C9" />
      <circle cx="351" cy="237" r="2.5" fill="#FFFFFF" />
    </svg>

    <!-- 3. DOCUMENTS: CONCEPTUAL LOCAL VAULT & ENCRYPTED STORAGE -->
    <svg v-else-if="type === 'documents'" viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featDocGrad" x1="120" y1="60" x2="360" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Outer protective vault rings -->
      <circle cx="240" cy="170" r="118" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5" />
      <circle cx="240" cy="170" r="88" fill="#FFFFFF" stroke="url(#featDocGrad)" stroke-width="1.8" />

      <!-- Orbiting local backup arrows -->
      <path d="M122 170 A 118 118 0 0 1 182 68" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" />
      <path d="M358 170 A 118 118 0 0 1 298 272" stroke="#6232C9" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="182" cy="68" r="4.5" fill="#2563EB" />
      <circle cx="298" cy="272" r="4.5" fill="#6232C9" />

      <!-- Stacked abstract document sheets inside vault -->
      <rect x="206" y="108" width="84" height="106" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" />
      <rect x="190" y="120" width="84" height="106" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6" />
      <!-- Abstract document lines -->
      <rect x="204" y="136" width="24" height="16" rx="2" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2" />
      <line x1="236" y1="141" x2="260" y2="141" stroke="#1E293B" stroke-width="2" stroke-linecap="round" />
      <line x1="236" y1="149" x2="254" y2="149" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round" />
      <line x1="204" y1="168" x2="260" y2="168" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" />
      <line x1="204" y1="182" x2="252" y2="182" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round" />
      <line x1="204" y1="196" x2="244" y2="196" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round" />

      <!-- Local lock seal badge -->
      <circle cx="274" cy="220" r="22" fill="#F3F0FF" stroke="url(#featDocGrad)" stroke-width="2" />
      <rect x="266" y="218" width="16" height="13" rx="2" fill="url(#featDocGrad)" />
      <path d="M269 218 V214 A 5 5 0 0 1 279 214 V218" stroke="#1E293B" stroke-width="2" stroke-linecap="round" />
    </svg>

    <!-- 4. CONNECTIONS: CONCEPTUAL RELATIONSHIP & CONFLICT TOPOLOGY -->
    <svg v-else-if="type === 'connections'" viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featConGrad" x1="100" y1="70" x2="380" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#7E3FD6" />
        </linearGradient>
      </defs>
      <!-- Ambient radar rings -->
      <circle cx="240" cy="170" r="112" stroke="#E2E8F0" stroke-width="1.2" />
      <circle cx="240" cy="170" r="64" stroke="#DCE3EC" stroke-width="1.2" stroke-dasharray="4 4" />

      <!-- Topology edges -->
      <line x1="130" y1="108" x2="240" y2="170" stroke="url(#featConGrad)" stroke-width="2.2" />
      <line x1="350" y1="108" x2="240" y2="170" stroke="#94A3B8" stroke-width="1.6" />
      <line x1="130" y1="232" x2="240" y2="170" stroke="#94A3B8" stroke-width="1.6" />
      <line x1="350" y1="232" x2="240" y2="170" stroke="url(#featConGrad)" stroke-width="2.2" />
      <line x1="130" y1="108" x2="130" y2="232" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4" />
      <line x1="350" y1="108" x2="350" y2="232" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4" />
      <line x1="240" y1="68" x2="240" y2="170" stroke="#2563EB" stroke-width="1.6" />
      <line x1="240" y1="272" x2="240" y2="170" stroke="#6232C9" stroke-width="1.6" />

      <!-- Outer entity nodes -->
      <circle cx="130" cy="108" r="18" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8" />
      <circle cx="130" cy="108" r="6" fill="#2563EB" />

      <rect x="334" y="92" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6" />
      <rect x="344" y="102" width="12" height="12" rx="2" fill="#94A3B8" />

      <rect x="114" y="216" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6" />
      <rect x="124" y="226" width="12" height="12" rx="2" fill="#94A3B8" />

      <circle cx="350" cy="232" r="18" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.8" />
      <circle cx="350" cy="232" r="6" fill="#6232C9" />

      <!-- Top & bottom diamond nodes -->
      <rect x="229" y="57" width="22" height="22" rx="3" transform="rotate(45 240 68)" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.6" />
      <rect x="229" y="261" width="22" height="22" rx="3" transform="rotate(45 240 272)" fill="#FFFFFF" stroke="#6232C9" stroke-width="1.6" />

      <!-- Central intersection hub -->
      <circle cx="240" cy="170" r="28" fill="#FFFFFF" stroke="url(#featConGrad)" stroke-width="2.4" />
      <circle cx="240" cy="170" r="12" fill="url(#featConGrad)" />
      <circle cx="240" cy="170" r="4" fill="#FFFFFF" />
    </svg>

    <!-- 5. TASKS: CONCEPTUAL PROCEDURAL CHECKLIST & PROGRESSION RAIL -->
    <svg v-else-if="type === 'tasks'" viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featTaskGrad" x1="100" y1="68" x2="380" y2="272" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Outer blueprint frame -->
      <rect x="96" y="64" width="288" height="212" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <!-- Vertical progression rail -->
      <line x1="142" y1="108" x2="142" y2="232" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="4 4" />
      <line x1="142" y1="108" x2="142" y2="170" stroke="url(#featTaskGrad)" stroke-width="2.4" />

      <!-- Row 1: Completed milestone -->
      <rect x="172" y="90" width="186" height="36" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.3" />
      <circle cx="142" cy="108" r="11" fill="#0057D2" />
      <path d="M137.5 108 L140.8 111.2 L147 104.8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="190" y1="108" x2="316" y2="108" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" />

      <!-- Row 2: Active in-progress milestone -->
      <rect x="172" y="152" width="186" height="36" rx="4" fill="#F3F0FF" stroke="url(#featTaskGrad)" stroke-width="1.6" />
      <circle cx="142" cy="170" r="11" fill="#FFFFFF" stroke="url(#featTaskGrad)" stroke-width="2.4" />
      <circle cx="142" cy="170" r="4.5" fill="#6232C9" />
      <line x1="190" y1="165" x2="334" y2="165" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" />
      <line x1="190" y1="176" x2="278" y2="176" stroke="#7E3FD6" stroke-width="2" stroke-linecap="round" />

      <!-- Row 3: Upcoming queued milestone -->
      <rect x="172" y="214" width="186" height="36" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3" />
      <circle cx="142" cy="232" r="11" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8" />
      <line x1="190" y1="232" x2="296" y2="232" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" />
    </svg>

    <!-- 6. BILLING: CONCEPTUAL LEDGER GEOMETRY & BALANCE FLOW -->
    <svg v-else viewBox="0 0 480 340" fill="none" class="feat-svg">
      <defs>
        <linearGradient id="featBillGrad" x1="100" y1="80" x2="380" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0057D2" />
          <stop offset="100%" stop-color="#6232C9" />
        </linearGradient>
      </defs>
      <!-- Outer ledger frame -->
      <rect x="96" y="76" width="288" height="188" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
      <!-- Horizontal baseline guides -->
      <line x1="124" y1="124" x2="356" y2="124" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="124" y1="164" x2="356" y2="164" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="124" y1="204" x2="356" y2="204" stroke="#F1F5F9" stroke-width="1.2" />
      <line x1="124" y1="236" x2="356" y2="236" stroke="#1E293B" stroke-width="1.6" />

      <!-- Geometric ledger columns -->
      <rect x="142" y="186" width="32" height="50" rx="3" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4" />
      <rect x="194" y="156" width="32" height="80" rx="3" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5" />
      <rect x="246" y="132" width="32" height="104" rx="3" fill="#F3F0FF" stroke="#6232C9" stroke-width="1.5" />
      <rect x="298" y="106" width="32" height="130" rx="3" fill="url(#featBillGrad)" />

      <!-- Precision balance trajectory curve -->
      <path
        d="M158 172 L210 142 L262 118 L314 92"
        stroke="#1E293B"
        stroke-width="2"
        stroke-dasharray="4 4"
        stroke-linecap="round"
      />
      <circle cx="158" cy="172" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8" />
      <circle cx="210" cy="142" r="4.5" fill="#FFFFFF" stroke="#2563EB" stroke-width="2" />
      <circle cx="262" cy="118" r="4.5" fill="#FFFFFF" stroke="#6232C9" stroke-width="2" />
      <circle cx="314" cy="92" r="6" fill="#0057D2" stroke="#FFFFFF" stroke-width="2" />
    </svg>
  </div>
</template>

<style scoped>
.feat-stage {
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

.feat-stage-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}

.feat-svg {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: block;
}
</style>
