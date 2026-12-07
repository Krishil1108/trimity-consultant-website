import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { BookOpen, Calendar, Clock, ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Flame, Cpu, Wind } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { BLOGS } from '@/data/blogs'

export const metadata: Metadata = {
  title: 'Engineering Blogs & MEPF Insights | Trimity Consultants Ahmedabad',
  description: 'Technical insights, plumbing principles, HVAC guidelines, and MEPF engineering practices from Ketul Lathia and Trimity Consultants in Ahmedabad, Gujarat.',
  keywords: [
    'Trimity Consultants',
    'Trimity',
    'Trimity MEPF',
    'Ketul Lathia',
    'MEPF Engineering Blog',
    'Plumbing in Bungalow Projects',
    'Plumbing Consultant Ahmedabad',
    'HVAC design Gujarat',
    'MEP Consultants India'
  ],
  alternates: {
    canonical: 'https://www.trimity.co.in/blogs',
  },
  openGraph: {
    title: 'Engineering Blogs & MEPF Insights | Trimity Consultants',
    description: 'Expert MEPF engineering articles, practical plumbing tips for bungalows, and building system guides by Trimity Consultants.',
    url: 'https://www.trimity.co.in/blogs',
    siteName: 'Trimity Consultants',
    images: [
      {
        url: 'https://www.trimity.co.in/projects/bungalows.jpg',
        width: 1200,
        height: 630,
        alt: 'Trimity Consultants MEPF Insights',
      },
    ],
  },
}

export default function BlogsPage() {
  const featured = BLOGS[0]

  const upcomingArticles = [
    {
      category: 'HVAC & Thermal Design',
      icon: Wind,
      title: 'Optimizing Chilled Water Plants for High-Humidity Climates',
      description: 'How precision psychrometric design and variable primary pumping reduce operational kW/TR in Indian commercial projects.',
      status: 'Coming Soon',
      date: 'December 2026',
    },
    {
      category: 'Electrical & Power Systems',
      icon: Cpu,
      title: 'HT/LT Substation & Load Planning for Commercial Complexes',
      description: 'Best practices for transformer sizing, DG synchronization, and energy-efficient LV distribution across multi-tenant developments.',
      status: 'In Review',
      date: 'December 2026',
    },
    {
      category: 'Fire Fighting & Safety',
      icon: Flame,
      title: 'NBC 2016 Part 4 Compliance in High-Rise Residential Towers',
      description: 'Compartmentation, pressurized stairwells, and automated sprinkler zoning for modern Indian skyscrapers.',
      status: 'Drafted',
      date: 'January 2027',
    },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Trimity Consultants Engineering Insights & Blogs',
    description: 'Articles, practical advice and engineering insights on Plumbing, HVAC, Electrical, and Fire Fighting design by Trimity Consultants.',
    url: 'https://www.trimity.co.in/blogs',
    publisher: {
      '@type': 'Organization',
      name: 'Trimity Consultants',
      url: 'https://www.trimity.co.in',
      logo: 'https://www.trimity.co.in/logo-thumb.png',
    },
    hasPart: BLOGS.map(b => ({
      '@type': 'BlogPosting',
      headline: b.title,
      url: `https://www.trimity.co.in/blogs/${b.slug}`,
      datePublished: b.publishedAt,
      author: {
        '@type': 'Person',
        name: b.author.name,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-slate-50 text-slate-900">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 bg-gradient-to-b from-sky-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_60%)] pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trimity Consultants • Knowledge Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
              Engineering Insights & Best Practices
            </h1>
            <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Real-world MEPF engineering principles, practical design insights, and construction advice derived from 18+ years of field experience across India & Africa.
            </p>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 pb-20 relative z-20 space-y-12">
          {/* Featured Article Card */}
          {featured && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Image Section */}
                <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full bg-slate-900 overflow-hidden">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-sky-600/90 text-white text-xs font-bold tracking-wide uppercase shadow">
                      Featured Article
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5">
                    <p className="text-white text-xs font-medium">
                      Bungalow & Villa Plumbing Engineering • Trimity
                    </p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md">
                        {featured.category}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-sky-600" />
                        {featured.publishedAt}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-sky-600" />
                        {featured.readingTime}
                      </span>
                    </div>

                    <Link href={`/blogs/${featured.slug}`} className="block group/title">
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 group-hover/title:text-sky-600 transition-colors mb-3 leading-snug">
                        {featured.title}
                      </h2>
                    </Link>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                      {featured.intro.slice(0, 240)}...
                    </p>

                    {/* Highlights bullet checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Keep the system simple</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>No valve to operate daily</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Water source drives design</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Rainwater harvesting strategy</span>
                      </div>
                    </div>
                  </div>

                  {/* Author Bar & CTA */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-200 border border-slate-300">
                        <Image
                          src={featured.author.avatar}
                          alt={featured.author.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs sm:text-sm">{featured.author.name}</p>
                        <p className="text-slate-500 text-[11px]">{featured.author.role}</p>
                      </div>
                    </div>

                    <Link
                      href={`/blogs/${featured.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-sky-600/20 transition-all cursor-pointer group/btn"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Upcoming Editorial pipeline */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Upcoming Engineering Papers
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Research and field notes currently in review by our senior engineering desk.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingArticles.map((art, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                        <art.icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        {art.status}
                      </span>
                    </div>

                    <p className="text-sky-700 text-xs font-semibold mb-2">{art.category}</p>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                      {art.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
                    <span>Expected: {art.date}</span>
                    <span className="text-sky-600 font-medium">Trimity MEPF</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About Trimity Knowledge Hub */}
          <div className="bg-gradient-to-r from-slate-900 to-sky-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                Have a Technical MEPF Question for Your Project?
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
                Our principal engineers consult on architectural coordination, water balancing, chiller plants, and fire safety across India and East Africa.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow"
              >
                Contact Engineers
              </Link>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </>
  )
}
