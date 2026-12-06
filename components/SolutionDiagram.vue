<script setup lang="ts">
const props = defineProps<{
  type: 'litigation' | 'administrative' | 'immigration' | 'real-estate' | 'corporate' | string
}>()

const { locale } = useI18n()
const isEn = computed(() => locale.value === 'en')
</script>

<template>
  <div class="sol-stage" aria-hidden="true">
    <div class="sol-stage-grid" />

    <!-- 1. LITIGATION: DOCKET & PROCEDURAL TIMELINE -->
    <div v-if="type === 'litigation'" class="sol-ui-window">
      <div class="sol-ui-bar">
        <span class="sol-ui-code">EXP-2026-0148</span>
        <span class="sol-ui-status is-blue">{{ isEn ? 'Active Litigation' : 'En trámite' }}</span>
      </div>
      <div class="sol-ui-body">
        <div class="sol-ui-heading">{{ isEn ? 'Civil Damages Claim — 2nd Chamber' : 'Demanda Civil en Reparación — 2da Sala' }}</div>
        <div class="sol-ui-sub">{{ isEn ? 'Courtroom 4B · Civil & Commercial Court' : 'Tribunal de Primera Instancia · Distrito Nacional' }}</div>

        <div class="sol-timeline">
          <div class="sol-tl-row is-done">
            <span class="sol-tl-dot" />
            <span class="sol-tl-label">{{ isEn ? 'Complaint served' : 'Emplazamiento notificado' }}</span>
            <span class="sol-tl-meta">04 Nov</span>
          </div>
          <div class="sol-tl-row is-active">
            <span class="sol-tl-dot" />
            <span class="sol-tl-label">{{ isEn ? 'Defense brief deadline' : 'Plazo escrito de defensa' }}</span>
            <span class="sol-tl-pill">{{ isEn ? 'In 3 days' : 'En 3 días' }}</span>
          </div>
          <div class="sol-tl-row">
            <span class="sol-tl-dot" />
            <span class="sol-tl-label">{{ isEn ? 'Merits hearing' : 'Audiencia de fondo' }}</span>
            <span class="sol-tl-meta">19 Dic</span>
          </div>
        </div>

        <div class="sol-ui-footer-strip">
          <span>{{ isEn ? 'Conflict check' : 'Control de conflictos' }}</span>
          <span class="sol-ok-text">{{ isEn ? 'Verified locally' : 'Verificado en local' }}</span>
        </div>
      </div>
    </div>

    <!-- 2. ADMINISTRATIVE & TAX: STATUTORY STAGES -->
    <div v-else-if="type === 'administrative'" class="sol-ui-window">
      <div class="sol-ui-bar">
        <span class="sol-ui-code">ADM-2026-0092</span>
        <span class="sol-ui-status is-indigo">{{ isEn ? 'Tax Appeal' : 'Recurso Tributario' }}</span>
      </div>
      <div class="sol-ui-body">
        <div class="sol-ui-heading">{{ isEn ? 'Administrative Reconsideration' : 'Recurso de Reconsideración Fiscal' }}</div>
        <div class="sol-ui-sub">{{ isEn ? 'Statutory term · Business days only' : 'Cómputo procesal · Solo días hábiles' }}</div>

        <div class="sol-steps">
          <div class="sol-step is-done">
            <span class="sol-step-num">01</span>
            <span class="sol-step-name">{{ isEn ? 'Assessment' : 'Resolución' }}</span>
          </div>
          <div class="sol-step-line" />
          <div class="sol-step is-active">
            <span class="sol-step-num">02</span>
            <span class="sol-step-name">{{ isEn ? 'Reconsideration' : 'Reconsideración' }}</span>
          </div>
          <div class="sol-step-line" />
          <div class="sol-step">
            <span class="sol-step-num">03</span>
            <span class="sol-step-name">{{ isEn ? 'Court Appeal' : 'Demanda TSA' }}</span>
          </div>
        </div>

        <div class="sol-doc-list">
          <div class="sol-doc-row">
            <span class="sol-doc-ext">PDF</span>
            <span class="sol-doc-name">{{ isEn ? 'Tax_Resolution_042.pdf' : 'Resolucion_Fiscal_042.pdf' }}</span>
            <span class="sol-tl-meta">2.4 MB</span>
          </div>
          <div class="sol-doc-row">
            <span class="sol-doc-ext">DOCX</span>
            <span class="sol-doc-name">{{ isEn ? 'Appeal_Brief_Final.docx' : 'Instancia_Recurso_Final.docx' }}</span>
            <span class="sol-tl-pill">{{ isEn ? '15 bus. days' : '15 días hábiles' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. IMMIGRATION: FAMILY CASE & CONSULAR CHECKLIST -->
    <div v-else-if="type === 'immigration'" class="sol-ui-window">
      <div class="sol-ui-bar">
        <span class="sol-ui-code">MIG-2026-0311</span>
        <span class="sol-ui-status is-blue">{{ isEn ? 'Family Petition' : 'Grupo Familiar · 3' }}</span>
      </div>
      <div class="sol-ui-body">
        <div class="sol-ui-heading">{{ isEn ? 'Residency & Consular Filing' : 'Expediente de Residencia y Cita Consular' }}</div>
        <div class="sol-ui-sub">{{ isEn ? 'Linked family applicants · 100% local custody' : 'Solicitantes vinculados · Custodia 100% local' }}</div>

        <div class="sol-kv-grid">
          <div class="sol-kv-box">
            <span class="sol-kv-label">{{ isEn ? 'Consular interview' : 'Cita consular' }}</span>
            <strong class="sol-kv-val">{{ isEn ? 'In 14 days' : 'En 14 días' }}</strong>
          </div>
          <div class="sol-kv-box">
            <span class="sol-kv-label">{{ isEn ? 'Passports valid' : 'Pasaportes vigentes' }}</span>
            <strong class="sol-kv-val">3 / 3</strong>
          </div>
        </div>

        <div class="sol-doc-list">
          <div class="sol-doc-row">
            <span class="sol-check-dot is-done" />
            <span class="sol-doc-name">{{ isEn ? 'Apostilled civil certificates' : 'Actas civiles apostilladas' }}</span>
            <span class="sol-tl-meta">{{ isEn ? 'Complete' : 'Listo' }}</span>
          </div>
          <div class="sol-doc-row">
            <span class="sol-check-dot is-done" />
            <span class="sol-doc-name">{{ isEn ? 'Financial sponsorship forms' : 'Declaración jurada de solvencia' }}</span>
            <span class="sol-tl-meta">{{ isEn ? 'Complete' : 'Listo' }}</span>
          </div>
          <div class="sol-doc-row">
            <span class="sol-check-dot is-pending" />
            <span class="sol-doc-name">{{ isEn ? 'Medical examination packet' : 'Examen médico consular' }}</span>
            <span class="sol-tl-pill">{{ isEn ? 'Pending' : 'Pendiente' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. REAL ESTATE: LEASE & PORTFOLIO LEDGER -->
    <div v-else-if="type === 'real-estate'" class="sol-ui-window">
      <div class="sol-ui-bar">
        <span class="sol-ui-code">INM-2026-0054</span>
        <span class="sol-ui-status is-indigo">{{ isEn ? 'Active Lease' : 'Contrato Vigente' }}</span>
      </div>
      <div class="sol-ui-body">
        <div class="sol-ui-heading">{{ isEn ? 'Commercial Suite 8B — Piantini' : 'Local Comercial 8B — Piantini' }}</div>
        <div class="sol-ui-sub">{{ isEn ? 'Title, lease renewals, and security deposit' : 'Título, renovaciones y control de depósito' }}</div>

        <div class="sol-kv-grid is-three">
          <div class="sol-kv-box">
            <span class="sol-kv-label">{{ isEn ? 'Deposit' : 'Depósito' }}</span>
            <strong class="sol-kv-val">2 {{ isEn ? 'mos' : 'meses' }}</strong>
          </div>
          <div class="sol-kv-box">
            <span class="sol-kv-label">{{ isEn ? 'Renewal' : 'Renovación' }}</span>
            <strong class="sol-kv-val">45 {{ isEn ? 'days' : 'días' }}</strong>
          </div>
          <div class="sol-kv-box">
            <span class="sol-kv-label">{{ isEn ? 'Balance' : 'Estado' }}</span>
            <strong class="sol-kv-val is-accent">{{ isEn ? 'Current' : 'Al día' }}</strong>
          </div>
        </div>

        <div class="sol-doc-list">
          <div class="sol-doc-row">
            <span class="sol-doc-ext">PDF</span>
            <span class="sol-doc-name">{{ isEn ? 'Signed_Lease_Agreement.pdf' : 'Contrato_Alquiler_Notariado.pdf' }}</span>
            <span class="sol-tl-meta">1.8 MB</span>
          </div>
          <div class="sol-doc-row">
            <span class="sol-doc-ext">PDF</span>
            <span class="sol-doc-name">{{ isEn ? 'Property_Title_Deed.pdf' : 'Certificado_Titulo_Deslinde.pdf' }}</span>
            <span class="sol-tl-meta">3.1 MB</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. CORPORATE: ENTITY GRAPH & GOVERNANCE -->
    <div v-else class="sol-ui-window">
      <div class="sol-ui-bar">
        <span class="sol-ui-code">CORP-2026-0204</span>
        <span class="sol-ui-status is-blue">{{ isEn ? 'Entity Graph' : 'Mapa Societario' }}</span>
      </div>
      <div class="sol-ui-body">
        <div class="sol-ui-heading">{{ isEn ? 'Caribe Holdings, S.R.L.' : 'Inversiones del Caribe, S.R.L.' }}</div>
        <div class="sol-ui-sub">{{ isEn ? 'Shareholders, managers, and conflict mapping' : 'Socios, gerentes y mapa de conflictos' }}</div>

        <div class="sol-graph">
          <svg viewBox="0 0 420 132" fill="none" class="sol-graph-svg">
            <line x1="210" y1="36" x2="86" y2="96" stroke="#CBD5E1" stroke-width="1.5" />
            <line x1="210" y1="36" x2="210" y2="96" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="210" y1="36" x2="334" y2="96" stroke="#CBD5E1" stroke-width="1.5" />

            <rect x="128" y="8" width="164" height="34" rx="4" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2" />
            <text x="210" y="29" text-anchor="middle" fill="#1E3A8A" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">
              {{ isEn ? 'Holding Entity' : 'Sociedad Matriz' }}
            </text>

            <rect x="24" y="86" width="124" height="34" rx="4" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.2" />
            <text x="86" y="107" text-anchor="middle" fill="#374151" font-size="10.5" font-weight="500" font-family="Plus Jakarta Sans, sans-serif">
              {{ isEn ? 'Managing Partner' : 'Gerente General' }}
            </text>

            <rect x="156" y="86" width="108" height="34" rx="4" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.2" />
            <text x="210" y="107" text-anchor="middle" fill="#374151" font-size="10.5" font-weight="500" font-family="Plus Jakarta Sans, sans-serif">
              {{ isEn ? 'Board Minutes' : 'Actas Asamblea' }}
            </text>

            <rect x="272" y="86" width="124" height="34" rx="4" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.2" />
            <text x="334" y="107" text-anchor="middle" fill="#374151" font-size="10.5" font-weight="500" font-family="Plus Jakarta Sans, sans-serif">
              {{ isEn ? 'Subsidiary LLC' : 'Filial Operativa' }}
            </text>
          </svg>
        </div>

        <div class="sol-ui-footer-strip">
          <span>{{ isEn ? 'Mercantile registry' : 'Registro Mercantil' }}</span>
          <span class="sol-ok-text">{{ isEn ? 'Renewed · 2026' : 'Vigente · 2026' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sol-stage {
  position: relative;
  width: 100%;
  padding: clamp(22px, 3vw, 34px);
  background: #F3F5F8;
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
}

.sol-stage-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
}

.sol-ui-window {
  position: relative;
  z-index: 1;
  background: #FFFFFF;
  border: 1px solid #D8DEE6;
  border-radius: 6px;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

.sol-ui-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #F8FAFC;
  border-bottom: 1px solid #E5E7EB;
}

.sol-ui-code {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: #475569;
  letter-spacing: 0.03em;
}

.sol-ui-status {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sol-ui-status.is-blue {
  background: #EFF6FF;
  color: #0057D2;
  border: 1px solid rgba(0, 87, 210, 0.18);
}

.sol-ui-status.is-indigo {
  background: #F3F0FF;
  color: #5B21B6;
  border: 1px solid rgba(91, 33, 182, 0.18);
}

.sol-ui-body {
  padding: 20px 18px 18px;
}

.sol-ui-heading {
  font-size: 15.5px;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.015em;
  line-height: 1.3;
}

.sol-ui-sub {
  font-size: 12.5px;
  color: #6B7280;
  margin-top: 3px;
  margin-bottom: 18px;
}

/* Timeline */
.sol-timeline {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.sol-tl-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border: 1px solid #E5E7EB;
  border-radius: 5px;
  background: #FFFFFF;
}

.sol-tl-row.is-active {
  background: #F0F6FF;
  border-color: rgba(0, 102, 204, 0.35);
}

.sol-tl-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #CBD5E1;
  flex-shrink: 0;
}

.sol-tl-row.is-done .sol-tl-dot {
  background: #0F172A;
}

.sol-tl-row.is-active .sol-tl-dot {
  background: #0066CC;
}

.sol-tl-label {
  font-size: 13px;
  font-weight: 500;
  color: #1F2937;
  flex: 1;
}

.sol-tl-row.is-active .sol-tl-label {
  font-weight: 600;
  color: #111827;
}

.sol-tl-meta {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: #6B7280;
}

.sol-tl-pill {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: #0057D2;
  background: #DBEAFE;
  padding: 2px 7px;
  border-radius: 4px;
}

/* Steps */
.sol-steps {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
}

.sol-step {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #E5E7EB;
  border-radius: 5px;
  background: #FAFAFA;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sol-step.is-done {
  background: #FFFFFF;
  border-color: #CBD5E1;
}

.sol-step.is-active {
  background: #F0F6FF;
  border-color: #0066CC;
}

.sol-step-num {
  font-family: var(--font-mono);
  font-size: 10px;
  color: #6B7280;
}

.sol-step.is-active .sol-step-num {
  color: #0066CC;
  font-weight: 600;
}

.sol-step-name {
  font-size: 11.5px;
  font-weight: 600;
  color: #111827;
}

.sol-step-line {
  width: 12px;
  height: 1px;
  background: #CBD5E1;
  flex-shrink: 0;
}

/* KV Grid */
.sol-kv-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}

.sol-kv-grid.is-three {
  grid-template-columns: repeat(3, 1fr);
}

.sol-kv-box {
  padding: 10px 12px;
  background: #F8FAFC;
  border: 1px solid #E5E7EB;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sol-kv-label {
  font-size: 11px;
  color: #6B7280;
}

.sol-kv-val {
  font-size: 13.5px;
  font-weight: 700;
  color: #111827;
}

.sol-kv-val.is-accent {
  color: #0066CC;
}

/* Doc list */
.sol-doc-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sol-doc-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 11px;
  border: 1px solid #E5E7EB;
  border-radius: 5px;
  background: #FFFFFF;
}

.sol-doc-ext {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 3px;
  background: #F1F5F9;
  color: #334155;
  flex-shrink: 0;
}

.sol-doc-name {
  font-size: 12.5px;
  font-weight: 500;
  color: #1F2937;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sol-check-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.sol-check-dot.is-done {
  background: #0066CC;
}

.sol-check-dot.is-pending {
  background: #CBD5E1;
}

/* Graph */
.sol-graph {
  margin-bottom: 14px;
  padding: 8px;
  background: #F8FAFC;
  border: 1px solid #E5E7EB;
  border-radius: 5px;
}

.sol-graph-svg {
  width: 100%;
  height: auto;
  display: block;
}

/* Footer strip */
.sol-ui-footer-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #E5E7EB;
  font-size: 12px;
  color: #6B7280;
}

.sol-ok-text {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: #0057D2;
}
</style>
