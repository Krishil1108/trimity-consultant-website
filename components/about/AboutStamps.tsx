'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { ABOUT_CONTENT, COMPANY_CONFIG } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  AboutCtaSection,
  AboutHeroStats,
  ExpertiseListSection,
  TeamGridSection,
  ValuesSection,
  VerticalTimelineSection,
  VisionMissionSection,
  WhoWeAreSection,
} from './AboutShared'
import styles from './AboutStamps.module.css'

function CertificateFounderSection() {
  const reducedMotion = usePrefersReducedMotion()
  const filterId = useId()
  const certRef = useRef<HTMLElement | null>(null)
  const [stamped, setStamped] = useState(false)
  const { founder } = ABOUT_CONTENT

  useEffect(() => {
    if (reducedMotion) {
      setStamped(true)
      return
    }
    const el = certRef.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => {
        if (entries[0]?.isIntersecting) {
          setStamped(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reducedMotion])

  const seals = [
    {
      text: 'IGBC Accredited Professional (IGBC-AP)',
      color: '#159A7A',
      rot: '-3.5deg',
      shape: 'pill',
    },
    {
      text: 'Member, Indian Plumbing Association',
      color: '#05699F',
      rot: '2.8deg',
      shape: 'rect',
    },
    {
      text: 'Member, Fire & Safety Association of India',
      color: '#D93A36',
      rot: '-2deg',
      shape: 'rect',
    },
    {
      text: `${COMPANY_CONFIG.founderProjectsLed} Projects Led`,
      color: '#0D1B33',
      rot: '3.5deg',
      shape: 'box',
    },
    {
      text: `${COMPANY_CONFIG.founderYears} Years`,
      color: '#B4690E',
      rot: '-4deg',
      shape: 'box',
    },
  ]

  return (
    <section
      ref={certRef}
      aria-labelledby="cert-founder-name"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      {/* Tiny hidden SVG ink displacement filter for authentic rubber-stamp edges */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
        </defs>
      </svg>

      {/* Paper Certificate Sheet */}
      <div className="bg-[#FAF7EE] border-2 border-[#B8AD95] p-3 sm:p-5 shadow-sm">
        <div className="border border-[#C9BFA7] p-5 sm:p-9 bg-[#FCFBF6]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#D8D0BE] text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5444]">
            <span>Trimity Consultants • Principal Engineering Dossier</span>
            <span>Practice Established {COMPANY_CONFIG.foundedYear}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Portrait */}
            <div className="lg:col-span-4">
              <div className="border-2 border-[#C2B79E] bg-white p-2 inline-block">
                <img
                  src={founder.photo}
                  alt={founder.name}
                  className="w-48 h-56 sm:w-56 sm:h-64 object-cover"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5444] mt-3">
                Civil Engineer • Utility Consultancy
              </p>
            </div>

            {/* Right Bio, Printed Lines & Thudding Rubber-Stamp Seals */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <h2
                  id="cert-founder-name"
                  className="text-4xl sm:text-5xl font-extrabold text-[var(--t-navy)] leading-none"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {founder.name}
                </h2>
                <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--t-blue)] mt-1">
                  Founder & Principal MEPF Consultant
                </p>
              </div>

              <p className="text-base text-[var(--t-ink)] leading-relaxed">{founder.bio}</p>

              {/* Printed Ledger Bullet Lines */}
              <ul className="space-y-2 border-y border-[#E2DAC8] py-4">
                {founder.bullets.map((line, i) => (
                  <li
                    key={line}
                    className="flex items-baseline gap-3 text-sm text-[var(--t-ink)] border-b border-dotted border-[#D8D0BE] pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[11px] font-bold text-[#6F6654]">0{i + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {/* Rubber-Stamp Seals Grid */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6F6654] mb-3">
                  Verified Credentials & Practice Record
                </p>
                <div className="flex flex-wrap gap-3.5 items-center pt-1">
                  {seals.map((seal, idx) => {
                    const cls = reducedMotion
                      ? styles.stampStatic
                      : stamped
                      ? styles.stampAnimated
                      : styles.stampInitial

                    return (
                      <div
                        key={seal.text}
                        className={`${cls} px-3.5 py-2 border-[2.5px] font-bold uppercase tracking-[0.07em] text-xs leading-tight select-none bg-[#FAF7EE]/80`}
                        style={
                          {
                            '--stamp-rot': seal.rot,
                            borderColor: seal.color,
                            color: seal.color,
                            borderStyle: seal.shape === 'pill' ? 'double' : 'solid',
                            borderWidth: seal.shape === 'pill' ? '4px' : '2.5px',
                            animationDelay:
                              !reducedMotion && stamped ? `${idx * 130}ms` : undefined,
                            filter: `url(#${filterId})`,
                          } as React.CSSProperties
                        }
                      >
                        {seal.text}
                      </div>
                    )
                  })}
                </div>
              </div>

              <blockquote className="pt-2 text-sm italic text-[#4E4739]">
                “{founder.quote}”
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutStamps() {
  return (
    <div>
      <AboutHeroStats />
      <WhoWeAreSection stampedChips={true} />
      <VisionMissionSection />
      <CertificateFounderSection />
      <VerticalTimelineSection />
      <ExpertiseListSection />
      <TeamGridSection />
      <ValuesSection />
      <AboutCtaSection />
    </div>
  )
}
