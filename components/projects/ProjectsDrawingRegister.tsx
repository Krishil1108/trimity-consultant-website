'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  PROJECTS_CONTENT,
  RENDER_GALLERIES,
  SECTOR_ACCENT,
  SHOWCASE_PROJECTS,
  ShowcaseProject,
} from '@/config/projects'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  FilterControls,
  LightboxModal,
  ProjectsCtaSection,
  useProjectFilters,
} from './ProjectsShared'

type SortKey = 'code' | 'project' | 'sector' | 'city' | 'renders' | 'year'

export default function ProjectsDrawingRegister() {
  const reducedMotion = usePrefersReducedMotion()
  const filters = useProjectFilters()
  const [sortKey, setSortKey] = useState<SortKey>('code')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null)
  const [hoverProject, setHoverProject] = useState<ShowcaseProject | null>(null)
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 })
  const targetPosRef = useRef({ x: 0, y: 0 })
  const [lightbox, setLightbox] = useState<{
    title: string
    images: string[]
    index: number
  } | null>(null)

  const hasYearColumn = useMemo(
    () => SHOWCASE_PROJECTS.some(p => Boolean(p.year)),
    []
  )

  const renderCountBySlug = useMemo(() => {
    const map = new Map<string, number>()
    RENDER_GALLERIES.forEach(g => map.set(g.slug, g.images.length))
    return map
  }, [])

  // Cursor-following image lag (disabled under reduced motion)
  useEffect(() => {
    if (!hoverProject || reducedMotion) return
    let rafId: number | null = null
    let currX = targetPosRef.current.x
    let currY = targetPosRef.current.y

    const tick = () => {
      const dx = targetPosRef.current.x - currX
      const dy = targetPosRef.current.y - currY
      currX += dx * 0.18
      currY += dy * 0.18
      setPreviewPos({ x: currX, y: currY })
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [hoverProject, reducedMotion])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sortedProjects = useMemo(() => {
    const copy = [...filters.filtered]
    copy.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'code') cmp = a.code.localeCompare(b.code)
      else if (sortKey === 'project') {
        cmp = (a.name || a.title).localeCompare(b.name || b.title)
      } else if (sortKey === 'sector') cmp = a.category.localeCompare(b.category)
      else if (sortKey === 'city') cmp = a.city.localeCompare(b.city)
      else if (sortKey === 'year') cmp = (a.year || '').localeCompare(b.year || '')
      else if (sortKey === 'renders') {
        const ra = a.renderCategorySlug ? renderCountBySlug.get(a.renderCategorySlug) ?? 0 : 0
        const rb = b.renderCategorySlug ? renderCountBySlug.get(b.renderCategorySlug) ?? 0 : 0
        cmp = ra - rb
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
    return copy
  }, [filters.filtered, sortKey, sortDir, renderCountBySlug])

  const ariaSort = (key: SortKey): 'ascending' | 'descending' | 'none' =>
    sortKey === key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'

  // Curated masonry tiles across all 7 render categories
  const masonryItems = useMemo(
    () =>
      RENDER_GALLERIES.flatMap(gal => {
        const srcs = gal.images.map(i => i.src)
        return gal.images.slice(0, 2).map((img, idx) => ({
          galleryTitle: gal.title,
          images: srcs,
          index: idx,
          src: img.src,
          tall: idx % 2 === 1,
        }))
      }),
    []
  )

  return (
    <div>
      {/* Header + Three Oversized Counters */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10 border-b border-[var(--t-border)]">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--t-blue)]">
          {PROJECTS_CONTENT.badge} • Drawing Register
        </span>
        <h1
          className="text-5xl sm:text-7xl font-extrabold text-[var(--t-navy)] leading-[0.95] mt-1"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          {PROJECTS_CONTENT.h1}
        </h1>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] max-w-2xl mt-3 mb-8">
          {PROJECTS_CONTENT.intro}
        </p>

        <dl className="grid grid-cols-3 gap-4 sm:gap-10 pt-6 border-t border-[var(--t-border)]">
          {PROJECTS_CONTENT.stats.map(st => (
            <div key={st.label}>
              <dd
                className="text-4xl sm:text-7xl font-extrabold text-[var(--t-blue)] leading-none"
                style={{ fontFamily: 'var(--t-font-display)' }}
              >
                {st.value}
              </dd>
              <dt className="text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[var(--t-ink-muted)] mt-1.5">
                {st.label}
              </dt>
            </div>
          ))}
        </dl>
      </header>

      {/* Toolbar + Semantic Drawing Register Table */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-6">
          <FilterControls
            sector={filters.sector}
            onSector={filters.setSector}
            city={filters.city}
            onCity={filters.setCity}
            search={filters.search}
            onSearch={filters.setSearch}
            rightStatus={`${sortedProjects.length} of ${SHOWCASE_PROJECTS.length} listed`}
          />
        </div>

        {/* Desktop & Tablet Register Table (Responsive Expandable on Mobile) */}
        <div className="bg-[var(--t-surface)] border border-[var(--t-border)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[var(--t-navy)] bg-[var(--t-paper-alt)] text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--t-ink-muted)]">
                <th className="py-3.5 px-3 sm:px-4" aria-sort={ariaSort('code')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('code')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                  >
                    No. {sortKey === 'code' && (sortDir === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th className="py-3.5 px-3 sm:px-4" aria-sort={ariaSort('project')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('project')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                  >
                    Project {sortKey === 'project' && (sortDir === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th className="py-3.5 px-3 sm:px-4 hidden sm:table-cell" aria-sort={ariaSort('sector')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('sector')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                  >
                    Sector {sortKey === 'sector' && (sortDir === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th className="py-3.5 px-3 sm:px-4" aria-sort={ariaSort('city')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('city')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                  >
                    City {sortKey === 'city' && (sortDir === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th className="py-3.5 px-3 sm:px-4 hidden md:table-cell text-right" aria-sort={ariaSort('renders')}>
                  <button
                    type="button"
                    onClick={() => toggleSort('renders')}
                    className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                  >
                    Renders {sortKey === 'renders' && (sortDir === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                {hasYearColumn && (
                  <th className="py-3.5 px-3 sm:px-4 hidden lg:table-cell text-right" aria-sort={ariaSort('year')}>
                    <button
                      type="button"
                      onClick={() => toggleSort('year')}
                      className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                    >
                      Year {sortKey === 'year' && (sortDir === 'asc' ? '↑' : '↓')}
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--t-border)]">
              {sortedProjects.map(p => {
                const accent = SECTOR_ACCENT[p.category]
                const rendersCount = p.renderCategorySlug
                  ? renderCountBySlug.get(p.renderCategorySlug)
                  : undefined
                const isExpanded = expandedRowId === p.id
                const displayName = p.name || p.title

                return (
                  <React.Fragment key={p.id}>
                    <tr
                      onClick={() => setExpandedRowId(prev => (prev === p.id ? null : p.id))}
                      onPointerEnter={e => {
                        if (e.pointerType === 'mouse') {
                          targetPosRef.current = { x: e.clientX, y: e.clientY }
                          setPreviewPos({ x: e.clientX, y: e.clientY })
                          setHoverProject(p)
                        }
                      }}
                      onPointerMove={e => {
                        if (e.pointerType === 'mouse') {
                          targetPosRef.current = { x: e.clientX, y: e.clientY }
                          if (reducedMotion) setPreviewPos({ x: e.clientX, y: e.clientY })
                        }
                      }}
                      onPointerLeave={() => setHoverProject(null)}
                      className="group cursor-pointer hover:bg-[var(--t-paper)] transition-colors"
                      style={{
                        boxShadow: `inset 4px 0 0 ${isExpanded ? accent : 'transparent'}`,
                      }}
                    >
                      <td
                        className="py-3.5 px-3 sm:px-4 text-xs font-bold text-[var(--t-ink-muted)] whitespace-nowrap border-l-4 transition-colors"
                        style={{
                          borderLeftColor: isExpanded || hoverProject?.id === p.id ? accent : 'transparent',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {p.code}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={e => {
                            e.stopPropagation()
                            setExpandedRowId(prev => (prev === p.id ? null : p.id))
                          }}
                          className="text-left font-bold text-sm sm:text-base text-[var(--t-navy)] group-hover:text-[var(--t-blue)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)]"
                        >
                          {displayName}
                        </button>
                        <div className="sm:hidden text-[11px] font-semibold mt-0.5" style={{ color: accent }}>
                          {p.category}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 hidden sm:table-cell text-xs font-semibold">
                        <span
                          className="inline-flex items-center gap-2"
                          style={{ color: 'var(--t-ink)' }}
                        >
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: accent }}
                          />
                          {p.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-medium text-[var(--t-ink-muted)] whitespace-nowrap">
                        {p.city}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 hidden md:table-cell text-right text-xs font-bold text-[var(--t-ink-muted)]">
                        {rendersCount ? `${rendersCount} renders` : '—'}
                      </td>
                      {hasYearColumn && (
                        <td className="py-3.5 px-3 sm:px-4 hidden lg:table-cell text-right text-xs font-semibold text-[var(--t-ink-muted)]">
                          {p.year ?? '—'}
                        </td>
                      )}
                    </tr>

                    {isExpanded && (
                      <tr className="bg-[var(--t-paper)]">
                        <td
                          colSpan={hasYearColumn ? 6 : 5}
                          className="p-4 sm:p-5 border-l-4"
                          style={{ borderLeftColor: accent }}
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                            <div className="sm:col-span-4 aspect-[16/10] bg-[var(--t-paper-alt)] overflow-hidden">
                              <img
                                src={p.image}
                                alt={`${displayName} in ${p.city}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="sm:col-span-8">
                              <p className="text-sm text-[var(--t-ink)] leading-relaxed">
                                {p.description}
                              </p>
                              {rendersCount && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const gal = RENDER_GALLERIES.find(
                                      g => g.slug === p.renderCategorySlug
                                    )
                                    if (gal) {
                                      setLightbox({
                                        title: gal.title,
                                        images: gal.images.map(i => i.src),
                                        index: 0,
                                      })
                                    }
                                  }}
                                  className="mt-3 text-xs font-bold uppercase tracking-wider text-[var(--t-blue)] hover:underline cursor-pointer"
                                >
                                  View {rendersCount} 3D visualisations →
                                </button>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                )
              })}

              {sortedProjects.length === 0 && (
                <tr>
                  <td
                    colSpan={hasYearColumn ? 6 : 5}
                    className="py-8 text-center text-sm text-[var(--t-ink-muted)]"
                  >
                    No projects match the active filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Masonry 3D Renders Gallery with Lightbox */}
      <section
        aria-labelledby="register-renders-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-[var(--t-border)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--t-blue)]">
              3D Visualisations Archive
            </span>
            <h2
              id="register-renders-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)] mt-1"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              Project Visualisations
            </h2>
          </div>
          <span className="text-xs text-[var(--t-ink-muted)]">
            Click any plate to open full category gallery
          </span>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {masonryItems.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() =>
                setLightbox({
                  title: item.galleryTitle,
                  images: item.images,
                  index: item.index,
                })
              }
              className="break-inside-avoid block w-full text-left bg-[var(--t-surface)] border border-[var(--t-border)] hover:border-[var(--t-navy)] overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
            >
              <div className={item.tall ? 'aspect-[4/3]' : 'aspect-[16/10]'}>
                <img
                  src={item.src}
                  alt={`${item.galleryTitle} 3D MEPF visualisation`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--t-ink)] border-t border-[var(--t-border)]">
                <span>{item.galleryTitle}</span>
                <span className="text-[var(--t-ink-muted)]">{item.images.length} renders</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <ProjectsCtaSection />

      {/* Desktop Cursor-Following Row Preview */}
      {hoverProject && (
        <div
          aria-hidden="true"
          className="hidden md:block fixed top-0 left-0 z-40 pointer-events-none w-60 bg-white border-2 border-[var(--t-navy)] shadow-xl overflow-hidden"
          style={{
            transform: `translate3d(${previewPos.x + 22}px, ${previewPos.y - 70}px, 0)`,
          }}
        >
          <img
            src={hoverProject.image}
            alt=""
            className="w-full h-36 object-cover"
          />
          <div className="px-3 py-2 text-xs font-bold text-[var(--t-navy)]">
            {hoverProject.name || hoverProject.title} · {hoverProject.city}
          </div>
        </div>
      )}

      {lightbox && (
        <LightboxModal
          images={lightbox.images}
          title={lightbox.title}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}
