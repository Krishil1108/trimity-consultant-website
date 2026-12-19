import React from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import OneContinuousLine from '@/components/services/OneContinuousLine'
import tokens from '@/components/services/tokens.module.css'

export default function ServicesPage() {
  return (
    <div className={`${tokens.svcRoot} min-h-screen flex flex-col overflow-x-hidden`}>
      <Navigation />

      {/* Offset for fixed top Navigation (h-16 sm:h-20) */}
      <div className="pt-16 sm:pt-20 flex-1">
        <main>
          <OneContinuousLine />
        </main>
      </div>

      <Footer />
    </div>
  )
}
