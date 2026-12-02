'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectsDrawingRegister from '@/components/projects/ProjectsDrawingRegister'
import ConceptPreviewBar, { ConceptOptionMeta } from '@/components/shared/ConceptPreviewBar'
import tokens from '@/components/shared/tokens.module.css'

const Projects700Dots = dynamic(() => import('@/components/projects/Projects700Dots'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const ProjectsXRayLens = dynamic(() => import('@/components/projects/ProjectsXRayLens'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const ProjectsFilmReel = dynamic(() => import('@/components/projects/ProjectsFilmReel'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})

type ProjectsOptionId = '1' | '2' | '3' | '4'

const PROJECTS_OPTIONS: readonly ConceptOptionMeta<ProjectsOptionId>[] = [
  { id: '1', short: 'Option 1', name: '700 Dots' },
  { id: '2', short: 'Option 2', name: 'X-Ray Lens' },
  { id: '3', short: 'Option 3', name: 'Full-Bleed Film Reel' },
  { id: '4', short: 'Option 4', name: 'Drawing Register' },
]

export default function ProjectsPage() {
  const [selected, setSelected] = useState<ProjectsOptionId>('4')

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('option')
    if (param === '1' || param === '2' || param === '3' || param === '4') {
      setSelected(param)
    }
  }, [])

  const handleSelect = (id: ProjectsOptionId) => {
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
          options={PROJECTS_OPTIONS}
          selected={selected}
          onSelect={handleSelect}
          ariaLabel="Projects design options"
        />

        <main>
          {selected === '1' && <Projects700Dots />}
          {selected === '2' && <ProjectsXRayLens />}
          {selected === '3' && <ProjectsFilmReel />}
          {selected === '4' && <ProjectsDrawingRegister />}
        </main>
      </div>

      <Footer />
    </div>
  )
}
