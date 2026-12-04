'use client'

import React from 'react'

export interface ConceptOptionMeta<T extends string> {
  id: T
  short: string
  name: string
}

export default function ConceptPreviewBar<T extends string>({
  options,
  selected,
  onSelect,
  ariaLabel,
  heading = 'Preview Options (1–4)',
}: {
  options: readonly ConceptOptionMeta<T>[]
  selected: T
  onSelect: (id: T) => void
  ariaLabel: string
  heading?: string
}) {
  return (
    <div
      className="border-b border-[var(--t-border)] bg-[var(--t-surface)] px-3 py-3 sm:px-6"
      role="region"
      aria-label={ariaLabel}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-ink-muted)] whitespace-nowrap">
          {heading}
        </span>
        <div
          className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap gap-2"
          role="tablist"
          aria-label={ariaLabel}
        >
          {options.map(opt => {
            const active = selected === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelect(opt.id)}
                className={`px-3 py-2 text-left sm:text-center text-xs sm:text-[13px] font-semibold border sm:whitespace-nowrap leading-snug transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                  active
                    ? 'bg-[var(--t-navy)] border-[var(--t-navy)] text-white'
                    : 'bg-[var(--t-paper)] border-[var(--t-border)] text-[var(--t-ink)] hover:border-[var(--t-navy)]'
                }`}
              >
                <span className="opacity-75 mr-1">{opt.short}:</span>
                <span>{opt.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
