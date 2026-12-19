'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { COMPANY_CONFIG } from '@/config/company'
import { FIRM_EXPERIENCE } from '@/config/services'
import tokens from './tokens.module.css'

type ServiceChoice = 'mechanical' | 'electrical' | 'plumbing' | 'all'
type DisciplineKey = 'mechanical' | 'electrical' | 'plumbing'
type PropertyChoice = 'commercial' | 'industrial' | 'general'

interface DisciplineMeta {
  key: DisciplineKey
  code: 'M' | 'E' | 'P'
  title: string
  subtitle: string
  accent: string
  tintBg: string
  softBorder: string
}

interface AssociateNodeContent {
  leadRole: string
  scopeSummary: string
  coordinationNote: string
}

interface PlumbingTeamMember {
  name: string
  role: string
  specialty: string
  tier: PropertyChoice
}

const SERVICE_OPTIONS: { key: ServiceChoice; label: string; shortTag: string }[] = [
  { key: 'mechanical', label: 'Mechanical (M)', shortTag: 'HVAC & Ventilation' },
  { key: 'electrical', label: 'Electrical (E)', shortTag: 'Power, HT/LT & ELV' },
  { key: 'plumbing', label: 'Plumbing (P)', shortTag: 'Core In-House Team' },
  { key: 'all', label: 'All 3 Combined (MEP)', shortTag: 'Full Coordinated Scope' },
]

const PROPERTY_OPTIONS: { key: PropertyChoice; label: string; hint: string }[] = [
  { key: 'commercial', label: 'Commercial', hint: 'Offices, retail, hospitality & towers' },
  { key: 'industrial', label: 'Industrial', hint: 'Plants, utilities & heavy process bays' },
  { key: 'general', label: 'General', hint: 'Bungalows, residential & mixed developments' },
]

const DISCIPLINES: DisciplineMeta[] = [
  {
    key: 'mechanical',
    code: 'M',
    title: 'Mechanical (HVAC)',
    subtitle: 'Climate control, chiller plants & ventilation',
    accent: 'var(--svc-hvac)',
    tintBg: 'rgba(47, 127, 209, 0.08)',
    softBorder: 'rgba(47, 127, 209, 0.35)',
  },
  {
    key: 'electrical',
    code: 'E',
    title: 'Electrical Systems',
    subtitle: 'Substations, DG backup, lighting & ELV',
    accent: 'var(--svc-electrical)',
    tintBg: 'rgba(232, 163, 23, 0.09)',
    softBorder: 'rgba(232, 163, 23, 0.4)',
  },
  {
    key: 'plumbing',
    code: 'P',
    title: 'Plumbing & Sanitation',
    subtitle: 'In-house Trimity PHE & drainage leadership',
    accent: 'var(--svc-plumbing)',
    tintBg: 'rgba(21, 154, 122, 0.08)',
    softBorder: 'rgba(21, 154, 122, 0.38)',
  },
]

const ASSOCIATE_BY_DISCIPLINE_AND_PROPERTY: Record<
  'mechanical' | 'electrical',
  Record<PropertyChoice, AssociateNodeContent>
> = {
  mechanical: {
    commercial: {
      leadRole: 'Commercial Expert Associate (HVAC)',
      scopeSummary: 'VRF zoning, centralized chillers, AHU sizing & basement ventilation.',
      coordinationNote: 'Coordinated by Trimity against ceiling voids & electrical loads.',
    },
    industrial: {
      leadRole: 'Industrial Expert Associate (HVAC)',
      scopeSummary: 'Process cooling, high-volume exhaust & shop-floor air balancing.',
      coordinationNote: 'Coordinated by Trimity with process utilities & structural trusses.',
    },
    general: {
      leadRole: 'General Expert Associate (HVAC)',
      scopeSummary: 'Bungalow DX/VRV comfort systems, fresh-air recovery & toilet exhaust.',
      coordinationNote: 'Coordinated by Trimity for silent routing & clean architectural soffits.',
    },
  },
  electrical: {
    commercial: {
      leadRole: 'Commercial Expert Associate (Electrical)',
      scopeSummary: 'HT/LT panels, busbars, DG synchronization, smart lighting & ELV.',
      coordinationNote: 'Coordinated by Trimity across riser shafts & plant room clearances.',
    },
    industrial: {
      leadRole: 'Industrial Expert Associate (Electrical)',
      scopeSummary: 'Substation transformers, heavy motor feeders, earthing & fault studies.',
      coordinationNote: 'Coordinated by Trimity with plant layouts & fire safety interlocks.',
    },
    general: {
      leadRole: 'General Expert Associate (Electrical)',
      scopeSummary: 'Distribution boards, architectural lighting, CCTV & security wiring.',
      coordinationNote: 'Coordinated by Trimity for clean concealed conduit & load safety.',
    },
  },
}

const PLUMBING_TEAM_BIFURCATED: PlumbingTeamMember[] = [
  {
    name: 'Mr. Ketul Lathia',
    role: 'Founder & Principal Consultant',
    specialty: 'Lead Commercial Plumbing & High-Rise PHE Systems',
    tier: 'commercial',
  },
  {
    name: 'Mr. Piyush Diwan',
    role: 'Project Manager',
    specialty: 'Commercial Water Supply, STP & Utility Delivery',
    tier: 'commercial',
  },
  {
    name: 'Mr. Vraj Patel',
    role: 'Project Co-ordinator',
    specialty: 'Industrial Process Piping & Effluent Coordination',
    tier: 'industrial',
  },
  {
    name: 'Mr. Darshit Darji',
    role: 'Junior Engineer',
    specialty: 'Industrial Drainage, Hydrant & RWH Detailing',
    tier: 'industrial',
  },
  {
    name: 'Mrs. Binjal Lathia',
    role: 'Admin, Operations & Compliance',
    specialty: 'General Residential / Bungalow Coordination & Operations',
    tier: 'general',
  },
]

const TRUST_PILLARS = [
  {
    code: '01',
    tag: 'Why Trimity',
    title: 'Complete Cross-Discipline Coordination',
    body: 'Whether you engage us for Mechanical, Electrical, Plumbing alone, or all three together, Trimity owns the master coordination layer—aligning ducts, cable trays, shafts, and pipe slopes so nothing clashes on site.',
  },
  {
    code: '02',
    tag: 'Why Trust Us',
    title: 'Proven In-House Core Mastery',
    body: `With ${COMPANY_CONFIG.projectsCountDisplay} delivered projects across India and Africa and ${FIRM_EXPERIENCE.experienceBadge.toLowerCase()}, every drawing set is checked against NBC standards, constructability, and long-term maintenance access.`,
  },
  {
    code: '03',
    tag: 'Why Our Associate Model',
    title: 'Deep Specialist Precision Without Friction',
    body: 'We deliver directly in our core Plumbing & Coordination strength and bring in vetted Commercial, Industrial, and General Expert Associates for specialized Mechanical and Electrical specifications—executing complex projects effortlessly.',
  },
]

export function ServiceScopeTree() {
  const [selectedService, setSelectedService] = useState<ServiceChoice>('mechanical')
  const [selectedProperty, setSelectedProperty] = useState<PropertyChoice>('commercial')

  const isDisciplineActive = (key: DisciplineKey) =>
    selectedService === 'all' || selectedService === key

  const isNodeActive = (discipline: DisciplineKey, property: PropertyChoice) =>
    isDisciplineActive(discipline) && selectedProperty === property

  const activeServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.key === selectedService)?.label ?? 'Mechanical (M)'
  const activePropertyLabel =
    PROPERTY_OPTIONS.find((opt) => opt.key === selectedProperty)?.label ?? 'Commercial'

  const commercialPlumbers = PLUMBING_TEAM_BIFURCATED.filter((m) => m.tier === 'commercial')
  const industrialPlumbers = PLUMBING_TEAM_BIFURCATED.filter((m) => m.tier === 'industrial')
  const generalPlumbers = PLUMBING_TEAM_BIFURCATED.filter((m) => m.tier === 'general')

  return (
    <section
      aria-labelledby="scope-flowchart-heading"
      className="relative z-10 border-t border-[var(--svc-border)] bg-[var(--svc-paper-alt)] py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--svc-brand-blue)] mb-2">
            Interactive Scope &amp; Team Flowchart
          </p>
          <h2
            id="scope-flowchart-heading"
            className={`${tokens.svcDisplay} text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--svc-brand-navy)]`}
          >
            Configure Your Service &amp; Specialist Team
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--svc-ink-muted)] leading-relaxed">
            Choose the discipline and property category below. Only the matching execution nodes light
            up across Trimity&apos;s coordinated engineering tree.
          </p>
        </div>

        {/* Two-step Selector Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[var(--svc-surface)] border border-[var(--svc-border)] p-5 sm:p-6 shadow-sm mb-8">
          {/* Step 1: Service Selection */}
          <div className="lg:col-span-7">
            <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[var(--svc-ink-muted)] mb-3">
              01 · What kind of service do you want?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Select service discipline">
              {SERVICE_OPTIONS.map((opt) => {
                const active = selectedService === opt.key
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedService(opt.key)}
                    className={`text-left px-4 py-3 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--svc-brand-navy)] border-[var(--svc-brand-navy)] text-white'
                        : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-blue)]'
                    }`}
                  >
                    <span className="block text-sm font-bold tracking-tight">{opt.label}</span>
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

          {/* Step 2: Property Type Selection */}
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
                    className={`flex items-center justify-between gap-3 text-left px-4 py-2.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--svc-brand-blue)] border-[var(--svc-brand-blue)] text-white'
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
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-[var(--svc-ink-muted)] border border-[var(--svc-border)]'
                      }`}
                    >
                      {active ? 'Active' : 'Select'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Active Branch Readout */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 mb-6 bg-[var(--svc-brand-navy)] text-white text-xs sm:text-sm"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>
              Activated Branch:{' '}
              <strong className="font-semibold">
                {activeServiceLabel} → {activePropertyLabel}
              </strong>
            </span>
          </div>
          <span className="text-slate-300 text-xs">
            Single-point MEPF coordination managed by Trimity Consultants
          </span>
        </div>

        {/* DECISION TREE / FLOWCHART */}
        <div className="relative">
          {/* Root Coordinator Node */}
          <div className="flex justify-center">
            <div className="w-full max-w-md bg-[var(--svc-surface)] border-2 border-[var(--svc-brand-navy)] px-5 py-4 text-center shadow-sm">
              <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--svc-brand-blue)]">
                Master Coordination Hub
              </span>
              <p className={`${tokens.svcDisplay} text-xl font-bold text-[var(--svc-brand-navy)] mt-0.5`}>
                Trimity Consultants
              </p>
              <p className="text-xs text-[var(--svc-ink-muted)] mt-1">
                Central clash control, GFC review &amp; single-point project accountability
              </p>
            </div>
          </div>

          {/* Desktop 3-way Flowchart Trunk Connectors */}
          <div className="hidden lg:block h-12 w-full" aria-hidden="true">
            <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="w-full h-full">
              {/* Central stem down from hub */}
              <line x1="600" y1="0" x2="600" y2="28" stroke="#0d1b33" strokeWidth="2.5" />
              {/* Left branch: Mechanical */}
              <path
                d="M 600 28 L 190 28 L 190 64"
                fill="none"
                stroke={isDisciplineActive('mechanical') ? '#2F7FD1' : '#9DB2CB'}
                strokeWidth={isDisciplineActive('mechanical') ? '3' : '1.5'}
                strokeDasharray={isDisciplineActive('mechanical') ? undefined : '5 5'}
              />
              {/* Center branch: Electrical */}
              <path
                d="M 600 28 L 600 64"
                fill="none"
                stroke={isDisciplineActive('electrical') ? '#E8A317' : '#9DB2CB'}
                strokeWidth={isDisciplineActive('electrical') ? '3' : '1.5'}
                strokeDasharray={isDisciplineActive('electrical') ? undefined : '5 5'}
              />
              {/* Right branch: Plumbing */}
              <path
                d="M 600 28 L 1010 28 L 1010 64"
                fill="none"
                stroke={isDisciplineActive('plumbing') ? '#159A7A' : '#9DB2CB'}
                strokeWidth={isDisciplineActive('plumbing') ? '3' : '1.5'}
                strokeDasharray={isDisciplineActive('plumbing') ? undefined : '5 5'}
              />
            </svg>
          </div>

          {/* Mobile/Tablet Vertical Connector */}
          <div className="lg:hidden flex justify-center py-2" aria-hidden="true">
            <div className="w-0.5 h-6 bg-[var(--svc-brand-navy)]" />
          </div>

          {/* 3 Discipline Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {DISCIPLINES.map((disc) => {
              const branchActive = isDisciplineActive(disc.key)

              return (
                <div
                  key={disc.key}
                  data-discipline-branch={disc.key}
                  data-branch-active={branchActive ? 'true' : 'false'}
                  className={`border bg-[var(--svc-surface)] transition-opacity duration-200 ${
                    branchActive
                      ? 'shadow-md'
                      : 'opacity-45 border-[var(--svc-border)]'
                  }`}
                  style={{
                    borderColor: branchActive ? disc.accent : undefined,
                    borderTopWidth: '4px',
                    borderTopColor: disc.accent,
                  }}
                >
                  {/* Discipline Branch Header */}
                  <button
                    type="button"
                    onClick={() => setSelectedService(disc.key)}
                    className="w-full text-left px-5 py-4 border-b border-[var(--svc-border)] flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)]"
                    style={{
                      backgroundColor: branchActive ? disc.tintBg : 'transparent',
                    }}
                  >
                    <div>
                      <span
                        className="inline-block text-[11px] font-bold tracking-[0.14em] uppercase"
                        style={{ color: disc.accent }}
                      >
                        Branch {disc.code} · {disc.key === 'plumbing' ? 'In-House Core' : 'Associate Network'}
                      </span>
                      <h3 className={`${tokens.svcDisplay} text-xl font-bold text-[var(--svc-ink)] mt-0.5`}>
                        {disc.title}
                      </h3>
                      <p className="text-xs text-[var(--svc-ink-muted)] mt-0.5">{disc.subtitle}</p>
                    </div>
                    <span
                      className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-1 border"
                      style={{
                        borderColor: branchActive ? disc.accent : 'var(--svc-border)',
                        color: branchActive ? disc.accent : 'var(--svc-ink-muted)',
                        backgroundColor: 'var(--svc-surface)',
                      }}
                    >
                      {branchActive ? 'Active' : 'Standby'}
                    </span>
                  </button>

                  {/* Category Nodes inside each discipline */}
                  <div className="p-4 space-y-3">
                    {PROPERTY_OPTIONS.map((prop) => {
                      const nodeActive = isNodeActive(disc.key, prop.key)
                      const isPlumbing = disc.key === 'plumbing'

                      return (
                        <div
                          key={prop.key}
                          data-tree-node={`${disc.key}-${prop.key}`}
                          data-node-active={nodeActive ? 'true' : 'false'}
                          className={`border transition-opacity duration-200 ${
                            nodeActive
                              ? 'bg-white shadow-sm'
                              : 'bg-[var(--svc-paper)] opacity-45 border-[var(--svc-border)]'
                          }`}
                          style={{
                            borderColor: nodeActive ? disc.accent : undefined,
                            borderLeftWidth: nodeActive ? '4px' : '1px',
                            borderLeftColor: nodeActive ? disc.accent : undefined,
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
                            aria-pressed={nodeActive}
                            className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)]"
                          >
                            <span className="text-sm font-bold text-[var(--svc-ink)]">
                              {prop.label} Node
                            </span>
                            <span
                              className="text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5"
                              style={{
                                backgroundColor: nodeActive ? disc.tintBg : 'transparent',
                                color: nodeActive ? disc.accent : 'var(--svc-ink-muted)',
                              }}
                            >
                              {nodeActive ? 'Activated' : 'Inactive'}
                            </span>
                          </button>

                          {/* Node Body */}
                          <div className="px-3.5 pb-3.5 pt-1 border-t border-[var(--svc-border)]/70 text-xs">
                            {!isPlumbing ? (
                              (() => {
                                const info =
                                  ASSOCIATE_BY_DISCIPLINE_AND_PROPERTY[
                                    disc.key as 'mechanical' | 'electrical'
                                  ][prop.key]
                                return (
                                  <div className="space-y-1.5 pt-1">
                                    <p className="font-bold text-[var(--svc-brand-navy)]">
                                      {info.leadRole}
                                    </p>
                                    <p className="text-[var(--svc-ink-muted)] leading-relaxed">
                                      {info.scopeSummary}
                                    </p>
                                    <p className="text-[11px] font-medium text-[var(--svc-brand-blue)]">
                                      {info.coordinationNote}
                                    </p>
                                  </div>
                                )
                              })()
                            ) : (
                              <div className="space-y-2 pt-1">
                                <p className="font-semibold text-[var(--svc-plumbing)]">
                                  {prop.key === 'commercial' && 'Commercial Plumbing Experts (2 Members)'}
                                  {prop.key === 'industrial' && 'Industrial Plumbing Experts (2 Members)'}
                                  {prop.key === 'general' && 'General Projects & Operations (1 Member)'}
                                </p>
                                <ul className="space-y-1.5">
                                  {(prop.key === 'commercial'
                                    ? commercialPlumbers
                                    : prop.key === 'industrial'
                                      ? industrialPlumbers
                                      : generalPlumbers
                                  ).map((member) => (
                                    <li
                                      key={member.name}
                                      className="bg-[var(--svc-paper)] border border-[var(--svc-border)] px-2.5 py-2"
                                    >
                                      <span className="block font-bold text-[var(--svc-ink)]">
                                        {member.name}
                                      </span>
                                      <span className="block text-[11px] font-medium text-[var(--svc-brand-blue)]">
                                        {member.role}
                                      </span>
                                      <span className="block text-[11px] text-[var(--svc-ink-muted)] mt-0.5">
                                        {member.specialty}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}

                    {/* Full 5-member Plumbing Roster summary inside Plumbing branch */}
                    {disc.key === 'plumbing' && (
                      <div className="border border-dashed border-[var(--svc-plumbing)]/50 bg-[var(--svc-paper)] px-3.5 py-3 text-xs">
                        <p className="font-bold uppercase tracking-[0.1em] text-[11px] text-[var(--svc-plumbing)]">
                          Full Trimity In-House Plumbing Team (5)
                        </p>
                        <p className="text-[var(--svc-ink-muted)] mt-1 leading-relaxed">
                          2 Commercial ({commercialPlumbers.map((m) => m.name).join(', ')}) · 2
                          Industrial ({industrialPlumbers.map((m) => m.name).join(', ')}) · 1 General (
                          {generalPlumbers.map((m) => m.name).join(', ')}).
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Why Trimity / Why Trust / Why Associate Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="bg-[var(--svc-surface)] border border-[var(--svc-border)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--svc-brand-blue)]">
                    {pillar.tag}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[var(--svc-ink-muted)]">
                    {pillar.code}
                  </span>
                </div>
                <h3 className={`${tokens.svcDisplay} text-xl font-bold text-[var(--svc-brand-navy)] mb-2`}>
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
        <div className="mt-8 bg-[var(--svc-surface)] border border-[var(--svc-border)] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm text-[var(--svc-ink)]">
            Selected scope:{' '}
            <strong className="text-[var(--svc-brand-navy)]">
              {activeServiceLabel} — {activePropertyLabel}
            </strong>
            . Want us to coordinate this exact scope for your site?
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--svc-brand-navy)] text-white text-sm font-semibold hover:bg-[var(--svc-brand-blue)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--svc-focus)] focus-visible:ring-offset-2 shrink-0"
          >
            Discuss {activeServiceLabel} ({activePropertyLabel}) →
          </Link>
        </div>
      </div>
    </section>
  )
}
