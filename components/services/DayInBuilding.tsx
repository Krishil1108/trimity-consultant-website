'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { DisciplineId, FIRM_EXPERIENCE, SERVICES_LIST, SERVICES_PAGE_COPY } from '@/config/services'
import { BimBand, ClosingCta, ProcessStrip, TickIcon, usePrefersReducedMotion } from './ServicesShared'
import styles from './DayInBuilding.module.css'

// Hourly load curves from 06:00 to 24:00 (normalized 0..1)
const HOURLY_LOADS: Record<number, Record<DisciplineId, number>> = {
  6: { hvac: 0.25, electrical: 0.35, plumbing: 0.88, fire: 0.18 },
  7: { hvac: 0.32, electrical: 0.44, plumbing: 0.95, fire: 0.18 },
  8: { hvac: 0.45, electrical: 0.54, plumbing: 0.92, fire: 0.18 },
  9: { hvac: 0.58, electrical: 0.62, plumbing: 0.84, fire: 0.18 },
  10: { hvac: 0.72, electrical: 0.65, plumbing: 0.52, fire: 0.18 },
  11: { hvac: 0.82, electrical: 0.64, plumbing: 0.46, fire: 0.18 },
  12: { hvac: 0.90, electrical: 0.62, plumbing: 0.50, fire: 0.18 },
  13: { hvac: 0.96, electrical: 0.63, plumbing: 0.48, fire: 0.18 },
  14: { hvac: 1.00, electrical: 0.64, plumbing: 0.42, fire: 0.18 },
  15: { hvac: 0.98, electrical: 0.65, plumbing: 0.40, fire: 0.18 },
  16: { hvac: 0.94, electrical: 0.68, plumbing: 0.44, fire: 0.18 },
  17: { hvac: 0.82, electrical: 0.72, plumbing: 0.58, fire: 0.18 },
  18: { hvac: 0.68, electrical: 0.78, plumbing: 0.86, fire: 0.18 },
  19: { hvac: 0.56, electrical: 0.94, plumbing: 0.92, fire: 0.18 },
  20: { hvac: 0.48, electrical: 1.00, plumbing: 0.84, fire: 0.18 },
  21: { hvac: 0.42, electrical: 0.96, plumbing: 0.62, fire: 0.18 },
  22: { hvac: 0.34, electrical: 0.88, plumbing: 0.44, fire: 0.18 },
  23: { hvac: 0.26, electrical: 0.52, plumbing: 0.28, fire: 0.18 },
  24: { hvac: 0.20, electrical: 0.30, plumbing: 0.16, fire: 0.18 },
}

function formatHourLabel(hour: number): string {
  if (hour === 24 || hour === 0) return '12 AM'
  if (hour === 12) return '12 PM'
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`
}

function getSkyPalette(hour: number): { sky: string; band: string; windowsLit: boolean } {
  if (hour >= 6 && hour <= 8) return { sky: '#D6E8FA', band: 'Morning Peak', windowsLit: false }
  if (hour >= 9 && hour <= 16) return { sky: '#E9F3FC', band: 'Midday Sun', windowsLit: false }
  if (hour >= 17 && hour <= 18) return { sky: '#F1E1CD', band: 'Evening Transition', windowsLit: hour === 18 }
  if (hour >= 19 && hour <= 22) return { sky: '#182A46', band: 'Night Peak', windowsLit: true }
  return { sky: '#0E192E', band: 'Late Standby', windowsLit: false }
}

function getHourCaption(hour: number, peakId: DisciplineId): string {
  const label = formatHourLabel(hour)
  if (peakId === 'plumbing' && hour <= 9) {
    return `${label}: Morning water demand surges. Hydro-pneumatic zoning keeps pressure steady across every floor.`
  }
  if (peakId === 'plumbing') {
    return `${label}: Evening domestic water use climbs while drainage and STP recycling balance outflow.`
  }
  if (peakId === 'hvac' && hour >= 13 && hour <= 16) {
    return `${label}: Cooling load peaks. This is where chiller sizing and VRF zoning matter.`
  }
  if (peakId === 'hvac') {
    return `${label}: Thermal load ramps up across facades; conditioned air volume adjusts per occupancy zone.`
  }
  if (peakId === 'electrical' && hour >= 19 && hour <= 22) {
    return `${label}: Lighting and evening electrical demand peak. Load balancing and DG synchronization carry the grid.`
  }
  if (peakId === 'electrical') {
    return `${label}: HVAC tapers down while architectural lighting and security ELV take primary load.`
  }
  return `${label}: Occupants rest while Fire Fighting mains, sprinklers, and alarms hold continuous armed readiness.`
}

export default function DayInBuilding() {
  const reducedMotion = usePrefersReducedMotion()
  const [hour, setHour] = useState(14)
  const [playing, setPlaying] = useState(false)
  const [expandedId, setExpandedId] = useState<DisciplineId | null>('hvac')

  useEffect(() => {
    if (reducedMotion) {
      setPlaying(false)
      return
    }
    if (!playing) return
    const timer = window.setInterval(() => {
      setHour(prev => (prev >= 24 ? 6 : prev + 1))
    }, 950)
    return () => window.clearInterval(timer)
  }, [playing, reducedMotion])

  const loads = HOURLY_LOADS[hour] ?? HOURLY_LOADS[14]

  const activePeakId: DisciplineId = useMemo(() => {
    if (hour >= 23) return 'fire'
    let best: DisciplineId = 'hvac'
    let maxVal = -1
    ;(['hvac', 'electrical', 'plumbing'] as const).forEach(k => {
      if (loads[k] > maxVal) {
        maxVal = loads[k]
        best = k
      }
    })
    return best
  }, [hour, loads])

  const { sky, band, windowsLit } = getSkyPalette(hour)
  const caption = getHourCaption(hour, activePeakId)

  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <span className={styles.kicker}>
          {SERVICES_PAGE_COPY.proofLine} • {FIRM_EXPERIENCE.experienceBadge}
        </span>
        <h1 className={styles.h1}>{SERVICES_PAGE_COPY.h1}</h1>
        <p className={styles.subtitle}>{SERVICES_PAGE_COPY.subtitle}</p>
      </header>

      <div className={styles.container}>
        {/* Interactive Time-of-Day Simulator */}
        <section className={styles.simCard} aria-label="A Day in the Building Load Simulator">
          <div className={styles.sliderDock}>
            <div className={styles.sliderHeader}>
              <div className={styles.timeReadout}>
                <span className={styles.timeDigits}>{String(hour).padStart(2, '0')}:00</span>
                <span className={styles.timeBand}>{band}</span>
              </div>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPlaying(p => !p)}
                  className={styles.playBtn}
                  aria-pressed={playing}
                >
                  {playing ? 'Pause cycle' : 'Play 24h cycle'}
                </button>
              )}
            </div>

            <div className={styles.rangeTrackWrap}>
              <label htmlFor="day-hour-slider" className="sr-only">
                Select time of day between 06:00 and 24:00
              </label>
              <input
                id="day-hour-slider"
                type="range"
                min={6}
                max={24}
                step={1}
                value={hour}
                onChange={e => {
                  setPlaying(false)
                  setHour(Number(e.target.value))
                }}
                aria-valuetext={`${formatHourLabel(hour)} — ${band}`}
                className={styles.rangeInput}
              />
              <div className={styles.ticksRow} aria-hidden="true">
                <span>06:00</span>
                <span>10:00</span>
                <span>14:00</span>
                <span>19:00</span>
                <span>24:00</span>
              </div>
            </div>
          </div>

          <div className={styles.simGrid}>
            {/* Flat Architectural Building Elevation SVG */}
            <svg
              viewBox="0 0 420 290"
              className={styles.elevSvg}
              role="img"
              aria-label={`Flat building elevation at ${String(hour).padStart(2, '0')}:00 showing building systems activity`}
            >
              <rect width="420" height="290" fill={sky} />
              {/* Flat horizon / ground */}
              <rect x="0" y="254" width="420" height="36" fill="#C7D6E6" />
              <line x1="0" y1="254" x2="420" y2="254" stroke="#6E87A3" strokeWidth="2" />

              {/* Rooftop Overhead Water Tank (Plumbing) */}
              <rect x="275" y="42" width="54" height="28" fill="#E3EEF8" stroke="#159A7A" strokeWidth="2" />
              <rect
                x="277"
                y={44 + (1 - loads.plumbing) * 18}
                width="50"
                height={24 - (1 - loads.plumbing) * 18}
                fill="#159A7A"
                fillOpacity="0.35"
              />

              {/* Rooftop HVAC Chiller Unit */}
              <rect x="92" y="46" width="76" height="24" fill="#E3EEF8" stroke="#2F7FD1" strokeWidth="2" />
              <rect
                x="96"
                y="52"
                width={68 * loads.hvac}
                height="12"
                fill="#2F7FD1"
                fillOpacity="0.5"
              />

              {/* Main Building Elevation Shell */}
              <rect x="78" y="70" width="264" height="184" fill="#FFFFFF" stroke="#0D1B33" strokeWidth="2" />

              {/* Vertical Service Risers shown along shaft margins */}
              <line x1="90" y1="70" x2="90" y2="254" stroke="#2F7FD1" strokeWidth="4" strokeOpacity={0.25 + loads.hvac * 0.75} />
              <line x1="330" y1="70" x2="330" y2="254" stroke="#159A7A" strokeWidth="3.5" strokeOpacity={0.25 + loads.plumbing * 0.75} />
              <line x1="318" y1="70" x2="318" y2="254" stroke="#E8A317" strokeWidth="2.5" strokeOpacity={0.25 + loads.electrical * 0.75} />
              <line x1="102" y1="70" x2="102" y2="254" stroke="#D93A36" strokeWidth="3" />

              {/* 4 Floor Levels with Clean Flat Windows */}
              {[0, 1, 2, 3].map(floor => {
                const fy = 82 + floor * 43
                return (
                  <g key={floor}>
                    <line x1="78" y1={fy + 38} x2="342" y2={fy + 38} stroke="#D4DFEC" strokeWidth="1.5" />
                    {[0, 1, 2, 3, 4].map(col => {
                      const wx = 114 + col * 39
                      const lit = windowsLit && ((floor + col) % 3 !== 0 || hour <= 21)
                      return (
                        <rect
                          key={col}
                          x={wx}
                          y={fy}
                          width="26"
                          height="28"
                          fill={lit ? '#F7CA63' : '#5889B4'}
                          stroke="#0D1B33"
                          strokeWidth="1.2"
                        />
                      )
                    })}
                  </g>
                )
              })}

              {/* Fire Standby Lamp */}
              <circle cx="102" cy="242" r="5" fill="#D93A36" />
            </svg>

            {/* Four Live Meters */}
            <div className={styles.metersStack}>
              {SERVICES_LIST.map(svc => {
                const val = loads[svc.id]
                const pct = Math.round(val * 100)
                return (
                  <div key={svc.id} className={styles.meterRow}>
                    <div className={styles.meterTop}>
                      <span className={styles.meterName}>
                        {svc.id === 'hvac' && 'HVAC Cooling Load'}
                        {svc.id === 'electrical' && 'Electrical Demand'}
                        {svc.id === 'plumbing' && 'Water Demand'}
                        {svc.id === 'fire' && 'Fire Protection'}
                      </span>
                      {svc.id === 'fire' ? (
                        <span className={styles.armedBadge}>
                          <span
                            aria-hidden="true"
                            style={{
                              display: 'inline-block',
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              background: '#D93A36',
                            }}
                          />
                          System Armed
                        </span>
                      ) : (
                        <span className={styles.meterVal}>{pct}%</span>
                      )}
                    </div>
                    <div className={styles.meterBarBg}>
                      <div
                        className={styles.meterBarFill}
                        style={{
                          backgroundColor: svc.accentHex,
                          transform: `scaleX(${val})`,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <p className={styles.captionBox} aria-live="polite">
            {caption}
          </p>
        </section>

        {/* Expandable Service Cards */}
        <section aria-label="Building systems details" className={styles.cardsGrid}>
          {SERVICES_LIST.map(svc => {
            const isPeak = svc.id === activePeakId
            const isOpen = expandedId === svc.id
            const panelId = `day-panel-${svc.id}`

            return (
              <article
                key={svc.id}
                className={`${styles.serviceCard} ${isPeak ? styles.serviceCardActive : ''}`}
                style={{ '--card-accent': svc.accentHex } as React.CSSProperties}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpandedId(prev => (prev === svc.id ? null : svc.id))}
                  className={styles.cardHeaderBtn}
                >
                  <div>
                    <div className={styles.cardNum}>{svc.number}</div>
                    <h2 className={styles.cardTitle}>{svc.title}</h2>
                    <p className={styles.cardSub}>{svc.subtitle}</p>
                    {isPeak && <span className={styles.peakTag}>Highest active load now</span>}
                  </div>
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: 'var(--svc-ink-muted)',
                      lineHeight: 1,
                      paddingTop: 4,
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div
                  id={panelId}
                  className={isOpen ? styles.cardBody : styles.cardBodyHidden}
                >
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
                  <Link href="/contact" className={styles.cardLink} tabIndex={isOpen ? 0 : -1}>
                    Discuss this service →
                  </Link>
                </div>
              </article>
            )
          })}
        </section>

        <BimBand />
        <ProcessStrip />
      </div>

      <ClosingCta />
    </div>
  )
}
