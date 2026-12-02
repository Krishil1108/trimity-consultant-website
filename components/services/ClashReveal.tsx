'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FIRM_EXPERIENCE, SERVICES_LIST, SERVICES_PAGE_COPY } from '@/config/services'
import { ClosingCta, ProcessStrip, TickIcon, usePrefersReducedMotion } from './ServicesShared'
import styles from './ClashReveal.module.css'

export interface ClashRevealProps {
  /** Optional real Revit/BIM before-coordination image replacing default SVG */
  beforeSrc?: string
  /** Optional real Revit/BIM after-coordination image replacing default SVG */
  afterSrc?: string
}

function CeilingSectionSvg({ coordinated }: { coordinated: boolean }) {
  return (
    <svg
      viewBox="0 0 960 420"
      preserveAspectRatio="xMidYMid slice"
      className={styles.layerSvg}
      role="img"
      aria-label={
        coordinated
          ? 'Ceiling void section after BIM coordination showing separated HVAC ducts, cable trays, plumbing pipes and sprinkler line'
          : 'Ceiling void section before coordination showing overlapping MEPF ducts, pipes and cable trays with clash markers'
      }
    >
      {/* Background drafting grid */}
      <rect width="960" height="420" fill={coordinated ? '#0B182D' : '#161724'} />
      <g stroke={coordinated ? 'rgba(125,180,240,0.1)' : 'rgba(235,120,120,0.1)'} strokeWidth="1">
        {[0, 60, 120, 180, 240, 300, 360].map(y => (
          <line key={`h-${y}`} x1="0" y1={y} x2="960" y2={y} />
        ))}
        {[0, 120, 240, 360, 480, 600, 720, 840].map(x => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="420" />
        ))}
      </g>

      {/* Top Structural Slab */}
      <rect x="0" y="0" width="960" height="52" fill="#293B56" />
      <line x1="0" y1="52" x2="960" y2="52" stroke="#7A96B8" strokeWidth="2" />
      <text x="24" y="32" fill="#C4D7EC" fontSize="13" fontWeight="700" letterSpacing="2">
        STRUCTURAL RCC SLAB SOFFIT
      </text>

      {/* Bottom False Ceiling Datum */}
      <rect x="0" y="368" width="960" height="52" fill="#1F2E44" />
      <line x1="0" y1="368" x2="960" y2="368" stroke="#7A96B8" strokeWidth="2" />
      <text x="24" y="398" fill="#C4D7EC" fontSize="13" fontWeight="700" letterSpacing="2">
        FALSE CEILING LEVEL (CLEAR PLENUM)
      </text>

      {coordinated ? (
        /* AFTER COORDINATION — Clean Non-Overlapping Layers */
        <g>
          {/* Tier 1: Rectangular HVAC Ducts */}
          <rect x="50" y="76" width="860" height="56" fill="rgba(47,127,209,0.22)" stroke="#2F7FD1" strokeWidth="3" />
          <rect x="80" y="90" width="210" height="28" fill="#2F7FD1" fillOpacity="0.45" stroke="#7BC0FF" strokeWidth="1.5" />
          <rect x="360" y="90" width="230" height="28" fill="#2F7FD1" fillOpacity="0.45" stroke="#7BC0FF" strokeWidth="1.5" />
          <rect x="660" y="90" width="210" height="28" fill="#2F7FD1" fillOpacity="0.45" stroke="#7BC0FF" strokeWidth="1.5" />
          <text x="64" y="69" fill="#7BC0FF" fontSize="11" fontWeight="700">
            ZONE 01 — HVAC DUCT PLENUM
          </text>

          {/* Tier 2: Electrical Cable Trays (thin bars) */}
          <rect x="50" y="164" width="860" height="10" fill="#E8A317" />
          <rect x="50" y="182" width="860" height="8" fill="#F4C152" />
          {[140, 320, 500, 680, 840].map(x => (
            <line key={x} x1={x} y1="52" x2={x} y2="190" stroke="rgba(232,163,23,0.45)" strokeWidth="1.5" />
          ))}
          <text x="64" y="156" fill="#F9CF70" fontSize="11" fontWeight="700">
            ZONE 02 — HT / LT & ELV CABLE TRAYS
          </text>

          {/* Tier 3: Round Plumbing Pipes */}
          <line x1="50" y1="238" x2="910" y2="238" stroke="#159A7A" strokeWidth="10" />
          {[180, 380, 580, 780].map(x => (
            <g key={x}>
              <circle cx={x} cy="238" r="18" fill="#0B182D" stroke="#159A7A" strokeWidth="4" />
              <circle cx={x} cy="238" r="7" fill="#59DFC0" />
            </g>
          ))}
          <text x="64" y="214" fill="#6BE6C7" fontSize="11" fontWeight="700">
            ZONE 03 — WATER & DRAINAGE PIPING
          </text>

          {/* Tier 4: Fire Sprinkler Main & Pendants */}
          <line x1="50" y1="308" x2="910" y2="308" stroke="#D93A36" strokeWidth="7" />
          {[130, 310, 490, 670, 830].map(x => (
            <g key={x}>
              <line x1={x} y1="308" x2={x} y2="368" stroke="#D93A36" strokeWidth="3.5" />
              <rect x={x - 6} y="362" width="12" height="6" fill="#FF7975" />
            </g>
          ))}
          <text x="64" y="295" fill="#FF8A87" fontSize="11" fontWeight="700">
            ZONE 04 — FIRE SPRINKLER CLEARANCE
          </text>
        </g>
      ) : (
        /* BEFORE COORDINATION — Colliding Layers & Clash Targets */
        <g>
          {/* Tilted / misaligned HVAC ducts hitting plumbing & sprinkler lines */}
          <rect x="40" y="138" width="440" height="72" fill="rgba(47,127,209,0.28)" stroke="#2F7FD1" strokeWidth="3" />
          <rect x="460" y="102" width="460" height="80" fill="rgba(47,127,209,0.28)" stroke="#2F7FD1" strokeWidth="3" />

          {/* Plumbing pipes cutting directly through ducts */}
          <line x1="40" y1="168" x2="920" y2="218" stroke="#159A7A" strokeWidth="11" />
          {[220, 420, 620, 800].map(x => (
            <circle key={x} cx={x} cy={176 + (x - 40) * 0.055} r="19" fill="#161724" stroke="#159A7A" strokeWidth="4" />
          ))}

          {/* Electrical tray slicing across duct drop and sprinkler line */}
          <rect x="50" y="198" width="860" height="11" fill="#E8A317" />
          <line x1="180" y1="52" x2="260" y2="368" stroke="#E8A317" strokeWidth="3" />

          {/* Fire main colliding at mid void */}
          <line x1="40" y1="158" x2="920" y2="260" stroke="#D93A36" strokeWidth="7" />
          {[140, 320, 520, 740].map(x => (
            <line key={x} x1={x} y1={164 + (x - 40) * 0.11} x2={x} y2="368" stroke="#D93A36" strokeWidth="3" />
          ))}

          {/* Pulsing Red Clash Indicators */}
          {[
            [220, 178],
            [320, 198],
            [420, 189],
            [520, 206],
            [620, 180],
            [740, 232],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="24"
                fill="rgba(217,58,54,0.28)"
                stroke="#FF4B47"
                strokeWidth="2.5"
                className={styles.clashMarker}
              />
              <path
                d={`M ${cx - 6} ${cy - 6} L ${cx + 6} ${cy + 6} M ${cx + 6} ${cy - 6} L ${cx - 6} ${cy + 6}`}
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

export default function ClashReveal({ beforeSrc, afterSrc }: ClashRevealProps) {
  const reducedMotion = usePrefersReducedMotion()
  const stageRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState(50)
  const draggingRef = useRef(false)
  const interactedRef = useRef(false)

  // Automatic single demo sweep on load (skipped when reduced motion is enabled)
  useEffect(() => {
    if (reducedMotion) {
      setPos(50)
      return
    }

    let rafId: number | null = null
    const start = performance.now()

    const sweep = (now: number) => {
      if (interactedRef.current) return
      const elapsed = now - start
      const duration = 2200
      if (elapsed >= duration) {
        setPos(50)
        return
      }
      const p = elapsed / duration
      // Smooth sine sweep: 50 -> 82 -> 18 -> 50
      const value = 50 + Math.sin(p * Math.PI * 2) * 34
      setPos(value)
      rafId = requestAnimationFrame(sweep)
    }

    rafId = requestAnimationFrame(sweep)
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const r = stage.getBoundingClientRect()
    if (r.width <= 0) return
    const next = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100))
    setPos(next)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    interactedRef.current = true
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    interactedRef.current = true
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPos(p => Math.max(0, p - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPos(p => Math.min(100, p + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPos(100)
    }
  }

  const clashCount = pos <= 6 ? 0 : Math.round((pos / 100) * 37)

  return (
    <div className={styles.wrap}>
      {/* Hero Band with Clash Reveal Slider */}
      <header className={styles.heroBand}>
        <div className={styles.heroInner}>
          <div className={styles.headerRow}>
            <span className={styles.kicker}>
              {SERVICES_PAGE_COPY.proofLine} • {FIRM_EXPERIENCE.experienceBadge}
            </span>
            <h1 className={styles.h1}>{SERVICES_PAGE_COPY.h1}</h1>
            <p className={styles.bandHeadline}>Fix it on screen, not on site.</p>
            <p className={styles.subtitle}>{SERVICES_PAGE_COPY.subtitle}</p>
          </div>

          <div className={styles.sliderTopBar}>
            <div className={styles.sideLabels}>
              <span className={styles.beforeBadge}>Before coordination</span>
              <span aria-hidden="true" style={{ color: 'var(--svc-border-strong)' }}>
                /
              </span>
              <span className={styles.afterBadge}>After coordination</span>
            </div>

            <div
              className={`${styles.clashCounter} ${
                clashCount === 0 ? styles.clashCounterZero : styles.clashCounterActive
              }`}
              aria-live="polite"
            >
              {clashCount === 0 && <TickIcon color="#159A7A" size={16} />}
              <span>
                {clashCount === 0 ? '0 clashes' : `${clashCount} clashes`}
              </span>
            </div>
          </div>

          <div
            ref={stageRef}
            className={styles.stage}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Right / Coordinated Layer */}
            <div className={styles.layerAfter}>
              {afterSrc ? (
                <img
                  src={afterSrc}
                  alt="Coordinated BIM ceiling void layers"
                  className={styles.layerImg}
                />
              ) : (
                <CeilingSectionSvg coordinated={true} />
              )}
            </div>

            {/* Left / Uncoordinated Clashing Layer */}
            <div
              className={styles.layerBefore}
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              {beforeSrc ? (
                <img
                  src={beforeSrc}
                  alt="Uncoordinated ceiling void with MEPF clashes"
                  className={styles.layerImg}
                />
              ) : (
                <CeilingSectionSvg coordinated={false} />
              )}
            </div>

            <div className={styles.dividerLine} style={{ left: `${pos}%` }} />

            <button
              type="button"
              role="slider"
              aria-label="Drag to compare before and after MEPF clash coordination"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              aria-valuetext={
                clashCount === 0
                  ? '0 clashes, fully coordinated view'
                  : `${clashCount} clashes visible`
              }
              className={styles.handleBtn}
              style={{ left: `${pos}%` }}
              onKeyDown={handleKeyDown}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M7 5L3 10L7 15M13 5L17 10L13 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <p className={styles.sliderHint}>
            Drag or use Left / Right arrow keys. Slide left to resolve ceiling void clashes.
          </p>
        </div>
      </header>

      {/* Four Service Cards + BIM as Fifth Card */}
      <div className={styles.bodyWrap}>
        <section aria-label="MEPF Engineering Services" className={styles.cardsGrid}>
          {SERVICES_LIST.map(svc => (
            <article
              key={svc.id}
              className={styles.card}
              style={{ '--card-accent': svc.accentHex } as React.CSSProperties}
            >
              <div>
                <div className={styles.cardNum}>{svc.number}</div>
                <h2 className={styles.cardTitle}>{svc.title}</h2>
                <p className={styles.cardSub}>{svc.subtitle}</p>
                <p className={styles.coordNote}>{svc.coordinationNote}</p>
                <p className={styles.cardDesc}>{svc.description}</p>
                <ul className={styles.keyList}>
                  {svc.keyServices.map(item => (
                    <li key={item} className={styles.keyItem}>
                      <span className="mt-0.5">
                        <TickIcon color={svc.accentHex} size={15} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contact" className={styles.cardLink}>
                Discuss this service →
              </Link>
            </article>
          ))}

          {/* BIM Item as the Fifth Card */}
          <article className={styles.bimCard}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--svc-brand-blue)',
              }}
            >
              05 — {SERVICES_PAGE_COPY.bim.label}
            </div>
            <h2 className={styles.cardTitle}>{SERVICES_PAGE_COPY.bim.text}</h2>
            <p className={styles.cardDesc} style={{ marginBottom: 4 }}>
              Every HVAC duct, cable tray, plumbing slope, and sprinkler branch is spatially verified inside coordinated sections prior to GFC issue.
            </p>
          </article>
        </section>

        <ProcessStrip />
      </div>

      <ClosingCta />
    </div>
  )
}
