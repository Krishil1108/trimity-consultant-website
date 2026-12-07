'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  PROJECT_CATEGORIES,
  PROJECT_CITIES,
  PROJECTS_CONTENT,
  ProjectSector,
  RENDER_GALLERIES,
  SECTOR_ACCENT,
  SHOWCASE_PROJECTS,
  ShowcaseProject,
} from '@/config/projects'

export function useProjectFilters() {
  const [sector, setSector] = useState<'All' | ProjectSector>('All')
  const [city, setCity] = useState<string>('All Cities')
  const [search, setSearch] = useState('')

  const sectorMatches =
    sector === 'All'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter(p => p.category === sector)

  const filtered = sectorMatches.filter(p => {
    const cityOk = city === 'All Cities' || p.city === city
    if (!cityOk) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      (p.name?.toLowerCase().includes(q) ?? false) ||
      p.city.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q)
    )
  })

  return {
    sector,
    setSector: (s: 'All' | ProjectSector) => {
      setSector(s)
      setCity('All Cities')
    },
    city,
    setCity,
    search,
    setSearch,
    filtered,
  }
}

export function FilterControls({
  sector,
  onSector,
  city,
  onCity,
  search,
  onSearch,
  rightStatus,
}: {
  sector: 'All' | ProjectSector
  onSector: (s: 'All' | ProjectSector) => void
  city: string
  onCity: (c: string) => void
  search?: string
  onSearch?: (v: string) => void
  rightStatus?: string
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by sector">
          {PROJECT_CATEGORIES.map(cat => {
            const active = sector === cat
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onSector(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                  active
                    ? 'bg-[var(--t-navy)] border-[var(--t-navy)] text-white'
                    : 'bg-[var(--t-surface)] border-[var(--t-border)] text-[var(--t-ink)] hover:border-[var(--t-navy)]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onSearch && (
            <div>
              <label htmlFor="project-register-search" className="sr-only">
                Search projects
              </label>
              <input
                id="project-register-search"
                type="search"
                value={search ?? ''}
                onChange={e => onSearch(e.target.value)}
                placeholder="Search project or city…"
                className="px-3 py-2 text-sm border border-[var(--t-border)] bg-[var(--t-surface)] text-[var(--t-ink)] placeholder:text-[var(--t-ink-muted)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
              />
            </div>
          )}
          {rightStatus && (
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--t-ink-muted)]">
              {rightStatus}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 bg-[var(--t-surface)] border border-[var(--t-border)] px-3 py-2.5">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--t-ink-muted)] mr-1">
          Locations:
        </span>
        {PROJECT_CITIES.map(c => {
          const active = city === c
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => onCity(c)}
              className={`px-2.5 py-1 text-xs font-semibold border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] ${
                active
                  ? 'bg-[var(--t-blue)] border-[var(--t-blue)] text-white'
                  : 'bg-[var(--t-paper)] border-[var(--t-border)] text-[var(--t-ink-muted)] hover:text-[var(--t-ink)]'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ShowcaseCardsGrid({
  projects,
  onSelectProject,
}: {
  projects: readonly ShowcaseProject[]
  onSelectProject?: (p: ShowcaseProject) => void
}) {
  if (projects.length === 0) {
    return (
      <div className="bg-[var(--t-surface)] border border-[var(--t-border)] p-8 text-center text-sm text-[var(--t-ink-muted)]">
        No matching showcase projects for the selected filters.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map(p => {
        const displayName = p.name || p.title
        const accent = SECTOR_ACCENT[p.category]
        return (
          <article
            key={p.id}
            className="bg-[var(--t-surface)] border border-[var(--t-border)] border-t-4 flex flex-col justify-between"
            style={{ borderTopColor: accent }}
          >
            <div>
              <div className="aspect-[16/10] bg-[var(--t-paper-alt)] overflow-hidden">
                <img
                  src={p.image}
                  alt={`${displayName} in ${p.city}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--t-ink-muted)] mb-1">
                  <span style={{ color: accent }}>{p.category}</span>
                  <span>
                    {p.city}
                    {p.year ? ` · ${p.year}` : ''}
                  </span>
                </div>
                <h3
                  className="text-2xl font-bold text-[var(--t-navy)] mb-2"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {displayName}
                </h3>
                <p className="text-sm text-[var(--t-ink-muted)] leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
            {onSelectProject && (
              <div className="px-5 pb-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(p)}
                  className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--t-blue)] hover:underline cursor-pointer"
                >
                  Inspect project →
                </button>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}

export function LightboxModal({
  images,
  title,
  initialIndex,
  onClose,
}: {
  images: string[]
  title: string
  initialIndex: number
  onClose: () => void
}) {
  const [idx, setIdx] = useState(initialIndex)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    prevFocusRef.current = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setIdx(i => (i + 1) % images.length)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setIdx(i => (i - 1 + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocusRef.current?.focus?.()
    }
  }, [images.length, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} 3D visualisations lightbox`}
      className="fixed inset-0 z-[70] bg-[#091324]/92 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-5xl w-full bg-[var(--t-navy)] border border-[#2B4366] p-4 sm:p-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 text-white mb-4">
          <div>
            <h3
              className="text-2xl font-bold leading-none"
              style={{ fontFamily: 'var(--t-font-display)' }}
            >
              {title}
            </h3>
            <span className="text-xs text-[#94B4D6]">
              Render {idx + 1} of {images.length} (Use Left/Right arrows, Esc to close)
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="px-3.5 py-2 bg-white text-[var(--t-navy)] text-xs font-bold uppercase tracking-wider cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
          >
            Close ✕
          </button>
        </div>

        <div className="relative bg-[#07101E] aspect-[16/10] flex items-center justify-center overflow-hidden">
          <img
            src={images[idx]}
            alt={`${title} 3D render ${idx + 1}`}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-4 mt-4">
          <button
            type="button"
            onClick={() => setIdx(i => (i - 1 + images.length) % images.length)}
            className="px-4 py-2 bg-[#162844] text-white text-xs font-bold uppercase tracking-wider border border-[#32517D] hover:bg-[#1E355A] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setIdx(i => (i + 1) % images.length)}
            className="px-4 py-2 bg-[#162844] text-white text-xs font-bold uppercase tracking-wider border border-[#32517D] hover:bg-[#1E355A] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}

export function HorizontalRenderGalleries() {
  const [lightbox, setLightbox] = useState<{ title: string; images: string[]; index: number } | null>(
    null
  )

  return (
    <section
      aria-labelledby="project-visualisations-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[var(--t-border)]"
    >
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--t-blue)]">
          3D Architectural Renders
        </span>
        <h2
          id="project-visualisations-heading"
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)] mt-1"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          Project Visualisations
        </h2>
      </div>

      <div className="space-y-8">
        {RENDER_GALLERIES.map(gal => {
          const srcs = gal.images.map(img => img.src)
          return (
            <div key={gal.slug} className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-[var(--t-border)] pb-2">
                <h3
                  className="text-2xl font-bold text-[var(--t-ink)]"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {gal.title}
                </h3>
                <span className="text-xs font-semibold text-[var(--t-ink-muted)]">
                  {gal.images.length} renders
                </span>
              </div>

              <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2">
                {srcs.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightbox({ title: gal.title, images: srcs, index: idx })}
                    aria-label={`Open ${gal.title} render ${idx + 1} of ${srcs.length}`}
                    className="snap-start shrink-0 w-60 sm:w-72 aspect-[16/10] bg-[var(--t-paper-alt)] border border-[var(--t-border)] hover:border-[var(--t-navy)] overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
                  >
                    <img
                      src={src}
                      alt={`${gal.title} 3D MEPF render ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {lightbox && (
        <LightboxModal
          images={lightbox.images}
          title={lightbox.title}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  )
}

export function ProjectsCtaSection() {
  const { cta } = PROJECTS_CONTENT

  return (
    <section className="bg-[var(--t-navy)] text-white px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-3xl sm:text-5xl font-bold text-white mb-3"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          {cta.heading}
        </h2>
        <p className="text-base sm:text-lg text-[#d7e3f3] max-w-2xl mx-auto mb-7">{cta.body}</p>
        <Link
          href={cta.href}
          className="inline-block px-8 py-3.5 bg-white text-[var(--t-navy)] font-bold text-sm sm:text-base border-2 border-white hover:bg-[#e5effa] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
        >
          {cta.buttonLabel}
        </Link>
      </div>
    </section>
  )
}
