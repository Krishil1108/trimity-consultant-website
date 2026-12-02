'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ABOUT_CONTENT } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  AboutCtaSection,
  AboutHeroStats,
  ExpertiseListSection,
  FounderStandardSection,
  TeamGridSection,
  ValuesSection,
  VisionMissionSection,
  WhoWeAreSection,
} from './AboutShared'

const STATION_X_PCT = [10, 29, 48, 67, 84]

function MetroLineJourney() {
  const reducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [trainPct, setTrainPct] = useState(10)
  const manualLockRef = useRef(false)

  useEffect(() => {
    if (reducedMotion) return

    let rafId: number | null = null
    const updateOnScroll = () => {
      rafId = null
      if (manualLockRef.current) return
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top))
      const p = scrolled / scrollable
      const pct = STATION_X_PCT[0] + p * (STATION_X_PCT[4] - STATION_X_PCT[0])
      setTrainPct(pct)

      let nearest = 0
      let minDist = Infinity
      STATION_X_PCT.forEach((sx, idx) => {
        const d = Math.abs(sx - pct)
        if (d < minDist) {
          minDist = d
          nearest = idx
        }
      })
      setActiveIdx(nearest)
    }

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateOnScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  const jumpToStation = (idx: number) => {
    manualLockRef.current = true
    setActiveIdx(idx)
    setTrainPct(STATION_X_PCT[idx])
    window.setTimeout(() => {
      manualLockRef.current = false
    }, 1200)
  }

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      jumpToStation(Math.min(ABOUT_CONTENT.milestones.length - 1, idx + 1))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      jumpToStation(Math.max(0, idx - 1))
    }
  }

  const activeMilestone = ABOUT_CONTENT.milestones[activeIdx]

  return (
    <section
      ref={sectionRef}
      aria-labelledby="metro-journey-heading"
      className="border-b border-[var(--t-border)] bg-[var(--t-surface)]"
      style={{ minHeight: reducedMotion ? undefined : '165vh' }}
    >
      <div
        className={
          reducedMotion
            ? 'max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16'
            : 'md:sticky md:top-20 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14'
        }
      >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="metro-journey-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              {ABOUT_CONTENT.journeyHeading}
            </h2>
            <p className="text-sm text-[var(--t-ink-muted)] mt-1">
              {ABOUT_CONTENT.journeySubtitle} — Click any station or scroll along the line.
            </p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-blue)]">
            Transit Route Map
          </span>
        </div>

        {/* Desktop Horizontal Metro Map */}
        <div className="hidden md:block relative bg-[var(--t-paper)] border border-[var(--t-border)] px-6 pt-10 pb-8">
          <div className="relative h-48">
            {/* SVG Track Underlying Station Controls */}
            <svg
              viewBox="0 0 1000 180"
              preserveAspectRatio="none"
              className="w-full h-full block"
              aria-hidden="true"
            >
              {/* Main brand track: 2006 (x=100) to 2024 (x=840) */}
              <line
                x1="100"
                y1="90"
                x2="840"
                y2="90"
                stroke="#05699F"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* 2022 Branch to Africa (x=670 -> curve up to y=30, x=760) */}
              <path
                d="M 670 90 Q 690 30 730 30 L 790 30"
                fill="none"
                stroke="#159A7A"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="790" cy="30" r="8" fill="#ffffff" stroke="#159A7A" strokeWidth="4" />

              {/* Dashed future track from 2024 to Next stop (x=840 -> x=950) */}
              <line
                x1="840"
                y1="90"
                x2="950"
                y2="90"
                stroke="#05699F"
                strokeWidth="5"
                strokeDasharray="8 8"
              />
              <circle cx="950" cy="90" r="8" fill="#ffffff" stroke="#05699F" strokeWidth="3" strokeDasharray="3 2" />
            </svg>

            {/* Real HTML Branch & Terminus Labels */}
            <span
              className="absolute top-[10px] left-[79.5%] text-xs font-bold uppercase tracking-[0.12em] text-[#159A7A] whitespace-nowrap"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              Branch: Africa
            </span>
            <span
              className="absolute top-[108px] right-2 max-w-[160px] text-right text-[11px] font-semibold leading-tight text-[var(--t-ink-muted)]"
            >
              Next: delivery centres across India
            </span>

            {/* Interactive Real HTML Station Nodes */}
            {ABOUT_CONTENT.milestones.map((m, idx) => {
              const leftPct = STATION_X_PCT[idx]
              const isActive = idx === activeIdx
              return (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => jumpToStation(idx)}
                  onKeyDown={e => handleKeyDown(e, idx)}
                  aria-pressed={isActive}
                  aria-label={`Station ${m.year}: ${m.title}`}
                  style={{ left: `${leftPct}%`, top: '50%', transform: 'translate(-50%, -50%)' }}
                  className="absolute flex flex-col items-center group focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--t-focus)] cursor-pointer"
                >
                  <span
                    className={`mb-2 text-2xl font-bold transition-colors ${
                      isActive ? 'text-[var(--t-navy)]' : 'text-[var(--t-ink-muted)]'
                    }`}
                    style={{ fontFamily: 'var(--t-font-display)' }}
                  >
                    {m.year}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full bg-white border-[5px] transition-transform ${
                      isActive
                        ? 'border-[var(--t-navy)] scale-125'
                        : 'border-[var(--t-blue)] group-hover:scale-110'
                    }`}
                  />
                  <span className="mt-2.5 text-xs font-semibold text-[var(--t-ink)] max-w-[130px] text-center leading-tight">
                    {m.title}
                  </span>
                </button>
              )
            })}

            {/* Moving Train Marker (hidden under reduced motion) */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                style={{
                  left: `${trainPct}%`,
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  transition: 'left 0.12s linear',
                }}
                className="absolute pointer-events-none z-20"
              >
                <div className="px-2 py-1 bg-[var(--t-navy)] text-white text-[10px] font-bold uppercase tracking-wider border border-white shadow">
                  ▶
                </div>
              </div>
            )}
          </div>

          {/* Expanded Station Card (or All Static Cards for Reduced Motion) */}
          {reducedMotion ? (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-6 pt-6 border-t border-[var(--t-border)]">
              {ABOUT_CONTENT.milestones.map(m => (
                <div key={m.year} className="bg-white border border-[var(--t-border)] p-4">
                  <div
                    className="text-2xl font-bold text-[var(--t-blue)]"
                    style={{ fontFamily: 'var(--t-font-display)' }}
                  >
                    {m.year}
                  </div>
                  <h3 className="text-sm font-bold text-[var(--t-ink)] mt-1">{m.title}</h3>
                  <p className="text-xs text-[var(--t-ink-muted)] mt-1.5 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 bg-white border border-[var(--t-border)] border-l-4 border-l-[var(--t-blue)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span
                  className="text-3xl font-bold text-[var(--t-blue)]"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {activeMilestone.year}
                </span>
                <h3 className="text-xl font-bold text-[var(--t-ink)] mt-0.5">
                  {activeMilestone.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1.5 max-w-2xl">
                  {activeMilestone.description}
                </p>
              </div>
              {activeMilestone.branch && (
                <span className="self-start px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[#e8f6f2] text-[#0d6e57] border border-[#159A7A]">
                  Branch Terminus: {activeMilestone.branch}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Mobile Vertical Metro Map */}
        <div className="md:hidden relative pl-8 border-l-4 border-[var(--t-blue)] ml-3 space-y-5">
          {ABOUT_CONTENT.milestones.map((m, idx) => {
            const isActive = reducedMotion || idx === activeIdx
            return (
              <div key={m.year} className="relative">
                <button
                  type="button"
                  onClick={() => jumpToStation(idx)}
                  onKeyDown={e => handleKeyDown(e, idx)}
                  aria-pressed={isActive}
                  className="w-full text-left bg-[var(--t-paper)] border border-[var(--t-border)] p-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[43px] top-4 w-5 h-5 rounded-full bg-white border-4 ${
                      isActive ? 'border-[var(--t-navy)]' : 'border-[var(--t-blue)]'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-2xl font-bold text-[var(--t-blue)]"
                      style={{ fontFamily: 'var(--t-font-display)' }}
                    >
                      {m.year}
                    </span>
                    {m.branch && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d6e57] px-2 py-0.5 border border-[#159A7A] bg-white">
                        Branch: {m.branch}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[var(--t-ink)] mt-0.5">{m.title}</h3>
                  {isActive && (
                    <p className="text-sm text-[var(--t-ink-muted)] mt-1.5 leading-relaxed">
                      {m.description}
                    </p>
                  )}
                </button>
              </div>
            )
          })}

          <div className="relative pl-4 py-2 border-l-4 border-dashed border-[var(--t-blue)] -ml-[36px] pl-[48px]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)]">
              Next: delivery centres across India
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutMetroLine() {
  return (
    <div>
      <AboutHeroStats />
      <WhoWeAreSection />
      <VisionMissionSection />
      <FounderStandardSection />
      <MetroLineJourney />
      <ExpertiseListSection />
      <TeamGridSection />
      <ValuesSection />
      <AboutCtaSection />
    </div>
  )
}
