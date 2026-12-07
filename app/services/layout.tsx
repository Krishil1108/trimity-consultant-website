import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MEPF Engineering Services | HVAC, Plumbing, Electrical & Fire Fighting',
  description:
    'Comprehensive MEPF engineering design services by Trimity Consultants: HVAC Chiller/VRF systems, Public Health & Plumbing (PHE), Electrical Substations, and Fire Safety.',
  alternates: {
    canonical: 'https://www.trimity.co.in/services',
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
