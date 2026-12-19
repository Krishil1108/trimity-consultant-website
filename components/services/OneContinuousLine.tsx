'use client'

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { FIRM_EXPERIENCE, SERVICES_LIST, SERVICES_PAGE_COPY } from '@/config/services'
import { ClosingCta, ProcessStrip, TickIcon, usePrefersReducedMotion } from './ServicesShared'
import { ServiceScopeTree } from './ServiceScopeTree'
import styles from './OneContinuousLine.module.css'

type Pt = [number, number]

interface SegmentGeom {
  id: 'hvac' | 'electrical' | 'plumbing' | 'fire'
  color: string
  d: string
  length: number
  flanges: Array<{ x1: number; y1: number; x2: number; y2: number }>
  arrows: Array<{ x: number; y: number; angle: number }>
  joints: Pt[]
}

/**
 * Turns orthogonal waypoints into a crisp rounded-90° architectural SVG path.
 */
function buildRoundedPath(points: Pt[], radius = 20): string {
  if (points.length < 2) return ''
  const parts: string[] = [`M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`]

  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [cx, cy] = points[i]
    const [nx, ny] = points[i + 1]

    const dx1 = cx - px
    const dy1 = cy - py
    const dx2 = nx - cx
    const dy2 = ny - cy
    const len1 = Math.hypot(dx1, dy1)
    const len2 = Math.hypot(dx2, dy2)

    if (len1 < 1 || len2 < 1) continue
    const r = Math.min(radius, len1 * 0.45, len2 * 0.45)

    const bx = cx - (dx1 / len1) * r
    const by = cy - (dy1 / len1) * r
    const ax = cx + (dx2 / len2) * r
    const ay = cy + (dy2 / len2) * r

    parts.push(`L ${bx.toFixed(1)} ${by.toFixed(1)}`)
    parts.push(`Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`)
  }

  const last = points[points.length - 1]
  parts.push(`L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`)
  return parts.join(' ')
}

function approxSegmentLength(points: Pt[]): number {
  let len = 0
  for (let i = 1; i < points.length; i++) {
    len += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
  }
  return Math.max(1, len)
}

function pointAtDistance(points: Pt[], dist: number): { x: number; y: number } {
  let rem = Math.max(0, dist)
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1]
    const [x2, y2] = points[i]
    const seg = Math.hypot(x2 - x1, y2 - y1)
    if (seg >= rem && seg > 0) {
      const f = rem / seg
      return { x: x1 + (x2 - x1) * f, y: y1 + (y2 - y1) * f }
    }
    rem -= seg
  }
  const end = points[points.length - 1]
  return { x: end[0], y: end[1] }
}

export default function OneContinuousLine() {
  const maskId = useId()
  const reducedMotion = usePrefersReducedMotion()
  const trackRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([null, null, null, null])
  const plugRef = useRef<HTMLDivElement | null>(null)

  const [size, setSize] = useState({ width: 1000, height: 1400 })
  const [segments, setSegments] = useState<SegmentGeom[]>([])
  const [electricalPts, setElectricalPts] = useState<Pt[]>([])
  const [sprinklerPt, setSprinklerPt] = useState<Pt>([500, 1380])
  const [progress, setProgress] = useState(0)
  const [pulsePhase, setPulsePhase] = useState(0)

  const trackBoundsRef = useRef({ top: 0, height: 1400 })

  const measureGeometry = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const tr = track.getBoundingClientRect()
    if (tr.width <= 0 || tr.height <= 0) return

    trackBoundsRef.current = {
      top: tr.top + window.scrollY,
      height: tr.height,
    }

    const isMobile = tr.width < 900
    const cards = cardRefs.current.map(el => {
      if (!el) return null
      const r = el.getBoundingClientRect()
      return {
        left: r.left - tr.left,
        right: r.right - tr.left,
        top: r.top - tr.top,
        bottom: r.bottom - tr.top,
        midY: r.top - tr.top + r.height * 0.42,
      }
    })

    if (cards.some(c => c === null)) return
    const c0 = cards[0]!
    const c1 = cards[1]!
    const c2 = cards[2]!
    const c3 = cards[3]!

    const plugRect = plugRef.current?.getBoundingClientRect()
    const endY = plugRect ? plugRect.bottom - tr.top : tr.height - 6

    const cx = isMobile ? 20 : tr.width * 0.5
    const tapOffset = isMobile ? 12 : 0

    // Waypoints for 4 continuous chained segments
    const pHvac: Pt[] = isMobile
      ? [
          [cx, 0],
          [cx, c0.top + 28],
          [cx + tapOffset, c0.top + 28],
          [cx + tapOffset, c0.midY + 40],
          [cx, c0.midY + 40],
          [cx, (c0.bottom + c1.top) * 0.5],
        ]
      : [
          [cx, 0],
          [cx, c0.top + 24],
          [c0.right + 16, c0.top + 24],
          [c0.right + 16, c0.midY + 45],
          [cx, c0.midY + 45],
          [cx, (c0.bottom + c1.top) * 0.5],
        ]

    const pElec: Pt[] = isMobile
      ? [
          pHvac[pHvac.length - 1],
          [cx, c1.top + 28],
          [cx + tapOffset, c1.top + 28],
          [cx + tapOffset, c1.midY + 40],
          [cx, c1.midY + 40],
          [cx, (c1.bottom + c2.top) * 0.5],
        ]
      : [
          pHvac[pHvac.length - 1],
          [cx, c1.top + 24],
          [c1.left - 16, c1.top + 24],
          [c1.left - 16, c1.midY + 45],
          [cx, c1.midY + 45],
          [cx, (c1.bottom + c2.top) * 0.5],
        ]

    const pPlumb: Pt[] = isMobile
      ? [
          pElec[pElec.length - 1],
          [cx, c2.top + 28],
          [cx + tapOffset, c2.top + 28],
          [cx + tapOffset, c2.midY + 40],
          [cx, c2.midY + 40],
          [cx, (c2.bottom + c3.top) * 0.5],
        ]
      : [
          pElec[pElec.length - 1],
          [cx, c2.top + 24],
          [c2.right + 16, c2.top + 24],
          [c2.right + 16, c2.midY + 45],
          [cx, c2.midY + 45],
          [cx, (c2.bottom + c3.top) * 0.5],
        ]

    const endX = isMobile ? cx : cx
    const pFire: Pt[] = isMobile
      ? [
          pPlumb[pPlumb.length - 1],
          [cx, c3.top + 28],
          [cx + tapOffset, c3.top + 28],
          [cx + tapOffset, c3.midY + 40],
          [cx, c3.midY + 40],
          [endX, endY - 14],
        ]
      : [
          pPlumb[pPlumb.length - 1],
          [cx, c3.top + 24],
          [c3.left - 16, c3.top + 24],
          [c3.left - 16, c3.midY + 45],
          [cx, c3.midY + 45],
          [endX, endY - 14],
        ]

    // Measure true SVG path lengths cleanly with helper path element
    const svgNs = 'http://www.w3.org/2000/svg'
    const helper = document.createElementNS(svgNs, 'path')

    const makeGeom = (
      id: SegmentGeom['id'],
      color: string,
      pts: Pt[]
    ): SegmentGeom => {
      const d = buildRoundedPath(pts, isMobile ? 10 : 22)
      helper.setAttribute('d', d)
      let len = approxSegmentLength(pts)
      try {
        len = Math.max(1, helper.getTotalLength())
      } catch {
        // fallback already set
      }

      // Compute duct flanges and flow arrows for HVAC
      const flanges: SegmentGeom['flanges'] = []
      const arrows: SegmentGeom['arrows'] = []
      if (id === 'hvac') {
        for (let i = 1; i < pts.length; i++) {
          const [x1, y1] = pts[i - 1]
          const [x2, y2] = pts[i]
          const dx = x2 - x1
          const dy = y2 - y1
          const segL = Math.hypot(dx, dy)
          if (segL > 44) {
            const mx = (x1 + x2) * 0.5
            const my = (y1 + y2) * 0.5
            const nx = -dy / segL
            const ny = dx / segL
            flanges.push({
              x1: mx - nx * 11,
              y1: my - ny * 11,
              x2: mx + nx * 11,
              y2: my + ny * 11,
            })
            arrows.push({
              x: mx,
              y: my,
              angle: (Math.atan2(dy, dx) * 180) / Math.PI,
            })
          }
        }
      }

      const joints = id === 'plumbing' ? pts.slice(1, -1) : []
      return { id, color, d, length: len, flanges, arrows, joints }
    }

    setSize({ width: tr.width, height: tr.height })
    setElectricalPts(pElec)
    setSprinklerPt([endX, endY - 14])
    setSegments([
      makeGeom('hvac', SERVICES_LIST[0].accentHex, pHvac),
      makeGeom('electrical', SERVICES_LIST[1].accentHex, pElec),
      makeGeom('plumbing', SERVICES_LIST[2].accentHex, pPlumb),
      makeGeom('fire', SERVICES_LIST[3].accentHex, pFire),
    ])
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    measureGeometry()
    const ro = new ResizeObserver(() => measureGeometry())
    ro.observe(track)
    window.addEventListener('resize', measureGeometry)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measureGeometry)
    }
  }, [measureGeometry])

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1)
      return
    }

    let rafId: number | null = null
    const computeProgress = () => {
      rafId = null
      const { top, height } = trackBoundsRef.current
      if (height <= 0) return
      const viewportTrigger = window.scrollY + window.innerHeight * 0.65
      const raw = (viewportTrigger - top) / (height * 0.92)
      setProgress(Math.max(0.08, Math.min(1, raw)))
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(computeProgress)
      }
    }

    computeProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reducedMotion, size.height])

  // Electrical travelling pulse animation (pauses off-screen or under reduced motion)
  useEffect(() => {
    if (reducedMotion) return
    const track = trackRef.current
    if (!track) return

    let visible = true
    let rafId: number | null = null
    const start = performance.now()

    const tick = (now: number) => {
      if (!visible) {
        rafId = null
        return
      }
      setPulsePhase(((now - start) / 2200) % 1)
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible && rafId === null) {
        rafId = requestAnimationFrame(tick)
      }
    })
    io.observe(track)
    rafId = requestAnimationFrame(tick)

    return () => {
      io.disconnect()
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  const totalLength = useMemo(
    () => segments.reduce((sum, s) => sum + s.length, 0) || 1,
    [segments]
  )

  // Compute segment reveal fractions [0..1]
  const segmentStates = useMemo(() => {
    let acc = 0
    const revealedDist = (reducedMotion ? 1 : progress) * totalLength
    return segments.map(seg => {
      const start = acc
      const end = acc + seg.length
      acc = end
      const local = Math.max(0, Math.min(1, (revealedDist - start) / seg.length))
      return { seg, local, unlocked: revealedDist >= start + seg.length * 0.12 }
    })
  }, [segments, progress, totalLength, reducedMotion])

  const pulseDot = useMemo(() => {
    if (electricalPts.length < 2) return null
    const elecLen = approxSegmentLength(electricalPts)
    return pointAtDistance(electricalPts, pulsePhase * elecLen)
  }, [electricalPts, pulsePhase])

  const elecState = segmentStates[1]
  const fireState = segmentStates[3]

  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <span className={styles.kicker}>
          {SERVICES_PAGE_COPY.proofLine} • {FIRM_EXPERIENCE.experienceBadge}
        </span>
        <h1 className={styles.h1}>{SERVICES_PAGE_COPY.h1}</h1>
        <p className={styles.subtitle}>{SERVICES_PAGE_COPY.subtitle}</p>
      </header>

      <div ref={trackRef} className={styles.trackArea}>
        {/* Continuous SVG Architectural Line Overlay */}
        <svg
          className={styles.svgOverlay}
          viewBox={`0 0 ${size.width} ${size.height}`}
          fill="none"
          aria-hidden="true"
        >
          {/* Full faint dashed path ahead */}
          {segments.map(seg => (
            <path
              key={`bg-${seg.id}`}
              d={seg.d}
              stroke="#CBD5E1"
              strokeWidth={2.5}
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
          ))}

          {/* Active Material Segments (cleanly masked to revealed scroll tip) */}
          <defs>
            {segmentStates.map(({ seg, local }) => (
              <mask key={`mask-${seg.id}`} id={`${maskId}-${seg.id}`}>
                <path
                  d={seg.d}
                  stroke="#ffffff"
                  strokeWidth={32}
                  strokeLinecap="butt"
                  strokeDasharray={seg.length}
                  strokeDashoffset={seg.length * (1 - local)}
                />
              </mask>
            ))}
          </defs>

          {segmentStates.map(({ seg, local }) => {
            if (local <= 0) return null
            const segMask = `url(#${maskId}-${seg.id})`

            if (seg.id === 'hvac') {
              return (
                <g key={seg.id} mask={segMask}>
                  <path
                    d={seg.d}
                    stroke={seg.color}
                    strokeWidth={14}
                    strokeLinecap="butt"
                  />
                  <path
                    d={seg.d}
                    stroke="#ffffff"
                    strokeOpacity={0.5}
                    strokeWidth={2}
                    strokeDasharray="6 14"
                    className={styles.flowDash}
                  />
                  {seg.flanges.map((fl, fi) => (
                    <line
                      key={fi}
                      x1={fl.x1}
                      y1={fl.y1}
                      x2={fl.x2}
                      y2={fl.y2}
                      stroke="#0D1B33"
                      strokeWidth={2.5}
                    />
                  ))}
                  {seg.arrows.map((ar, ai) => (
                    <path
                      key={ai}
                      d="M-4 -4 L2 0 L-4 4"
                      stroke="#ffffff"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform={`translate(${ar.x}, ${ar.y}) rotate(${ar.angle})`}
                    />
                  ))}
                </g>
              )
            }

            if (seg.id === 'electrical') {
              return (
                <g key={seg.id} mask={segMask}>
                  <path
                    d={seg.d}
                    stroke={seg.color}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                </g>
              )
            }

            if (seg.id === 'plumbing') {
              return (
                <g key={seg.id} mask={segMask}>
                  <path
                    d={seg.d}
                    stroke={seg.color}
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <path
                    d={seg.d}
                    stroke="#d4f7ee"
                    strokeWidth={2.5}
                    strokeDasharray="5 16"
                    strokeLinecap="round"
                    className={styles.flowDash}
                  />
                  {seg.joints.map(([jx, jy], ji) => (
                    <g key={ji}>
                      <circle cx={jx} cy={jy} r={6} fill="#ffffff" stroke={seg.color} strokeWidth={2.5} />
                      {ji % 2 === 1 && (
                        <path
                          d={`M ${jx + 9} ${jy + 4} C ${jx + 13} ${jy + 10}, ${jx + 13} ${jy + 14}, ${jx + 9} ${jy + 15} C ${jx + 5} ${jy + 14}, ${jx + 5} ${jy + 10}, ${jx + 9} ${jy + 4} Z`}
                          fill={seg.color}
                        />
                      )}
                    </g>
                  ))}
                </g>
              )
            }

            // Fire segment
            return (
              <g key={seg.id} mask={segMask}>
                <path
                  d={seg.d}
                  stroke={seg.color}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
              </g>
            )
          })}

          {/* Electrical travelling pulse dot */}
          {!reducedMotion && elecState && elecState.local > 0.2 && pulseDot && (
            <circle
              cx={pulseDot.x}
              cy={pulseDot.y}
              r={6}
              fill="#FFFFFF"
              stroke="#E8A317"
              strokeWidth={3}
            />
          )}

          {/* Fire sprinkler head plugging into Closing CTA */}
          {fireState && fireState.local > 0.9 && (
            <g transform={`translate(${sprinklerPt[0]}, ${sprinklerPt[1]})`}>
              <rect x={-5} y={-2} width={10} height={8} fill="#D93A36" rx={1} />
              <path d="M-9 10 L9 10 L4 6 L-4 6 Z" fill="#0D1B33" />
              <line x1={-7} y1={13} x2={-11} y2={19} stroke="#2F7FD1" strokeWidth={1.6} />
              <line x1={0} y1={13} x2={0} y2={20} stroke="#2F7FD1" strokeWidth={1.6} />
              <line x1={7} y1={13} x2={11} y2={19} stroke="#2F7FD1" strokeWidth={1.6} />
            </g>
          )}
        </svg>

        {/* Four Service Nodes */}
        <div className={styles.nodesStack}>
          {SERVICES_LIST.map((service, idx) => {
            const isEven = idx % 2 === 0
            const unlocked = reducedMotion || (segmentStates[idx]?.unlocked ?? true)

            return (
              <div
                key={service.id}
                className={isEven ? styles.rowLeft : styles.rowRight}
              >
                <article
                  ref={el => {
                    cardRefs.current[idx] = el
                  }}
                  className={styles.card}
                  style={{ '--node-accent': service.accentHex } as React.CSSProperties}
                >
                  <div className={styles.nodeNum}>{service.number}</div>
                  <h2 className={styles.nodeTitle}>{service.title}</h2>
                  <p className={styles.nodeSub}>{service.subtitle}</p>
                  <p className={styles.nodeDesc}>{service.description}</p>

                  <ul className={styles.keyList}>
                    {service.keyServices.map((item, kIdx) => (
                      <li
                        key={item}
                        className={`${styles.keyItem} ${unlocked ? styles.keyItemVisible : ''}`}
                        style={
                          reducedMotion
                            ? undefined
                            : { transitionDelay: `${kIdx * 80}ms` }
                        }
                      >
                        <span className="mt-0.5">
                          <TickIcon color={service.accentHex} size={16} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className={styles.discussLink}>
                    <span>Discuss this service</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </div>
            )
          })}
        </div>

        {/* Delivery Process Strip */}
        <div className={styles.stopsWrap}>
          <ProcessStrip />
          <div ref={plugRef} className={styles.ctaPlugAnchor} aria-hidden="true" />
        </div>
      </div>

      <ServiceScopeTree />

      <ClosingCta />
    </div>
  )
}
