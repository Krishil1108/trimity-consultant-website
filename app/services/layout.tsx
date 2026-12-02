import { Metadata } from 'next'
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google'

const displayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-svc-display',
  display: 'swap',
})

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-svc-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MEPF Engineering Services | HVAC, Plumbing, Electrical & Fire Fighting',
  description:
    'Comprehensive MEPF engineering design services by Trimity Consultants: HVAC Chiller/VRF systems, Public Health & Plumbing (PHE), Electrical Substations, Fire Safety, and BIM 3D coordination.',
  alternates: {
    canonical: 'https://www.trimity.co.in/services',
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${displayFont.variable} ${sansFont.variable}`}>
      {children}
    </div>
  )
}
