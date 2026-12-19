'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { COMPANY_CONFIG } from '@/config/company'
import { FIRM_EXPERIENCE } from '@/config/services'
import { TickIcon } from './ServicesShared'
import tokens from './tokens.module.css'

type DisciplineKey = 'mechanical' | 'electrical' | 'plumbing'
type PropertyChoice = 'commercial' | 'industrial' | 'general'

interface DisciplineMeta {
  key: DisciplineKey
  code: 'M' | 'E' | 'P'
  title: string
  subtitle: string
  teamBadge: string
  accent: string
  tintBg: string
  badgeBg: string
}

interface AssociateTierContent {
  leadRole: string
  scopeSummary: string
}

interface PlumbingPerson {
  initials: string
  name: string
  role: string
  specialty: string
  tier: PropertyChoice
}

const DISCIPLINES: DisciplineMeta[] = [
  {
    key: 'mechanical',
    code: 'M',
    title: 'Mechanical (HVAC)',
    subtitle: 'Chillers, VRF zoning & ventilation design',
    teamBadge: 'Expert Associates',
    accent: '#2F7FD1',
    tintBg: 'rgba(47, 127, 209, 0.08)',
    badgeBg: 'rgba(47, 127, 209, 0.14)',
  },
  {
    key: 'electrical',
    code: 'E',
    title: 'Electrical Main Board',
    subtitle: 'HT/LT switchboard, DG backup & ELV circuits',
    teamBadge: 'Expert Associates',
    accent: '#E8A317',
    tintBg: 'rgba(232, 163, 23, 0.1)',
    badgeBg: 'rgba(232, 163, 23, 0.18)',
  },
  {
    key: 'plumbing',
    code: 'P',
    title: 'Plumbing & Sanitation',
    subtitle: 'Water supply, drainage, STP & rainwater lines',
    teamBadge: 'In-House Core Team',
    accent: '#159A7A',
    tintBg: 'rgba(21, 154, 122, 0.08)',
    badgeBg: 'rgba(21, 154, 122, 0.15)',
  },
]

const DISCIPLINE_SHORT_LABEL: Record<DisciplineKey, string> = {
  mechanical: 'Mechanical',
  electrical: 'Electrical',
  plumbing: 'Plumbing',
}

const SERVICE_TOGGLES: { key: DisciplineKey; label: string; shortTag: string; accent: string }[] = [
  { key: 'mechanical', label: 'Mechanical (M)', shortTag: 'HVAC Ducting & Ventilation', accent: '#2F7FD1' },
  { key: 'electrical', label: 'Electrical (E)', shortTag: 'Switchboards, Power & ELV', accent: '#E8A317' },
  { key: 'plumbing', label: 'Plumbing (P)', shortTag: 'Pipes, Valves & Core Team', accent: '#159A7A' },
]

const PROPERTY_OPTIONS: { key: PropertyChoice; label: string; hint: string; breakerCode: string }[] = [
  { key: 'commercial', label: 'Commercial', hint: 'Offices, retail, hospitality & towers', breakerCode: 'MCB-C1' },
  { key: 'industrial', label: 'Industrial', hint: 'Factories, utilities & process plants', breakerCode: 'MCB-I2' },
  { key: 'general', label: 'General', hint: 'Bungalows, residential & mixed developments', breakerCode: 'MCB-G3' },
]

const ASSOCIATE_SPECIALISTS: Record<
  'mechanical' | 'electrical',
  Record<PropertyChoice, AssociateTierContent>
> = {
  mechanical: {
    commercial: {
      leadRole: 'Commercial Expert Associate',
      scopeSummary: 'Chiller plants, VRF zoning, AHU ducting & basement smoke ventilation.',
    },
    industrial: {
      leadRole: 'Industrial Expert Associate',
      scopeSummary: 'Process cooling, high-volume shop-floor exhaust & air balancing.',
    },
    general: {
      leadRole: 'General Expert Associate',
      scopeSummary: 'Villa comfort air-conditioning, fresh-air recovery & toilet exhaust.',
    },
  },
  electrical: {
    commercial: {
      leadRole: 'Commercial Expert Associate',
      scopeSummary: 'HT/LT panels, busbars, DG synchronization, smart lighting & ELV.',
    },
    industrial: {
      leadRole: 'Industrial Expert Associate',
      scopeSummary: 'Substations, transformers, heavy motor feeders & earthing networks.',
    },
    general: {
      leadRole: 'General Expert Associate',
      scopeSummary: 'Distribution boards, architectural lighting, CCTV & security systems.',
    },
  },
}

const PLUMBING_TEAM: PlumbingPerson[] = [
  {
    initials: 'KL',
    name: 'Mr. Ketul Lathia',
    role: 'Founder & Principal Consultant',
    specialty: 'Commercial Plumbing & High-Rise PHE Lead',
    tier: 'commercial',
  },
  {
    initials: 'PD',
    name: 'Mr. Piyush Diwan',
    role: 'Project Manager',
    specialty: 'Commercial Water Supply & STP Systems',
    tier: 'commercial',
  },
  {
    initials: 'VP',
    name: 'Mr. Vraj Patel',
    role: 'Project Co-ordinator',
    specialty: 'Industrial Process Piping & Utility Coordination',
    tier: 'industrial',
  },
  {
    initials: 'DD',
    name: 'Mr. Darshit Darji',
    role: 'Junior Engineer',
    specialty: 'Industrial Drainage, Hydrant & RWH Detailing',
    tier: 'industrial',
  },
  {
    initials: 'BL',
    name: 'Mrs. Binjal Lathia',
    role: 'Operations & Compliance',
    specialty: 'General Residential & Bungalow Coordination',
    tier: 'general',
  },
]

const TRUST_PILLARS = [
  {
    code: '01',
    tag: 'Why Trimity',
    accent: '#05699F',
    title: 'Single-Point Cross-Discipline Coordination',
    body: 'Whether you choose one discipline, any dual combination like Mechanical + Plumbing, or all three together, Trimity manages master coordination—aligning ducts, switchboard risers, and piping so nothing clashes on site.',
  },
  {
    code: '02',
    tag: 'Why Trust Us',
    accent: '#159A7A',
    title: 'Proven In-House Engineering Mastery',
    body: `Backed by ${COMPANY_CONFIG.projectsCountDisplay} delivered projects across India and Africa and ${FIRM_EXPERIENCE.experienceBadge.toLowerCase()}, every drawing set is checked against NBC codes, site constructability, and maintenance access.`,
  },
  {
    code: '03',
    tag: 'Why Associates',
    accent: '#2F7FD1',
    title: 'Deep Specialist Precision Without Friction',
    body: 'We execute directly from our in-house Plumbing & Coordination core and partner with vetted Commercial, Industrial, and General Expert Associates for specialized Mechanical and Electrical specifications—delivering complex projects effortlessly.',
  },
]

function DisciplineIcon({ kind, color }: { kind: DisciplineKey; color: string }) {
  if (kind === 'mechanical') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="2" stroke={color} strokeWidth="1.8" />
        <path d="M8 6v12M16 6v12M10 12h4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  if (kind === 'electrical') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 17V9a4 4 0 0 1 4-4h6M19 7v8a4 4 0 0 1-4 4H9"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="5" r="2" fill={color} />
    </svg>
  )
}

function CornerScrews({ dark = false }: { dark?: boolean }) {
  const fill = dark ? '#64748B' : '#94A3B8'
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full border border-black/15"
        style={{ backgroundColor: fill }}
      />
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full border border-black/15"
        style={{ backgroundColor: fill }}
      />
    </>
  )
}

export function ServiceScopeTree() {
  const [selectedDisciplines, setSelectedDisciplines] = useState<DisciplineKey[]>(['mechanical'])
  const [selectedProperty, setSelectedProperty] = useState<PropertyChoice>('commercial')

  const isDisciplineActive = (key: DisciplineKey) => selectedDisciplines.includes(key)
  const isAllThreeSelected = selectedDisciplines.length === 3
  const isTierActive = (discipline: DisciplineKey, property: PropertyChoice) =>
    isDisciplineActive(discipline) && selectedProperty === property

  const toggleDiscipline = (key: DisciplineKey) => {
    setSelectedDisciplines((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev
        return prev.filter((item) => item !== key)
      }
      const next = [...prev, key]
      const order: DisciplineKey[] = ['mechanical', 'electrical', 'plumbing']
      return order.filter((k) => next.includes(k))
    })
  }

  const selectAllThree = () => {
    setSelectedDisciplines(['mechanical', 'electrical', 'plumbing'])
  }

  const activeScopeSummary = selectedDisciplines.map((k) => DISCIPLINE_SHORT_LABEL[k]).join(' + ')
  const activePropertyLabel =
    PROPERTY_OPTIONS.find((opt) => opt.key === selectedProperty)?.label ?? 'Commercial'

  const tierPeople: Record<PropertyChoice, PlumbingPerson[]> = {
    commercial: PLUMBING_TEAM.filter((p) => p.tier === 'commercial'),
    industrial: PLUMBING_TEAM.filter((p) => p.tier === 'industrial'),
    general: PLUMBING_TEAM.filter((p) => p.tier === 'general'),
  }

  const mechActive = isDisciplineActive('mechanical')
  const elecActive = isDisciplineActive('electrical')
  const plumbActive = isDisciplineActive('plumbing')

  return (
    <section
      aria-labelledby="scope-flowchart-heading"
      className="relative z-10 border-t border-[var(--svc-border)] bg-[var(--svc-paper-alt)] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--svc-brand-blue)] mb-2">
            Interactive Engineering Flowchart
          </p>
          <h2
            id="scope-flowchart-heading"
            className={`${tokens.svcDisplay} text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] font-bold tracking-tight text-[var(--svc-brand-navy)]`}
          >
            Build Your MEP Combination &amp; Team
          </h2>
        </div>

        {/* Two-Step Multi-Select Control Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[var(--svc-surface)] border border-[var(--svc-border)] rounded-2xl p-5 sm:p-6 shadow-sm mb-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--svc-ink-muted)]">
                01 · What services do you want? (Pick 1, 2, or all 3)
              </span>
              <span className="text-[11px] font-medium text-[var(--svc-brand-blue)]">
                Multi-select active
              </span>
            </div>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              role="group"
              aria-label="Toggle service disciplines"
            >
              {SERVICE_TOGGLES.map((opt) => {
                const active = isDisciplineActive(opt.key)
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDiscipline(opt.key)}
                    className={`relative text-left px-4 py-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--svc-brand-navy)] border-[var(--svc-brand-navy)] text-white shadow-sm'
                        : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-blue)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-sm font-bold tracking-tight">{opt.label}</span>
                      <span
                        className="inline-flex items-center justify-center w-5 h-5 rounded-md border text-white shrink-0"
                        style={{
                          backgroundColor: active ? opt.accent : 'transparent',
                          borderColor: active ? opt.accent : '#CBD5E1',
                        }}
                        aria-hidden="true"
                      >
                        {active && <TickIcon color="#FFFFFF" size={12} />}
                      </span>
                    </div>
                    <span
                      className={`block text-xs mt-0.5 ${
                        active ? 'text-slate-300' : 'text-[var(--svc-ink-muted)]'
                      }`}
                    >
                      {opt.shortTag}
                    </span>
                  </button>
                )
              })}

              {/* Quick "All 3 Combined" button */}
              <button
                type="button"
                aria-pressed={isAllThreeSelected}
                onClick={selectAllThree}
                className={`relative text-left px-4 py-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                  isAllThreeSelected
                    ? 'bg-[var(--svc-brand-blue)] border-[var(--svc-brand-blue)] text-white shadow-sm'
                    : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-blue)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="block text-sm font-bold tracking-tight">All 3 Combined (MEP)</span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      isAllThreeSelected ? 'bg-white' : 'bg-[var(--svc-brand-blue)]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className={`block text-xs mt-0.5 ${
                    isAllThreeSelected ? 'text-sky-100' : 'text-[var(--svc-ink-muted)]'
                  }`}
                >
                  Full M + E + P Coordination
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[var(--svc-border)] lg:pl-6">
            <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[var(--svc-ink-muted)] mb-3">
              02 · Property category
            </span>
            <div className="grid grid-cols-1 gap-2.5" role="group" aria-label="Select property category">
              {PROPERTY_OPTIONS.map((prop) => {
                const active = selectedProperty === prop.key
                return (
                  <button
                    key={prop.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedProperty(prop.key)}
                    className={`flex items-center justify-between gap-3 text-left px-4 py-2.5 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--svc-brand-blue)] border-[var(--svc-brand-blue)] text-white shadow-sm'
                        : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-blue)]'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold">{prop.label}</span>
                      <span
                        className={`block text-xs ${
                          active ? 'text-sky-100' : 'text-[var(--svc-ink-muted)]'
                        }`}
                      >
                        {prop.hint}
                      </span>
                    </div>
                    {active && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-white shrink-0">
                        <TickIcon color="#FFFFFF" size={14} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Visual MEP Blueprint Flowchart Canvas */}
        <div className="rounded-2xl border border-[var(--svc-border)] bg-[var(--svc-paper)] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] p-4 sm:p-7 shadow-sm">
          {/* Active Combination Pill */}
          <div aria-live="polite" className="flex justify-center mb-5">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[var(--svc-brand-navy)] text-white px-4 py-1.5 text-xs font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Active Scope:</span>
              <strong className="font-semibold">
                {activeScopeSummary} → {activePropertyLabel}
              </strong>
            </div>
          </div>

          {/* Root Trimity Coordinator Box */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl bg-[var(--svc-surface)] border-2 border-[var(--svc-brand-navy)] px-6 py-4 text-center shadow-md">
              <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--svc-brand-blue)]">
                Master Coordination
              </span>
              <p className={`${tokens.svcDisplay} text-2xl font-bold text-[var(--svc-brand-navy)] mt-0.5`}>
                Trimity Consultants
              </p>
              <p className="text-xs text-[var(--svc-ink-muted)] mt-1">
                One coordinated engineering blueprint across your chosen combination
              </p>
              {/* Bottom multi-service header ports */}
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center justify-center gap-3 absolute left-1/2 -bottom-2.5 -translate-x-1/2 bg-white px-2.5 py-0.5 rounded-full border border-[var(--svc-brand-navy)] shadow-sm"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: mechActive ? '#2F7FD1' : '#CBD5E1' }}
                />
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: elecActive ? '#E8A317' : '#CBD5E1' }}
                />
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: plumbActive ? '#159A7A' : '#CBD5E1' }}
                />
              </div>
            </div>
          </div>

          {/* Discipline-Specific Engineering Connectors (Desktop SVG) */}
          <div className="hidden lg:block h-24 w-full" aria-hidden="true">
            <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              {/* 1. MECHANICAL CONNECTOR: Rectangular HVAC Air Duct + Flange Rings + Airflow Chevrons */}
              <g opacity={mechActive ? 1 : 0.42}>
                {/* Outer duct casing */}
                <path
                  d="M 565 4 L 565 28 L 190 28 L 190 96"
                  fill="none"
                  stroke={mechActive ? '#2F7FD1' : '#94A3B8'}
                  strokeWidth="14"
                  strokeLinejoin="miter"
                  strokeOpacity={mechActive ? 0.18 : 0.14}
                />
                {/* Top & bottom duct sheet-metal rails */}
                <path
                  d="M 565 4 L 565 28 L 190 28 L 190 96"
                  fill="none"
                  stroke={mechActive ? '#2F7FD1' : '#94A3B8'}
                  strokeWidth="2.5"
                  strokeDasharray={mechActive ? undefined : '5 5'}
                />
                {/* Duct flange brackets along horizontal & vertical run */}
                <rect x="355" y="18" width="8" height="20" rx="1" fill="#FFFFFF" stroke={mechActive ? '#2F7FD1' : '#94A3B8'} strokeWidth="2" />
                <rect x="465" y="18" width="8" height="20" rx="1" fill="#FFFFFF" stroke={mechActive ? '#2F7FD1' : '#94A3B8'} strokeWidth="2" />
                <rect x="180" y="54" width="20" height="8" rx="1" fill="#FFFFFF" stroke={mechActive ? '#2F7FD1' : '#94A3B8'} strokeWidth="2" />
                {/* Airflow direction vane */}
                <path
                  d="M 275 23 L 267 28 L 275 33 M 185 74 L 190 81 L 195 74"
                  fill="none"
                  stroke={mechActive ? '#2F7FD1' : '#94A3B8'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Duct collar plugging into Mechanical box */}
                <rect x="166" y="90" width="48" height="10" rx="2" fill={mechActive ? '#2F7FD1' : '#CBD5E1'} />
              </g>

              {/* 2. ELECTRICAL CONNECTOR: Armored Conduit / Busbar + Gland Collar + Switchboard Lugs */}
              <g opacity={elecActive ? 1 : 0.42}>
                <line
                  x1="600"
                  y1="4"
                  x2="600"
                  y2="96"
                  stroke={elecActive ? '#E8A317' : '#94A3B8'}
                  strokeWidth="10"
                  strokeOpacity={elecActive ? 0.22 : 0.14}
                />
                <line
                  x1="600"
                  y1="4"
                  x2="600"
                  y2="96"
                  stroke={elecActive ? '#D97706' : '#94A3B8'}
                  strokeWidth="2.75"
                  strokeDasharray={elecActive ? undefined : '4 4'}
                />
                {/* Ribbed cable gland / transformer junction */}
                <rect x="588" y="34" width="24" height="16" rx="3" fill="#1E293B" stroke={elecActive ? '#E8A317' : '#94A3B8'} strokeWidth="2" />
                <line x1="592" y1="39" x2="608" y2="39" stroke={elecActive ? '#FBBF24' : '#94A3B8'} strokeWidth="1.5" />
                <line x1="592" y1="45" x2="608" y2="45" stroke={elecActive ? '#FBBF24' : '#94A3B8'} strokeWidth="1.5" />
                {/* 3-phase R-Y-B style busbar terminal block entering main switchboard */}
                <rect x="576" y="88" width="48" height="12" rx="2" fill="#0F172A" stroke={elecActive ? '#E8A317' : '#94A3B8'} strokeWidth="1.8" />
                <circle cx="587" cy="94" r="2.5" fill={elecActive ? '#EF4444' : '#94A3B8'} />
                <circle cx="600" cy="94" r="2.5" fill={elecActive ? '#FACC15' : '#94A3B8'} />
                <circle cx="613" cy="94" r="2.5" fill={elecActive ? '#38BDF8' : '#94A3B8'} />
              </g>

              {/* 3. PLUMBING CONNECTOR: Rounded Supply Pipe + Couplings + Gate Valve Wheel */}
              <g opacity={plumbActive ? 1 : 0.42}>
                {/* Pipe wall & core */}
                <path
                  d="M 635 4 L 635 34 Q 635 48 649 48 L 996 48 Q 1010 48 1010 62 L 1010 96"
                  fill="none"
                  stroke={plumbActive ? '#159A7A' : '#94A3B8'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeOpacity={plumbActive ? 0.2 : 0.14}
                />
                <path
                  d="M 635 4 L 635 34 Q 635 48 649 48 L 996 48 Q 1010 48 1010 62 L 1010 96"
                  fill="none"
                  stroke={plumbActive ? '#159A7A' : '#94A3B8'}
                  strokeWidth="3.2"
                  strokeDasharray={plumbActive ? undefined : '6 5'}
                  strokeLinecap="round"
                />
                {/* Pipe sleeve couplings */}
                <rect x="742" y="40" width="12" height="16" rx="3" fill="#FFFFFF" stroke={plumbActive ? '#159A7A' : '#94A3B8'} strokeWidth="2" />
                <rect x="912" y="40" width="12" height="16" rx="3" fill="#FFFFFF" stroke={plumbActive ? '#159A7A' : '#94A3B8'} strokeWidth="2" />
                {/* Gate Valve Handle Assembly */}
                <line x1="832" y1="30" x2="832" y2="48" stroke={plumbActive ? '#0F766E' : '#94A3B8'} strokeWidth="2.5" />
                <ellipse cx="832" cy="27" rx="14" ry="4.5" fill={plumbActive ? '#D93A36' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.2" />
                {/* Water drop indicator & Pipe flange into Plumbing box */}
                <circle cx="1010" cy="75" r="3" fill={plumbActive ? '#159A7A' : '#94A3B8'} />
                <rect x="986" y="90" width="48" height="10" rx="3" fill={plumbActive ? '#159A7A' : '#CBD5E1'} />
              </g>
            </svg>
          </div>

          {/* Mobile Vertical Conduit Strip */}
          <div className="lg:hidden flex justify-center gap-6 py-3" aria-hidden="true">
            <div className="flex flex-col items-center">
              <div className="w-1.5 h-4 rounded-sm" style={{ backgroundColor: mechActive ? '#2F7FD1' : '#CBD5E1' }} />
              <span className="text-[10px] font-bold text-[#2F7FD1] mt-0.5">M</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-1.5 h-4 rounded-sm" style={{ backgroundColor: elecActive ? '#E8A317' : '#CBD5E1' }} />
              <span className="text-[10px] font-bold text-[#D97706] mt-0.5">E</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-1.5 h-4 rounded-sm" style={{ backgroundColor: plumbActive ? '#159A7A' : '#CBD5E1' }} />
              <span className="text-[10px] font-bold text-[#159A7A] mt-0.5">P</span>
            </div>
          </div>

          {/* 3 Themed Engineering Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {DISCIPLINES.map((disc) => {
              const branchActive = isDisciplineActive(disc.key)
              const isElectrical = disc.key === 'electrical'
              const isPlumbing = disc.key === 'plumbing'
              const isMechanical = disc.key === 'mechanical'

              return (
                <div
                  key={disc.key}
                  data-discipline-branch={disc.key}
                  data-branch-active={branchActive ? 'true' : 'false'}
                  className={`relative rounded-2xl border overflow-hidden transition-all duration-200 ${
                    isElectrical
                      ? branchActive
                        ? 'bg-[#111827] text-white shadow-xl'
                        : 'bg-[#1E293B] text-slate-300 opacity-60 border-slate-700'
                      : branchActive
                        ? 'bg-[var(--svc-surface)] shadow-lg'
                        : 'bg-[var(--svc-surface)] opacity-55 border-[var(--svc-border)]'
                  }`}
                  style={{
                    borderColor: branchActive ? disc.accent : undefined,
                  }}
                >
                  {/* Switchboard corner screws for Electrical */}
                  {isElectrical && <CornerScrews dark />}

                  {/* Top Accent Strip */}
                  <div
                    className="h-2 w-full"
                    style={{
                      backgroundColor: branchActive ? disc.accent : isElectrical ? '#475569' : '#CBD5E1',
                    }}
                  />

                  {/* Column Header (Clickable toggle) */}
                  <button
                    type="button"
                    aria-pressed={branchActive}
                    onClick={() => toggleDiscipline(disc.key)}
                    className={`w-full text-left px-5 py-4 border-b flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] ${
                      isElectrical
                        ? 'border-slate-700/80'
                        : 'border-[var(--svc-border)]'
                    }`}
                    style={{
                      backgroundColor: branchActive
                        ? isElectrical
                          ? 'rgba(232, 163, 23, 0.14)'
                          : disc.tintBg
                        : 'transparent',
                    }}
                  >
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: isElectrical ? 'rgba(232, 163, 23, 0.2)' : disc.badgeBg,
                      }}
                    >
                      <DisciplineIcon kind={disc.key} color={disc.accent} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-bold tracking-[0.12em] uppercase"
                          style={{ color: isElectrical ? '#FBBF24' : disc.accent }}
                        >
                          {isElectrical ? 'Main Distribution Panel' : disc.teamBadge}
                        </span>
                        {/* Switchboard LED / Status lamp */}
                        <span
                          className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase"
                          style={{
                            color: branchActive
                              ? isElectrical
                                ? '#4ADE80'
                                : disc.accent
                              : '#94A3B8',
                          }}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{
                              backgroundColor: branchActive
                                ? isElectrical
                                  ? '#22C55E'
                                  : disc.accent
                                : '#64748B',
                              boxShadow:
                                branchActive && isElectrical ? '0 0 8px #22C55E' : undefined,
                            }}
                            aria-hidden="true"
                          />
                          {isElectrical ? (branchActive ? 'ON' : 'OFF') : ''}
                        </span>
                      </div>
                      <h3
                        className={`${tokens.svcDisplay} text-xl font-bold mt-0.5 ${
                          isElectrical ? 'text-white' : 'text-[var(--svc-ink)]'
                        }`}
                      >
                        {disc.title}
                      </h3>
                      <p
                        className={`text-xs mt-0.5 ${
                          isElectrical ? 'text-slate-300' : 'text-[var(--svc-ink-muted)]'
                        }`}
                      >
                        {disc.subtitle}
                      </p>
                    </div>
                  </button>

                  {/* Interior Routing / Switchboard Breakers */}
                  <div className="p-4 sm:p-5">
                    {isElectrical ? (
                      /* ELECTRICAL SWITCHBOARD MCB LAYOUT */
                      <div className="space-y-3">
                        {/* Copper busbar header bar inside Electrical DB */}
                        <div
                          aria-hidden="true"
                          className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-[10px] font-mono tracking-wider text-slate-300"
                        >
                          <span>MAIN BUSBAR · 415V 3-PH</span>
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                          </span>
                        </div>

                        {PROPERTY_OPTIONS.map((prop) => {
                          const active = isTierActive('electrical', prop.key)
                          const info = ASSOCIATE_SPECIALISTS.electrical[prop.key]

                          return (
                            <div
                              key={prop.key}
                              data-tree-node={`electrical-${prop.key}`}
                              data-node-active={active ? 'true' : 'false'}
                              className={`rounded-xl border transition-all duration-200 ${
                                active
                                  ? 'bg-slate-800 border-amber-400 shadow-md'
                                  : 'bg-slate-900/70 opacity-60 border-slate-700'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  if (!isDisciplineActive('electrical')) {
                                    toggleDiscipline('electrical')
                                  }
                                  setSelectedProperty(prop.key)
                                }}
                                aria-pressed={active}
                                className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] rounded-t-xl"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-amber-300 border border-slate-700">
                                    {prop.breakerCode}
                                  </span>
                                  <span className="text-sm font-bold text-white">{prop.label}</span>
                                </div>
                                {/* MCB Toggle Switch Graphic */}
                                <span className="inline-flex items-center gap-2">
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{
                                      backgroundColor: active ? '#22C55E' : '#475569',
                                      boxShadow: active ? '0 0 6px #22C55E' : undefined,
                                    }}
                                    aria-hidden="true"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className={`inline-flex items-center w-9 h-5 rounded-full p-0.5 transition-colors ${
                                      active ? 'bg-amber-500 justify-end' : 'bg-slate-700 justify-start'
                                    }`}
                                  >
                                    <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                                  </span>
                                </span>
                              </button>

                              <div className="px-3.5 pb-3 pt-2 border-t border-slate-700/80 text-xs">
                                <p className="font-bold text-amber-300">{info.leadRole}</p>
                                <p className="text-slate-300 leading-relaxed mt-0.5">
                                  {info.scopeSummary}
                                </p>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      /* MECHANICAL DUCT RAIL / PLUMBING PIPE RAIL */
                      <div className="relative pl-6 space-y-3">
                        {/* Vertical Duct (rectangular) or Pipe (rounded) rail */}
                        <div
                          aria-hidden="true"
                          className={`absolute left-1.5 top-3 bottom-3 ${
                            isMechanical
                              ? 'w-2 border-x bg-slate-100'
                              : 'w-1.5 rounded-full'
                          }`}
                          style={{
                            borderColor: isMechanical
                              ? branchActive
                                ? '#2F7FD1'
                                : '#CBD5E1'
                              : undefined,
                            backgroundColor: isPlumbing
                              ? branchActive
                                ? 'rgba(21, 154, 122, 0.35)'
                                : '#E2E8F0'
                              : undefined,
                          }}
                        />

                        {PROPERTY_OPTIONS.map((prop) => {
                          const active = isTierActive(disc.key, prop.key)

                          return (
                            <div
                              key={prop.key}
                              data-tree-node={`${disc.key}-${prop.key}`}
                              data-node-active={active ? 'true' : 'false'}
                              className="relative"
                            >
                              {/* Branch Connector: Rectangular Damper Arm (Mechanical) or Pipe Tee + Valve Dot (Plumbing) */}
                              {isMechanical ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="absolute -left-[18px] top-4 w-4 h-2.5 border-y bg-white"
                                    style={{
                                      borderColor: active ? '#2F7FD1' : '#CBD5E1',
                                    }}
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="absolute -left-[20px] top-[15px] w-2 h-3 rounded-sm"
                                    style={{
                                      backgroundColor: active ? '#2F7FD1' : '#CBD5E1',
                                    }}
                                  />
                                </>
                              ) : (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="absolute -left-[18px] top-[19px] w-4 h-1 rounded-full"
                                    style={{
                                      backgroundColor: active ? '#159A7A' : '#CBD5E1',
                                    }}
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="absolute -left-[22px] top-[14px] w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                                    style={{
                                      backgroundColor: active ? '#159A7A' : '#CBD5E1',
                                    }}
                                  />
                                </>
                              )}

                              <div
                                className={`rounded-xl border transition-all duration-200 ${
                                  active
                                    ? 'bg-white shadow-sm'
                                    : 'bg-[var(--svc-paper)]/85 opacity-60 border-[var(--svc-border)]'
                                }`}
                                style={{
                                  borderColor: active ? disc.accent : undefined,
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!isDisciplineActive(disc.key)) {
                                      toggleDiscipline(disc.key)
                                    }
                                    setSelectedProperty(prop.key)
                                  }}
                                  aria-pressed={active}
                                  className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] rounded-t-xl"
                                  style={{
                                    backgroundColor: active ? disc.tintBg : 'transparent',
                                  }}
                                >
                                  <span className="text-sm font-bold text-[var(--svc-ink)]">
                                    {prop.label}
                                  </span>
                                  {active ? (
                                    <span
                                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full text-white"
                                      style={{ backgroundColor: disc.accent }}
                                    >
                                      <TickIcon color="#FFFFFF" size={11} />
                                      Selected
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-medium text-[var(--svc-ink-muted)]">
                                      Select
                                    </span>
                                  )}
                                </button>

                                <div className="px-3.5 pb-3 pt-2 border-t border-[var(--svc-border)]/70 text-xs">
                                  {!isPlumbing ? (
                                    (() => {
                                      const info = ASSOCIATE_SPECIALISTS.mechanical[prop.key]
                                      return (
                                        <div className="space-y-1">
                                          <p className="font-bold text-[var(--svc-brand-navy)]">
                                            {info.leadRole}
                                          </p>
                                          <p className="text-[var(--svc-ink-muted)] leading-relaxed">
                                            {info.scopeSummary}
                                          </p>
                                        </div>
                                      )
                                    })()
                                  ) : (
                                    <ul className="space-y-2">
                                      {tierPeople[prop.key].map((person) => (
                                        <li
                                          key={person.name}
                                          className="flex items-start gap-2.5 bg-[var(--svc-paper)] border border-[var(--svc-border)] rounded-lg px-2.5 py-2"
                                        >
                                          <span
                                            aria-hidden="true"
                                            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                                            style={{
                                              backgroundColor: active
                                                ? disc.accent
                                                : 'var(--svc-brand-navy)',
                                              color: '#FFFFFF',
                                            }}
                                          >
                                            {person.initials}
                                          </span>
                                          <div className="min-w-0">
                                            <span className="block font-bold text-[var(--svc-ink)] leading-snug">
                                              {person.name}
                                            </span>
                                            <span className="block text-[11px] font-medium text-[var(--svc-brand-blue)]">
                                              {person.role}
                                            </span>
                                            <span className="block text-[11px] text-[var(--svc-ink-muted)] mt-0.5">
                                              {person.specialty}
                                            </span>
                                          </div>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Why Trimity / Why Trust / Why Associates */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="rounded-2xl bg-[var(--svc-surface)] border border-[var(--svc-border)] overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="h-1 w-full" style={{ backgroundColor: pillar.accent }} />
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-xs font-bold tracking-[0.14em] uppercase"
                    style={{ color: pillar.accent }}
                  >
                    {pillar.tag}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[var(--svc-ink-muted)]">
                    {pillar.code}
                  </span>
                </div>
                <h3
                  className={`${tokens.svcDisplay} text-xl font-bold text-[var(--svc-brand-navy)] mb-2`}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--svc-ink-muted)] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Action Strip */}
        {(() => {
          const teamSummaryLines = selectedDisciplines.map((d) => {
            if (d === 'plumbing') {
              const people = tierPeople[selectedProperty].map((p) => `${p.name} (${p.role})`).join(', ')
              return `• Plumbing (${activePropertyLabel}): ${people}`
            }
            const assoc = ASSOCIATE_SPECIALISTS[d][selectedProperty]
            return `• ${DISCIPLINE_SHORT_LABEL[d]} (${activePropertyLabel}): ${assoc.leadRole} — ${assoc.scopeSummary}`
          })
          const formattedDetails = [
            `Services: ${activeScopeSummary}`,
            `Property Category: ${activePropertyLabel}`,
            `Assigned Execution Team:`,
            ...teamSummaryLines,
          ].join('\n')
          const contactHref = `/contact?services=${encodeURIComponent(activeScopeSummary)}&property=${encodeURIComponent(activePropertyLabel)}&details=${encodeURIComponent(formattedDetails)}`

          return (
            <div className="mt-8 flex justify-end">
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 bg-[var(--svc-brand-navy)] text-white text-sm font-semibold hover:bg-[var(--svc-brand-blue)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2"
              >
                Discuss {activeScopeSummary} ({activePropertyLabel}) →
              </Link>
            </div>
          )
        })()}
      </div>
    </section>
  )
}
