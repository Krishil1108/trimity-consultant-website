export interface BlogPost {
  slug: string
  title: string
  subtitle: string
  metaDescription: string
  keywords: string[]
  publishedAt: string
  readingTime: string
  author: {
    name: string
    role: string
    firm: string
    avatar: string
  }
  category: string
  coverImage: string
  tags: string[]
  points: {
    number: number
    title: string
    description: string
    bullets?: string[]
  }[]
  intro: string
  conclusion: string
  advice: string
}

export const BLOGS: BlogPost[] = [
  {
    slug: 'plumbing-in-bungalow-projects',
    title: 'Plumbing in Bungalow Projects: What Is Worth Knowing Before You Build',
    subtitle: 'Why invisible engineering inside walls and slabs matters most for your lifetime luxury home',
    metaDescription: 'Building a bungalow? Learn why simple systems, water source quality, and early plumbing coordination protect your investment. Written by Ketul Lathia, Founder of Trimity Consultants.',
    keywords: [
      'Trimity Consultants',
      'Trimity MEPF',
      'Ketul Lathia',
      'Plumbing in Bungalow Projects',
      'Bungalow Plumbing Design',
      'Plumbing Consultant Ahmedabad',
      'MEP Consultants Gujarat',
      'Bungalow Construction Plumbing',
      'Rainwater Harvesting Bungalow',
      'Trimity'
    ],
    publishedAt: '2026-11-30',
    readingTime: '4 min read',
    author: {
      name: 'Ketul Lathia',
      role: 'Founder & Principal MEPF Consultant',
      firm: 'Trimity Consultants',
      avatar: '/projects/founder.jpg'
    },
    category: 'Plumbing & PHE Design',
    coverImage: '/projects/bungalows.jpg',
    tags: [
      '#PlumbingDesign',
      '#MEP',
      '#Bungalow',
      '#HomeConstruction',
      '#Architecture',
      '#PlumbingConsultant',
      '#Gujarat',
      '#TrimityConsultants'
    ],
    intro: `Building a bungalow is the dream of a lifetime. Elevation, interiors, furniture and lighting get most of the attention. Yet the system that works every day, 24 hours a day, hidden inside walls and slabs, is plumbing, and it usually gets the least thought. Once concrete and tiles are done, correcting a mistake becomes expensive and painful. This article shares what is worth keeping in mind when plumbing is planned for a bungalow.`,
    points: [
      {
        number: 1,
        title: 'Keep the system simple',
        description: `For a family living in a bungalow, comfort comes first. Unlike a large building, a bungalow has no service manager or maintenance staff, so the plumbing should be simple and easy to understand. Sometimes a little extra water use is perfectly acceptable. What should never happen is redesigning the whole network to save that water and making life more complicated for the residents. The best design is the one with the least complexity.`
      },
      {
        number: 2,
        title: 'No valve to operate in daily life',
        description: `Wherever possible, the system should be automatic, so that family members never have to open or close a valve in their daily routine. Tank filling, water supply, and pump start and stop should run on their own. A good plumbing system is one you never have to think about.`
      },
      {
        number: 3,
        title: 'The water source decides the design',
        description: `A single design cannot suit every home. Borewell water, corporation water and tanker water all behave differently, so the design changes with the quality of the source. Treatment, storage and distribution planned around it let the system perform well for years.`
      },
      {
        number: 4,
        title: 'Every family uses water differently',
        description: `The owner's and the family's water habits, daily routines and needs have to be understood. Some want more hot water, some host guests often, some have elders with special requirements. Every household is different, and the design becomes truly right only once all this is understood.`
      },
      {
        number: 5,
        title: 'Direct coordination with everyone',
        description: `Whether the plumbing consultant is appointed by the architect or by the client, there should be direct coordination with the client, the architect and the structural designer. When plumbing is integrated with the structural design from the beginning, slab depressions, openings in beams and walls, and sleeves are decided in advance, and costly breaking work is avoided.`
      },
      {
        number: 6,
        title: 'Rainwater harvesting: when to do it and when not to',
        description: `Rainwater harvesting is a good idea, and many owners want to store the water and use it for drinking. But the system should be recommended only when the client can keep the terrace clean regularly and can operate the valves manually 2 to 3 times a year. If that level of upkeep is not possible, it is better not to install the system at all, because water from a neglected terrace entering storage creates problems instead of benefits. When the system is going ahead, the design strategy should be clear: how the water is collected, how it is stored, and what arrangement makes it suitable for drinking.`
      },
      {
        number: 7,
        title: 'Execution on site: the design should not stay on paper',
        description: `Even a good design works only when it is executed correctly on site. So:`,
        bullets: [
          'The system should be explained to the plumber.',
          'Work should be checked against the system as it proceeds.',
          'The plumber or the PMC team should get guidance whenever they face a difficulty or confusion.',
          'This closes the gap between the design and the work on site.'
        ]
      },
      {
        number: 8,
        title: 'Pump and hot water generator specifications',
        description: `The technical description of the pump and hot water generator systems should be clear. It tells the client and the contractor what type, capacity and quality of system is to be procured, so purchasing and installation are transparent.`
      }
    ],
    advice: `A bungalow is a valuable home meant to last a lifetime. Its beauty matters, and so does the reliability of the systems inside. Involving a plumbing consultant at the early design stage can save many future problems, costs and hassles.`,
    conclusion: `Ketul Lathia | Founder, Trimity Consultants | MEP Consultants, Plumbing Services Design`
  }
]
