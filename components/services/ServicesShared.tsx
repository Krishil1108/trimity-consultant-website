'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { FIRM_EXPERIENCE, SERVICES_PAGE_COPY } from '@/config/services'
import tokens from './tokens.module.css'

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function TickIcon({ color = 'currentColor', size = 16 }: { color?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3 8.5L6.5 12L13 4.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ProcessStrip({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`border border-[var(--svc-border)] bg-[var(--svc-surface)] ${
        compact ? 'px-4 py-5' : 'px-5 py-6 sm:px-8 sm:py-7'
      }`}
      aria-label="Engineering delivery process"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--svc-ink-muted)]">
          Delivery Workflow
        </span>
        <span className="text-xs font-semibold tracking-[0.08em] uppercase text-[var(--svc-brand-blue)]">
          {SERVICES_PAGE_COPY.proofLine} • {FIRM_EXPERIENCE.experienceBadge}
        </span>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-4">
        {SERVICES_PAGE_COPY.processSteps.map((step, i) => (
          <li
            key={step}
            className="flex items-center justify-between gap-3 border-l-2 border-[var(--svc-brand-navy)] pl-3 py-1"
          >
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.14em] text-[var(--svc-ink-muted)]">
                0{i + 1}
              </span>
              <span className="text-sm sm:text-base font-semibold text-[var(--svc-ink)]">
                {step}
              </span>
            </div>
            {i < SERVICES_PAGE_COPY.processSteps.length - 1 && (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0 text-[var(--svc-border-strong)]"
              >
                <path
                  d="M4 9H14M10 5L14 9L10 13"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function BimBand() {
  return (
    <div className="border border-[var(--svc-border)] border-l-4 border-l-[var(--svc-brand-navy)] bg-[var(--svc-surface)] px-5 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--svc-brand-blue)] mb-1">
          {SERVICES_PAGE_COPY.bim.label}
        </span>
        <p className="text-base sm:text-lg font-semibold text-[var(--svc-ink)]">
          {SERVICES_PAGE_COPY.bim.text}
        </p>
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--svc-ink-muted)] shrink-0">
        {SERVICES_PAGE_COPY.proofLine}
      </span>
    </div>
  )
}

export function ClosingCta() {
  const { closingCta } = SERVICES_PAGE_COPY

  return (
    <section
      aria-labelledby="services-closing-cta"
      className="border-t-2 border-[var(--svc-brand-navy)] bg-[var(--svc-brand-navy)] text-white px-5 py-12 sm:px-10 sm:py-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc] mb-3">
          {SERVICES_PAGE_COPY.proofLine}
        </p>
        <h2
          id="services-closing-cta"
          className={`${tokens.svcDisplay} text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4`}
        >
          {closingCta.heading}
        </h2>
        <p className="text-base sm:text-lg text-[#d7e3f3] max-w-2xl mx-auto leading-relaxed mb-8">
          {closingCta.body}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={closingCta.primaryHref}
            className="w-full sm:w-auto px-7 py-3.5 bg-white text-[var(--svc-brand-navy)] font-semibold text-sm sm:text-base border-2 border-white hover:bg-[#e5effa] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--svc-focus)]"
          >
            {closingCta.primaryLabel}
          </Link>
          <Link
            href={closingCta.secondaryHref}
            className="w-full sm:w-auto px-7 py-3.5 bg-transparent text-white font-semibold text-sm sm:text-base border-2 border-[#7fa0c8] hover:border-white transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--svc-focus)]"
          >
            {closingCta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
