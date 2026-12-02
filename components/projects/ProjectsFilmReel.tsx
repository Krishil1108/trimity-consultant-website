'use client'

import React, { useEffect, useRef, useState } from 'react'
import { PROJECTS_CONTENT, RENDER_GALLERIES, RenderGallery } from '@/config/projects'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  FilterControls,
  ProjectsCtaSection,
  ShowcaseCardsGrid,
  useProjectFilters,
} from './ProjectsShared'

function FilmScene({
  gallery,
  sceneNumber,
  reducedMotion,
  registerRef,
}: {
  gallery: RenderGallery
  sceneNumber: number
  reducedMotion: boolean
  registerRef: (el: HTMLElement | null) => void
}) {
  const containerRef = useRef<HTMLElement | null>(null)
  const [frameIdx, setFrameIdx] = useState(0)
  const total = gallery.images.length

  useEffect(() => {
    if (reducedMotion) return
    const isDesktop = () => window.innerWidth >= 900

    let rafId: number | null = null
    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        if (!isDesktop()) return
        const el = containerRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const span = Math.max(1, el.offsetHeight - window.innerHeight)
        const progress = Math.max(0, Math.min(1, -rect.top / span))
        const nextIdx = Math.min(total - 1, Math.floor(progress * total))
        setFrameIdx(nextIdx)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reducedMotion, total])

  const pad2 = (n: number) => String(n).padStart(2, '0')

  // Preload only current + next frame for performance
  const nextFrame = gallery.images[(frameIdx + 1) % total]

  if (reducedMotion) {
    return (
      <section
        id={`scene-${gallery.slug}`}
        ref={el => {
          containerRef.current = el
          registerRef(el)
        }}
        aria-label={`Scene ${pad2(sceneNumber)}: ${gallery.title}`}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-b border-[#1E3252]"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 text-white">
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--t-font-display)' }}>
            Scene {pad2(sceneNumber)} · {gallery.title} · {pad2(total)} renders
          </h2>
          {gallery.matchedProject && (
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
              {gallery.matchedProject.city}
            </span>
          )}
        </div>
        {gallery.matchedProject && (
          <p className="text-sm text-[#CBD5E1] mb-4 max-w-2xl">
            {gallery.matchedProject.description}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.images.map((img, i) => (
            <div key={img.src} className="aspect-[16/10] bg-[#07101E] overflow-hidden border border-[#243B5E]">
              <img
                src={img.src}
                alt={`${gallery.title} render ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      id={`scene-${gallery.slug}`}
      ref={el => {
        containerRef.current = el
        registerRef(el)
      }}
      aria-label={`Scene ${pad2(sceneNumber)}: ${gallery.title}`}
      className="relative border-b border-[#1A2B45] md:min-h-[210vh]"
    >
      {/* Hidden preload of next image only */}
      {nextFrame && (
        <link rel="preload" as="image" href={nextFrame.src} />
      )}

      {/* Desktop Pinned Viewport Frame */}
      <div className="hidden md:flex md:sticky md:top-20 md:h-[calc(100vh-5rem)] w-full flex-col justify-between bg-[#081222] overflow-hidden">
        <div className="relative flex-1 w-full overflow-hidden">
          {gallery.images.map((img, i) => {
            const active = i === frameIdx
            const preloadWindow = i === frameIdx || i === frameIdx + 1 || i === frameIdx - 1
            if (!preloadWindow) return null
            return (
              <img
                key={img.src}
                src={img.src}
                alt={`${gallery.title} render ${i + 1} of ${total}`}
                className="absolute inset-0 w-full h-full object-contain transition-all duration-500"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'scale(1)' : 'scale(1.03)',
                }}
              />
            )
          })}
        </div>

        {/* Lower-third Caption Bar */}
        <div className="bg-[#0B172B]/95 border-t border-[#1F3557] px-8 lg:px-14 py-4 flex items-center justify-between gap-6 text-white">
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
              Scene {pad2(sceneNumber)} · {gallery.title} · {pad2(total)} renders
              {gallery.matchedProject ? ` · ${gallery.matchedProject.city}` : ''}
            </div>
            {gallery.matchedProject && (
              <p className="text-sm text-[#D6E3F3] truncate mt-0.5">
                {gallery.matchedProject.description}
              </p>
            )}
          </div>

          <div
            className="text-2xl font-bold tracking-widest text-white shrink-0"
            style={{ fontFamily: 'var(--t-font-display)', fontVariantNumeric: 'tabular-nums' }}
          >
            {pad2(frameIdx + 1)} / {pad2(total)}
          </div>
        </div>
      </div>

      {/* Mobile Scroll-Snap Swipeable Scene (No Sticky Pinning) */}
      <div className="md:hidden px-4 py-8 bg-[#081222] text-white">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
              Scene {pad2(sceneNumber)} · {pad2(total)} renders
              {gallery.matchedProject ? ` · ${gallery.matchedProject.city}` : ''}
            </span>
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--t-font-display)' }}>
              {gallery.title}
            </h2>
          </div>
        </div>
        {gallery.matchedProject && (
          <p className="text-xs text-[#CBD5E1] mb-3">{gallery.matchedProject.description}</p>
        )}

        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2">
          {gallery.images.map((img, idx) => (
            <div
              key={img.src}
              className="snap-start shrink-0 w-[85vw] max-w-[340px] aspect-[16/10] bg-[#040B16] border border-[#1E3354] relative overflow-hidden"
            >
              <img
                src={img.src}
                alt={`${gallery.title} render ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#081222]/85 text-[11px] font-bold">
                {pad2(idx + 1)} / {pad2(total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProjectsFilmReel() {
  const reducedMotion = usePrefersReducedMotion()
  const filters = useProjectFilters()
  const [activeScene, setActiveScene] = useState(0)
  const sceneRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    sceneRefs.current.forEach((el, idx) => {
      if (!el) return
      const io = new IntersectionObserver(
        entries => {
          if (entries[0]?.isIntersecting) setActiveScene(idx)
        },
        { threshold: 0.25 }
      )
      io.observe(el)
      observers.push(io)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollToScene = (idx: number) => {
    const el = sceneRefs.current[idx]
    if (!el) return
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div>
      {/* Opening Title Card */}
      <header className="bg-[#0B172B] text-white px-4 sm:px-6 py-14 sm:py-20 border-b border-[#1E3252]">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#7DD3FC]">
            {PROJECTS_CONTENT.badge}
          </span>
          <h1
            className="text-5xl sm:text-8xl font-extrabold text-white leading-[0.92] mt-2"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {PROJECTS_CONTENT.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mt-4">
            {PROJECTS_CONTENT.intro}
          </p>

          <dl className="grid grid-cols-3 gap-6 max-w-xl mt-8 pt-6 border-t border-[#1E3252]">
            {PROJECTS_CONTENT.stats.map(s => (
              <div key={s.label}>
                <dd
                  className="text-3xl sm:text-5xl font-bold text-white leading-none"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {s.value}
                </dd>
                <dt className="text-xs uppercase tracking-[0.08em] text-[#94B4D6] mt-1">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Scenes Container + Clickable Desktop Side Rail */}
      <div className="relative bg-[#081222]">
        <nav
          aria-label="Project film scenes"
          className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 bg-[#0B172B]/90 border border-[#243B5E] p-2"
        >
          {RENDER_GALLERIES.map((gal, idx) => {
            const active = activeScene === idx
            return (
              <button
                key={gal.slug}
                type="button"
                aria-current={active ? 'true' : undefined}
                aria-label={`Jump to Scene 0${idx + 1}: ${gal.title}`}
                onClick={() => scrollToScene(idx)}
                className={`px-2 py-1 text-left text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--t-focus)] ${
                  active ? 'bg-white text-[#081222]' : 'text-[#94B4D6] hover:text-white'
                }`}
              >
                0{idx + 1}
              </button>
            )
          })}
        </nav>

        {RENDER_GALLERIES.map((gal, idx) => (
          <FilmScene
            key={gal.slug}
            gallery={gal}
            sceneNumber={idx + 1}
            reducedMotion={reducedMotion}
            registerRef={el => {
              sceneRefs.current[idx] = el
            }}
          />
        ))}
      </div>

      {/* Compact Showcase Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h2
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)] mb-5"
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

      {/* End Credits CTA */}
      <ProjectsCtaSection />
    </div>
  )
}
