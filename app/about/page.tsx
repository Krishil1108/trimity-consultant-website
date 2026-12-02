'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import AboutDistributionBoard from '@/components/about/AboutDistributionBoard'
import ConceptPreviewBar, { ConceptOptionMeta } from '@/components/shared/ConceptPreviewBar'
import tokens from '@/components/shared/tokens.module.css'

const AboutMetroLine = dynamic(() => import('@/components/about/AboutMetroLine'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const AboutStamps = dynamic(() => import('@/components/about/AboutStamps'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const AboutFootprintMap = dynamic(() => import('@/components/about/AboutFootprintMap'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})

type AboutOptionId = '1' | '2' | '3' | '4'

const ABOUT_OPTIONS: readonly ConceptOptionMeta<AboutOptionId>[] = [
  { id: '1', short: 'Option 1', name: 'Journey Metro Line' },
  { id: '2', short: 'Option 2', name: 'Team Distribution Board' },
  { id: '3', short: 'Option 3', name: 'Credential Stamps' },
  { id: '4', short: 'Option 4', name: 'Footprint Map' },
]

export default function AboutPage() {
  const [selected, setSelected] = useState<AboutOptionId>('2')

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('option')
    if (param === '1' || param === '2' || param === '3' || param === '4') {
      setSelected(param)
    }
  }, [])

  const handleSelect = (id: AboutOptionId) => {
    setSelected(id)
    const url = new URL(window.location.href)
    url.searchParams.set('option', id)
    window.history.replaceState({}, '', url.toString())
  }

  return (
    <div className={`${tokens.pageRoot} min-h-screen flex flex-col overflow-x-hidden`}>
      <Navigation />

      <div className="pt-16 sm:pt-20 flex-1">
        <ConceptPreviewBar
          options={ABOUT_OPTIONS}
          selected={selected}
          onSelect={handleSelect}
          ariaLabel="About Us design options"
        />

        <main>
          {selected === '1' && <AboutMetroLine />}
          {selected === '2' && <AboutDistributionBoard />}
          {selected === '3' && <AboutStamps />}
          {selected === '4' && <AboutFootprintMap />}
        </main>
      </div>

      <Footer />
    </div>
  )
}
