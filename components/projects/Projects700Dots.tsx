'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { COMPANY_CONFIG } from '@/config/company'
import {
  PROJECTS_CONTENT,
  SECTOR_ACCENT,
  SHOWCASE_PROJECTS,
  ShowcaseProject,
} from '@/config/projects'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  FilterControls,
  HorizontalRenderGalleries,
  ProjectsCtaSection,
  ShowcaseCardsGrid,
  useProjectFilters,
} from './ProjectsShared'

// Deterministic evenly-spaced indices among 700 dots for the 7 showcase projects
const FEATURED_INDICES = [34, 148, 256, 368, 474, 562, 658]

interface DotLayoutItem {
  x: number
  y: number
  col: number
  row: number
  featured?: ShowcaseProject
}

export default function Projects700Dots() {
  const reducedMotion = usePrefersReducedMotion()
  const filters = useProjectFilters()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [hoverInfo, setHoverInfo] = useState<{
    project: ShowcaseProject
    x: number
    y: number
  } | null>(null)
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(
    SHOWCASE_PROJECTS[0]
  )

  const layoutRef = useRef<DotLayoutItem[]>([])
  const matchingIds = useMemo(
    () => new Set(filters.filtered.map(p => p.id)),
    [filters.filtered]
  )

  // Draw / animate 700-dot canvas at 60fps
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const total = COMPANY_CONFIG.projectsCount
    let rafId: number | null = null
    let waveStart: number | null = null
    let waveDone = reducedMotion

    const computeLayout = (width: number) => {
      const cols = width < 520 ? 25 : width < 900 ? 35 : 50
      const rows = Math.ceil(total / cols)
      const padX = 16
      const padY = 18
      const stepX = (width - padX * 2) / Math.max(1, cols - 1)
      const stepY = width < 520 ? 13 : 15
      const height = padY * 2 + (rows - 1) * stepY

      const items: DotLayoutItem[] = []
      for (let i = 0; i < total; i++) {
        const col = i % cols
        const row = Math.floor(i / cols)
        const featIdx = FEATURED_INDICES.indexOf(i)
        items.push({
          x: padX + col * stepX,
          y: padY + row * stepY,
          col,
          row,
          featured: featIdx >= 0 ? SHOWCASE_PROJECTS[featIdx] : undefined,
        })
      }
      layoutRef.current = items
      return { height, cols }
    }

    const draw = (now: number) => {
      const w = canvas.clientWidth
      if (w <= 0) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { height, cols } = computeLayout(w)

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(height * dpr)
        canvas.style.height = `${height}px`
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, height)

      if (waveStart === null) waveStart = now
      const elapsed = (now - waveStart) / 1000
      const waveFront = waveDone ? cols + 20 : elapsed * (cols * 1.15)
      if (!waveDone && waveFront > cols + 18) waveDone = true

      // Draw neutral 693 dots first, featured dots second so they sit crisp on top
      const featuredQueue: DotLayoutItem[] = []
      for (const dot of layoutRef.current) {
        if (dot.featured) {
          featuredQueue.push(dot)
          continue
        }
        const waveIn = waveDone || dot.col + dot.row * 0.4 <= waveFront
        ctx.globalAlpha = waveIn ? 0.85 : 0.18
        ctx.fillStyle = '#CBD5E1'
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, w < 520 ? 2.1 : 2.6, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const dot of featuredQueue) {
        const p = dot.featured!
        const matches = matchingIds.has(p.id)
        const isSelected = selectedProject?.id === p.id
        const color = SECTOR_ACCENT[p.category]

        ctx.globalAlpha = matches ? 1 : 0.2
        if (isSelected) {
          ctx.strokeStyle = '#0D1B33'
          ctx.lineWidth = 2.2
          ctx.beginPath()
          ctx.arc(dot.x, dot.y, 9.5, 0, Math.PI * 2)
          ctx.stroke()
        }

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, matches ? 6.2 : 4.8, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      if (!waveDone && !reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const ro = new ResizeObserver(() => {
      draw(performance.now())
    })
    ro.observe(canvas)
    rafId = requestAnimationFrame(draw)

    return () => {
      ro.disconnect()
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [matchingIds, reducedMotion, selectedProject])

  const findNearestFeatured = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const r = canvas.getBoundingClientRect()
    const x = clientX - r.left
    const y = clientY - r.top

    let best: DotLayoutItem | null = null
    let minD = 18
    for (const d of layoutRef.current) {
      if (!d.featured) continue
      const dist = Math.hypot(d.x - x, d.y - y)
      if (dist < minD) {
        minD = dist
        best = d
      }
    }
    return best
  }

  return (
    <div>
      {/* Header + Stats */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--t-blue)]">
              {PROJECTS_CONTENT.badge}
            </span>
            <h1
              className="text-5xl sm:text-7xl font-extrabold text-[var(--t-navy)] leading-[0.95] mt-1"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              {PROJECTS_CONTENT.h1}
            </h1>
            <p className="text-sm sm:text-base text-[var(--t-ink-muted)] max-w-2xl mt-3">
              {PROJECTS_CONTENT.intro}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 sm:gap-7 shrink-0">
            {PROJECTS_CONTENT.stats.map(s => (
              <div key={s.label} className="border-l-2 border-[var(--t-border)] pl-3">
                <dd
                  className="text-3xl sm:text-4xl font-bold text-[var(--t-blue)] leading-none"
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
      </header>

      {/* 700 Dots Interactive Field + Detail Panel */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="mb-5">
          <FilterControls
            sector={filters.sector}
            onSector={filters.setSector}
            city={filters.city}
            onCity={filters.setCity}
            rightStatus={`Showing ${filters.filtered.length} of ${SHOWCASE_PROJECTS.length} featured projects · ${COMPANY_CONFIG.projectsCountDisplay} delivered`}
          />
        </div>

        <div className="relative bg-[var(--t-surface)] border border-[var(--t-border)] p-3 sm:p-5">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="w-full block cursor-pointer"
            onPointerMove={e => {
              const hit = findNearestFeatured(e.clientX, e.clientY)
              if (hit?.featured) {
                setHoverInfo({ project: hit.featured, x: hit.x, y: hit.y })
              } else {
                setHoverInfo(null)
              }
            }}
            onPointerLeave={() => setHoverInfo(null)}
            onClick={e => {
              const hit = findNearestFeatured(e.clientX, e.clientY)
              if (hit?.featured) {
                setSelectedProject(hit.featured)
              }
            }}
          />

          {hoverInfo && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 bg-[var(--t-navy)] text-white px-3 py-1.5 text-xs font-semibold shadow"
              style={{
                left: Math.min(Math.max(12, hoverInfo.x - 60), 420),
                top: Math.max(8, hoverInfo.y - 40),
              }}
            >
              {hoverInfo.project.name || hoverInfo.project.title} · {hoverInfo.project.city}
            </div>
          )}

          <div className="mt-3 pt-3 border-t border-[var(--t-border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--t-ink-muted)]">
            <span>
              Each dot represents a delivered project ({COMPANY_CONFIG.projectsCount}). Coloured dots mark the 7 featured showcase projects—hover or click to inspect.
            </span>
          </div>
        </div>

        {/* Selected Featured Project Detail Panel */}
        {selectedProject && (
          <div className="mt-5 bg-[var(--t-surface)] border border-[var(--t-border)] border-l-4 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            style={{ borderLeftColor: SECTOR_ACCENT[selectedProject.category] }}
          >
            <div className="md:col-span-4 aspect-[16/10] bg-[var(--t-paper-alt)] overflow-hidden">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.name || selectedProject.title} in ${selectedProject.city}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-[var(--t-ink-muted)] mb-1">
                <span style={{ color: SECTOR_ACCENT[selectedProject.category] }}>
                  {selectedProject.category}
                </span>
                <span>•</span>
                <span>{selectedProject.city}</span>
                {selectedProject.year && (
                  <>
                    <span>•</span>
                    <span>{selectedProject.year}</span>
                  </>
                )}
              </div>
              <h2
                className="text-3xl font-bold text-[var(--t-navy)]"
                style={{ fontFamily: 'var(--t-font-display)' }}
              >
                {selectedProject.name || selectedProject.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-2">
                {selectedProject.description}
              </p>
            </div>
          </div>
        )}

        {/* Accessible Synchronized Showcase Grid */}
        <div className="mt-10">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[var(--t-navy)] mb-4"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            Featured Showcase Projects
          </h2>
          <ShowcaseCardsGrid
            projects={filters.filtered}
            onSelectProject={p => setSelectedProject(p)}
          />
        </div>
      </section>

      <HorizontalRenderGalleries />
      <ProjectsCtaSection />
    </div>
  )
}
