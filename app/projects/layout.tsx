import { Metadata } from 'next'
import { trimityDisplayFont, trimitySansFont } from '@/config/fonts'

export const metadata: Metadata = {
  title: 'Landmark Projects Portfolio | 700+ Projects in India & Africa',
  description:
    'Explore 700+ landmark projects delivered by Trimity Consultants spanning luxury bungalows, residential towers, commercial corporate parks, hospitals, and industrial factories.',
  alternates: {
    canonical: 'https://www.trimity.co.in/projects',
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${trimityDisplayFont.variable} ${trimitySansFont.variable}`}>
      {children}
    </div>
  )
}
