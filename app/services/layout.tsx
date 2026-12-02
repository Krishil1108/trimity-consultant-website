import { Metadata } from 'next'
import { trimityDisplayFont, trimitySansFont } from '@/config/fonts'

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
    <div className={`${trimityDisplayFont.variable} ${trimitySansFont.variable}`}>
      {children}
    </div>
  )
}
