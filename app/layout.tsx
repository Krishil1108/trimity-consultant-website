import type { Metadata } from 'next'
import { Barlow_Condensed, IBM_Plex_Mono, Inter, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import AIAssistant from '@/components/AIAssistant'

const inter = Inter({ subsets: ['latin'] })
const trimityDisplayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-t-display',
  display: 'swap',
})
const trimitySansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-t-sans',
  display: 'swap',
})
const spaceGroteskFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-rt-display',
  display: 'swap',
})
const ibmPlexMonoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-rt-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.trimity.co.in'),
  title: {
    default: 'Trimity Consultants | MEPF Engineering Consultants Ahmedabad',
    template: '%s | Trimity Consultants',
  },
  description:
    'Trimity Consultants is a premier MEPF engineering consultancy based in Ahmedabad, Gujarat, India, led by Ketul Lathia. Specializing in high-performance Plumbing, HVAC, Electrical, and Fire Fighting design for bungalows, high-rises, and industrial projects.',
  keywords: [
    'Trimity Consultants',
    'Trimity',
    'Trimity MEPF',
    'Trimity Consultants Ahmedabad',
    'Ketul Lathia',
    'MEPF consultants Ahmedabad',
    'Plumbing consultants Gujarat',
    'HVAC design consultants India',
    'Electrical engineering consultants',
    'Fire fighting design consultants',
    'Bungalow plumbing design',
  ],
  authors: [{ name: 'Ketul Lathia, Trimity Consultants' }],
  creator: 'Trimity Consultants',
  publisher: 'Trimity Consultants',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  alternates: {
    canonical: 'https://www.trimity.co.in',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.trimity.co.in',
    siteName: 'Trimity Consultants',
    title: 'Trimity Consultants | MEPF Engineering Consultants Ahmedabad',
    description:
      'Leading MEPF engineering consultancy in Ahmedabad, Gujarat. 18+ years of engineering excellence, 700+ projects delivered across India and Africa.',
    images: [
      {
        url: 'https://www.trimity.co.in/logo-thumb.png',
        width: 1200,
        height: 630,
        alt: 'Trimity Consultants Logo and Brand',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trimity Consultants | MEPF Engineering Consultants',
    description:
      'Premier MEPF engineering consultancy in Ahmedabad, Gujarat, India. Plumbing, HVAC, Electrical, and Fire Fighting design.',
    images: ['https://www.trimity.co.in/logo-thumb.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
      '@id': 'https://www.trimity.co.in/#organization',
      name: 'Trimity Consultants',
      legalName: 'Trimity Consultants',
      alternateName: [
        'Trimity',
        'Trimity MEPF',
        'Trimity Consultants Ahmedabad',
        'Trimity MEP Engineering Consultants',
      ],
      description:
        'Trimity Consultants is a premier Indian MEPF engineering consultancy firm in Ahmedabad, Gujarat, founded by Ketul Lathia. It provides comprehensive Plumbing, HVAC, Electrical, and Fire Fighting system design for residential bungalows, commercial buildings, healthcare, and industrial complexes across India and Africa.',
      disambiguatingDescription:
        'Trimity Consultants (Trimity, not Trinity) is an MEPF engineering consulting firm founded in Ahmedabad, Gujarat, India by Ketul Lathia in 2019, specializing in building MEPF services design.',
      url: 'https://www.trimity.co.in',
      logo: 'https://www.trimity.co.in/logo-thumb.png',
      image: 'https://www.trimity.co.in/logo-thumb.png',
      foundingDate: '2019',
      founder: {
        '@type': 'Person',
        name: 'Ketul Lathia',
        jobTitle: 'Founder & Principal MEPF Consultant',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          '1402-B, Yash Anant, Ashram Road, Opposite old Reserve Bank of India, Navrangpura',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '380009',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '23.0334',
        longitude: '72.5675',
      },
      telephone: '+91 96624 74538',
      email: 'trimitybackoffice@gmail.com',
      priceRange: '₹₹₹',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:30',
          closes: '18:30',
        },
      ],
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'Kenya' },
        { '@type': 'Country', name: 'Uganda' },
        { '@type': 'Country', name: 'Tanzania' },
      ],
      sameAs: [
        'https://www.facebook.com/share/14aiejY2HNK/',
        'https://www.instagram.com/trimity_consultants',
      ],
      knowsAbout: [
        'MEPF Consulting',
        'Plumbing Engineering Design',
        'HVAC Engineering',
        'Electrical Substations & Low Voltage Design',
        'Fire Fighting & Life Safety Design',
        'Bungalow Plumbing Architecture',
        'Green Building IGBC Standards',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.trimity.co.in/#website',
      url: 'https://www.trimity.co.in',
      name: 'Trimity Consultants',
      description:
        'Official website of Trimity Consultants - Premier MEPF Engineering Consultancy in Ahmedabad, Gujarat, India.',
      publisher: {
        '@id': 'https://www.trimity.co.in/#organization',
      },
      inLanguage: 'en-IN',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${trimityDisplayFont.variable} ${trimitySansFont.variable} ${spaceGroteskFont.variable} ${ibmPlexMonoFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <AIAssistant />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
