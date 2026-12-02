'use client'

import React from 'react'
import Link from 'next/link'
import { ABOUT_CONTENT, COMPANY_CONFIG } from '@/config/company'
import { CheckMark } from '@/components/shared/uiHelpers'

export function AboutHeroStats() {
  return (
    <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10 border-b border-[var(--t-border)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--t-blue)] mb-2">
            {COMPANY_CONFIG.brandName} • {COMPANY_CONFIG.city}
          </p>
          <h1
            className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[var(--t-navy)] leading-[0.95]"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {ABOUT_CONTENT.h1}
          </h1>
        </div>

        <dl className="grid grid-cols-3 gap-4 sm:gap-8 border-t sm:border-t-0 sm:border-l border-[var(--t-border)] pt-4 sm:pt-0 sm:pl-8">
          {ABOUT_CONTENT.stats.map(s => (
            <div key={s.label}>
              <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[var(--t-ink-muted)]">
                {s.label}
              </dt>
              <dd
                className="text-3xl sm:text-5xl font-bold text-[var(--t-blue)] leading-none mt-1"
                style={{ fontFamily: 'var(--t-font-display)' }}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}

export function WhoWeAreSection({ stampedChips = false }: { stampedChips?: boolean }) {
  const { whoWeAre } = ABOUT_CONTENT

  return (
    <section
      aria-labelledby="about-who-we-are"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <h2
            id="about-who-we-are"
            className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {whoWeAre.heading}
          </h2>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-ink-muted)] mt-2">
            India & Africa MEPF Practice
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5 text-[var(--t-ink-muted)] text-base sm:text-[17px] leading-relaxed">
          {whoWeAre.paragraphs.map((p, i) => (
            <p
              key={i}
              className={
                i === 1
                  ? 'border-l-4 border-[var(--t-blue)] bg-[var(--t-surface)] px-5 py-4 text-[var(--t-ink)]'
                  : undefined
              }
            >
              {p}
            </p>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-ink-muted)] mb-3">
              Sectors Served
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {whoWeAre.sectors.map((sector, idx) => (
                <li
                  key={sector}
                  className={
                    stampedChips
                      ? 'px-3 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] border-2 border-dashed border-[var(--t-navy)] text-[var(--t-navy)] bg-[var(--t-surface)]'
                      : 'inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium border border-[var(--t-border)] bg-[var(--t-surface)] text-[var(--t-ink)]'
                  }
                  style={
                    stampedChips
                      ? { transform: `rotate(${idx % 2 === 0 ? '-0.8deg' : '0.8deg'})` }
                      : undefined
                  }
                >
                  {!stampedChips && <CheckMark color="#159A7A" size={14} />}
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-semibold text-[var(--t-ink)] pt-4 border-t border-[var(--t-border)]">
            {whoWeAre.closingLine}
          </p>
        </div>
      </div>
    </section>
  )
}

export function VisionMissionSection() {
  const { vision, mission } = ABOUT_CONTENT

  return (
    <section
      aria-label="Vision and Mission"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="border-t-4 border-[var(--t-blue)] bg-[var(--t-surface)] p-6 sm:p-8 border-x border-b border-[var(--t-border)]">
          <h2
            className="text-3xl font-bold text-[var(--t-navy)] mb-4"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {vision.title}
          </h2>
          <p className="text-[var(--t-ink-muted)] text-base leading-relaxed">{vision.text}</p>
        </div>

        <div className="border-t-4 border-[var(--t-navy)] bg-[var(--t-surface)] p-6 sm:p-8 border-x border-b border-[var(--t-border)]">
          <h2
            className="text-3xl font-bold text-[var(--t-navy)] mb-4"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {mission.title}
          </h2>
          <p className="text-[var(--t-ink-muted)] text-base leading-relaxed">{mission.text}</p>
        </div>
      </div>
    </section>
  )
}

export function FounderStandardSection() {
  const { founder } = ABOUT_CONTENT

  return (
    <section
      aria-labelledby="about-founder-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="bg-[var(--t-surface)] border border-[var(--t-border)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 flex flex-col items-start">
          <img
            src={founder.photo}
            alt={founder.name}
            className="w-44 h-44 sm:w-52 sm:h-52 object-cover border border-[var(--t-border)] mb-5"
          />
          <h2
            id="about-founder-heading"
            className="text-3xl font-bold text-[var(--t-navy)]"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {founder.name}
          </h2>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--t-blue)] mt-1">
            {founder.credentialBadge}
          </p>

          <dl className="grid grid-cols-2 gap-4 w-full mt-6 pt-5 border-t border-[var(--t-border)]">
            {founder.stats.map(st => (
              <div key={st.label}>
                <dd
                  className="text-3xl font-bold text-[var(--t-navy)]"
                  style={{ fontFamily: 'var(--t-font-display)' }}
                >
                  {st.value}
                </dd>
                <dt className="text-xs font-semibold text-[var(--t-ink-muted)] uppercase tracking-[0.06em]">
                  {st.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <p className="text-base sm:text-lg text-[var(--t-ink)] leading-relaxed">{founder.bio}</p>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-ink-muted)] mb-3">
              {founder.highlightsTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {founder.bullets.map(b => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--t-ink)]">
                  <span className="mt-0.5">
                    <CheckMark color="#159A7A" size={15} />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="border-l-4 border-[var(--t-navy)] bg-[var(--t-paper)] px-5 py-4 text-sm sm:text-base italic text-[var(--t-ink)]">
            “{founder.quote}”
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export function VerticalTimelineSection() {
  return (
    <section
      aria-labelledby="about-journey-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="mb-8">
        <h2
          id="about-journey-heading"
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          {ABOUT_CONTENT.journeyHeading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
          {ABOUT_CONTENT.journeySubtitle}
        </p>
      </div>

      <ol className="relative border-l-2 border-[var(--t-border-strong)] ml-3 space-y-7">
        {ABOUT_CONTENT.milestones.map(m => (
          <li key={m.year} className="pl-7 relative">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[var(--t-surface)] border-[3px] border-[var(--t-blue)]"
            />
            <div className="bg-[var(--t-surface)] border border-[var(--t-border)] p-5">
              <span
                className="text-xl font-bold text-[var(--t-blue)]"
                style={{ fontFamily: 'var(--t-font-display)' }}
              >
                {m.year}
              </span>
              <h3 className="text-lg font-bold text-[var(--t-ink)] mt-0.5">{m.title}</h3>
              <p className="text-sm text-[var(--t-ink-muted)] leading-relaxed mt-1.5">
                {m.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ExpertiseListSection() {
  return (
    <section
      aria-labelledby="about-expertise-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="mb-8">
        <h2
          id="about-expertise-heading"
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          {ABOUT_CONTENT.expertiseHeading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
          {ABOUT_CONTENT.expertiseSubtitle}
        </p>
      </div>

      <ul className="divide-y divide-[var(--t-border)] border-y border-[var(--t-border)] bg-[var(--t-surface)]">
        {ABOUT_CONTENT.disciplines.map((d, i) => (
          <li
            key={d.id}
            className="px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8 border-l-4"
            style={{ borderLeftColor: d.accentHex }}
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-semibold tracking-[0.14em] text-[var(--t-ink-muted)]">
                0{i + 1}
              </span>
              <h3 className="text-lg font-bold text-[var(--t-ink)]">{d.label}</h3>
            </div>
            <p className="text-sm text-[var(--t-ink-muted)] sm:max-w-md sm:text-right">
              {d.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TeamGridSection() {
  const { teamMembers, extraTeamLabel } = ABOUT_CONTENT

  return (
    <section
      aria-labelledby="about-team-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="mb-8">
        <h2
          id="about-team-heading"
          className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
          style={{ fontFamily: 'var(--t-font-display)' }}
        >
          {ABOUT_CONTENT.teamHeading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
          {ABOUT_CONTENT.teamSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {teamMembers.map(member => (
          <article
            key={member.id}
            className="bg-[var(--t-surface)] border border-[var(--t-border)] border-t-4 p-5 flex items-center gap-4"
            style={{ borderTopColor: member.accentHex }}
          >
            {member.photo ? (
              <img
                src={member.photo}
                alt={member.name}
                className="w-20 h-20 object-cover object-top border border-[var(--t-border)] shrink-0"
              />
            ) : (
              <div
                aria-label={`${member.name} initials`}
                className="w-20 h-20 flex items-center justify-center bg-[var(--t-navy)] text-white text-2xl font-bold shrink-0"
                style={{ fontFamily: 'var(--t-font-display)' }}
              >
                {member.initials}
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-[var(--t-ink)]">{member.name}</h3>
              <p className="text-sm text-[var(--t-ink-muted)] mt-1">{member.role}</p>
            </div>
          </article>
        ))}

        <div className="bg-[var(--t-paper-alt)] border border-[var(--t-border)] p-5 flex items-center gap-4">
          <div
            className="w-20 h-20 flex items-center justify-center bg-[var(--t-surface)] border border-[var(--t-border)] text-3xl font-bold text-[var(--t-blue)] shrink-0"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {extraTeamLabel.count}
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--t-ink)]">{extraTeamLabel.title}</h3>
            <p className="text-sm text-[var(--t-ink-muted)] mt-1">{extraTeamLabel.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ValuesSection() {
  return (
    <section
      aria-labelledby="about-values-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16"
    >
      <h2
        id="about-values-heading"
        className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)] mb-8"
        style={{ fontFamily: 'var(--t-font-display)' }}
      >
        {ABOUT_CONTENT.valuesHeading}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {ABOUT_CONTENT.values.map(v => (
          <div
            key={v.title}
            className="bg-[var(--t-surface)] border border-[var(--t-border)] p-6"
          >
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--t-blue)]">
              {v.mark}
            </span>
            <h3 className="text-xl font-bold text-[var(--t-ink)] mt-2 mb-1">{v.title}</h3>
            <p className="text-sm text-[var(--t-ink-muted)]">{v.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function AboutCtaSection() {
  const { cta } = ABOUT_CONTENT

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
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href={cta.primaryHref}
            className="px-7 py-3.5 bg-white text-[var(--t-navy)] font-semibold text-sm sm:text-base border-2 border-white hover:bg-[#e5effa] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
          >
            {cta.primaryLabel}
          </Link>
          <Link
            href={cta.secondaryHref}
            className="px-7 py-3.5 bg-transparent text-white font-semibold text-sm sm:text-base border-2 border-[#7fa0c8] hover:border-white transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
          >
            {cta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
