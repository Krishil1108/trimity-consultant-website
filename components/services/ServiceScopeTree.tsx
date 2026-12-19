'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { COMPANY_CONFIG } from '@/config/company'
import { FIRM_EXPERIENCE } from '@/config/services'
import { TickIcon } from './ServicesShared'
import tokens from './tokens.module.css'

type ServiceChoice = 'mechanical' | 'electrical' | 'plumbing' | 'all'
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

const SERVICE_OPTIONS: { key: ServiceChoice; label: string; shortTag: string; accent?: string }[] = [
  { key: 'mechanical', label: 'Mechanical (M)', shortTag: 'HVAC & Ventilation', accent: '#2F7FD1' },
  { key: 'electrical', label: 'Electrical (E)', shortTag: 'Power, HT/LT & ELV', accent: '#E8A317' },
  { key: 'plumbing', label: 'Plumbing (P)', shortTag: 'In-House Core Team', accent: '#159A7A' },
  { key: 'all', label: 'All 3 Combined (MEP)', shortTag: 'Unified Coordination', accent: '#05699F' },
]

const PROPERTY_OPTIONS: { key: PropertyChoice; label: string; hint: string }[] = [
  { key: 'commercial', label: 'Commercial', hint: 'Offices, retail, hospitality & towers' },
  { key: 'industrial', label: 'Industrial', hint: 'Factories, utilities & process plants' },
  { key: 'general', label: 'General', hint: 'Bungalows, residential & mixed developments' },
]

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
    title: 'Electrical Systems',
    subtitle: 'HT/LT substations, DG backup & ELV',
    teamBadge: 'Expert Associates',
    accent: '#E8A317',
    tintBg: 'rgba(232, 163, 23, 0.09)',
    badgeBg: 'rgba(232, 163, 23, 0.18)',
  },
  {
    key: 'plumbing',
    code: 'P',
    title: 'Plumbing & Sanitation',
    subtitle: 'Water supply, drainage, STP & rainwater systems',
    teamBadge: 'In-House Core Team',
    accent: '#159A7A',
    tintBg: 'rgba(21, 154, 122, 0.08)',
    badgeBg: 'rgba(21, 154, 122, 0.15)',
  },
]

const ASSOCIATE_SPECIALISTS: Record<
  'mechanical' | 'electrical',
  Record<PropertyChoice, AssociateTierContent>
> = {
  mechanical: {
    commercial: {
      leadRole: 'Commercial Expert Associate',
      scopeSummary: 'Chiller plants, VRF zoning, AHU routing & basement smoke ventilation.',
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
    body: 'Whether you choose Mechanical, Electrical, Plumbing alone, or all three combined, Trimity manages the master coordination—aligning ducts, cable trays, shafts, and pipe slopes so nothing clashes on site.',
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
        <path
          d="M4 8h11a3 3 0 1 0-3-3M4 12h14a3 3 0 1 1-3 3M4 16h8"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
        d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ServiceScopeTree() {
  const [selectedService, setSelectedService] = useState<ServiceChoice>('mechanical')
  const [selectedProperty, setSelectedProperty] = useState<PropertyChoice>('commercial')

  const isDisciplineActive = (key: DisciplineKey) =>
    selectedService === 'all' || selectedService === key

  const isTierActive = (discipline: DisciplineKey, property: PropertyChoice) =>
    isDisciplineActive(discipline) && selectedProperty === property

  const activeServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.key === selectedService)?.label ?? 'Mechanical (M)'
  const activePropertyLabel =
    PROPERTY_OPTIONS.find((opt) => opt.key === selectedProperty)?.label ?? 'Commercial'

  const tierPeople: Record<PropertyChoice, PlumbingPerson[]> = {
    commercial: PLUMBING_TEAM.filter((p) => p.tier === 'commercial'),
    industrial: PLUMBING_TEAM.filter((p) => p.tier === 'industrial'),
    general: PLUMBING_TEAM.filter((p) => p.tier === 'general'),
  }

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
            Choose Your Service &amp; Specialist Team
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--svc-ink-muted)] leading-relaxed">
            Select the service discipline and property category below. The active path highlights
            automatically across Trimity&apos;s coordinated delivery tree.
          </p>
        </div>

        {/* Selector Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[var(--svc-surface)] border border-[var(--svc-border)] rounded-2xl p-5 sm:p-6 shadow-sm mb-8">
          <div className="lg:col-span-7">
            <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[var(--svc-ink-muted)] mb-3">
              01 · What kind of service do you want?
            </span>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              role="group"
              aria-label="Select service discipline"
            >
              {SERVICE_OPTIONS.map((opt) => {
                const active = selectedService === opt.key
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedService(opt.key)}
                    className={`relative text-left px-4 py-3 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--svc-brand-navy)] border-[var(--svc-brand-navy)] text-white shadow-sm'
                        : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-blue)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-sm font-bold tracking-tight">{opt.label}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: opt.accent }}
                        aria-hidden="true"
                      />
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

        {/* Visual Blueprint Flowchart Canvas */}
        <div className="rounded-2xl border border-[var(--svc-border)] bg-[var(--svc-paper)] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] p-4 sm:p-7 shadow-sm">
          {/* Active Path Status Pill */}
          <div aria-live="polite" className="flex justify-center mb-5">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[var(--svc-brand-navy)] text-white px-4 py-1.5 text-xs font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Active Scope:</span>
              <strong className="font-semibold">
                {activeServiceLabel} → {activePropertyLabel}
              </strong>
            </div>
          </div>

          {/* Root Coordinator Card */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl bg-[var(--svc-surface)] border-2 border-[var(--svc-brand-navy)] px-6 py-4 text-center shadow-md">
              <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--svc-brand-blue)]">
                Master Coordination
              </span>
              <p className={`${tokens.svcDisplay} text-2xl font-bold text-[var(--svc-brand-navy)] mt-0.5`}>
                Trimity Consultants
              </p>
              <p className="text-xs text-[var(--svc-ink-muted)] mt-1">
                One coordinated engineering blueprint across all selected systems
              </p>
              {/* Bottom connector port */}
              <span
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 -bottom-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[var(--svc-brand-navy)] border-2 border-white shadow"
              />
            </div>
          </div>

          {/* Smooth Cubic-Bezier SVG Trunk Wires (Desktop) */}
          <div className="hidden lg:block h-16 w-full" aria-hidden="true">
            <svg viewBox="0 0 1200 72" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              {/* Mechanical curve */}
              {isDisciplineActive('mechanical') && (
                <path
                  d="M 600 0 C 600 38, 190 22, 190 72"
                  fill="none"
                  stroke="#2F7FD1"
                  strokeWidth="8"
                  strokeOpacity="0.16"
                />
              )}
              <path
                d="M 600 0 C 600 38, 190 22, 190 72"
                fill="none"
                stroke={isDisciplineActive('mechanical') ? '#2F7FD1' : '#94A3B8'}
                strokeWidth={isDisciplineActive('mechanical') ? '2.75' : '1.5'}
                strokeDasharray={isDisciplineActive('mechanical') ? undefined : '5 5'}
              />

              {/* Electrical stem */}
              {isDisciplineActive('electrical') && (
                <path
                  d="M 600 0 L 600 72"
                  fill="none"
                  stroke="#E8A317"
                  strokeWidth="8"
                  strokeOpacity="0.18"
                />
              )}
              <path
                d="M 600 0 L 600 72"
                fill="none"
                stroke={isDisciplineActive('electrical') ? '#E8A317' : '#94A3B8'}
                strokeWidth={isDisciplineActive('electrical') ? '2.75' : '1.5'}
                strokeDasharray={isDisciplineActive('electrical') ? undefined : '5 5'}
              />

              {/* Plumbing curve */}
              {isDisciplineActive('plumbing') && (
                <path
                  d="M 600 0 C 600 38, 1010 22, 1010 72"
                  fill="none"
                  stroke="#159A7A"
                  strokeWidth="8"
                  strokeOpacity="0.16"
                />
              )}
              <path
                d="M 600 0 C 600 38, 1010 22, 1010 72"
                fill="none"
                stroke={isDisciplineActive('plumbing') ? '#159A7A' : '#94A3B8'}
                strokeWidth={isDisciplineActive('plumbing') ? '2.75' : '1.5'}
                strokeDasharray={isDisciplineActive('plumbing') ? undefined : '5 5'}
              />

              {/* Terminal junction dots */}
              <circle
                cx="190"
                cy="70"
                r="5"
                fill={isDisciplineActive('mechanical') ? '#2F7FD1' : '#CBD5E1'}
              />
              <circle
                cx="600"
                cy="70"
                r="5"
                fill={isDisciplineActive('electrical') ? '#E8A317' : '#CBD5E1'}
              />
              <circle
                cx="1010"
                cy="70"
                r="5"
                fill={isDisciplineActive('plumbing') ? '#159A7A' : '#CBD5E1'}
              />
            </svg>
          </div>

          {/* Mobile Vertical Connector */}
          <div className="lg:hidden flex flex-col items-center py-2" aria-hidden="true">
            <div className="w-0.5 h-5 bg-[var(--svc-brand-navy)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--svc-brand-navy)]" />
          </div>

          {/* 3 Discipline Tree Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {DISCIPLINES.map((disc) => {
              const branchActive = isDisciplineActive(disc.key)

              return (
                <div
                  key={disc.key}
                  data-discipline-branch={disc.key}
                  data-branch-active={branchActive ? 'true' : 'false'}
                  className={`rounded-2xl border bg-[var(--svc-surface)] overflow-hidden transition-all duration-200 ${
                    branchActive
                      ? 'shadow-lg'
                      : 'opacity-55 border-[var(--svc-border)]'
                  }`}
                  style={{
                    borderColor: branchActive ? disc.accent : undefined,
                  }}
                >
                  {/* Top Accent Strip */}
                  <div
                    className="h-1.5 w-full"
                    style={{
                      backgroundColor: branchActive ? disc.accent : '#CBD5E1',
                    }}
                  />

                  {/* Discipline Header */}
                  <button
                    type="button"
                    onClick={() => setSelectedService(disc.key)}
                    className="w-full text-left px-5 py-4 border-b border-[var(--svc-border)] flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)]"
                    style={{
                      backgroundColor: branchActive ? disc.tintBg : 'transparent',
                    }}
                  >
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: disc.badgeBg }}
                    >
                      <DisciplineIcon kind={disc.key} color={disc.accent} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-bold tracking-[0.12em] uppercase"
                          style={{ color: disc.accent }}
                        >
                          {disc.teamBadge}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: branchActive ? disc.accent : '#CBD5E1',
                          }}
                          aria-hidden="true"
                        />
                      </div>
                      <h3
                        className={`${tokens.svcDisplay} text-xl font-bold text-[var(--svc-ink)] mt-0.5`}
                      >
                        {disc.title}
                      </h3>
                      <p className="text-xs text-[var(--svc-ink-muted)] mt-0.5">
                        {disc.subtitle}
                      </p>
                    </div>
                  </button>

                  {/* Flow-tree Sub-branches */}
                  <div className="p-4 sm:p-5">
                    <div className="relative pl-5 space-y-3">
                      {/* Vertical Tree Rail */}
                      <div
                        aria-hidden="true"
                        className="absolute left-1.5 top-3 bottom-3 w-0.5 rounded-full"
                        style={{
                          backgroundColor: branchActive ? disc.badgeBg : '#E2E8F0',
                        }}
                      />

                      {PROPERTY_OPTIONS.map((prop) => {
                        const active = isTierActive(disc.key, prop.key)
                        const isPlumbing = disc.key === 'plumbing'

                        return (
                          <div
                            key={prop.key}
                            data-tree-node={`${disc.key}-${prop.key}`}
                            data-node-active={active ? 'true' : 'false'}
                            className="relative"
                          >
                            {/* Horizontal branch elbow + dot */}
                            <span
                              aria-hidden="true"
                              className="absolute -left-3.5 top-5 w-3.5 h-0.5"
                              style={{
                                backgroundColor: active ? disc.accent : '#CBD5E1',
                              }}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute -left-[17px] top-[15px] w-2.5 h-2.5 rounded-full border-2 border-white"
                              style={{
                                backgroundColor: active ? disc.accent : '#CBD5E1',
                              }}
                            />

                            {/* Branch Card */}
                            <div
                              className={`rounded-xl border transition-all duration-200 ${
                                active
                                  ? 'bg-white shadow-sm'
                                  : 'bg-[var(--svc-paper)]/80 opacity-60 border-[var(--svc-border)]'
                              }`}
                              style={{
                                borderColor: active ? disc.accent : undefined,
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  if (selectedService !== 'all') {
                                    setSelectedService(disc.key)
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

                              {/* Specialist / Team Content */}
                              <div className="px-3.5 pb-3 pt-2 border-t border-[var(--svc-border)]/70 text-xs">
                                {!isPlumbing ? (
                                  (() => {
                                    const info =
                                      ASSOCIATE_SPECIALISTS[
                                        disc.key as 'mechanical' | 'electrical'
                                      ][prop.key]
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

        {/* Bottom CTA Strip */}
        <div className="mt-8 rounded-2xl bg-[var(--svc-surface)] border border-[var(--svc-border)] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
          <div className="text-sm text-[var(--svc-ink)]">
            Selected scope:{' '}
            <strong className="text-[var(--svc-brand-navy)]">
              {activeServiceLabel} — {activePropertyLabel}
            </strong>
            . Ready to get this coordinated cleanly for your site?
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[var(--svc-brand-navy)] text-white text-sm font-semibold hover:bg-[var(--svc-brand-blue)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 shrink-0"
          >
            Discuss {activeServiceLabel} ({activePropertyLabel}) →
          </Link>
        </div>
      </div>
    </section>
  )
}
