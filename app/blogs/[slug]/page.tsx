import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, User, Share2, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { BLOGS, BlogPost } from '@/data/blogs'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOGS.map(blog => ({
    slug: blog.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const blog = BLOGS.find(b => b.slug === slug)

  if (!blog) {
    return {
      title: 'Article Not Found | Trimity Consultants',
    }
  }

  const url = `https://www.trimity.co.in/blogs/${blog.slug}`

  return {
    title: `${blog.title} | Trimity Consultants`,
    description: blog.metaDescription,
    keywords: blog.keywords,
    authors: [{ name: blog.author.name }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${blog.title} | Trimity Consultants`,
      description: blog.metaDescription,
      url,
      siteName: 'Trimity Consultants',
      images: [
        {
          url: `https://www.trimity.co.in${blog.coverImage}`,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      type: 'article',
      publishedTime: blog.publishedAt,
      authors: [blog.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.metaDescription,
      images: [`https://www.trimity.co.in${blog.coverImage}`],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const blog = BLOGS.find(b => b.slug === slug)

  if (!blog) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.metaDescription,
    image: `https://www.trimity.co.in${blog.coverImage}`,
    datePublished: blog.publishedAt,
    dateModified: blog.publishedAt,
    author: {
      '@type': 'Person',
      name: blog.author.name,
      jobTitle: blog.author.role,
      worksFor: {
        '@type': 'Organization',
        name: 'Trimity Consultants',
        url: 'https://www.trimity.co.in',
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Trimity Consultants',
      url: 'https://www.trimity.co.in',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.trimity.co.in/logo-thumb.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.trimity.co.in/blogs/${blog.slug}`,
    },
    keywords: blog.keywords.join(', '),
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
        <header className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-b from-sky-900 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.15),transparent_50%)] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Back to blogs */}
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sky-300 hover:text-white text-xs sm:text-sm font-medium mb-6 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to all insights</span>
            </Link>

            {/* Category badge */}
            <div className="inline-block px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-semibold tracking-wide uppercase mb-4">
              {blog.category}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-white mb-6">
              {blog.title}
            </h1>

            {/* Author and metadata */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-sky-400/40 bg-slate-800">
                  <Image
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-white">{blog.author.name}</p>
                  <p className="text-sky-300 text-[11px] sm:text-xs">{blog.author.firm}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-slate-400">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>{blog.publishedAt}</span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-400">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>{blog.readingTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 pb-20 relative z-20">
          {/* Main Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-10 md:p-12">
            {/* Featured Image */}
            <div className="relative w-full h-56 sm:h-80 md:h-96 rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 shadow-md">
              <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4 sm:p-6">
                <p className="text-white text-xs sm:text-sm font-medium drop-shadow">
                  Luxury Bungalow Architecture & Hidden Plumbing Systems • Trimity Engineering
                </p>
              </div>
            </div>

            {/* Intro Lead Paragraph */}
            <div className="p-5 sm:p-7 rounded-2xl bg-sky-50/70 border-l-4 border-sky-600 mb-8 sm:mb-10">
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
                {blog.intro}
              </p>
            </div>

            {/* Points List */}
            <div className="space-y-8 sm:space-y-10">
              {blog.points.map(pt => (
                <section key={pt.number} className="scroll-mt-24">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-sky-600 to-blue-700 text-white font-bold text-sm sm:text-base flex items-center justify-center shadow-md mt-0.5">
                      {pt.number}
                    </span>
                    <div className="flex-1">
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-2.5">
                        {pt.title}
                      </h2>
                      <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                        {pt.description}
                      </p>

                      {pt.bullets && pt.bullets.length > 0 && (
                        <ul className="mt-3 space-y-2 pl-1">
                          {pt.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base">
                              <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            {/* Advice Section */}
            <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 shadow-sm">
              <div className="flex items-center gap-2.5 text-amber-900 font-bold text-base sm:text-lg mb-2">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                <h3>Advice for Anyone Building a Bungalow</h3>
              </div>
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                {blog.advice}
              </p>
            </div>

            {/* Author Box */}
            <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-slate-50/80 p-6 rounded-2xl">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shadow border-2 border-white flex-shrink-0">
                <Image
                  src={blog.author.avatar}
                  alt={blog.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">
                      {blog.author.name}
                    </h4>
                    <p className="text-sky-700 text-xs sm:text-sm font-medium">
                      {blog.conclusion}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/919662474538?text=Hello%20Ketul%20bhai,%20I%20read%20your%20article%20on%20Plumbing%20in%20Bungalow%20Projects%20and%20would%20like%20to%20consult%20for%20our%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-all cursor-pointer"
                  >
                    <WhatsAppIcon variant="glyph" className="w-4 h-4" />
                    <span>Discuss on WhatsApp</span>
                  </a>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  Ketul Lathia has over 18+ years of engineering leadership across 700+ landmark projects in India and Africa. As founder of Trimity Consultants, he heads MEPF and Plumbing design with a focus on simplicity, longevity, and flawless site execution.
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
              {blog.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-700 text-xs font-medium rounded-lg transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Project Consultation CTA */}
          <div className="mt-10 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 rounded-2xl sm:rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl border border-sky-500/20">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
              Planning an MEPF System for Your Project?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-6">
              Connect with Trimity Consultants in Ahmedabad for comprehensive Plumbing, HVAC, Electrical, and Fire Fighting engineering design.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/vendor-rfp"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm shadow-lg shadow-sky-500/30 transition-all cursor-pointer"
              >
                <span>Request a Proposal (RFP)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <WhatsAppIcon variant="glyph" className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </article>

        <Footer />
      </main>
    </>
  )
}
