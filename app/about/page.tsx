import React from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import AboutDistributionBoard from '@/components/about/AboutDistributionBoard'
import tokens from '@/components/shared/tokens.module.css'

export default function AboutPage() {
  return (
    <div className={`${tokens.pageRoot} min-h-screen flex flex-col overflow-x-hidden`}>
      <Navigation />

      <div className="pt-16 sm:pt-20 flex-1">
        <main>
          <AboutDistributionBoard />
        </main>
      </div>

      <Footer />
    </div>
  )
}
