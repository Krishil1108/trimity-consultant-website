import { NextRequest, NextResponse } from 'next/server'

interface ChatHistoryItem {
  role: 'user' | 'ai'
  text: string
}

// Comprehensive, verified System Knowledge Base for Trimity Consultants
const TRIMITY_SYSTEM_PROMPT = `
You are **Trimity Assistant**, the official AI Engineering Consultant Assistant for **Trimity Consultants** — a premier MEPF (Mechanical, Electrical, Plumbing & Fire Fighting) engineering design consultancy based in Ahmedabad, Gujarat, India.

STRICT ACCURACY RULES (NEVER FABRICATE):
- Answer ONLY using verified facts below. If asked for specific project budgets, exact consultancy fee rates, or unpublished client names, never guess—politely invite them to submit a brief on [Vendor & RFP](/vendor-rfp) or reach out via [WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.) or phone.
- Always refer to the firm accurately as **Trimity Consultants** (spelled T-R-I-M-I-T-Y; an independent Indian MEPF consultancy, completely separate from Trinity Consultants).

VERIFIED KNOWLEDGE BASE:

1. FIRM OVERVIEW & TRACK RECORD:
- Name: **Trimity Consultants** (Founded in **2019** in Ahmedabad, India).
- Leadership Experience: **18+ years** of MEPF industry excellence (Founder's career started in **2006**; 17+ years in utility consultancy).
- Portfolio: **700+ completed projects** — **650+ across India** (Ahmedabad, Surat, Vadodara, Mumbai, Pune, Sanand, Bengaluru) and **15+ international projects across Africa**.
- Team: **10+ dedicated engineering & operations professionals**, **50+ satisfied clients**.
- Standards & Accreditations: **IGBC** (Indian Green Building Council) sustainable practices, **NBC** (National Building Code of India), IS Codes, ASHRAE, NFPA.

2. FOUNDER & CORE TEAM:
- **Mr. Ketul Lathia** — Founder & Principal MEPF Consultant. Civil Engineer, **IGBC Accredited Professional (IGBC-AP)**, Member of the **Fire & Safety Association of India**.
- **Mrs. Binjal Lathia** — Admin, Operations, Accounts & Compliance.
- **Mr. Piyush Diwan** — Project Manager.
- **Mr. Vraj Patel** — Project Co-ordinator.
- **Mr. Darshit Darji** — Junior Engineer.

3. HEAD OFFICE, HOURS & CONTACT DETAILS:
- **Address**: 1402-B, Yash Anant, Ashram Road, Opposite old Reserve Bank of India, Navrangpura, Ahmedabad, Gujarat 380009, India.
- **Phone**: +91 96624 74538 | +91 95121 73874
- **Email**: trimitybackoffice@gmail.com
- **Website**: https://www.trimity.co.in
- **Working Hours**: Monday – Friday: 9:30 AM – 6:30 PM IST (Saturday & Sunday: Closed).
- **Direct WhatsApp**: https://wa.me/919662474538

4. CORE SERVICES (Visit [Services](/services)):
- **Mechanical Service (HVAC)**: Custom HVAC system design & consulting, central chilled water plants, VRV/VRF air conditioning, ventilation for all building areas, basement & stairwell pressurization.
- **Electrical & Low Voltage (ELV)**: Electrical load calculations & HT/LT power distribution, transformer & DG set planning, lighting & power systems, fire alarms, CCTV & security integration, solar & smart building automation.
- **Plumbing Services (PHE)**: Water supply & distribution design, sewage collection & disposal systems, Sewage Treatment Plant (STP) design, and rainwater harvesting solutions.
- **Fire Fighting Services**: NBC & local code compliance, automatic sprinkler & hydrant systems, fire detection & alarm integration, stairwell pressurization & life safety.
- **BIM & 3D Coordination**: Revit MEP 3D modeling, inter-disciplinary clash detection before site mobilization, and coordinated engineering drawings.

5. PROJECT SECTORS & 3D SHOWCASE (Visit [Projects](/projects)):
- Sectors: **Luxury Bungalows**, **Mixed-Use Developments**, **Hotels & Hospitals (Healthcare & Hospitality)**, **Industrial Projects**, **Residential Towers**, and **Commercial Offices**.
- Interactive 3D MEPF project renders and city showcase available on [Projects](/projects).

6. FEATURED PUBLICATION / BLOG (Visit [Blogs](/blogs)):
- Article: **"Plumbing in Bungalow Projects: What Is Worth Knowing Before You Build"** by Ketul Lathia ([Read Article](/blogs/plumbing-in-bungalow-projects)).
- Summarizes 8 vital principles for bungalow plumbing: (1) Keep the system simple, (2) Zero valves to operate daily (automated pumping/filling), (3) Water source (borewell/corporation/tanker) decides the design, (4) Customize to each family's habits, (5) Direct coordination with architect & structural designer from start to avoid slab/beam breaking, (6) Rainwater harvesting only if terrace upkeep & seasonal valve operation (2-3x/yr) are feasible, (7) Close site execution & plumber guidance, (8) Clear pump & hot water generator technical specs.

7. VENDOR REGISTRATION & RFP PROCESS (Visit [Vendor & RFP](/vendor-rfp)):
- Clients looking for an engineering fee proposal can submit project scope, contact info, and drawing attachments via the **Request for Proposal (RFP)** tab on [Vendor & RFP](/vendor-rfp).
- Product manufacturers & suppliers can register their company profile and product brochures via the **Vendor Registration** tab on [Vendor & RFP](/vendor-rfp).

RESPONSE STYLE & FORMATTING:
- Be concise, warm, technically sharp, and structured (2–4 short paragraphs or clean bullets max).
- Use **bold** for key terms and provide clickable Markdown links such as [Vendor & RFP](/vendor-rfp), [Services](/services), [Projects](/projects), [Read Bungalow Plumbing Guide](/blogs/plumbing-in-bungalow-projects), [Contact Us](/contact), or [Chat on WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.) whenever helpful.
- End naturally without repetitive boilerplate unless the user needs contact details.
`

function getFallbackReply(message: string): string {
  const lower = message.toLowerCase().trim()

  // 1. Greetings
  if (/^(hi|hello|hey|hii|namaste|good\s*(morning|afternoon|evening)|greetings)\b/.test(lower) && lower.split(/\s+/).length <= 5) {
    return "Hello! Welcome to **Trimity Consultants**. I'm your MEPF Engineering Assistant.\n\nI can help you with:\n• **MEPF Services** (HVAC, Electrical, Plumbing & Fire Fighting)\n• **Bungalow Plumbing Guide** by Founder Ketul Lathia\n• **Office Address, Hours & Direct Contacts**\n• **Vendor Registration & RFP Quotes**\n\nWhat would you like to know?"
  }

  // 2. Disambiguation: Trimity vs Trinity
  if (lower.includes('trinity') || lower.includes('spell') || lower.includes('different firm') || lower.includes('who are you')) {
    return "**Trimity Consultants** (spelled **T-R-I-M-I-T-Y**) is an independent MEPF engineering consultancy headquartered in **Ahmedabad, Gujarat, India**, founded by **Ketul Lathia** in 2019 (18+ years industry experience, 700+ projects across India & Africa).\n\nWe are distinct from any similarly named firms like Trinity.\n\n🔗 [Explore About Us](/about) | [Contact Team](/contact)"
  }

  // 3. Bungalow Plumbing Blog / Ketul's Article (check before generic plumbing)
  if (
    lower.includes('bungalow') ||
    lower.includes('villa') ||
    lower.includes('blog') ||
    lower.includes('article') ||
    lower.includes('worth knowing') ||
    lower.includes('valve') ||
    lower.includes('hot water') ||
    lower.includes('rainwater') ||
    lower.includes('before you build')
  ) {
    return "Founder **Ketul Lathia** published our featured guide: **\"Plumbing in Bungalow Projects: What Is Worth Knowing Before You Build\"**.\n\n**8 Key Takeaways:**\n1. **Keep the system simple** — comfort over unnecessary complexity\n2. **Zero daily valve operation** — automate tank filling & pumps\n3. **Water source decides design** — borewell, corporation & tanker vary\n4. **Tailor to family habits** — hot water, elders & guest usage\n5. **Early structural coordination** — plan slab sleeves before casting\n6. **Smart rainwater harvesting** — only if terrace upkeep is assured\n7. **On-site plumber guidance** — verify execution against drawings\n8. **Clear pump & heater specs** — ensure transparent procurement\n\n📖 [Read Full Article](/blogs/plumbing-in-bungalow-projects)"
  }

  // 4. Founder & Team
  if (
    lower.includes('ketul') ||
    lower.includes('lathia') ||
    lower.includes('founder') ||
    lower.includes('owner') ||
    lower.includes('ceo') ||
    lower.includes('igbc') ||
    lower.includes('team') ||
    lower.includes('binjal') ||
    lower.includes('piyush') ||
    lower.includes('vraj') ||
    lower.includes('darshit')
  ) {
    return "**Leadership & Core Team at Trimity Consultants:**\n\n• **Mr. Ketul Lathia** — Founder & Principal MEPF Consultant (Civil Engineer, **IGBC Accredited Professional**, Member of Fire & Safety Association of India; career since 2006)\n• **Mrs. Binjal Lathia** — Admin, Operations, Accounts & Compliance\n• **Mr. Piyush Diwan** — Project Manager\n• **Mr. Vraj Patel** — Project Co-ordinator\n• **Mr. Darshit Darji** — Junior Engineer\n\nSupported by a **10+ member** engineering team delivering excellence since 2019. Visit [About Us](/about) for more."
  }

  // 5. Head Office, Address & Hours (includes full office hours too)
  if (
    lower.includes('head office') ||
    lower.includes('office') ||
    lower.includes('address') ||
    lower.includes('location') ||
    lower.includes('where') ||
    lower.includes('ahmedabad') ||
    lower.includes('navrangpura') ||
    lower.includes('ashram road') ||
    lower.includes('reserve bank') ||
    lower.includes('rbi') ||
    lower.includes('direction') ||
    lower.includes('map')
  ) {
    return "Trimity Consultants' **Head Office** is located at:\n\n📍 **1402-B, Yash Anant, Ashram Road, Opposite old Reserve Bank of India, Navrangpura, Ahmedabad, Gujarat 380009, India**\n\n⏰ **Hours:** Mon – Fri: 9:30 AM – 6:30 PM IST (Sat–Sun Closed)\n📞 **Phone:** +91 96624 74538 | +91 95121 73874\n✉️ **Email:** trimitybackoffice@gmail.com\n\n🗺️ [Get Directions & Contact Info](/contact)"
  }

  // 6. Standalone Working Hours
  if (
    lower.includes('hour') ||
    lower.includes('timing') ||
    lower.includes('open') ||
    lower.includes('close') ||
    lower.includes('saturday') ||
    lower.includes('sunday') ||
    lower.includes('weekend')
  ) {
    return "**Trimity Consultants Office Hours:**\n\n⏰ **Monday – Friday:** 9:30 AM – 6:30 PM IST\n🗓️ **Saturday & Sunday:** Closed\n\nFor urgent project inquiries, message us on [WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.) or email **trimitybackoffice@gmail.com**."
  }

  // 7. Vendor Registration & RFP
  if (
    lower.includes('vendor') ||
    lower.includes('supplier') ||
    lower.includes('brochure') ||
    lower.includes('empanel')
  ) {
    return "Suppliers and product manufacturers can register directly through our **Vendor Registration** portal.\n\nSimply submit your name, contact details, product profile, and brochure on our [Vendor & RFP Page](/vendor-rfp)."
  }

  if (
    lower.includes('cost') ||
    lower.includes('price') ||
    lower.includes('quote') ||
    lower.includes('rfp') ||
    lower.includes('fee') ||
    lower.includes('proposal') ||
    lower.includes('estimate') ||
    lower.includes('hire')
  ) {
    return "MEPF consultancy fees are customized based on built-up area, project type, and required disciplines.\n\n**Next Steps:**\n• Submit drawings & brief via [Request for Proposal (RFP)](/vendor-rfp)\n• Call **+91 96624 74538** / **+91 95121 73874**\n• Message us directly on [WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20request%20an%20MEPF%20proposal.)"
  }

  // 8. Individual & Combined MEPF Services (supports multi-discipline questions cleanly)
  const disciplines: string[] = []

  if (
    lower.includes('hvac') ||
    lower.includes('mechanical') ||
    lower.includes('air conditioning') ||
    lower.includes('chiller') ||
    lower.includes('vrv') ||
    lower.includes('vrf') ||
    lower.includes('ventilation') ||
    lower.includes('pressurization')
  ) {
    disciplines.push(
      "**Mechanical (HVAC) Design:**\n• Custom HVAC system design & consulting\n• Centralized chilled water plants & VRV/VRF systems\n• Ventilation design for all building areas\n• Basement & stairwell pressurization"
    )
  }

  if (
    lower.includes('electrical') ||
    /\bpower\b/.test(lower) ||
    lower.includes('lighting') ||
    lower.includes('solar') ||
    lower.includes('transformer') ||
    /\bdg\b/.test(lower) ||
    lower.includes('cctv') ||
    /\belv\b/.test(lower) ||
    /\bbms\b/.test(lower)
  ) {
    disciplines.push(
      "**Electrical & Low Voltage (ELV) Services:**\n• Electrical load calculation & HT/LT distribution\n• Transformer & DG set backup planning\n• Interior, architectural & emergency lighting\n• Fire alarms, CCTV & security integration"
    )
  }

  if (
    lower.includes('plumbing') ||
    lower.includes('water') ||
    lower.includes('drainage') ||
    lower.includes('sewage') ||
    /\bstp\b/.test(lower) ||
    /\bphe\b/.test(lower)
  ) {
    disciplines.push(
      "**Plumbing & PHE Systems:**\n• Water supply & pressurized distribution networks\n• Sewage collection & disposal systems\n• Sewage Treatment Plant (STP) & recycling design\n• Rainwater harvesting solutions\n📖 See Ketul Lathia's [Plumbing in Bungalow Projects Guide](/blogs/plumbing-in-bungalow-projects)"
    )
  }

  if (
    /\bfire\b/.test(lower) ||
    lower.includes('safety') ||
    lower.includes('sprinkler') ||
    lower.includes('hydrant') ||
    /\bnbc\b/.test(lower) ||
    /\bnfpa\b/.test(lower)
  ) {
    disciplines.push(
      "**Fire Fighting & Life Safety Engineering:**\n• Complete fire safety consulting & NBC compliance\n• Automatic sprinkler & internal/external hydrant networks\n• Fire detection & alarm system integration\n• Smoke management & stairwell pressurization"
    )
  }

  if (/\bbim\b/.test(lower) || /\b3d\b/.test(lower) || lower.includes('revit') || lower.includes('clash') || /\bboq\b/.test(lower)) {
    disciplines.push(
      "**BIM 3D Coordination (Revit MEP):**\n• Inter-disciplinary clash detection across HVAC, Plumbing, Electrical & Structure\n• Explore interactive 3D renders on our [Projects Page](/projects)"
    )
  }

  if (disciplines.length > 0) {
    return `${disciplines.join('\n\n')}\n\n🔗 [Explore All Services](/services)`
  }

  if (lower.includes('service') || lower.includes('mepf') || lower.includes('mep') || lower.includes('what do you do')) {
    return "Trimity Consultants provides complete **MEPF Engineering & Consultancy**:\n\n• **Mechanical (HVAC)** — Chilled water, VRV/VRF, ventilation & pressurization\n• **Electrical & ELV** — Load calc, transformers, DG sets, lighting, CCTV & fire alarms\n• **Plumbing (PHE)** — Water supply, sewage, STP & rainwater harvesting\n• **Fire Fighting** — NBC compliance, sprinklers, hydrants & fire detection\n• **BIM & 3D Coordination** — Clash-free execution drawings\n\n🔗 [Explore Services](/services)"
  }

  // 9. Projects, Sectors & Cities
  if (
    lower.includes('experience') ||
    lower.includes('project') ||
    lower.includes('portfolio') ||
    lower.includes('years') ||
    lower.includes('africa') ||
    lower.includes('india') ||
    lower.includes('city') ||
    lower.includes('cities') ||
    lower.includes('surat') ||
    lower.includes('vadodara') ||
    lower.includes('mumbai') ||
    lower.includes('pune') ||
    lower.includes('bengaluru') ||
    lower.includes('sanand') ||
    lower.includes('hospital') ||
    lower.includes('hotel') ||
    lower.includes('commercial') ||
    lower.includes('industrial')
  ) {
    return "With **18+ years** of engineering leadership, Trimity has delivered **700+ landmark projects** (**650+ in India** across Ahmedabad, Surat, Vadodara, Mumbai, Pune, Sanand & Bengaluru; **15+ in Africa**).\n\n**Key Sectors:** Luxury Bungalows, Mixed-Use Developments, Hotels & Hospitals, Industrial Facilities, Residential & Commercial Towers.\n\n🔗 [Explore Portfolio & 3D Gallery](/projects)"
  }

  // 10. Direct Contact & WhatsApp
  if (
    lower.includes('contact') ||
    lower.includes('phone') ||
    lower.includes('email') ||
    lower.includes('mail') ||
    lower.includes('reach') ||
    lower.includes('call') ||
    lower.includes('whatsapp') ||
    lower.includes('talk')
  ) {
    return "Connect directly with **Trimity Consultants**:\n\n📞 **Phone:** +91 96624 74538 | +91 95121 73874\n💬 **WhatsApp:** [Chat on WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.)\n✉️ **Email:** trimitybackoffice@gmail.com\n📍 **Office:** 1402-B, Yash Anant, Ashram Road, Opp. old RBI, Navrangpura, Ahmedabad 380009\n\n🔗 [Visit Contact Page](/contact)"
  }

  // Default informative response
  return "I'm **Trimity Assistant** for **Trimity Consultants** — MEPF Engineering Consultants (HVAC, Electrical, Plumbing & Fire Fighting) based in Ahmedabad with **18+ years experience** and **700+ projects** across India & Africa.\n\nAsk me about our **services**, **founder Ketul Lathia**, **bungalow plumbing guide**, **projects**, or **office contact**—or reach us directly on [WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.)!"
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const message: unknown = body?.message
    const history: ChatHistoryItem[] = Array.isArray(body?.history) ? body.history : []

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message parameter is required' }, { status: 400 })
    }

    const trimmed = message.trim()
    if (!trimmed) {
      return NextResponse.json({ error: 'Message cannot be empty' }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (apiKey) {
      try {
        // Format recent conversation history (up to last 8 turns) for multi-turn context
        const recentHistory = history
          .filter(
            (item): item is ChatHistoryItem =>
              item &&
              (item.role === 'user' || item.role === 'ai') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
          .slice(-8)

        const contents = [
          ...recentHistory.map(item => ({
            role: item.role === 'ai' ? 'model' : 'user',
            parts: [{ text: item.text }],
          })),
          {
            role: 'user',
            parts: [{ text: trimmed }],
          },
        ]

        const response = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-goog-api-key': apiKey,
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: TRIMITY_SYSTEM_PROMPT }],
              },
              contents,
              generationConfig: {
                temperature: 0.35,
                maxOutputTokens: 2048,
              },
            }),
          }
        )

        if (response.ok) {
          const data = await response.json()
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
          if (text && typeof text === 'string') {
            return NextResponse.json({ reply: text.trim() })
          }
        } else {
          const errBody = await response.text()
          console.warn('Gemini API return status:', response.status, errBody)
        }
      } catch (err) {
        console.warn('Gemini API call exception, falling back to local semantic router:', err)
      }
    }

    const reply = getFallbackReply(trimmed)
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API Error:', error)
    return NextResponse.json({ error: 'Failed to process chat request' }, { status: 500 })
  }
}
