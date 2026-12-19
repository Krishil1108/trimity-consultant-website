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
import styles from './ProjectsRisingTower.module.css'

interface ProjectSectorGroup {
  index: number
  codeLabel: string
  title: string
  sector: string
  city: string
  description: string
  gallery: string[]
  renderLabel: string
}

function buildSectorGroups(): ProjectSectorGroup[] {
  const bySlug = new Map(RENDER_GALLERIES.map(g => [g.slug, g.images.map(img => img.src)]))

  return SHOWCASE_PROJECTS.map((proj, index) => {
    const num = String(index + 1).padStart(2, '0')
    let gallery: string[] = []

    if (proj.renderCategorySlug === 'hospital') {
      const hosp = bySlug.get('hospital') ?? []
      const hotel = bySlug.get('hotel-cafe') ?? []
      gallery = [...hosp, ...hotel]
    } else if (proj.renderCategorySlug && bySlug.has(proj.renderCategorySlug)) {
      gallery = bySlug.get(proj.renderCategorySlug) ?? []
    } else if (proj.id === 'p-005') {
      gallery = ['/projects/industrial-1.webp', '/projects/industrial-2.jpg']
    } else {
      gallery = [proj.image]
    }

    const renderLabel =
      proj.id === 'p-005'
        ? `${gallery.length} project views`
        : `${gallery.length} 3D renders`

    return {
      index,
      codeLabel: `${num} / 07`,
      title: proj.title,
      sector: proj.category,
      city: proj.city,
      description: proj.description,
      gallery,
      renderLabel,
    }
  })
}

function GalleryLightboxModal({
  group,
  initialIndex,
  onClose,
}: {
  group: ProjectSectorGroup
  initialIndex: number
  onClose: () => void
}) {
  const [idx, setIdx] = useState(initialIndex)
  const touchStartX = useRef<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const prev = useCallback(() => {
    setIdx(i => (i - 1 + group.gallery.length) % group.gallery.length)
  }, [group.gallery.length])

  const next = useCallback(() => {
    setIdx(i => (i + 1) % group.gallery.length)
  }, [group.gallery.length])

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
      aria-label={`${group.title} render gallery`}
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
              {group.codeLabel}
            </span>
            <h3 className={`${styles.displayHeading} text-lg sm:text-xl font-bold`}>
              {group.title} — {group.city} ({idx + 1} / {group.gallery.length})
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
            src={group.gallery[idx]}
            alt={`${group.title} MEPF render ${idx + 1} of ${group.gallery.length}`}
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
  const sectors = useMemo(() => buildSectorGroups(), [])
  const [galleryModal, setGalleryModal] = useState<{
    group: ProjectSectorGroup
    index: number
  } | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('All')
  const [cityFilter, setCityFilter] = useState<string>('All Cities')

  const filteredSectors = useMemo(
    () =>
      sectors.filter(s => {
        const matchCat = categoryFilter === 'All' || s.sector === categoryFilter
        const matchCity = cityFilter === 'All Cities' || s.city === cityFilter
        return matchCat && matchCity
      }),
    [sectors, categoryFilter, cityFilter]
  )

  const totalPhotosShown = useMemo(
    () => filteredSectors.reduce((acc, s) => acc + s.gallery.length, 0),
    [filteredSectors]
  )

  return (
    <div className={styles.root}>
      {/* Blue & White Portfolio Header + Stats */}
      <header className="bg-gradient-to-br from-[#0D1B33] via-[#07446B] to-[#05699F] text-white border-b border-[#D4DFEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className={`${styles.mono} inline-block text-xs uppercase text-sky-200 mb-2`}>
              Portfolio Showcase • India &amp; Africa
            </span>
            <h1 className={`${styles.displayHeading} text-3xl sm:text-5xl font-bold tracking-tight text-white`}>
              {PROJECTS_CONTENT.h1}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-sky-100 leading-relaxed">
              {PROJECTS_CONTENT.intro}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-center">
              <div className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-white`}>
                {COMPANY_CONFIG.projectsCountDisplay}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-sky-200 mt-0.5">
                Projects
              </div>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-center">
              <div className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-white`}>
                {COMPANY_CONFIG.countries}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-sky-200 mt-0.5">
                Continents
              </div>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-center">
              <div className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-white`}>
                {COMPANY_CONFIG.yearsExperience}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-sky-200 mt-0.5">
                Years
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full Interactive Category & Location Photo Gallery */}
      <section
        id="projects-crawlable-list"
        aria-labelledby="crawlable-sectors-heading"
        className="bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className={`${styles.mono} text-xs uppercase text-[#05699F] font-semibold`}>
                COMPLETE PROJECT PHOTO GALLERY
              </span>
              <h2
                id="crawlable-sectors-heading"
                className={`${styles.displayHeading} text-2xl sm:text-4xl font-bold text-[#0D1B33] mt-1`}
              >
                All Projects by Category &amp; Location
              </h2>
              <p className="text-sm text-[#42536B] mt-1 max-w-2xl">
                Filter by category or city and click any image to inspect renders in full-screen view.
              </p>
            </div>
            <div className={`${styles.mono} text-xs text-[#42536B] border border-[#D4DFEC] bg-[#F7F9FC] rounded-lg px-3.5 py-2 shrink-0`}>
              SHOWING <strong className="text-[#0D1B33]">{totalPhotosShown}</strong> PHOTOS ACROSS{' '}
              <strong className="text-[#05699F]">{filteredSectors.length}</strong> SECTORS
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="space-y-3 mb-10 bg-[#F7F9FC] border border-[#D4DFEC] rounded-2xl p-4 sm:p-5">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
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

            <div
              className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D4DFEC]"
              role="group"
              aria-label="Filter projects by city"
            >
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

          {filteredSectors.length === 0 ? (
            <div className="border border-[#D4DFEC] bg-[#F7F9FC] rounded-2xl p-10 text-center">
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
              {filteredSectors.map(group => (
                <article
                  key={group.index}
                  className="border border-[#D4DFEC] bg-[#F7F9FC] rounded-2xl p-5 sm:p-7"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 mb-6 border-b border-[#D4DFEC]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className={`${styles.mono} text-xs text-[#05699F] font-semibold`}>
                          {group.codeLabel}
                        </span>
                        <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#05699F]/30 bg-white text-[#05699F] font-medium rounded`}>
                          {group.sector}
                        </span>
                        <span className={`${styles.mono} text-[11px] uppercase px-2.5 py-0.5 border border-[#CBD8E8] bg-white text-[#0D1B33] rounded`}>
                          {group.city}
                        </span>
                      </div>
                      <h3 className={`${styles.displayHeading} text-2xl sm:text-3xl font-bold text-[#0D1B33]`}>
                        {group.title}
                      </h3>
                      <p className="text-sm text-[#42536B] mt-1.5 max-w-3xl">{group.description}</p>
                    </div>
                    <span className={`${styles.mono} text-xs uppercase text-[#42536B] shrink-0`}>
                      {group.renderLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                    {group.gallery.map((src, imgIdx) => (
                      <button
                        key={`${src}-${imgIdx}`}
                        type="button"
                        onClick={() => setGalleryModal({ group, index: imgIdx })}
                        aria-label={`Open ${group.title} (${group.city}) photo ${imgIdx + 1} of ${group.gallery.length}`}
                        className="group relative aspect-[16/10] bg-white border border-[#CBD8E8] hover:border-[#05699F] rounded-lg overflow-hidden cursor-pointer shadow-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#05699F]"
                      >
                        <Image
                          src={src}
                          alt={`${group.title} in ${group.city} — plate ${imgIdx + 1}`}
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
        <GalleryLightboxModal
          group={galleryModal.group}
          initialIndex={galleryModal.index}
          onClose={() => setGalleryModal(null)}
        />
      )}
    </div>
  )
}
