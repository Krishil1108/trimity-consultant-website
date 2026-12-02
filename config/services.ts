export type DisciplineId = 'hvac' | 'electrical' | 'plumbing' | 'fire'

export interface ServiceItem {
  id: DisciplineId
  number: string
  shortWord: string
  title: string
  subtitle: string
  description: string
  coordinationNote: string
  keyServices: readonly string[]
  accentVar: string
  accentHex: string
}

/**
 * Single configurable experience setting.
 * Change `experienceBadge` in this file if you wish to display a numeric tenure
 * (e.g. "18+ years experience") instead of the firm's founding year ("Since 2019").
 */
export const FIRM_EXPERIENCE = {
  foundedYear: 2019,
  experienceBadge: 'Since 2019',
} as const

export const SERVICES_PAGE_COPY = {
  h1: 'Our Services',
  subtitle: 'Comprehensive MEPF engineering solutions for modern infrastructure',
  proofLine: '700+ projects delivered across India and Africa',
  bim: {
    label: 'BIM Coordination',
    text: 'BIM-based MEPF coordination to resolve clashes before construction',
  },
  processSteps: [
    'Concept',
    'Design',
    'BIM coordination',
    'Site support',
  ] as const,
  closingCta: {
    heading: 'Ready to Start Your Project?',
    body: "Let our experts help you design efficient, safe, and sustainable MEPF systems for your next project. We're here to turn your vision into reality.",
    primaryLabel: 'Contact Us Today',
    primaryHref: '/contact',
    secondaryLabel: 'View Our Projects',
    secondaryHref: '/projects',
  },
} as const

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: 'hvac',
    number: '01',
    shortWord: 'HVAC',
    title: 'Mechanical Service',
    subtitle: 'Heating Ventilation and Air Conditioning (HVAC)',
    description:
      'Comprehensive HVAC system design and consultancy for optimal comfort, safety, and energy efficiency.',
    coordinationNote:
      'What we coordinate: main supply/return duct plenums, AHU clearances, and shaft drops.',
    keyServices: [
      'Custom HVAC system design & consulting',
      'Air conditioning & heating solutions',
      'Ventilation for all building areas',
      'Basement & stairwell pressurization',
    ],
    accentVar: 'var(--svc-hvac)',
    accentHex: '#2F7FD1',
  },
  {
    id: 'electrical',
    number: '02',
    shortWord: 'POWER',
    title: 'Electrical Services',
    subtitle: 'Power & Low Voltage Systems',
    description:
      'Complete electrical design services from power distribution to smart building integration.',
    coordinationNote:
      'What we coordinate: HT/LT cable tray tiers, lighting points, and ELV containment.',
    keyServices: [
      'Electrical load calculation & distribution',
      'Transformer & DG set planning',
      'Lighting design & power systems',
      'Fire alarms, CCTV & security integration',
    ],
    accentVar: 'var(--svc-electrical)',
    accentHex: '#E8A317',
  },
  {
    id: 'plumbing',
    number: '03',
    shortWord: 'WATER',
    title: 'Plumbing Services',
    subtitle: 'Water & Drainage Systems',
    description:
      'Sustainable plumbing solutions covering water supply, sewage management, and treatment systems.',
    coordinationNote:
      'What we coordinate: gravity drainage slopes, slab sleeves, and STP riser layouts.',
    keyServices: [
      'Water supply & distribution design',
      'Sewage collection & disposal systems',
      'Sewage Treatment Plant (STP) design',
      'Rainwater harvesting solutions',
    ],
    accentVar: 'var(--svc-plumbing)',
    accentHex: '#159A7A',
  },
  {
    id: 'fire',
    number: '04',
    shortWord: 'FIRE',
    title: 'Fire Fighting Services',
    subtitle: 'Fire Safety & Protection',
    description:
      'Complete fire safety consulting with NBC compliance and advanced detection systems.',
    coordinationNote:
      'What we coordinate: sprinkler branch clearances, hydrant mains, and smoke control.',
    keyServices: [
      'Fire safety system design & consulting',
      'NBC & local code compliance',
      'Sprinkler & hydrant systems',
      'Fire detection & alarm integration',
    ],
    accentVar: 'var(--svc-fire)',
    accentHex: '#D93A36',
  },
]
