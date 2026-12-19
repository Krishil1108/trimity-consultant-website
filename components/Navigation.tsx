'use client'

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'

const PRIMARY_NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Vendor & RFP', path: '/vendor-rfp' },
  { name: 'Blogs', path: '/blogs' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const isRouteActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <>
      {/* Architectural Scroll Progress Line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D1B33] via-[#05699F] to-[#2F7FD1] z-[60] origin-left"
        style={{ scaleX }}
      />

      <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-[#D4DFEC] shadow-[0_2px_18px_-8px_rgba(13,27,51,0.12)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16 sm:h-20">
            {/* Brand Logo (Transparent PNG) */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05699F] rounded-lg"
            >
              <Image
                src="/logo-transparent.png"
                alt="Trimity Consultants Logo"
                width={1183}
                height={256}
                className="h-9 sm:h-11 md:h-12 w-auto object-contain max-h-full transition-transform duration-200 hover:scale-[1.02]"
                priority
              />
            </Link>

            {/* Center Segmented Nav Pill (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 rounded-full bg-[#F7F9FC] border border-[#D4DFEC] p-1.5"
            >
              {PRIMARY_NAV_ITEMS.map(item => {
                const active = isRouteActive(item.path)
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`px-3.5 xl:px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05699F] ${
                      active
                        ? 'bg-white text-[#05699F] font-semibold shadow-sm ring-1 ring-[#D4DFEC]'
                        : 'text-[#42536B] hover:text-[#0D1B33] hover:bg-white/60'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Right Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="tel:+919662474538"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1B33] hover:text-[#05699F] bg-[#F7F9FC] border border-[#D4DFEC] px-3 py-1.5 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#05699F]" />
                <span>+91 96624 74538</span>
              </a>

              <Link
                href="/contact"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05699F] ${
                  isRouteActive('/contact')
                    ? 'bg-[#0D1B33] text-white ring-2 ring-[#05699F]/40'
                    : 'bg-[#05699F] text-white hover:bg-[#0D1B33]'
                }`}
              >
                <span>Contact us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl border border-[#D4DFEC] bg-[#F7F9FC] hover:bg-white text-[#0D1B33] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05699F]"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white border-t border-[#D4DFEC] overflow-hidden shadow-lg"
            >
              <div className="px-4 py-4 space-y-1.5 max-h-[calc(100vh-4rem)] overflow-y-auto">
                {[...PRIMARY_NAV_ITEMS, { name: 'Contact us', path: '/contact' }].map(item => {
                  const active = isRouteActive(item.path)
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#EEF6FC] text-[#05699F] font-semibold border border-[#05699F]/25'
                          : 'text-[#0D1B33] hover:bg-[#F7F9FC]'
                      }`}
                    >
                      <span>{item.name}</span>
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-[#05699F]" aria-hidden="true" />
                      )}
                    </Link>
                  )
                })}

                <div className="pt-3 mt-2 border-t border-[#E2ECF5]">
                  <a
                    href="tel:+919662474538"
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#0D1B33] text-white py-3 text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call +91 96624 74538</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
