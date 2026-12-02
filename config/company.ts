export const COMPANY_CONFIG = {
  brandName: 'Trimity Consultants',
  city: 'Ahmedabad',
  yearsExperience: '18+',
  projectsCount: 700,
  projectsCountDisplay: '700+',
  countries: 2,
  foundedYear: 2019,
  founderYears: '17+',
  founderProjectsLed: '450+',
  clientSatisfaction: '100%',
  teamSizeLabel: '10+',
  extraTeamCount: '+5',
} as const

export interface MilestoneItem {
  year: string
  title: string
  description: string
  branch?: 'Africa'
}

export interface DisciplineItem {
  id: 'plumbing' | 'fire' | 'hvac' | 'electrical' | 'management' | 'bim'
  label: string
  description: string
  accentHex: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  photo?: string
  initials: string
  accentHex: string
}

export interface ValueItem {
  mark: string
  title: string
  description: string
}

export const ABOUT_CONTENT = {
  h1: 'About Us',
  stats: [
    { value: COMPANY_CONFIG.yearsExperience, label: 'Years Experience' },
    { value: COMPANY_CONFIG.projectsCountDisplay, label: 'Projects Delivered' },
    { value: COMPANY_CONFIG.clientSatisfaction, label: 'Client Satisfaction' },
  ],
  whoWeAre: {
    heading: 'Who We Are',
    paragraphs: [
      'Trimity Consultants, based in Ahmedabad, proudly delivers expert consulting services across India and internationally, with successful projects in Africa, specializing in comprehensive MEPF design, coordination, and execution.',
      'Since our inception, we have successfully undertaken projects of varying sizes and complexities, providing tailored consulting solutions that meet diverse client needs. With a bold yet adaptable approach to industry trends, we continually integrate the latest technologies and methodologies into our workflow.',
      'Our commitment to excellence ensures meticulous attention to every project, regardless of scale, striking the perfect balance between cost-effectiveness and system efficiency. This dedication has earned us the trust and loyalty of our clients, who remain our strongest advocates and a driving force behind new opportunities.',
    ],
    closingLine:
      'Our mission is to ensure the seamless and successful execution of every project, leaving clients not just satisfied, but confident in the value and reliability of our solutions.',
    sectors: [
      'Hospitality Projects',
      'Healthcare Centers',
      'Industrial Facilities',
      'Mixed-Use Developments',
      'Commercial Spaces',
      'Residential Complexes',
      'Residential Villa/ Bungalow',
      'Shopping Complexes & Various',
    ],
  },
  vision: {
    title: 'Our Vision',
    text: 'At Trimity Consultants, our vision is to deliver design solutions that not only align perfectly with project requirements but also elevate the standards of our clients. We believe that thriving in the service industry requires an unwavering commitment to exceptional customer service. Our ultimate goal is to become the leading engineering consultancy, offering solutions that are both project-appropriate and client-focused, setting benchmarks for quality and reliability.',
  },
  mission: {
    title: 'Our Mission',
    text: 'Our mission is twofold: to consistently provide exceptional services to our clients while driving the growth of Trimity Consultants. With a growing base of satisfied clients, we aim to establish delivery centers across India, expanding the reach and impact of our services. By implementing standardized processes and procedures, we are committed to enhancing the quality and efficiency of the solutions we deliver, ensuring unmatched value for every client.',
  },
  founder: {
    name: 'Mr. Ketul Lathia',
    credentialBadge: 'IGBC Accredited Professional (IGBC-AP)',
    photo: '/projects/founder.jpg',
    bio: `Founder of Trimity Consultants and an IGBC-Accredited Professional, is a Civil Engineer with ${COMPANY_CONFIG.founderYears} years of experience in utility consultancy.`,
    stats: [
      { value: COMPANY_CONFIG.founderProjectsLed, label: 'Projects Led' },
      { value: COMPANY_CONFIG.founderYears, label: 'Years Experience' },
    ],
    highlightsTitle: 'Leadership Excellence',
    bullets: [
      `Led ${COMPANY_CONFIG.founderProjectsLed} projects with focus on quality & communication`,
      'Civil Engineer specializing in utility consultancy',
      'Member of Indian Plumbing Association',
      'Member of Fire & Safety Association of India',
      'Committed to timely delivery & client satisfaction',
      'IGBC-Accredited Professional for sustainable practices',
    ],
    quote:
      'Under his technically proficient and dynamic leadership, Team Trimity continues to exceed industry expectations, delivering excellence at every step.',
  },
  journeyHeading: 'Our Journey',
  journeySubtitle: 'Milestones that define who we are',
  milestones: [
    {
      year: '2006',
      title: "Founder's Career Begins",
      description: `Mr. Ketul Lathia starts his professional journey in utility consultancy, building expertise across MEPF disciplines with ${COMPANY_CONFIG.founderYears} years of hands-on experience.`,
    },
    {
      year: String(COMPANY_CONFIG.foundedYear),
      title: 'Trimity Consultants Founded',
      description:
        'Trimity Consultants is established in Ahmedabad with a bold vision — to deliver world-class MEPF consulting services across India and beyond.',
    },
    {
      year: '2021',
      title: '100+ Projects Milestone',
      description:
        'Crossed the 100-project landmark, serving clients across residential, commercial, hospitality, and healthcare sectors with consistent excellence.',
    },
    {
      year: '2022',
      title: 'International Expansion',
      description:
        "Successfully delivered projects in Africa, marking Trimity's entry into the international arena and expanding its global footprint.",
      branch: 'Africa',
    },
    {
      year: '2024',
      title: `${COMPANY_CONFIG.projectsCountDisplay} Projects Delivered`,
      description: `A team of ${COMPANY_CONFIG.teamSizeLabel} passionate professionals, ${COMPANY_CONFIG.projectsCountDisplay} projects completed, and an unwavering commitment to engineering excellence — with many more milestones ahead.`,
    },
  ] satisfies MilestoneItem[],
  expertiseHeading: 'Areas of Expertise',
  expertiseSubtitle: 'Deep specialisation across every discipline of MEPF consultancy',
  disciplines: [
    {
      id: 'plumbing',
      label: 'Plumbing & Sanitation Design',
      description:
        'Water supply zoning, gravity drainage networks, STP wastewater treatment, and rainwater harvesting.',
      accentHex: '#159A7A',
    },
    {
      id: 'fire',
      label: 'Fire Fighting Systems',
      description:
        'NBC-compliant sprinkler, hydrant, detection, and smoke extraction safety engineering.',
      accentHex: '#D93A36',
    },
    {
      id: 'hvac',
      label: 'HVAC Engineering',
      description:
        'Chilled water plants, VRF zoning, ventilation, and stairwell/basement pressurization.',
      accentHex: '#2F7FD1',
    },
    {
      id: 'electrical',
      label: 'Electrical Systems',
      description:
        'HT/LT load calculations, transformers, DG backup, lighting, CCTV, and ELV integration.',
      accentHex: '#E8A317',
    },
    {
      id: 'management',
      label: 'Project Management',
      description:
        'Schedule coordination, contractor technical reviews, site inspections, and handover quality checks.',
      accentHex: '#05699F',
    },
    {
      id: 'bim',
      label: 'BIM & CAD Coordination',
      description:
        'Multi-disciplinary Revit 3D modeling and clash-free GFC drawing production.',
      accentHex: '#0D1B33',
    },
  ] satisfies DisciplineItem[],
  teamHeading: 'The Faces Behind the Function',
  teamSubtitle: 'Core Team, Core Values',
  teamMembers: [
    {
      id: 'binjal',
      name: 'Mrs. Binjal Lathia',
      role: 'Admin, Operations, Accounts & Compliance',
      photo: '/team/binjal.jpg',
      initials: 'BL',
      accentHex: '#05699F',
    },
    {
      id: 'piyush',
      name: 'Mr. Piyush Diwan',
      role: 'Project Manager',
      photo: '/team/piyush.jpg',
      initials: 'PD',
      accentHex: '#2F7FD1',
    },
    {
      id: 'vraj',
      name: 'Mr. Vraj Patel',
      role: 'Project Co-ordinator',
      photo: '/team/vraj.png',
      initials: 'VP',
      accentHex: '#159A7A',
    },
    {
      id: 'darshit',
      name: 'Mr. Darshit Darji',
      role: 'Junior Engineer',
      initials: 'DD',
      accentHex: '#E8A317',
    },
  ] satisfies TeamMember[],
  extraTeamLabel: {
    count: COMPANY_CONFIG.extraTeamCount,
    title: 'Other Team Members',
    subtitle: 'Supporting our mission',
  },
  valuesHeading: 'What Drives Us',
  values: [
    {
      mark: '01 / CO',
      title: 'Collaboration',
      description: 'Working together for excellence',
    },
    {
      mark: '02 / IN',
      title: 'Innovation',
      description: 'Always pushing boundaries',
    },
    {
      mark: '03 / DE',
      title: 'Dedication',
      description: 'Committed to quality delivery',
    },
  ] satisfies ValueItem[],
  cta: {
    heading: 'Discuss Your Next MEPF Project',
    body: 'Connect with our Ahmedabad engineering desk for HVAC, Electrical, Plumbing, Fire Fighting, and BIM coordination.',
    primaryLabel: 'Contact Us',
    primaryHref: '/contact',
    secondaryLabel: 'View Services',
    secondaryHref: '/services',
  },
} as const
