'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import OneContinuousLine from '@/components/services/OneContinuousLine'
import tokens from '@/components/services/tokens.module.css'

const DayInBuilding = dynamic(() => import('@/components/services/DayInBuilding'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const ClashReveal = dynamic(() => import('@/components/services/ClashReveal'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const GiantType = dynamic(() => import('@/components/services/GiantType'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})

type OptionId = '1' | '2' | '3' | '4'

const OPTIONS: Array<{ id: OptionId; short: string; name: string }> = [
  { id: '1', short: 'Option 1', name: 'One Continuous Line' },
  { id: '2', short: 'Option 2', name: 'A Day in the Building' },
  { id: '3', short: 'Option 3', name: 'Clash Reveal' },
  { id: '4', short: 'Option 4', name: 'Giant Type' },
]

export default function ServicesPage() {
  const [selected, setSelected] = useState<OptionId>('1')

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('option')
    if (param === '1' || param === '2' || param === '3' || param === '4') {
      setSelected(param)
    }
  }, [])

  const handleSelect = (id: OptionId) => {
    setSelected(id)
    const url = new URL(window.location.href)
    url.searchParams.set('option', id)
    window.history.replaceState({}, '', url.toString())
  }

  return (
    <div className={`${tokens.svcRoot} min-h-screen flex flex-col overflow-x-hidden`}>
      <Navigation />

      {/* Offset for fixed top Navigation (h-16 sm:h-20) */}
      <div className="pt-16 sm:pt-20 flex-1">
        {/* Concept Preview Switcher Bar */}
        <div
          className="border-b border-[var(--svc-border)] bg-[var(--svc-surface)] px-3 py-3 sm:px-6"
          role="region"
          aria-label="Services design concept selector"
        >
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--svc-ink-muted)] whitespace-nowrap">
              Preview Options (1–4)
            </span>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap gap-2" role="tablist" aria-label="Services design options">
              {OPTIONS.map(opt => {
                const active = selected === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelect(opt.id)}
                    className={`px-3 py-2 text-left sm:text-center text-xs sm:text-[13px] font-semibold border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--svc-focus)] ${
                      active
                        ? 'bg-[var(--svc-brand-navy)] border-[var(--svc-brand-navy)] text-white'
                        : 'bg-[var(--svc-paper)] border-[var(--svc-border)] text-[var(--svc-ink)] hover:border-[var(--svc-brand-navy)]'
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

        {/* Active Concept Panel */}
        <main>
          {selected === '1' && <OneContinuousLine />}
          {selected === '2' && <DayInBuilding />}
          {selected === '3' && <ClashReveal />}
          {selected === '4' && <GiantType />}
        </main>
      </div>

      <Footer />
    </div>
  )
}
