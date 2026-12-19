'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectsRisingTower from '@/components/projects/ProjectsRisingTower'
import ConceptPreviewBar, { ConceptOptionMeta } from '@/components/shared/ConceptPreviewBar'
import tokens from '@/components/shared/tokens.module.css'

const Projects700Dots = dynamic(() => import('@/components/projects/Projects700Dots'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})
const ProjectsDrawingRegister = dynamic(() => import('@/components/projects/ProjectsDrawingRegister'), {
  loading: () => <div className="min-h-[60vh] bg-[#f7f9fc]" />,
})

type ProjectsOptionId = '1' | '2' | '3'

const PROJECTS_OPTIONS: readonly ConceptOptionMeta<ProjectsOptionId>[] = [
  { id: '1', short: 'Option 1', name: '700 Dots' },
  { id: '2', short: 'Option 2', name: 'Drawing Register' },
  { id: '3', short: 'Option 3', name: 'Photo Gallery' },
]

export default function ProjectsPage() {
  const [selected, setSelected] = useState<ProjectsOptionId>('3')

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('option')
    if (param === '1' || param === '2' || param === '3') {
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
    <div className={`${tokens.pageRoot} min-h-screen flex flex-col overflow-x-clip`}>
      <Navigation />

      <div className="pt-16 sm:pt-20 flex-1">
        <ConceptPreviewBar
          options={PROJECTS_OPTIONS}
          selected={selected}
          onSelect={handleSelect}
          ariaLabel="Projects design options"
          heading="Explore Projects View"
        />

        <main>
          {selected === '1' && <Projects700Dots />}
          {selected === '2' && <ProjectsDrawingRegister />}
          {selected === '3' && <ProjectsRisingTower />}
        </main>
      </div>

      <Footer />
    </div>
  )
}
