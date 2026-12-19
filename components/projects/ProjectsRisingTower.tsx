'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  PROJECT_CATEGORIES,
  PROJECT_CITIES,
  PROJECTS_CONTENT,
  RENDER_GALLERIES,
  SHOWCASE_PROJECTS,
} from '@/config/projects'
import { COMPANY_CONFIG } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import styles from './ProjectsRisingTower.module.css'

interface TowerFloor {
  index: number
  codeLabel: string
  floorTag: string
  title: string
  sector: string
  city: string
  location: string
  description: string
  topImage: string
  gallery: string[]
  renderLabel: string
}

const MEPF_CHIPS = ['Plumbing', 'HVAC', 'Electrical', 'Fire fighting'] as const

function buildTowerFloors(): TowerFloor[] {
  const bySlug = new Map(RENDER_GALLERIES.map(g => [g.slug, g.images.map(img => img.src)]))

  return SHOWCASE_PROJECTS.map((proj, index) => {
    const num = String(index + 1).padStart(2, '0')
    let gallery: string[] = []
    let floorTagTitle = proj.title.toUpperCase()

    if (proj.renderCategorySlug === 'hospital') {
      const hosp = bySlug.get('hospital') ?? []
      const hotel = bySlug.get('hotel-cafe') ?? []
      gallery = [...hosp, ...hotel]
      floorTagTitle = 'HOTELS & HOSPITALS'
    } else if (proj.renderCategorySlug && bySlug.has(proj.renderCategorySlug)) {
      gallery = bySlug.get(proj.renderCategorySlug) ?? []
    } else if (proj.id === 'p-005') {
      gallery = ['/projects/industrial-1.webp', '/projects/industrial-2.jpg']
    } else {
      gallery = [proj.image]
    }

    const topImage = gallery[0] || proj.image
    const renderLabel =
      proj.id === 'p-005'
        ? `${gallery.length} project views`
        : `${gallery.length} 3D renders`

    return {
      index,
      codeLabel: `${num} / 07`,
      floorTag: `${num} ${floorTagTitle}`,
      title: proj.title,
      sector: proj.category,
      city: proj.city,
      location: proj.location,
      description: proj.description,
      topImage,
      gallery,
      renderLabel,
    }
  })
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function TowerGalleryModal({
  floor,
  initialIndex,
  onClose,
}: {
  floor: TowerFloor
  initialIndex: number
  onClose: () => void
}) {
  const [idx, setIdx] = useState(initialIndex)
  const touchStartX = useRef<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const prev = useCallback(() => {
    setIdx(i => (i - 1 + floor.gallery.length) % floor.gallery.length)
  }, [floor.gallery.length])

  const next = useCallback(() => {
    setIdx(i => (i + 1) % floor.gallery.length)
  }, [floor.gallery.length])

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus()
    }
  }, [onClose, prev, next])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${floor.title} render gallery`}
      className="fixed inset-0 z-[100] bg-[#0D1B33]/92 flex flex-col items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl flex flex-col gap-3"
        onClick={e => e.stopPropagation()}
        onTouchStart={e => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null
        }}
        onTouchEnd={e => {
          if (touchStartX.current === null) return
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
          if (Math.abs(dx) > 45) {
            if (dx > 0) prev()
            else next()
          }
          touchStartX.current = null
        }}
      >
        <div className="flex items-center justify-between text-white">
          <div className="flex items-baseline gap-3">
            <span className={`${styles.mono} text-xs text-sky-300 uppercase`}>
              {floor.codeLabel}
            </span>
            <h3 className={`${styles.displayHeading} text-lg sm:text-xl font-bold`}>
              {floor.title} — {floor.city} ({idx + 1} / {floor.gallery.length})
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className={`${styles.mono} text-xs uppercase px-3 py-1.5 border border-sky-400/50 bg-[#05699F] text-white hover:bg-[#0D1B33] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
          >
            Close (Esc)
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] max-h-[72vh] bg-[#081224] border border-sky-400/30 overflow-hidden">
          <Image
            src={floor.gallery[idx]}
            alt={`${floor.title} MEPF render ${idx + 1} of ${floor.gallery.length}`}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain"
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            className={`${styles.mono} text-xs uppercase px-4 py-2 border border-sky-400/50 bg-[#05699F] text-white hover:bg-[#0D1B33] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
          >
            ← Previous
          </button>
          <span className={`${styles.mono} text-xs text-sky-200`}>
            Swipe or use ← / → arrow keys
          </span>
          <button
            type="button"
            onClick={next}
            className={`${styles.mono} text-xs uppercase px-4 py-2 border border-sky-400/50 bg-[#05699F] text-white hover:bg-[#0D1B33] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsRisingTower() {
  const reducedMotion = usePrefersReducedMotion()
  const floors = useMemo(() => buildTowerFloors(), [])

  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const idleTimerRef = useRef<number | null>(null)
  const lastActiveRef = useRef<number | null>(null)

  const [scrollActiveFloor, setScrollActiveFloor] = useState<number | null>(null)
  const [manualOverrideFloor, setManualOverrideFloor] = useState<number | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const [previewIdx, setPreviewIdx] = useState(0)
  const [galleryModal, setGalleryModal] = useState<{ floor: TowerFloor; index: number } | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('All')
  const [cityFilter, setCityFilter] = useState<string>('All Cities')

  const filteredFloors = useMemo(
    () =>
      floors.filter(f => {
        const matchCat = categoryFilter === 'All' || f.sector === categoryFilter
        const matchCity = cityFilter === 'All Cities' || f.city === cityFilter
        return matchCat && matchCity
      }),
    [floors, categoryFilter, cityFilter]
  )
  const totalPhotosShown = useMemo(
    () => filteredFloors.reduce((acc, f) => acc + f.gallery.length, 0),
    [filteredFloors]
  )

  const activeFloorIndex = manualOverrideFloor !== null ? manualOverrideFloor : scrollActiveFloor
  const activeFloor = activeFloorIndex !== null ? floors[activeFloorIndex] : null

  useEffect(() => {
    setPreviewIdx(0)
  }, [activeFloorIndex])

  useEffect(() => {
    if (reducedMotion || !activeFloor || activeFloor.gallery.length <= 1) return
    const timer = window.setInterval(() => {
      setPreviewIdx(i => (i + 1) % Math.min(activeFloor.gallery.length, 4))
    }, 3200)
    return () => window.clearInterval(timer)
  }, [activeFloor, reducedMotion])

  // Scroll-driven rAF handler: top-to-bottom steps Floor 7 -> 1; bottom-to-top steps Floor 1 -> 7
  useEffect(() => {
    if (reducedMotion) {
      if (stageRef.current) {
        stageRef.current.style.setProperty('--rz', '-18deg')
        stageRef.current.style.setProperty('--gap', '84px')
        stageRef.current.style.setProperty('--p', '1')
      }
      return
    }

    const updateFromScroll = () => {
      rafRef.current = null
      const track = trackRef.current
      const stage = stageRef.current
      if (!track || !stage) return

      const rect = track.getBoundingClientRect()
      const maxScroll = track.offsetHeight - stage.offsetHeight
      if (maxScroll <= 0) return

      const p = clamp(-rect.top / maxScroll, 0, 1)
      const explode = smoothstep(0.04, 0.34, p)
      const gap = 28 + (158 - 28) * explode
      const rz = -30 + 110 * p

      stage.style.setProperty('--rz', `${rz.toFixed(2)}deg`)
      stage.style.setProperty('--gap', `${gap.toFixed(2)}px`)
      stage.style.setProperty('--p', p.toFixed(4))

      // Top-to-bottom starts at Floor 07 (index 6) and descends to Floor 01 (index 0)
      const activeP = clamp((p - 0.14) / 0.86, 0, 0.9999)
      const nextActive = explode > 0.3 ? 6 - Math.floor(activeP * 7) : null

      if (nextActive !== lastActiveRef.current) {
        lastActiveRef.current = nextActive
        setScrollActiveFloor(nextActive)
        setManualOverrideFloor(null)
      }
    }

    const onScroll = () => {
      if (!isScrolling) setIsScrolling(true)
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current)
      idleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false)
      }, 180)

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateFromScroll)
      }
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current)
    }
  }, [reducedMotion, isScrolling])

  const jumpToFloor = useCallback(
    (targetIdx: number) => {
      const idx = clamp(targetIdx, 0, floors.length - 1)
      setManualOverrideFloor(idx)

      if (reducedMotion) return

      const track = trackRef.current
      const stage = stageRef.current
      if (!track || !stage) return

      const maxScroll = track.offsetHeight - stage.offsetHeight
      if (maxScroll <= 0) return

      const stepFromTop = 6 - idx
      const targetP = clamp(0.14 + ((stepFromTop + 0.5) / 7) * 0.86, 0.16, 0.96)
      const trackTopDoc = track.getBoundingClientRect().top + window.scrollY
      const stageOffset = window.innerWidth >= 640 ? 80 : 64
      window.scrollTo({
        top: Math.max(0, trackTopDoc - stageOffset + targetP * maxScroll),
        behavior: 'smooth',
      })
    },
    [floors.length, reducedMotion]
  )

  // Down (+1) steps 7 -> 1; Up (-1) steps 1 -> 7
  const stepFloor = (delta: number) => {
    const current = activeFloorIndex === null ? (delta > 0 ? 6 : 0) : activeFloorIndex - delta
    jumpToFloor(current)
  }

  return (
    <div className={styles.root}>
      {/* Compact Top Bar */}
      <div className={`${styles.introBar} px-4 sm:px-8 py-4`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-[#0D1B33]`}>
              {PROJECTS_CONTENT.h1}
            </h1>
            <span className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold`}>
              RISING TOWER // 07 SECTORS
            </span>
          </div>
          <a href="#projects-crawlable-list" className={styles.skipLink}>
            Skip animation, view gallery ↓
          </a>
        </div>
      </div>

      {/* 700vh Scroll-Driven 3D Stage */}
      <div ref={trackRef} className={styles.track}>
        <div
          ref={stageRef}
          className={styles.stage}
          aria-label="Rising Tower interactive 3D project showcase"
        >
          {/* Left: 3D Perspective Isometric Tower */}
          <div className={styles.scene}>
            <div className={styles.towerWrap}>
              <div className={styles.tower}>
                {floors.map(floor => {
                  const isActive = activeFloorIndex === floor.index
                  return (
                    <button
                      key={floor.index}
                      type="button"
                      onClick={() => jumpToFloor(floor.index)}
                      aria-label={`Select Floor ${floor.index + 1}: ${floor.title} in ${floor.city}`}
                      aria-pressed={isActive}
                      style={{ '--floor-idx': floor.index } as React.CSSProperties}
                      className={`${styles.floor} ${isScrolling ? styles.floorWillChange : ''} ${
                        isActive ? styles.floorActive : ''
                      } text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
                    >
                      <div className={styles.topFace}>
                        <div className={styles.topImageWrap}>
                          <Image
                            src={floor.topImage}
                            alt={`${floor.title} MEPF 3D render`}
                            fill
                            sizes="300px"
                            priority={floor.index === 6}
                            loading={floor.index === 6 ? 'eager' : 'lazy'}
                            className="object-cover"
                          />
                        </div>
                        <div className={styles.topGrid} aria-hidden="true" />
                        <span className={styles.floorTag}>{floor.floorTag}</span>
                      </div>

                      <span className={`${styles.side} ${styles.sideNorth}`} aria-hidden="true" />
                      <span className={`${styles.side} ${styles.sideSouth}`} aria-hidden="true" />
                      <span
                        className={`${styles.side} ${styles.sideV} ${styles.sideWest}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`${styles.side} ${styles.sideV} ${styles.sideEast}`}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right (Desktop) / Bottom Sheet (Mobile): Sector Inspector Panel */}
          <aside className={styles.panel} aria-label="Sector details panel">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D4DFEC]">
              <span className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold`}>
                {activeFloor ? `${activeFloor.codeLabel} • ACTIVE FLOOR` : '00 / 07 • ASSEMBLED'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepFloor(-1)}
                  aria-label="Go up one floor"
                  className={`${styles.mono} px-2.5 py-1 text-xs border border-[#B8CAE0] bg-[#F7F9FC] text-[#0D1B33] hover:border-[#05699F] hover:text-[#05699F] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
                >
                  ↑ Up
                </button>
                <button
                  type="button"
                  onClick={() => stepFloor(1)}
                  aria-label="Go down one floor"
                  className={`${styles.mono} px-2.5 py-1 text-xs border border-[#B8CAE0] bg-[#F7F9FC] text-[#0D1B33] hover:border-[#05699F] hover:text-[#05699F] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
                >
                  Down ↓
                </button>
              </div>
            </div>

            {!activeFloor ? (
              <div className="space-y-5">
                <h2 className={styles.panelTitle} aria-live="polite">
                  Seven sectors, one tower
                </h2>
                <p className="text-sm sm:text-base text-[#42536B] leading-relaxed">
                  {PROJECTS_CONTENT.intro}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="border border-[#D4DFEC] bg-[#F7F9FC] p-4">
                    <div className={`${styles.displayHeading} text-3xl font-bold text-[#0D1B33]`}>
                      {COMPANY_CONFIG.projectsCountDisplay}
                    </div>
                    <div className={`${styles.mono} text-[11px] uppercase text-[#42536B] mt-1`}>
                      Projects Delivered
                    </div>
                  </div>
                  <div className="border border-[#D4DFEC] bg-[#F7F9FC] p-4">
                    <div className={`${styles.displayHeading} text-3xl font-bold text-[#0D1B33]`}>
                      India &amp; Africa
                    </div>
                    <div className={`${styles.mono} text-[11px] uppercase text-[#42536B] mt-1`}>
                      Engineering Reach
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold`}>
                    ↓ Scroll top-to-bottom (Floors 07 → 01)
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToFloor(6)}
                    className={`${styles.mono} text-xs uppercase px-4 py-2 bg-[#05699F] text-white font-semibold hover:bg-[#0D1B33] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
                  >
                    Inspect Floor 07 →
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 sm:space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-1">
                    <span className={`${styles.mono} text-xs uppercase text-[#42536B]`}>
                      City: <strong className="text-[#0D1B33]">{activeFloor.city}</strong>
                    </span>
                    <span className={`${styles.mono} text-xs uppercase text-[#42536B]`}>
                      {activeFloor.renderLabel}
                    </span>
                  </div>
                  <h2 className={styles.panelTitle} aria-live="polite">
                    {activeFloor.title}
                  </h2>
                </div>

                <p className="text-sm text-[#42536B] leading-relaxed">{activeFloor.description}</p>

                <div className="flex flex-wrap gap-1.5" aria-label="MEPF systems included">
                  {MEPF_CHIPS.map(chip => (
                    <span
                      key={chip}
                      className={`${styles.mono} text-[11px] uppercase px-2.5 py-1 border border-[#D4DFEC] bg-[#F7F9FC] text-[#0D1B33] font-medium`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="relative w-full aspect-[21/9] sm:aspect-[16/9] border border-[#CBD8E8] bg-[#EEF4FB] overflow-hidden">
                  <Image
                    key={activeFloor.gallery[previewIdx % activeFloor.gallery.length]}
                    src={activeFloor.gallery[previewIdx % activeFloor.gallery.length]}
                    alt={`${activeFloor.title} render preview`}
                    fill
                    sizes="(max-width: 900px) 100vw, 480px"
                    className={`${styles.previewFade} object-cover`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setGalleryModal({ floor: activeFloor, index: 0 })}
                    className={`${styles.mono} text-xs uppercase px-4 py-2.5 bg-[#05699F] text-white font-semibold hover:bg-[#0D1B33] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
                  >
                    View gallery ({activeFloor.gallery.length})
                  </button>

                  {/* Top-to-bottom floor dots (07 down to 01) */}
                  <div className="flex items-center gap-1" role="group" aria-label="Jump to floor">
                    {[6, 5, 4, 3, 2, 1, 0].map(fIdx => {
                      const f = floors[fIdx]
                      return (
                        <button
                          key={f.index}
                          type="button"
                          onClick={() => jumpToFloor(f.index)}
                          aria-label={`Jump to floor ${f.index + 1}: ${f.title}`}
                          className={`${styles.mono} w-7 h-7 text-[11px] border cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F] ${
                            f.index === activeFloor.index
                              ? 'bg-[#05699F] border-[#05699F] text-white font-bold'
                              : 'bg-[#F7F9FC] border-[#CBD8E8] text-[#42536B] hover:border-[#05699F] hover:text-[#0D1B33]'
                          }`}
                        >
                          {String(f.index + 1).padStart(2, '0')}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </aside>

          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressFill} />
          </div>
        </div>
      </div>

      {/* Full Interactive Category & Location Photo Gallery */}
      <section
        id="projects-crawlable-list"
        aria-labelledby="crawlable-sectors-heading"
        className="bg-white border-t border-[#D4DFEC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold`}>
                COMPLETE PROJECT PHOTO GALLERY
              </span>
              <h2
                id="crawlable-sectors-heading"
                className={`${styles.displayHeading} text-3xl sm:text-4xl font-bold text-[#0D1B33] mt-1`}
              >
                All Projects by Category &amp; Location
              </h2>
              <p className="text-sm text-[#42536B] mt-1 max-w-2xl">
                Explore all {COMPANY_CONFIG.projectsCountDisplay} delivered MEPF experience highlights across{' '}
                {COMPANY_CONFIG.countries} countries — filter by sector or city and click any image to inspect full-screen.
              </p>
            </div>
            <div className={`${styles.mono} text-xs text-[#42536B] border border-[#D4DFEC] bg-[#F7F9FC] px-3.5 py-2 shrink-0`}>
              SHOWING <strong className="text-[#0D1B33]">{totalPhotosShown}</strong> PHOTOS ACROSS{' '}
              <strong className="text-[#05699F]">{filteredFloors.length}</strong> SECTORS
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="space-y-3 mb-10 bg-[#F7F9FC] border border-[#D4DFEC] rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
              <span className={`${styles.mono} text-[11px] uppercase text-[#42536B] font-semibold mr-2`}>
                Category:
              </span>
              {PROJECT_CATEGORIES.map(cat => {
                const active = categoryFilter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(cat)}
                    className={`${styles.mono} text-xs uppercase px-3 py-1.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F] ${
                      active
                        ? 'bg-[#05699F] border-[#05699F] text-white font-semibold'
                        : 'bg-white border-[#CBD8E8] text-[#0D1B33] hover:border-[#05699F]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D4DFEC]" role="group" aria-label="Filter projects by city">
              <span className={`${styles.mono} text-[11px] uppercase text-[#42536B] font-semibold mr-2`}>
                Location:
              </span>
              {PROJECT_CITIES.map(city => {
                const active = cityFilter === city
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCityFilter(city)}
                    className={`${styles.mono} text-xs uppercase px-3 py-1 rounded-lg border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F] ${
                      active
                        ? 'bg-[#0D1B33] border-[#0D1B33] text-white font-semibold'
                        : 'bg-white border-[#D4DFEC] text-[#42536B] hover:border-[#05699F] hover:text-[#0D1B33]'
                    }`}
                  >
                    {city}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredFloors.length === 0 ? (
            <div className="border border-[#D4DFEC] bg-[#F7F9FC] rounded-xl p-10 text-center">
              <p className="text-base text-[#0D1B33] font-medium mb-3">
                No project photos match {categoryFilter} in {cityFilter}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All')
                  setCityFilter('All Cities')
                }}
                className={`${styles.mono} text-xs uppercase px-4 py-2 bg-[#05699F] text-white cursor-pointer rounded-lg`}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {filteredFloors.map(floor => (
                <article
                  key={floor.index}
                  className="border border-[#D4DFEC] bg-[#F7F9FC] rounded-2xl p-5 sm:p-7"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 mb-6 border-b border-[#D4DFEC]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className={`${styles.mono} text-xs text-[#05699F] font-semibold`}>
                          {floor.codeLabel}
                        </span>
                        <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#05699F]/30 bg-white text-[#05699F] font-medium rounded`}>
                          {floor.sector}
                        </span>
                        <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#CBD8E8] bg-white text-[#0D1B33] rounded`}>
                          {floor.city}
                        </span>
                      </div>
                      <h3 className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-[#0D1B33]`}>
                        {floor.title}
                      </h3>
                      <p className="text-sm text-[#42536B] mt-1.5 max-w-3xl">{floor.description}</p>
                    </div>
                    <span className={`${styles.mono} text-xs uppercase text-[#42536B] shrink-0`}>
                      {floor.renderLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                    {floor.gallery.map((src, imgIdx) => (
                      <button
                        key={`${src}-${imgIdx}`}
                        type="button"
                        onClick={() => setGalleryModal({ floor, index: imgIdx })}
                        aria-label={`Open ${floor.title} (${floor.city}) photo ${imgIdx + 1} of ${floor.gallery.length}`}
                        className="group relative aspect-[16/10] bg-white border border-[#CBD8E8] hover:border-[#05699F] rounded-lg overflow-hidden cursor-pointer shadow-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]"
                      >
                        <Image
                          src={src}
                          alt={`${floor.title} in ${floor.city} — plate ${imgIdx + 1}`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-[#0D1B33]/80 text-[10px] font-mono text-white rounded-xs opacity-85 group-hover:opacity-100">
                          {String(imgIdx + 1).padStart(2, '0')}
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#D4DFEC] bg-[#F7F9FC] px-4 sm:px-8 py-14 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <p className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold mb-3`}>
            {COMPANY_CONFIG.projectsCountDisplay} PROJECTS DELIVERED • INDIA &amp; AFRICA
          </p>
          <h2 className={`${styles.displayHeading} text-3xl sm:text-5xl font-bold text-[#0D1B33] mb-4`}>
            {PROJECTS_CONTENT.cta.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#42536B] mb-8">{PROJECTS_CONTENT.cta.body}</p>
          <Link
            href={PROJECTS_CONTENT.cta.href}
            className={`${styles.mono} inline-block uppercase text-sm font-semibold px-8 py-3.5 rounded-xl bg-[#05699F] text-white hover:bg-[#0D1B33] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]`}
          >
            {PROJECTS_CONTENT.cta.buttonLabel}
          </Link>
        </div>
      </section>

      {galleryModal && (
        <TowerGalleryModal
          floor={galleryModal.floor}
          initialIndex={galleryModal.index}
          onClose={() => setGalleryModal(null)}
        />
      )}
    </div>
  )
}
