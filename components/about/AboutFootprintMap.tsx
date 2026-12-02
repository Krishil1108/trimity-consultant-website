'use client'

import React, { useMemo, useState } from 'react'
import { ABOUT_CONTENT } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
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
import styles from './AboutFootprintMap.module.css'

type LonLat = [number, number]

// Simplified geographic outlines for dot-matrix rasterization (Africa + India)
const AFRICA_POLY: LonLat[] = [
  [-17, 15], [-13, 28], [-6, 36], [10, 37], [11, 33], [25, 32],
  [33, 31], [38, 22], [43, 12], [51, 12], [47, 4], [41, -2],
  [40, -11], [35, -20], [32, -27], [26, -34], [18, -35], [14, -22],
  [12, -12], [9, 0], [8, 5], [2, 6], [-8, 5], [-16, 11],
]

const INDIA_POLY: LonLat[] = [
  [68, 24], [70, 29], [74, 33], [77, 36], [80, 32], [85, 28],
  [90, 28], [97, 28], [94, 23], [89, 22], [86, 20], [82, 16],
  [80, 13], [78, 8], [76, 10], [74, 15], [72.5, 20], [69, 22],
]

function pointInPoly(x: number, y: number, poly: LonLat[]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

// Project lon (-20..100), lat (-38..40) onto SVG 820 x 440
function project([lon, lat]: LonLat): [number, number] {
  const x = ((lon + 20) / 120) * 780 + 20
  const y = ((40 - lat) / 78) * 400 + 20
  return [x, y]
}

interface DeliveryHub {
  name: string
  coords: LonLat
  labelDx: number
  labelDy: number
  anchor: 'start' | 'end' | 'middle'
  isAfrica?: boolean
}

const HQ_COORDS: LonLat = [72.57, 23.03] // Ahmedabad

const DELIVERED_HUBS: DeliveryHub[] = [
  { name: 'Sanand', coords: [70.8, 23.2], labelDx: -9, labelDy: 3, anchor: 'end' },
  { name: 'Surat', coords: [72.6, 21.1], labelDx: -10, labelDy: 2, anchor: 'end' },
  { name: 'Vadodara', coords: [74.5, 22.4], labelDx: 10, labelDy: -1, anchor: 'start' },
  { name: 'Mumbai', coords: [72.6, 18.8], labelDx: -10, labelDy: 8, anchor: 'end' },
  { name: 'Pune', coords: [75.2, 18.2], labelDx: 10, labelDy: 4, anchor: 'start' },
  { name: 'Bengaluru', coords: [77.6, 12.97], labelDx: 10, labelDy: 4, anchor: 'start' },
  { name: 'Africa', coords: [35.0, 2.0], labelDx: 0, labelDy: -12, anchor: 'middle', isAfrica: true },
]

// Non-named dashed planned delivery centre rings across India (shown when Mission selected)
const PLANNED_INDIA_RINGS: LonLat[] = [
  [77.2, 28.6],
  [85.8, 25.5],
  [79.1, 21.1],
  [80.2, 13.0],
]

function makeArc(from: [number, number], to: [number, number], lift = 28): string {
  const mx = (from[0] + to[0]) * 0.5
  const my = (from[1] + to[1]) * 0.5 - lift
  return `M ${from[0].toFixed(1)} ${from[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`
}

function FootprintCenterpiece() {
  const reducedMotion = usePrefersReducedMotion()
  const [selectedStatement, setSelectedStatement] = useState<'vision' | 'mission'>('vision')

  const landDots = useMemo(() => {
    const pts: Array<{ x: number; y: number; region: 'africa' | 'india' }> = []
    for (let lon = -18; lon <= 98; lon += 2.2) {
      for (let lat = -36; lat <= 37; lat += 2.2) {
        if (pointInPoly(lon, lat, AFRICA_POLY)) {
          const [x, y] = project([lon, lat])
          pts.push({ x, y, region: 'africa' })
        } else if (pointInPoly(lon, lat, INDIA_POLY)) {
          const [x, y] = project([lon, lat])
          pts.push({ x, y, region: 'india' })
        }
      }
    }
    return pts
  }, [])

  const hqPt = project(HQ_COORDS)

  return (
    <section
      aria-labelledby="footprint-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 border-b border-[var(--t-border)]"
    >
      <div className="mb-6">
        <h2
          id="footprint-heading"
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          India & Africa Engineering Footprint
        </h2>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
          Headquartered in Ahmedabad, delivering coordinated MEPF infrastructure across India and Africa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Dot-Matrix SVG Map */}
        <div className="lg:col-span-7 bg-[#0D1B33] border border-[#1E3252] p-4 flex flex-col justify-between">
          <svg
            viewBox="0 0 820 440"
            className="w-full h-auto block"
            role="img"
            aria-label="Dot matrix map of Africa and India showing Trimity Consultants headquarters in Ahmedabad connected to Surat, Vadodara, Mumbai, Pune, Bengaluru, Sanand, and Africa"
          >
            {/* Subtle latitude/longitude grid */}
            <g stroke="rgba(130, 175, 225, 0.08)" strokeWidth="1">
              {[110, 220, 330].map(y => (
                <line key={y} x1="0" y1={y} x2="820" y2={y} />
              ))}
              {[205, 410, 615].map(x => (
                <line key={x} x1={x} y1="0" x2={x} y2="440" />
              ))}
            </g>

            {/* Landmass Dot Matrix */}
            {landDots.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r="2.1"
                fill={d.region === 'india' ? '#3B6596' : '#2C4A6E'}
              />
            ))}

            {/* Planned India Delivery Centre Rings (when Mission is selected) */}
            {selectedStatement === 'mission' &&
              PLANNED_INDIA_RINGS.map((coords, idx) => {
                const [px, py] = project(coords)
                return (
                  <g key={idx}>
                    <circle
                      cx={px}
                      cy={py}
                      r="11"
                      fill="rgba(232, 163, 23, 0.14)"
                      stroke="#E8A317"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                    <circle cx={px} cy={py} r="2.5" fill="#E8A317" />
                  </g>
                )
              })}

            {/* Solid Delivered Arcs */}
            {DELIVERED_HUBS.map(hub => {
              const target = project(hub.coords)
              const d = makeArc(hqPt, target, hub.isAfrica ? 58 : 22)
              return (
                <g key={hub.name}>
                  <path
                    d={d}
                    fill="none"
                    stroke={hub.isAfrica ? '#159A7A' : '#38BDF8'}
                    strokeWidth={hub.isAfrica ? '2.4' : '1.8'}
                    strokeOpacity="0.85"
                    strokeDasharray={reducedMotion ? undefined : '6 6'}
                    className={reducedMotion ? undefined : styles.arcAnimated}
                  />
                  <circle
                    cx={target[0]}
                    cy={target[1]}
                    r={hub.isAfrica ? '5.5' : '4'}
                    fill={hub.isAfrica ? '#159A7A' : '#7DD3FC'}
                    stroke="#0D1B33"
                    strokeWidth="1.5"
                  />
                  <text
                    x={target[0] + hub.labelDx}
                    y={target[1] + hub.labelDy}
                    fill="#E2E8F0"
                    fontSize="11"
                    fontWeight="600"
                    textAnchor={hub.anchor}
                  >
                    {hub.name}
                  </text>
                </g>
              )
            })}

            {/* Pulsing Ahmedabad HQ Pin */}
            <g>
              {!reducedMotion && (
                <circle
                  cx={hqPt[0]}
                  cy={hqPt[1]}
                  r="10"
                  fill="none"
                  stroke="#E8A317"
                  strokeWidth="2"
                  className={styles.hqRingAnimated}
                />
              )}
              <circle cx={hqPt[0]} cy={hqPt[1]} r="6.5" fill="#E8A317" stroke="#ffffff" strokeWidth="2" />
              <text
                x={hqPt[0] - 4}
                y={hqPt[1] - 12}
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
              >
                Ahmedabad (HQ)
              </text>
            </g>
          </svg>

          {/* Legend */}
          <div className="mt-3 pt-3 border-t border-[#1E3252] flex flex-wrap items-center gap-5 text-xs text-[#CBD5E1]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-5 h-[2.5px] bg-[#38BDF8]" />
              Solid = Delivered
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-dashed border-[#E8A317]" />
              Dashed = Planned delivery centre
            </span>
          </div>
        </div>

        {/* Selectable Vision & Mission Statements */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
          <div className="flex flex-col gap-4 flex-1">
            {(['vision', 'mission'] as const).map(key => {
              const item = ABOUT_CONTENT[key]
              const isSelected = selectedStatement === key
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStatement(key)}
                  className={`text-left p-6 border transition-colors cursor-pointer flex-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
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
                        {isSelected ? 'Showing Planned Rings' : 'Select to View Map'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--t-ink-muted)] leading-relaxed">{item.text}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Accessible Text List of Footprint Locations */}
      <div className="mt-5 bg-[var(--t-surface)] border border-[var(--t-border)] px-5 py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--t-ink-muted)]">
          Project Locations:
        </span>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-medium text-[var(--t-ink)]">
          <li>Ahmedabad (HQ)</li>
          {DELIVERED_HUBS.map(h => (
            <li key={h.name}>{h.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function AboutFootprintMap() {
  return (
    <div>
      <AboutHeroStats />
      <FootprintCenterpiece />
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
