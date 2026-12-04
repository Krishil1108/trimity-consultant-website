'use client'

import React, { useMemo, useState } from 'react'
import { ABOUT_CONTENT } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  AFRICA_COUNTRIES,
  AFRICA_HUB,
  AtlasCity,
  CITIES,
  CONTEXT_COUNTRIES,
  HQ,
  INDIA_PLATE1_PATH,
  INDIA_STATES,
  PLANNED,
  PLATE1,
  PLATE2,
  PlateSpec,
  SRILANKA_P2_PATH,
} from './footprintData'
import {
  AboutCtaSection,
  AboutHeroStats,
  ExpertiseListSection,
  FounderStandardSection,
  TeamGridSection,
  ValuesSection,
  VerticalTimelineSection,
  WhoWeAreSection,
} from './AboutShared'
import './footprintMap.css'

const rad = (deg: number) => (deg * Math.PI) / 180
const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + rad(Math.max(-85, Math.min(85, lat))) / 2))

function projectMerc(P: PlateSpec, lon: number, lat: number): [number, number] {
  const xMin = P.lon[0]
  const xSpan = P.lon[1] - P.lon[0]
  const yTop = mercY(P.lat[1])
  const yBot = mercY(P.lat[0])
  const ySpan = yTop - yBot
  const s = Math.min(P.w / rad(xSpan), P.h / ySpan)
  const ox = (P.w - rad(xSpan) * s) / 2
  const oy = (P.h - ySpan * s) / 2
  return [ox + rad(lon - xMin) * s, oy + (yTop - mercY(lat)) * s]
}

function haversineKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2
  return Math.round(12742 * Math.asin(Math.sqrt(h)))
}

function fmtCoords(c: { lat: number; lon: number }): string {
  return `${Math.abs(c.lat).toFixed(2)}°${c.lat >= 0 ? 'N' : 'S'}, ${Math.abs(c.lon).toFixed(2)}°E`
}

function MercatorGrid({ P, step }: { P: PlateSpec; step: number }) {
  const lonLines: number[] = []
  for (let lo = Math.ceil(P.lon[0] / step) * step; lo <= P.lon[1]; lo += step) {
    lonLines.push(lo)
  }
  const latLines: number[] = []
  for (let la = Math.ceil(P.lat[0] / step) * step; la <= P.lat[1]; la += step) {
    latLines.push(la)
  }

  return (
    <g className="fpm-grid" aria-hidden="true">
      {lonLines.map(lo => {
        const [x] = projectMerc(P, lo, 0)
        const lonLbl = lo === 0 ? '0°' : lo < 0 ? `${Math.abs(lo)}°W` : `${lo}°E`
        return (
          <g key={`lo-${lo}`}>
            <line x1={x} y1={0} x2={x} y2={P.h} />
            <text x={x + 4} y={P.h - 8}>
              {lonLbl}
            </text>
          </g>
        )
      })}
      {latLines.map(la => {
        const [, y] = projectMerc(P, 0, la)
        const lbl = la === 0 ? '0° EQ' : `${Math.abs(la)}°${la > 0 ? 'N' : 'S'}`
        return (
          <g key={`la-${la}`}>
            <line x1={0} y1={y} x2={P.w} y2={y} strokeDasharray={la === 0 ? '4 4' : undefined} />
            <text x={6} y={y - 4}>
              {lbl}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export interface AboutFootprintMapProps {
  initialMode?: 'delivered' | 'mission'
}

function FootprintCenterpiece({ initialMode = 'delivered' }: AboutFootprintMapProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [mode, setMode] = useState<'delivered' | 'mission'>(initialMode)
  const [lockedId, setLockedId] = useState<string>('hq')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  const activeId = hoveredId ?? lockedId
  const allCities: AtlasCity[] = useMemo(() => [...CITIES, AFRICA_HUB], [])
  const currentCity = allCities.find(c => c.id === activeId) || HQ

  // Plate 1 geometry & anchors
  const hqP1 = projectMerc(PLATE1, HQ.lon, HQ.lat)
  const afP1 = projectMerc(PLATE1, AFRICA_HUB.lon, AFRICA_HUB.lat)
  const arcCtrl = [(hqP1[0] + afP1[0]) * 0.5, Math.min(hqP1[1], afP1[1]) - 110]
  const arcD = `M${afP1[0].toFixed(1)},${afP1[1].toFixed(1)} Q${arcCtrl[0].toFixed(1)},${arcCtrl[1].toFixed(1)} ${hqP1[0].toFixed(1)},${hqP1[1].toFixed(1)}`
  const [fx1, fy1] = projectMerc(PLATE1, PLATE2.lon[0], PLATE2.lat[1])
  const [fx2, fy2] = projectMerc(PLATE1, PLATE2.lon[1], PLATE2.lat[0])

  // Plate 2 HQ & Tropic
  const hqP2 = projectMerc(PLATE2, HQ.lon, HQ.lat)
  const tropicY = projectMerc(PLATE2, 72, 23.44)[1]

  const selectMode = (nextMode: 'delivered' | 'mission') => {
    setMode(nextMode)
  }

  const handlePinKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setLockedId(id)
      setHoveredId(id)
    }
  }

  const roleLabel =
    currentCity.kind === 'hq'
      ? 'Headquarters'
      : currentCity.kind === 'africa'
        ? 'Africa Corridor'
        : 'Active Corridor'

  return (
    <section
      aria-labelledby="footprint-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 border-b border-[var(--t-border)]"
    >
      <div className="mb-6">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--t-blue)] mb-1">
          Geographic Presence & Delivery Network
        </span>
        <h2
          id="footprint-heading"
          className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[var(--t-navy)] leading-tight"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          India &amp; Africa Engineering Footprint
        </h2>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
          Headquartered in Ahmedabad, delivering coordinated MEPF infrastructure across India and Africa.
        </p>
      </div>

      {/* Trimity Footprint Atlas Container */}
      <div className="fpm" data-mode={mode}>
        <div className="fpm-bar">
          <span>CORRIDOR ATLAS // AFRICA &amp; INDIA MEPF NETWORK</span>
          <div className="fpm-toggle" role="group" aria-label="Map mode">
            <button
              type="button"
              aria-pressed={mode === 'delivered'}
              onClick={() => selectMode('delivered')}
            >
              Delivered corridors
            </button>
            <button
              type="button"
              aria-pressed={mode === 'mission'}
              onClick={() => selectMode('mission')}
            >
              Mission expansion
            </button>
          </div>
        </div>

        <div className="fpm-plates">
          {/* Plate 01: India–Africa Corridor */}
          <figure>
            <figcaption>
              <b>PLATE 01 • INDIA–AFRICA CORRIDOR</b>
              <i>ARABIAN SEA &amp; EAST AFRICA</i>
            </figcaption>
            <svg
              viewBox={`0 0 ${PLATE1.w} ${PLATE1.h}`}
              role="img"
              aria-label="Map of Africa and India showing the delivery corridor from Ahmedabad HQ to Africa"
            >
              <defs>
                <radialGradient id="fpm-sea" cx="55%" cy="45%" r="75%">
                  <stop offset="0%" stopColor="#0f2a52" />
                  <stop offset="100%" stopColor="#050d1c" />
                </radialGradient>
                <pattern id="fpm-dots" width="9" height="9" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.9" fill="#6aa8ff" opacity="0.2" />
                </pattern>
              </defs>

              <rect width={PLATE1.w} height={PLATE1.h} fill="url(#fpm-sea)" />
              <MercatorGrid P={PLATE1} step={20} />

              {/* Surrounding Eurasia & Middle East Backdrop */}
              <g className="fpm-ctx" aria-hidden="true">
                {CONTEXT_COUNTRIES.map((c, idx) => (
                  <path key={`${c.name}-${idx}`} d={c.d} />
                ))}
              </g>

              {/* African Countries (highlighting East Africa served corridor) */}
              <g className="fpm-land">
                {AFRICA_COUNTRIES.map((c, idx) => (
                  <path key={`${c.name}-${idx}`} d={c.d} className={c.served ? 'served' : undefined}>
                    <title>{c.name}</title>
                  </path>
                ))}
              </g>

              {/* Official India Outline on Plate 1 */}
              <path d={INDIA_PLATE1_PATH} className="fpm-india-p1" />

              <text
                className="fpm-sea-label"
                x={projectMerc(PLATE1, 59, 10)[0]}
                y={projectMerc(PLATE1, 59, 10)[1]}
              >
                ARABIAN SEA
              </text>
              <text
                className="fpm-cont"
                x={projectMerc(PLATE1, 18, 8)[0]}
                y={projectMerc(PLATE1, 18, 8)[1]}
              >
                AFRICA
              </text>

              {/* Zoom frustum matching Plate 02 extents */}
              <rect className="fpm-frustum" x={fx1} y={fy1} width={fx2 - fx1} height={fy2 - fy1} />

              {/* Africa <-> Ahmedabad Corridor */}
              <path
                id="fpm-arc"
                className={`fpm-route fpm-africa-route ${activeId === 'africa' ? 'on' : ''}`}
                d={arcD}
              />
              {!reducedMotion && (
                <circle r="4.2" className="fpm-runner">
                  <animateMotion dur="4.5s" repeatCount="indefinite">
                    <mpath href="#fpm-arc" />
                  </animateMotion>
                </circle>
              )}

              {/* Africa Hub Pin */}
              <g
                className={`fpm-pin fpm-pin-africa ${activeId === 'africa' ? 'on' : ''}`}
                tabIndex={0}
                role="button"
                aria-label="Africa delivery corridor"
                onMouseEnter={() => setHoveredId('africa')}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId('africa')}
                onBlur={() => setHoveredId(null)}
                onClick={() => setLockedId('africa')}
                onKeyDown={e => handlePinKeyDown(e, 'africa')}
              >
                <circle className="fpm-halo" cx={afP1[0]} cy={afP1[1]} r="16" />
                <circle cx={afP1[0]} cy={afP1[1]} r="7" />
                <text x={afP1[0] + 14} y={afP1[1] + 24}>
                  Africa
                </text>
              </g>

              {/* Ahmedabad HQ Pin on Plate 1 */}
              <g
                className={`fpm-pin fpm-pin-hq ${activeId === 'hq' ? 'on' : ''}`}
                tabIndex={0}
                role="button"
                aria-label="Ahmedabad headquarters"
                onMouseEnter={() => setHoveredId('hq')}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId('hq')}
                onBlur={() => setHoveredId(null)}
                onClick={() => setLockedId('hq')}
                onKeyDown={e => handlePinKeyDown(e, 'hq')}
              >
                <circle className="fpm-pulse" cx={hqP1[0]} cy={hqP1[1]} r="9" />
                <circle cx={hqP1[0]} cy={hqP1[1]} r="7" />
                <text x={hqP1[0] - 12} y={hqP1[1] - 16} textAnchor="end">
                  Ahmedabad (HQ)
                </text>
              </g>

              {/* Compass Rose */}
              <g className="fpm-compass" transform={`translate(48 ${PLATE1.h - 62})`} aria-hidden="true">
                <circle r="22" />
                <path d="M0-19L5 4 0 0-5 4Z" />
                <text y="-26" textAnchor="middle">
                  N
                </text>
              </g>
            </svg>
          </figure>

          {/* Plate 02: Official India Detail Map (All 36 States & UTs from india-maps-data) */}
          <figure>
            <figcaption>
              <b>PLATE 02 • INDIA STATES &amp; HUBS</b>
              <i>{hoveredState ? hoveredState.toUpperCase() : 'ACTIVE CITIES & CORRIDORS'}</i>
            </figcaption>
            <svg
              viewBox={`0 0 ${PLATE2.w} ${PLATE2.h}`}
              role="img"
              aria-label="Detailed map of India with state boundaries showing Ahmedabad HQ connected to Sanand, Vadodara, Surat, Mumbai, Pune, and Bengaluru"
            >
              <rect width={PLATE2.w} height={PLATE2.h} fill="url(#fpm-sea)" />
              <MercatorGrid P={PLATE2} step={5} />

              <line className="fpm-tropic" x1={0} x2={PLATE2.w} y1={tropicY} y2={tropicY} />

              {/* Sri Lanka Context */}
              {SRILANKA_P2_PATH && <path d={SRILANKA_P2_PATH} className="fpm-srilanka" />}

              {/* Official Indian States (udit-001/india-maps-data) */}
              <g>
                {INDIA_STATES.map(st => {
                  const stateMatch =
                    hoveredState === st.name || (hoveredId && currentCity.state === st.name)
                  return (
                    <path
                      key={st.name}
                      d={st.d}
                      className={`fpm-india-state ${st.active ? 'active' : ''} ${stateMatch ? 'hl' : ''}`}
                      onMouseEnter={() => setHoveredState(st.name)}
                      onMouseLeave={() => setHoveredState(null)}
                    >
                      <title>{st.name}</title>
                    </path>
                  )
                })}
              </g>

              {/* Subtle Topographic Dot Overlay across India */}
              <g pointerEvents="none">
                {INDIA_STATES.map(st => (
                  <path key={`${st.name}-dot`} d={st.d} fill="url(#fpm-dots)" />
                ))}
              </g>

              <text
                className="fpm-sea-label"
                x={projectMerc(PLATE2, 65.5, 13.5)[0]}
                y={projectMerc(PLATE2, 65.5, 13.5)[1]}
              >
                ARABIAN SEA
              </text>
              <text
                className="fpm-sea-label"
                x={projectMerc(PLATE2, 83.5, 11.5)[0]}
                y={projectMerc(PLATE2, 83.5, 11.5)[1]}
              >
                BAY OF BENGAL
              </text>

              {/* Planned India Expansion Rings (Mission Mode) */}
              {PLANNED.map(p => {
                const [px, py] = projectMerc(PLATE2, p.lon, p.lat)
                return (
                  <g key={p.id} className="fpm-planned">
                    <path className="fpm-plan-line" d={`M${hqP2[0]},${hqP2[1]}L${px},${py}`} />
                    <circle className="fpm-plan-ring" cx={px} cy={py} r="15" />
                    <circle cx={px} cy={py} r="3.5" />
                    <text x={px} y={py - 21} textAnchor="middle">
                      {p.name}
                    </text>
                  </g>
                )
              })}

              {/* Delivered City Corridors from Ahmedabad HQ */}
              {CITIES.filter(c => c.kind !== 'hq').map(c => {
                const [cx, cy] = projectMerc(PLATE2, c.lon, c.lat)
                return (
                  <path
                    key={`route-${c.id}`}
                    className={`fpm-route ${activeId === c.id ? 'on' : ''}`}
                    d={`M${hqP2[0]},${hqP2[1]}L${cx},${cy}`}
                  />
                )
              })}

              {/* City Pins & Collision-Free Leader Labels */}
              {CITIES.map(c => {
                const [cx, cy] = projectMerc(PLATE2, c.lon, c.lat)
                const lx = cx + c.dx
                const ly = cy + c.dy
                const isRight = c.side === 'R'
                return (
                  <g
                    key={c.id}
                    className={`fpm-pin fpm-pin-${c.kind} ${activeId === c.id ? 'on' : ''}`}
                    tabIndex={0}
                    role="button"
                    aria-label={`${c.name}, ${c.state}`}
                    onMouseEnter={() => {
                      setHoveredId(c.id)
                      setHoveredState(c.state)
                    }}
                    onMouseLeave={() => {
                      setHoveredId(null)
                      setHoveredState(null)
                    }}
                    onFocus={() => {
                      setHoveredId(c.id)
                      setHoveredState(c.state)
                    }}
                    onBlur={() => {
                      setHoveredId(null)
                      setHoveredState(null)
                    }}
                    onClick={() => setLockedId(c.id)}
                    onKeyDown={e => handlePinKeyDown(e, c.id)}
                  >
                    <path className="fpm-leader" d={`M${cx},${cy}L${lx + (isRight ? -5 : 5)},${ly}`} />
                    {c.kind === 'hq' && <circle className="fpm-pulse" cx={cx} cy={cy} r="9" />}
                    <circle
                      className="fpm-dot"
                      cx={cx}
                      cy={cy}
                      r={c.kind === 'hq' ? 7 : 4.8}
                    />
                    <text x={lx} y={ly + 4} textAnchor={isRight ? 'start' : 'end'}>
                      {c.name}
                    </text>
                  </g>
                )
              })}

              <text className="fpm-tropic-label" x={PLATE2.w - 10} y={tropicY - 6} textAnchor="end">
                TROPIC OF CANCER
              </text>
            </svg>
          </figure>
        </div>

        {/* Live Interactive Info Bar */}
        <div className="fpm-info" aria-live="polite">
          <strong>{currentCity.name}</strong>
          <span>{roleLabel}</span>
          <span>{fmtCoords(currentCity)}</span>
          {currentCity.kind !== 'hq' && (
            <span>{haversineKm(HQ, currentCity).toLocaleString('en-IN')} km from Ahmedabad</span>
          )}
          <span className="fpm-info-state">
            {hoveredState ? `State / UT: ${hoveredState}` : `Region: ${currentCity.state}`}
          </span>
        </div>

        {/* Map Legend */}
        <div className="fpm-legend">
          <span className="k-hq">Headquarters</span>
          <span className="k-in">India corridors</span>
          <span className="k-af">Africa corridor</span>
          <span className="k-pl">Planned delivery centre (Mission view)</span>
        </div>

        {/* Interactive Hub Selector Pills */}
        <div className="fpm-pills">
          {allCities.map(c => (
            <button
              key={c.id}
              type="button"
              className={activeId === c.id ? 'on' : undefined}
              onMouseEnter={() => {
                setHoveredId(c.id)
                setHoveredState(c.state)
              }}
              onMouseLeave={() => {
                setHoveredId(null)
                setHoveredState(null)
              }}
              onFocus={() => setHoveredId(c.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => setLockedId(c.id)}
            >
              {c.short || c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Vision & Mission Cards Synchronized With Map Mode */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {(['vision', 'mission'] as const).map(key => {
          const item = ABOUT_CONTENT[key]
          const isSelected = (key === 'vision' && mode === 'delivered') || (key === 'mission' && mode === 'mission')
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectMode(key === 'mission' ? 'mission' : 'delivered')}
              className={`text-left p-6 border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                isSelected
                  ? 'bg-[var(--t-surface)] border-[var(--t-blue)] border-l-4 shadow-sm'
                  : 'bg-[var(--t-paper-alt)] border-[var(--t-border)] hover:border-[var(--t-navy)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3
                  className="text-2xl font-bold text-[var(--t-navy)]"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {item.title}
                </h3>
                {key === 'mission' && (
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--t-blue)]">
                    {isSelected ? 'Showing Expansion Map' : 'Select to Expand Map'}
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--t-ink-muted)] leading-relaxed">{item.text}</p>
            </button>
          )
        })}
      </div>

      {/* Accessible Text List */}
      <p className="sr-only">
        Project Locations: {allCities.map(c => c.name).join(', ')}.
      </p>
    </section>
  )
}

export default function AboutFootprintMap({ initialMode = 'delivered' }: AboutFootprintMapProps) {
  return (
    <div>
      <AboutHeroStats />
      <FootprintCenterpiece initialMode={initialMode} />
      <WhoWeAreSection />
      <FounderStandardSection />
      <VerticalTimelineSection />
      <ExpertiseListSection />
      <TeamGridSection />
      <ValuesSection />
      <AboutCtaSection />
    </div>
  )
}
