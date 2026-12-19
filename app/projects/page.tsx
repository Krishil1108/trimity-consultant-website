import React from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectsRisingTower from '@/components/projects/ProjectsRisingTower'
import tokens from '@/components/shared/tokens.module.css'

export default function ProjectsPage() {
  return (
    <div className={`${tokens.pageRoot} min-h-screen flex flex-col overflow-x-clip`}>
      <Navigation />

      <div className="pt-16 sm:pt-20 flex-1">
        <main>
          <ProjectsRisingTower />
        </main>
      </div>

      <Footer />
    </div>
  )
}
