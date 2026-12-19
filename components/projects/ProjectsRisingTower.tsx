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
      className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-6"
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
            <span className={`${styles.mono} text-xs text-[#FF5B2E] uppercase`}>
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
            className={`${styles.mono} text-xs uppercase px-3 py-1.5 border border-[#3A4A70] bg-[#1C2333] text-white hover:border-[#FF5B2E] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
          >
            Close (Esc)
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] max-h-[72vh] bg-[#0E1116] border border-[#3A4A70] overflow-hidden">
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
            className={`${styles.mono} text-xs uppercase px-4 py-2 border border-[#3A4A70] bg-[#1C2333] text-white hover:border-[#FF5B2E] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
          >
            ← Previous
          </button>
          <span className={`${styles.mono} text-xs text-[#9AA2B1]`}>
            Swipe or use ← / → arrow keys
          </span>
          <button
            type="button"
            onClick={next}
            className={`${styles.mono} text-xs uppercase px-4 py-2 border border-[#3A4A70] bg-[#1C2333] text-white hover:border-[#FF5B2E] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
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

  // Reset preview index cleanly when floor changes
  useEffect(() => {
    setPreviewIdx(0)
  }, [activeFloorIndex])

  // Subtle crossfade between preview renders on active floor (disabled if reduced motion)
  useEffect(() => {
    if (reducedMotion || !activeFloor || activeFloor.gallery.length <= 1) return
    const timer = window.setInterval(() => {
      setPreviewIdx(i => (i + 1) % Math.min(activeFloor.gallery.length, 4))
    }, 3200)
    return () => window.clearInterval(timer)
  }, [activeFloor, reducedMotion])

  // Scroll-driven rAF handler updating CSS vars without React render spam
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

      const nextActive = explode > 0.3 ? Math.min(6, Math.floor(p * 7)) : null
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

  // Keyboard or button navigation to a floor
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

      // Choose scroll progress where explosion > 30% and floor idx aligns
      const targetP = idx === 0 ? 0.16 : clamp((idx + 0.5) / 7, 0.16, 0.96)
      const trackTopDoc = track.getBoundingClientRect().top + window.scrollY
      const stageOffset = window.innerWidth >= 640 ? 80 : 64
      window.scrollTo({
        top: Math.max(0, trackTopDoc - stageOffset + targetP * maxScroll),
        behavior: 'smooth',
      })
    },
    [floors.length, reducedMotion]
  )

  const stepFloor = (delta: number) => {
    const current = activeFloorIndex === null ? (delta > 0 ? 0 : 6) : activeFloorIndex + delta
    jumpToFloor(current)
  }

  return (
    <div className={styles.root}>
      {/* Compact Top Bar with H1 + Skip Link + Keyboard Floor Stepper */}
      <div className={`${styles.introBar} px-4 sm:px-8 py-4`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-white`}>
              {PROJECTS_CONTENT.h1}
            </h1>
            <span className={`${styles.mono} text-xs uppercase text-[#FF5B2E]`}>
              RISING TOWER // 07 SECTORS
            </span>
          </div>
          <a href="#projects-crawlable-list" className={styles.skipLink}>
            Skip animation, view as list ↓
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
                      } text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
                    >
                      {/* Top Face with real render crop + 30px grid + 55% tint + floor label */}
                      <div className={styles.topFace}>
                        <div className={styles.topImageWrap}>
                          <Image
                            src={floor.topImage}
                            alt={`${floor.title} MEPF 3D render`}
                            fill
                            sizes="300px"
                            priority={floor.index === 0}
                            loading={floor.index === 0 ? 'eager' : 'lazy'}
                            className="object-cover"
                          />
                        </div>
                        <div className={styles.topGrid} aria-hidden="true" />
                        <span className={styles.floorTag}>{floor.floorTag}</span>
                      </div>

                      {/* 4 Side Faces (26px high) */}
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
            {/* Floor Stepper & Selector Controls (Always keyboard accessible) */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#283349]">
              <span className={`${styles.mono} text-xs uppercase text-[#FF5B2E]`}>
                {activeFloor ? `${activeFloor.codeLabel} • ACTIVE FLOOR` : '00 / 07 • ASSEMBLED'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepFloor(-1)}
                  aria-label="Previous floor"
                  className={`${styles.mono} px-2.5 py-1 text-xs border border-[#3A4A70] bg-[#1C2333] text-white hover:border-[#FF5B2E] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
                >
                  ↑ Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepFloor(1)}
                  aria-label="Next floor"
                  className={`${styles.mono} px-2.5 py-1 text-xs border border-[#3A4A70] bg-[#1C2333] text-white hover:border-[#FF5B2E] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]`}
                >
                  Next ↓
                </button>
              </div>
            </div>

            {!activeFloor ? (
              /* Opening State (Closed Tower) */
              <div className="space-y-5">
                <h2 className={styles.panelTitle} aria-live="polite">
                  Seven sectors, one tower
                </h2>
                <p className="text-sm sm:text-base text-[#9AA2B1] leading-relaxed">
                  {PROJECTS_CONTENT.intro}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="border border-[#283349] bg-[#141A24] p-4">
                    <div className={`${styles.displayHeading} text-3xl font-bold text-white`}>
                      {COMPANY_CONFIG.projectsCountDisplay}
                    </div>
                    <div className={`${styles.mono} text-[11px] uppercase text-[#9AA2B1] mt-1`}>
                      Projects Delivered
                    </div>
                  </div>
                  <div className="border border-[#283349] bg-[#141A24] p-4">
                    <div className={`${styles.displayHeading} text-3xl font-bold text-white`}>
                      India &amp; Africa
                    </div>
                    <div className={`${styles.mono} text-[11px] uppercase text-[#9AA2B1] mt-1`}>
                      Engineering Reach
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className={`${styles.mono} text-xs uppercase text-[#FF5B2E]`}>
                    ↓ Scroll to take the building apart
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToFloor(0)}
                    className={`${styles.mono} text-xs uppercase px-3.5 py-2 border border-[#FF5B2E] bg-[#FF5B2E] text-white font-semibold hover:bg-[#e14f26] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
                  >
                    Inspect Floor 01 →
                  </button>
                </div>
              </div>
            ) : (
              /* Exploded Active Floor Details */
              <div className="space-y-2.5 sm:space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-1">
                    <span className={`${styles.mono} text-xs uppercase text-[#9AA2B1]`}>
                      City: <strong className="text-white">{activeFloor.city}</strong>
                    </span>
                    <span className={`${styles.mono} text-xs uppercase text-[#9AA2B1]`}>
                      {activeFloor.renderLabel}
                    </span>
                  </div>
                  <h2 className={styles.panelTitle} aria-live="polite">
                    {activeFloor.title}
                  </h2>
                </div>

                <p className="text-sm text-[#9AA2B1] leading-relaxed">{activeFloor.description}</p>

                {/* System Chips */}
                <div className="flex flex-wrap gap-1.5" aria-label="MEPF systems included">
                  {MEPF_CHIPS.map(chip => (
                    <span
                      key={chip}
                      className={`${styles.mono} text-[11px] uppercase px-2.5 py-1 border border-[#3A4A70] bg-[#1C2333] text-white`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Large Crossfading Render Preview */}
                <div className="relative w-full aspect-[21/9] sm:aspect-[16/9] border border-[#3A4A70] bg-[#0B0E13] overflow-hidden">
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
                    className={`${styles.mono} text-xs uppercase px-4 py-2.5 bg-[#FF5B2E] text-white font-semibold hover:bg-[#e14f26] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
                  >
                    View gallery ({activeFloor.gallery.length})
                  </button>

                  {/* Compact Floor Quick Dots */}
                  <div className="flex items-center gap-1" role="group" aria-label="Jump to floor">
                    {floors.map(f => (
                      <button
                        key={f.index}
                        type="button"
                        onClick={() => jumpToFloor(f.index)}
                        aria-label={`Jump to floor ${f.index + 1}: ${f.title}`}
                        className={`${styles.mono} w-7 h-7 text-[11px] border cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E] ${
                          f.index === activeFloor.index
                            ? 'bg-[#FF5B2E] border-[#FF5B2E] text-white font-bold'
                            : 'bg-[#1C2333] border-[#3A4A70] text-[#9AA2B1] hover:text-white'
                        }`}
                      >
                        {String(f.index + 1).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* 4px Accent Scroll Progress Bar */}
          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressFill} />
          </div>
        </div>
      </div>

      {/* Full Interactive Category & Location Photo Gallery (Crawlable & Interactive) */}
      <section
        id="projects-crawlable-list"
        aria-labelledby="crawlable-sectors-heading"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t border-[#1E2636]"
      >
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className={`${styles.mono} text-xs uppercase text-[#FF5B2E]`}>
              COMPLETE PROJECT PHOTO GALLERY
            </span>
            <h2
              id="crawlable-sectors-heading"
              className={`${styles.displayHeading} text-3xl sm:text-4xl font-bold text-white mt-1`}
            >
              All Projects by Category &amp; Location
            </h2>
            <p className="text-sm text-[#9AA2B1] mt-1 max-w-2xl">
              Explore all {COMPANY_CONFIG.projectsCountDisplay} delivered MEPF experience highlights across{' '}
              {COMPANY_CONFIG.countries} countries — filter by sector or city and click any image to inspect full-screen.
            </p>
          </div>
          <div className={`${styles.mono} text-xs text-[#9AA2B1] border border-[#283349] bg-[#141A24] px-3.5 py-2 shrink-0`}>
            SHOWING <strong className="text-white">{totalPhotosShown}</strong> PHOTOS ACROSS{' '}
            <strong className="text-[#FF5B2E]">{filteredFloors.length}</strong> SECTORS
          </div>
        </div>

        {/* Category & Location Interactive Filter Controls */}
        <div className="space-y-3 mb-10 bg-[#12161F] border border-[#232B3D] p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            <span className={`${styles.mono} text-[11px] uppercase text-[#9AA2B1] mr-2`}>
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
                  className={`${styles.mono} text-xs uppercase px-3 py-1.5 border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E] ${
                    active
                      ? 'bg-[#FF5B2E] border-[#FF5B2E] text-white font-semibold'
                      : 'bg-[#1C2333] border-[#3A4A70] text-[#CBD5E1] hover:border-white'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#232B3D]" role="group" aria-label="Filter projects by city">
            <span className={`${styles.mono} text-[11px] uppercase text-[#9AA2B1] mr-2`}>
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
                  className={`${styles.mono} text-xs uppercase px-3 py-1 border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E] ${
                    active
                      ? 'bg-white border-white text-[#0E1116] font-semibold'
                      : 'bg-[#141A24] border-[#283349] text-[#9AA2B1] hover:border-[#3A4A70] hover:text-white'
                  }`}
                >
                  {city}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Sector & City Photo Grids */}
        {filteredFloors.length === 0 ? (
          <div className="border border-[#283349] bg-[#141A24] p-10 text-center">
            <p className="text-base text-white font-medium mb-3">
              No project photos match {categoryFilter} in {cityFilter}.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All')
                setCityFilter('All Cities')
              }}
              className={`${styles.mono} text-xs uppercase px-4 py-2 bg-[#FF5B2E] text-white cursor-pointer`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredFloors.map(floor => (
              <article
                key={floor.index}
                className="border border-[#1E2636] bg-[#11151E] p-5 sm:p-7"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 mb-6 border-b border-[#1E2636]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className={`${styles.mono} text-xs text-[#FF5B2E] font-semibold`}>
                        {floor.codeLabel}
                      </span>
                      <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#3A4A70] bg-[#1C2333] text-white`}>
                        {floor.sector}
                      </span>
                      <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#283349] bg-[#141A24] text-[#CBD5E1]`}>
                        {floor.city}
                      </span>
                    </div>
                    <h3 className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-white`}>
                      {floor.title}
                    </h3>
                    <p className="text-sm text-[#9AA2B1] mt-1.5 max-w-3xl">{floor.description}</p>
                  </div>
                  <span className={`${styles.mono} text-xs uppercase text-[#9AA2B1] shrink-0`}>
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
                      className="group relative aspect-[16/10] bg-[#0B0E13] border border-[#283349] hover:border-[#FF5B2E] overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5B2E]"
                    >
                      <Image
                        src={src}
                        alt={`${floor.title} in ${floor.city} — plate ${imgIdx + 1}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-black/75 text-[10px] font-mono text-white opacity-80 group-hover:opacity-100">
                        {String(imgIdx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#1E2636] bg-[#0B0E13] px-4 sm:px-8 py-14 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <p className={`${styles.mono} text-xs uppercase text-[#FF5B2E] mb-3`}>
            {COMPANY_CONFIG.projectsCountDisplay} PROJECTS DELIVERED • INDIA &amp; AFRICA
          </p>
          <h2 className={`${styles.displayHeading} text-3xl sm:text-5xl font-bold text-white mb-4`}>
            {PROJECTS_CONTENT.cta.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#9AA2B1] mb-8">{PROJECTS_CONTENT.cta.body}</p>
          <Link
            href={PROJECTS_CONTENT.cta.href}
            className={`${styles.mono} inline-block uppercase text-sm font-semibold px-8 py-3.5 bg-[#FF5B2E] text-white hover:bg-[#e14f26] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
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
