'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { DisciplineId, FIRM_EXPERIENCE, SERVICES_LIST, SERVICES_PAGE_COPY } from '@/config/services'
import { BimBand, ClosingCta, ProcessStrip, TickIcon, usePrefersReducedMotion } from './ServicesShared'
import styles from './GiantType.module.css'

export default function GiantType() {
  const reducedMotion = usePrefersReducedMotion()
  const [openId, setOpenId] = useState<DisciplineId | null>(null)
  const [finePointer, setFinePointer] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<'Open' | 'Close'>('Open')
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFinePointer(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const showCustomCursor = finePointer && !reducedMotion && cursorVisible

  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <span className={styles.kicker}>
          {SERVICES_PAGE_COPY.proofLine} • {FIRM_EXPERIENCE.experienceBadge}
        </span>
        <h1 className={styles.h1}>{SERVICES_PAGE_COPY.h1}</h1>
        <p className={styles.subtitle}>{SERVICES_PAGE_COPY.subtitle}</p>
      </header>

      <section aria-label="Services index" className={styles.rowsWrap}>
        {SERVICES_LIST.map(svc => {
          const isOpen = openId === svc.id
          const panelId = `giant-panel-${svc.id}`

          return (
            <div
              key={svc.id}
              className={styles.row}
              style={{ '--row-accent': svc.accentHex } as React.CSSProperties}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={styles.rowBtn}
                onClick={() => {
                  const nextOpen = openId === svc.id ? null : svc.id
                  setOpenId(nextOpen)
                  if (finePointer && !reducedMotion) {
                    setCursorLabel(nextOpen === svc.id ? 'Close' : 'Open')
                  }
                }}
                onPointerEnter={() => {
                  if (!finePointer || reducedMotion) return
                  setCursorLabel(isOpen ? 'Close' : 'Open')
                  setCursorVisible(true)
                }}
                onPointerMove={e => {
                  if (!finePointer || reducedMotion) return
                  setCursorLabel(isOpen ? 'Close' : 'Open')
                  setCursorPos({ x: e.clientX, y: e.clientY })
                }}
                onPointerLeave={() => setCursorVisible(false)}
              >
                <div className={styles.rowMeta}>
                  <div className={styles.rowNumGroup}>
                    <span className={styles.rowNum}>{svc.number}</span>
                    <span className={styles.rowLabel}>{svc.subtitle}</span>
                  </div>
                  <span className={styles.rowToggleCue}>
                    {isOpen ? 'Close −' : 'Expand +'}
                  </span>
                </div>

                {/* Decorative giant word — real heading sits in semantic HTML */}
                <span className={styles.wordStack} aria-hidden="true">
                  <span className={styles.wordOutline}>{svc.shortWord}</span>
                  <span className={styles.wordFill}>{svc.shortWord}</span>
                </span>

                {/* Desktop hover marquee (automatically disabled in reduced motion) */}
                {!reducedMotion && (
                  <div className={styles.marqueeTrackWrap} aria-hidden="true">
                    <div className={styles.marqueeTrack}>
                      {[0, 1].map(copyIdx =>
                        svc.keyServices.map(ks => (
                          <span key={`${copyIdx}-${ks}`}>{ks} •</span>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </button>

              {/* Accessible expanding detail panel (always present in HTML for SEO) */}
              <div
                id={panelId}
                className={`${styles.panelShell} ${isOpen ? styles.panelShellOpen : ''}`}
              >
                <div className={styles.panelInner}>
                  <div className={styles.panelContent}>
                    <div>
                      <h2 className={styles.panelH2}>
                        {svc.title} — {svc.subtitle}
                      </h2>
                      <p className={styles.panelDesc}>{svc.description}</p>
                      <Link
                        href="/contact"
                        className={styles.discussLink}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        Discuss this service →
                      </Link>
                    </div>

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
                </div>
              </div>
            </div>
          )
        })}
      </section>

      <div className={styles.afterRows}>
        <BimBand />
        <ProcessStrip />
      </div>

      <ClosingCta />

      {/* Circular "Open" hover cursor (desktop fine pointer only) */}
      {showCustomCursor && (
        <div
          aria-hidden="true"
          className={styles.customCursor}
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
          }}
        >
          {cursorLabel}
        </div>
      )}
    </div>
  )
}
