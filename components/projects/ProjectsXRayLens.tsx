'use client'

import React, { useRef, useState } from 'react'
import { PROJECTS_CONTENT, RENDER_GALLERIES } from '@/config/projects'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  FilterControls,
  ProjectsCtaSection,
  ShowcaseCardsGrid,
  useProjectFilters,
} from './ProjectsShared'

function IllustrativeMepfOverlaySvg() {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="none"
      className="w-full h-full block bg-[#081529]/85"
      aria-label="Illustrative services layer showing HVAC ducts, electrical trays, plumbing pipes, and sprinkler heads"
    >
      {/* Blueprint drafting grid */}
      <g stroke="rgba(125,180,240,0.14)" strokeWidth="1">
        {[100, 200, 300, 400].map(y => (
          <line key={y} x1="0" y1={y} x2="800" y2={y} />
        ))}
        {[100, 200, 300, 400, 500, 600, 700].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="500" />
        ))}
      </g>

      {/* HVAC Duct Runs (#2F7FD1) */}
      <path
        d="M 80 70 L 80 155 L 690 155 M 220 155 L 220 275 L 540 275"
        fill="none"
        stroke="#2F7FD1"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path
        d="M 80 70 L 80 155 L 690 155 M 220 155 L 220 275 L 540 275"
        fill="none"
        stroke="#BAE6FD"
        strokeWidth="2"
        strokeDasharray="6 12"
      />

      {/* Electrical Cable Trays (#E8A317) */}
      <path
        d="M 710 440 L 710 215 L 130 215 M 410 215 L 410 340 L 660 340"
        fill="none"
        stroke="#E8A317"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {[180, 300, 420, 540, 650].map(x => (
        <circle key={x} cx={x} cy="215" r="5" fill="#FDE68A" />
      ))}

      {/* Plumbing Supply & Drainage Pipes (#159A7A) */}
      <path
        d="M 620 65 L 620 390 L 170 390 M 320 390 L 320 315"
        fill="none"
        stroke="#159A7A"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Fire Sprinkler Line & Heads (#D93A36) */}
      <path
        d="M 110 450 L 110 110 L 715 110"
        fill="none"
        stroke="#D93A36"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {[190, 310, 430, 550, 670].map(x => (
        <g key={x}>
          <line x1={x} y1="110" x2={x} y2="128" stroke="#D93A36" strokeWidth="3" />
          <circle cx={x} cy="130" r="5" fill="#FCA5A5" stroke="#D93A36" strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}

export default function ProjectsXRayLens() {
  const reducedMotion = usePrefersReducedMotion()
  const filters = useProjectFilters()
  const [catIdx, setCatIdx] = useState(0)
  const [imgIdx, setImgIdx] = useState(0)
  const [lensActive, setLensActive] = useState(false)
  const [fullLayer, setFullLayer] = useState(false)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const stageRef = useRef<HTMLDivElement | null>(null)

  const currentGallery = RENDER_GALLERIES[catIdx]
  const activeImg = currentGallery.images[imgIdx] ?? currentGallery.images[0]

  const updatePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.width <= 0 || r.height <= 0) return
    setPos({
      x: Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - r.top) / r.height) * 100)),
    })
  }

  const selectCategory = (nextIdx: number) => {
    setCatIdx(nextIdx)
    setImgIdx(0)
  }

  const clipValue = fullLayer
    ? 'circle(150% at 50% 50%)'
    : !reducedMotion && lensActive
    ? `circle(110px at ${pos.x}% ${pos.y}%)`
    : 'circle(0px at 50% 50%)'

  return (
    <div>
      {/* 3D Renders X-Ray Lens Hero */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--t-blue)]">
              {PROJECTS_CONTENT.badge} • Interactive MEPF X-Ray
            </span>
            <h1
              className="text-5xl sm:text-7xl font-extrabold text-[var(--t-navy)] leading-[0.95] mt-1"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              {PROJECTS_CONTENT.h1}
            </h1>
            <p className="text-sm sm:text-base text-[var(--t-ink-muted)] max-w-2xl mt-2">
              {PROJECTS_CONTENT.intro}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0">
            {PROJECTS_CONTENT.stats.map(s => (
              <div key={s.label} className="border-l-2 border-[var(--t-border)] pl-3">
                <dd
                  className="text-2xl sm:text-4xl font-bold text-[var(--t-blue)] leading-none"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {s.value}
                </dd>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--t-ink-muted)] mt-1">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-4"
          role="tablist"
          aria-label="3D render categories"
        >
          {RENDER_GALLERIES.map((gal, idx) => {
            const active = idx === catIdx
            return (
              <button
                key={gal.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(idx)}
                className={`px-3 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                  active
                    ? 'bg-[var(--t-navy)] border-[var(--t-navy)] text-white'
                    : 'bg-[var(--t-surface)] border-[var(--t-border)] text-[var(--t-ink)] hover:border-[var(--t-navy)]'
                }`}
              >
                {gal.title} <span className="opacity-70 ml-1">{gal.images.length}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Stage + Controls */}
        <div className="bg-[var(--t-surface)] border border-[var(--t-border)] p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setImgIdx(i => (i - 1 + currentGallery.images.length) % currentGallery.images.length)
                }
                aria-label="Previous render"
                className="px-3 py-1.5 text-xs font-bold uppercase border border-[var(--t-border)] bg-[var(--t-paper)] text-[var(--t-ink)] hover:border-[var(--t-navy)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
              >
                ← Prev
              </button>
              <span className="text-xs font-semibold text-[var(--t-ink-muted)] px-1">
                {currentGallery.title} · {imgIdx + 1} / {currentGallery.images.length}
              </span>
              <button
                type="button"
                onClick={() => setImgIdx(i => (i + 1) % currentGallery.images.length)}
                aria-label="Next render"
                className="px-3 py-1.5 text-xs font-bold uppercase border border-[var(--t-border)] bg-[var(--t-paper)] text-[var(--t-ink)] hover:border-[var(--t-navy)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
              >
                Next →
              </button>
            </div>

            <button
              type="button"
              aria-pressed={fullLayer}
              onClick={() => setFullLayer(v => !v)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                fullLayer
                  ? 'bg-[var(--t-blue)] border-[var(--t-blue)] text-white'
                  : 'bg-[var(--t-surface)] border-[var(--t-navy)] text-[var(--t-navy)]'
              }`}
            >
              {fullLayer ? 'Hide MEPF layer' : 'Show MEPF layer'}
            </button>
          </div>

          <div
            ref={stageRef}
            className="relative w-full aspect-[16/10] bg-[#0B172A] overflow-hidden select-none cursor-crosshair"
            style={{ touchAction: 'pan-y' }}
            onPointerEnter={e => {
              if (reducedMotion || e.pointerType === 'touch') return
              setLensActive(true)
              updatePointer(e.clientX, e.clientY)
            }}
            onPointerDown={e => {
              if (reducedMotion) return
              setLensActive(true)
              updatePointer(e.clientX, e.clientY)
            }}
            onPointerMove={e => {
              if (reducedMotion) return
              if (e.pointerType === 'touch' && e.buttons === 0) return
              setLensActive(true)
              updatePointer(e.clientX, e.clientY)
            }}
            onPointerLeave={() => setLensActive(false)}
          >
            <img
              src={activeImg.src}
              alt={`${currentGallery.title} architectural render ${imgIdx + 1}`}
              className="w-full h-full object-contain block"
            />

            {/* MEPF X-Ray Overlay Layer */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: clipValue,
                transition: fullLayer && !reducedMotion ? 'clip-path 0.3s ease' : undefined,
              }}
            >
              {activeImg.overlaySrc ? (
                <img
                  src={activeImg.overlaySrc}
                  alt="MEPF services coordination overlay"
                  className="w-full h-full object-contain"
                />
              ) : (
                <IllustrativeMepfOverlaySvg />
              )}
            </div>

            {/* Lens border ring */}
            {!reducedMotion && !fullLayer && lensActive && (
              <div
                aria-hidden="true"
                className="absolute pointer-events-none rounded-full border-[3px] border-[#E8A317]"
                style={{
                  width: 220,
                  height: 220,
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--t-ink-muted)]">
            <span>
              {reducedMotion
                ? 'Use "Show MEPF layer" to inspect the systems view.'
                : 'Move cursor or drag finger across render to inspect behind walls, or toggle "Show MEPF layer".'}
            </span>
            <span className="font-semibold text-[var(--t-navy)]">
              {activeImg.overlaySrc ? 'Project MEPF overlay' : 'Illustrative services layer'}
            </span>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-2 overflow-x-auto mt-3 pt-3 border-t border-[var(--t-border)] pb-1">
            {currentGallery.images.map((item, idx) => {
              const selected = idx === imgIdx
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  aria-label={`View render ${idx + 1}`}
                  aria-current={selected ? 'true' : undefined}
                  className={`shrink-0 w-24 aspect-[16/10] border-2 overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)] ${
                    selected ? 'border-[var(--t-blue)]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={item.src} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Showcase Filterable Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 border-t border-[var(--t-border)]">
        <h2
          className="text-3xl font-bold text-[var(--t-navy)] mb-5"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          Project Showcase
        </h2>
        <div className="mb-6">
          <FilterControls
            sector={filters.sector}
            onSector={filters.setSector}
            city={filters.city}
            onCity={filters.setCity}
          />
        </div>
        <ShowcaseCardsGrid projects={filters.filtered} />
      </section>

      <ProjectsCtaSection />
    </div>
  )
}
