import { COMPANY_CONFIG } from './company'

export type ProjectSector =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Healthcare & Hospitality'

export interface ShowcaseProject {
  id: string
  code: string
  title: string
  /** Optional real building name when supplied by the owner */
  name?: string
  /** Optional completion year when supplied by the owner */
  year?: string
  category: ProjectSector
  city: string
  location: string
  description: string
  image: string
  renderCategorySlug?: string
}

export interface RenderGallery {
  slug: string
  title: string
  images: Array<{
    src: string
    /** Optional real MEPF overlay image replacing the generic illustrative SVG */
    overlaySrc?: string
  }>
  matchedProject?: {
    city: string
    description: string
  }
}

export const PROJECT_CATEGORIES: readonly ('All' | ProjectSector)[] = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Healthcare & Hospitality',
]

export const PROJECT_CITIES = [
  'All Cities',
  'Ahmedabad',
  'Bengaluru',
  'Mumbai',
  'Pune',
  'Sanand',
  'Surat',
  'Vadodara',
] as const

export const SHOWCASE_PROJECTS: readonly ShowcaseProject[] = [
  {
    id: 'p-001',
    code: 'P-001',
    title: 'Bungalows',
    category: 'Residential',
    city: 'Ahmedabad',
    location: 'Ahmedabad, India',
    description:
      'Luxury residential bungalow complexes with fully integrated MEPF systems, designed for comfort and efficiency.',
    image: '/projects/bungalows.webp',
    renderCategorySlug: 'bungalows',
  },
  {
    id: 'p-002',
    code: 'P-002',
    title: 'Mixed Use',
    category: 'Commercial',
    city: 'Surat',
    location: 'Surat, India',
    description:
      'Integrated mixed-use development seamlessly combining retail, office, and residential spaces with advanced MEP infrastructure.',
    image: '/projects/mixed-use-1.webp',
    renderCategorySlug: 'mixed-use',
  },
  {
    id: 'p-003',
    code: 'P-003',
    title: 'Mixed Use Development',
    category: 'Commercial',
    city: 'Vadodara',
    location: 'Vadodara, India',
    description:
      'Large-scale mixed-use development featuring cutting-edge plumbing, fire-fighting, and electrical systems.',
    image: '/projects/mixed-use-2.webp',
    renderCategorySlug: 'residential-commercial',
  },
  {
    id: 'p-004',
    code: 'P-004',
    title: 'Hotels and Hospitals',
    category: 'Healthcare & Hospitality',
    city: 'Mumbai',
    location: 'Mumbai, India',
    description:
      'Specialised MEPF solutions engineered for the high-demand environments of healthcare and hospitality sectors.',
    image: '/projects/mixed-use-1.webp',
    renderCategorySlug: 'hospital',
  },
  {
    id: 'p-005',
    code: 'P-005',
    title: 'Industrial Projects',
    category: 'Industrial',
    city: 'Sanand',
    location: 'Sanand, India',
    description:
      'Robust, scalable MEP systems precisely designed for complex and heavy industrial environments.',
    image: '/projects/industrial-1.webp',
  },
  {
    id: 'p-006',
    code: 'P-006',
    title: 'Residential Projects',
    category: 'Residential',
    city: 'Pune',
    location: 'Pune, India',
    description:
      'Modern high-rise and mid-rise residential complexes with energy-efficient, future-ready MEPF solutions.',
    image: '/projects/residential.webp',
    renderCategorySlug: 'residential',
  },
  {
    id: 'p-007',
    code: 'P-007',
    title: 'Commercial Projects',
    category: 'Commercial',
    city: 'Bengaluru',
    location: 'Bengaluru, India',
    description:
      'Premium commercial office spaces fitted with state-of-the-art building services and smart infrastructure.',
    image: '/projects/mixed-use-2.webp',
    renderCategorySlug: 'commercial',
  },
]

const makeRenderList = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => ({
    src: `/projects/3d/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
  }))

export const RENDER_GALLERIES: readonly RenderGallery[] = [
  {
    slug: 'bungalows',
    title: 'Bungalows',
    images: makeRenderList('bungalows', 15),
    matchedProject: {
      city: 'Ahmedabad',
      description:
        'Luxury residential bungalow complexes with fully integrated MEPF systems, designed for comfort and efficiency.',
    },
  },
  {
    slug: 'commercial',
    title: 'Commercial',
    images: makeRenderList('commercial', 8),
    matchedProject: {
      city: 'Bengaluru',
      description:
        'Premium commercial office spaces fitted with state-of-the-art building services and smart infrastructure.',
    },
  },
  {
    slug: 'hospital',
    title: 'Hospital',
    images: makeRenderList('hospital', 8),
    matchedProject: {
      city: 'Mumbai',
      description:
        'Specialised MEPF solutions engineered for the high-demand environments of healthcare and hospitality sectors.',
    },
  },
  {
    slug: 'hotel-cafe',
    title: 'Hotel & Café',
    images: makeRenderList('hotel-cafe', 7),
  },
  {
    slug: 'mixed-use',
    title: 'Mixed Use',
    images: makeRenderList('mixed-use', 5),
    matchedProject: {
      city: 'Surat',
      description:
        'Integrated mixed-use development seamlessly combining retail, office, and residential spaces with advanced MEP infrastructure.',
    },
  },
  {
    slug: 'residential',
    title: 'Residential',
    images: makeRenderList('residential', 5),
    matchedProject: {
      city: 'Pune',
      description:
        'Modern high-rise and mid-rise residential complexes with energy-efficient, future-ready MEPF solutions.',
    },
  },
  {
    slug: 'residential-commercial',
    title: 'Residential & Commercial',
    images: makeRenderList('residential-commercial', 5),
  },
]

export const SECTOR_ACCENT: Record<ProjectSector, string> = {
  Residential: '#159A7A',
  Commercial: '#2F7FD1',
  Industrial: '#E8A317',
  'Healthcare & Hospitality': '#D93A36',
}

export const PROJECTS_CONTENT = {
  badge: 'Our Portfolio',
  h1: 'Our Projects',
  intro:
    'Delivering excellence across diverse sectors — residential, industrial, healthcare, shopping complexes, mid-rise towers, commercial spaces, and hospitality',
  stats: [
    { value: COMPANY_CONFIG.projectsCountDisplay, label: 'Projects Completed' },
    { value: String(COMPANY_CONFIG.countries), label: 'Countries' },
    { value: COMPANY_CONFIG.yearsExperience, label: 'Years Experience' },
  ],
  cta: {
    heading: 'Have a project in mind?',
    body: 'Our expert team is ready to bring your vision to life with precision engineering and innovative design.',
    buttonLabel: 'Get in Touch →',
    href: '/contact',
  },
} as const
