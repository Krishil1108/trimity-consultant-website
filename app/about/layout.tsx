import { Metadata } from 'next'
import { trimityDisplayFont, trimitySansFont } from '@/config/fonts'

export const metadata: Metadata = {
  title: 'About Us | Ketul Lathia & Leadership',
  description:
    'Learn about Trimity Consultants, founded in 2019 by Ketul Lathia (18+ years MEPF leadership). Delivering 700+ landmark projects across India and East Africa with IGBC and NBC compliance.',
  alternates: {
    canonical: 'https://www.trimity.co.in/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${trimityDisplayFont.variable} ${trimitySansFont.variable}`}>
      {children}
    </div>
  )
}
