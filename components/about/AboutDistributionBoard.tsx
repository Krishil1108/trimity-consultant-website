'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ABOUT_CONTENT } from '@/config/company'
import { usePrefersReducedMotion } from '@/components/shared/uiHelpers'
import {
  AboutCtaSection,
  AboutHeroStats,
  ExpertiseListSection,
  FounderStandardSection,
  ValuesSection,
  VerticalTimelineSection,
  VisionMissionSection,
  WhoWeAreSection,
} from './AboutShared'

function DistributionBoardTeam() {
  const reducedMotion = usePrefersReducedMotion()
  const { teamMembers, extraTeamLabel, founder } = ABOUT_CONTENT

  const switchIds = [...teamMembers.map(m => m.id), 'extra']
  const [onMap, setOnMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(switchIds.map(id => [id, false]))
  )
  const cascadeTimers = useRef<number[]>([])

  useEffect(() => {
    return () => {
      cascadeTimers.current.forEach(t => window.clearTimeout(t))
    }
  }, [])

  const allOn = switchIds.every(id => onMap[id])

  const handleToggleMain = () => {
    cascadeTimers.current.forEach(t => window.clearTimeout(t))
    cascadeTimers.current = []

    const targetState = !allOn
    if (reducedMotion || !targetState) {
      setOnMap(Object.fromEntries(switchIds.map(id => [id, targetState])))
      return
    }

    switchIds.forEach((id, idx) => {
      const timer = window.setTimeout(() => {
        setOnMap(prev => ({ ...prev, [id]: true }))
      }, idx * 95)
      cascadeTimers.current.push(timer)
    })
  }

  const toggleOne = (id: string) => {
    setOnMap(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      aria-labelledby="about-board-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[var(--t-border)]"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="about-board-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--t-navy)]"
            style={{ fontFamily: 'var(--t-font-display)' }}
          >
            {ABOUT_CONTENT.teamHeading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--t-ink-muted)] mt-1">
            {ABOUT_CONTENT.teamSubtitle} — Toggle any circuit breaker or energize the Main Incomer.
          </p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-ink-muted)]">
          DB-01 • Team Distribution Panel
        </span>
      </div>

      {/* Matte Enamel-Grey Distribution Board Enclosure */}
      <div className="relative bg-[#DCE2EA] border-2 border-[#4A5568] p-5 sm:p-8 shadow-sm">
        {/* Corner Slotted Screws */}
        {[
          'top-2.5 left-2.5',
          'top-2.5 right-2.5',
          'bottom-2.5 left-2.5',
          'bottom-2.5 right-2.5',
        ].map(pos => (
          <span
            key={pos}
            aria-hidden="true"
            className={`absolute ${pos} w-3 h-3 rounded-full bg-[#B4BFCE] border border-[#5B6779] flex items-center justify-center`}
          >
            <span className="w-2 h-[1.5px] bg-[#4A5568] rotate-45 block" />
          </span>
        ))}

        {/* Main Incomer Breaker Row */}
        <div className="bg-[#EEF2F7] border border-[#8E9CAD] p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className={`w-3 h-3 rounded-full border border-[#3E4959] ${
                allOn ? 'bg-[#159A7A]' : 'bg-[#94A3B8]'
              }`}
            />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A5568]">
                Main Incomer • 415V Principal Circuit
              </span>
              <div className="text-lg sm:text-xl font-bold text-[var(--t-navy)]">
                {founder.name} — Founder & Principal Consultant
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={allOn}
            onClick={handleToggleMain}
            className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#334155] text-white border-2 border-[#1E293B] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)] self-start sm:self-auto"
          >
            <span
              aria-hidden="true"
              className={`inline-block w-8 h-5 p-0.5 bg-[#0F172A] flex items-center ${
                allOn ? 'justify-end' : 'justify-start'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 block ${
                  allOn ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
                }`}
              />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.12em]">
              {allOn ? 'Main ON (All Active)' : 'Main OFF — Switch All ON'}
            </span>
          </button>
        </div>

        {/* MCB Branch Switches + Expandable Personnel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member, idx) => {
            const isOn = !!onMap[member.id]
            const panelId = `mcb-card-${member.id}`

            return (
              <div
                key={member.id}
                className="bg-[#F2F5F9] border border-[#9AA8BA] flex flex-col justify-between"
              >
                {/* Engraved MCB Switch Header */}
                <div className="p-4 flex items-center justify-between gap-3 border-b border-[#CBD5E1] bg-[#E8EDF4]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 rounded-full ${
                          isOn ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                        }`}
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#475569]">
                        MCB-0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[var(--t-ink)] mt-1 truncate">
                      {member.role}
                    </p>
                  </div>

                  {/* MCB Toggle Switch Button */}
                  <button
                    type="button"
                    aria-pressed={isOn}
                    aria-controls={panelId}
                    aria-label={`Toggle circuit for ${member.role}: ${member.name}`}
                    onClick={() => toggleOne(member.id)}
                    className="shrink-0 w-14 h-16 bg-[#D5DCE6] border-2 border-[#64748B] flex flex-col items-center justify-between p-1.5 cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
                  >
                    <span className="text-[9px] font-bold text-[#15803D]">ON</span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-4 bg-[#1E293B] border border-[#0F172A] ${
                        reducedMotion ? '' : 'transition-transform duration-200'
                      }`}
                      style={{
                        transform: isOn ? 'translateY(-4px)' : 'translateY(4px)',
                      }}
                    />
                    <span className="text-[9px] font-bold text-[#B91C1C]">OFF</span>
                  </button>
                </div>

                {/* Member Detail Card (present in HTML; slides/fades open when ON) */}
                <div
                  id={panelId}
                  className={`p-4 flex items-center gap-4 ${
                    reducedMotion ? '' : 'transition-opacity duration-200'
                  } ${isOn ? 'opacity-100' : 'opacity-25'}`}
                  style={
                    isOn
                      ? undefined
                      : {
                          filter: 'grayscale(0.8)',
                        }
                  }
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-16 h-16 object-cover object-top border border-[#94A3B8] shrink-0"
                    />
                  ) : (
                    <div
                      aria-label={`${member.name} initials`}
                      className="w-16 h-16 flex items-center justify-center bg-[var(--t-navy)] text-white text-xl font-bold shrink-0"
                      style={{ fontFamily: 'var(--t-font-display)' }}
                    >
                      {member.initials}
                    </div>
                  )}
                  <div>
                    <h3 className="text-base font-bold text-[var(--t-ink)]">{member.name}</h3>
                    <p className="text-xs text-[var(--t-ink-muted)] mt-0.5">{member.role}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                      {isOn ? 'Circuit Live' : 'Circuit Standby'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Final MCB Switch: +5 team members */}
          {(() => {
            const isOn = !!onMap['extra']
            return (
              <div className="bg-[#F2F5F9] border border-[#9AA8BA] flex flex-col justify-between">
                <div className="p-4 flex items-center justify-between gap-3 border-b border-[#CBD5E1] bg-[#E8EDF4]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 rounded-full ${
                          isOn ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                        }`}
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#475569]">
                        MCB-05
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[var(--t-ink)] mt-1">
                      {extraTeamLabel.count} team members
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isOn}
                    aria-controls="mcb-card-extra"
                    aria-label={`Toggle circuit for ${extraTeamLabel.count} ${extraTeamLabel.title}`}
                    onClick={() => toggleOne('extra')}
                    className="shrink-0 w-14 h-16 bg-[#D5DCE6] border-2 border-[#64748B] flex flex-col items-center justify-between p-1.5 cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--t-focus)]"
                  >
                    <span className="text-[9px] font-bold text-[#15803D]">ON</span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-4 bg-[#1E293B] border border-[#0F172A] ${
                        reducedMotion ? '' : 'transition-transform duration-200'
                      }`}
                      style={{
                        transform: isOn ? 'translateY(-4px)' : 'translateY(4px)',
                      }}
                    />
                    <span className="text-[9px] font-bold text-[#B91C1C]">OFF</span>
                  </button>
                </div>

                <div
                  id="mcb-card-extra"
                  className={`p-4 flex items-center gap-4 ${
                    reducedMotion ? '' : 'transition-opacity duration-200'
                  } ${isOn ? 'opacity-100' : 'opacity-25'}`}
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center bg-white border border-[#94A3B8] text-3xl font-bold text-[var(--t-blue)] shrink-0"
                    style={{ fontFamily: 'var(--t-font-display)' }}
                  >
                    {extraTeamLabel.count}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--t-ink)]">
                      {extraTeamLabel.title}
                    </h3>
                    <p className="text-xs text-[var(--t-ink-muted)] mt-0.5">
                      {extraTeamLabel.subtitle}
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                      {isOn ? 'Circuit Live' : 'Circuit Standby'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      </div>
    </section>
  )
}

export default function AboutDistributionBoard() {
  return (
    <div>
      <AboutHeroStats />
      <WhoWeAreSection />
      <VisionMissionSection />
      <FounderStandardSection />
      <VerticalTimelineSection />
      <ExpertiseListSection />
      <DistributionBoardTeam />
      <ValuesSection />
      <AboutCtaSection />
    </div>
  )
}
