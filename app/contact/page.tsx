'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '@/components/SocialIcons'

function ContactWorkspace() {
  const searchParams = useSearchParams()
  const servicesParam = searchParams.get('services') ?? ''
  const propertyParam = searchParams.get('property') ?? ''
  const detailsParam = searchParams.get('details') ?? ''

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')
  const [sendingEmail, setSendingEmail] = useState(false)
  const [feedback, setFeedback] = useState<{
    kind: 'email' | 'whatsapp' | 'error'
    text: string
  } | null>(null)

  useEffect(() => {
    if (detailsParam) {
      setMessage(
        `Hello Trimity Consultants,\n\nI would like to discuss the following selected MEP engineering scope:\n\n${detailsParam}`
      )
    } else if (servicesParam || propertyParam) {
      setMessage(
        `Hello Trimity Consultants,\n\nI would like to discuss:\nServices: ${servicesParam || 'MEPF Consultation'}\nProperty Category: ${propertyParam || 'Project'}`
      )
    }
  }, [detailsParam, servicesParam, propertyParam])

  const buildCompleteInquiryText = () => {
    const lines = ['Hello Trimity Consultants,']
    if (name.trim()) lines.push(`Name: ${name.trim()}`)
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`)
    if (email.trim()) lines.push(`Email: ${email.trim()}`)
    if (city.trim()) lines.push(`Location: ${city.trim()}`)
    if (servicesParam) lines.push(`Selected Services: ${servicesParam}`)
    if (propertyParam) lines.push(`Property Category: ${propertyParam}`)
    lines.push('')
    lines.push(message.trim() || 'I would like to discuss an upcoming MEPF project.')
    return lines.join('\n')
  }

  const [fieldErrors, setFieldErrors] = useState<{ name?: boolean; phone?: boolean }>({})

  const validateRequiredFields = () => {
    const missingName = name.trim().length < 2
    const phoneDigits = phone.replace(/\D/g, '')
    const missingPhone = phoneDigits.length < 7

    if (missingName || missingPhone) {
      setFieldErrors({ name: missingName, phone: missingPhone })
      const missingList = [
        missingName ? 'Your Name' : null,
        missingPhone ? 'a valid Phone / WhatsApp Number (at least 7 digits)' : null,
      ]
        .filter(Boolean)
        .join(' and ')
      setFeedback({
        kind: 'error',
        text: `Please enter ${missingList} before sending your inquiry.`,
      })
      return false
    }

    setFieldErrors({})
    return true
  }

  const handleWhatsAppSend = () => {
    if (!validateRequiredFields()) return
    const text = buildCompleteInquiryText()
    const waUrl = `https://wa.me/919662474538?text=${encodeURIComponent(text)}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setFeedback({
      kind: 'whatsapp',
      text: 'WhatsApp message sent/opened successfully with your selected scope details! Complete sending inside WhatsApp if prompted.',
    })
  }

  const handleEmailSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateRequiredFields()) return
    setSendingEmail(true)
    setFeedback(null)

    const text = buildCompleteInquiryText()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          services: servicesParam,
          property: propertyParam,
          message: text,
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok && data?.success) {
        setFeedback({
          kind: 'email',
          text: 'Email sent successfully! Our team at Trimity Consultants has received your project details and selected scope.',
        })
      } else if (res.status === 503 && data?.configured === false) {
        const subject = encodeURIComponent(
          servicesParam
            ? `Project Inquiry: ${servicesParam}${propertyParam ? ` (${propertyParam})` : ''}`
            : 'MEPF Project Inquiry — Trimity Consultants'
        )
        const mailtoUrl = `mailto:trimitybackoffice@gmail.com?subject=${subject}&body=${encodeURIComponent(text)}`
        window.location.href = mailtoUrl
        setFeedback({
          kind: 'email',
          text: 'Email composed successfully! Your email app has been opened with all your selected details addressed to trimitybackoffice@gmail.com.',
        })
      } else {
        setFeedback({
          kind: 'error',
          text: data?.error || 'Could not send email right now. Please try WhatsApp or direct email.',
        })
      }
    } catch {
      setFeedback({
        kind: 'error',
        text: 'Network error while sending email. Please use WhatsApp or trimitybackoffice@gmail.com.',
      })
    } finally {
      setSendingEmail(false)
    }
  }

  const waQuickHref = `https://wa.me/919662474538?text=${encodeURIComponent(buildCompleteInquiryText())}`
  const emailQuickHref = `mailto:trimitybackoffice@gmail.com?subject=${encodeURIComponent(
    servicesParam
      ? `Project Inquiry: ${servicesParam}${propertyParam ? ` (${propertyParam})` : ''}`
      : 'MEPF Project Inquiry — Trimity Consultants'
  )}&body=${encodeURIComponent(buildCompleteInquiryText())}`

  return (
    <section
      id="project-inquiry"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Direct Inquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#D4DFEC] shadow-sm p-6 sm:p-8">
          <div className="pb-5 mb-6 border-b border-[#E2ECF5]">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#05699F]">
              Project Brief &amp; Dispatch
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1B33] mt-1">
              Discuss Your MEPF Requirements
            </h2>
            <p className="text-sm text-[#42536B] mt-1">
              Fill in your project details below and send directly by Email or WhatsApp.
            </p>
          </div>

          {(servicesParam || propertyParam) && (
            <div className="mb-6 rounded-xl border border-[#05699F]/30 bg-[#EEF6FC] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#05699F]">
                  Selected Service Scope:
                </span>
                {servicesParam && (
                  <span className="px-3 py-1 rounded-full bg-[#0D1B33] text-white text-xs font-semibold">
                    {servicesParam}
                  </span>
                )}
                {propertyParam && (
                  <span className="px-3 py-1 rounded-full bg-[#05699F] text-white text-xs font-semibold">
                    {propertyParam}
                  </span>
                )}
              </div>
              {detailsParam && (
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#0F1C30] bg-white rounded-lg p-3 border border-[#D4DFEC] mt-2">
                  {detailsParam}
                </pre>
              )}
            </div>
          )}

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-6 rounded-xl p-4 flex items-start gap-3 border ${
                feedback.kind === 'error'
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              {feedback.kind === 'error' ? (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
              ) : (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
              )}
              <p className="text-sm font-medium leading-relaxed">{feedback.text}</p>
            </div>
          )}

          <form noValidate onSubmit={handleEmailSend} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#42536B] mb-1.5"
                >
                  Your Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={fieldErrors.name ? 'true' : undefined}
                  value={name}
                  onChange={e => {
                    setName(e.target.value)
                    if (fieldErrors.name) setFieldErrors(prev => ({ ...prev, name: false }))
                  }}
                  placeholder="Enter your name"
                  className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0D1B33] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.name
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                      : 'border-[#CBD8E8] focus:border-[#05699F] focus:ring-[#05699F]/20'
                  }`}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#42536B] mb-1.5"
                >
                  Phone / WhatsApp Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={fieldErrors.phone ? 'true' : undefined}
                  value={phone}
                  onChange={e => {
                    setPhone(e.target.value)
                    if (fieldErrors.phone) setFieldErrors(prev => ({ ...prev, phone: false }))
                  }}
                  placeholder="+91 98..."
                  className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0D1B33] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.phone
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                      : 'border-[#CBD8E8] focus:border-[#05699F] focus:ring-[#05699F]/20'
                  }`}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#42536B] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[#CBD8E8] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0D1B33] focus:bg-white focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#42536B] mb-1.5"
                >
                  Project Location
                </label>
                <input
                  id="contact-city"
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="e.g. Ahmedabad, Surat, Nairobi"
                  className="w-full rounded-xl border border-[#CBD8E8] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0D1B33] focus:bg-white focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[#42536B] mb-1.5"
              >
                Selected Scope &amp; Project Details
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Tell us about your project, building type, or MEPF services required..."
                className="w-full rounded-xl border border-[#CBD8E8] bg-[#F7F9FC] px-4 py-3 text-sm text-[#0D1B33] focus:bg-white focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={sendingEmail}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 bg-[#0D1B33] text-white text-sm font-semibold hover:bg-[#05699F] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>{sendingEmail ? 'Sending Email...' : 'Send to Email'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <WhatsAppIcon variant="badge" className="w-5 h-5" />
                <span>Contact Us via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column (5 cols): Direct Contact Directory + Office Map */}
        <div className="lg:col-span-5 space-y-6">
          {/* Contact Directory Card */}
          <div className="bg-white rounded-2xl border border-[#D4DFEC] shadow-sm p-6 sm:p-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#05699F]">
                Direct Channels
              </span>
              <h2 className="text-xl font-bold text-[#0D1B33] mt-1">
                Reach Trimity Consultants
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E2ECF5]">
                <div className="w-10 h-10 rounded-xl bg-[#EEF6FC] text-[#05699F] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#42536B]">
                    Phone
                  </span>
                  <div className="mt-0.5 font-semibold text-[#0D1B33] space-x-2">
                    <a href="tel:+919662474538" className="hover:text-[#05699F] transition-colors">
                      +91 96624 74538
                    </a>
                    <span className="text-[#CBD8E8]">|</span>
                    <a href="tel:+919512173874" className="hover:text-[#05699F] transition-colors">
                      +91 95121 73874
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E2ECF5]">
                <div className="w-10 h-10 rounded-xl bg-[#EEF6FC] text-[#05699F] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#42536B]">
                    Email
                  </span>
                  <a
                    href={emailQuickHref}
                    onClick={() =>
                      setFeedback({
                        kind: 'email',
                        text: 'Email app opened with your inquiry details addressed to trimitybackoffice@gmail.com!',
                      })
                    }
                    className="mt-0.5 inline-block font-semibold text-[#05699F] hover:text-[#0D1B33] transition-colors"
                  >
                    trimitybackoffice@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E2ECF5]">
                <div className="w-10 h-10 rounded-xl bg-[#EEF6FC] text-[#05699F] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#42536B]">
                    Working Hours
                  </span>
                  <p className="mt-0.5 font-medium text-[#0D1B33]">
                    Mon – Fri: 9:30 AM – 6:30 PM
                  </p>
                  <p className="text-xs text-[#42536B]">Sat – Sun: Closed</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#42536B]">
                  Connect Online
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={waQuickHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    onClick={() =>
                      setFeedback({
                        kind: 'whatsapp',
                        text: 'WhatsApp message sent/opened successfully with your selected scope details!',
                      })
                    }
                    className="hover:scale-110 transition-transform"
                  >
                    <WhatsAppIcon variant="badge" className="w-8 h-8" />
                  </a>
                  <a
                    href="https://www.facebook.com/share/14aiejY2HNK/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="hover:scale-110 transition-transform"
                  >
                    <FacebookIcon className="w-8 h-8" />
                  </a>
                  <a
                    href="https://www.instagram.com/trimity_consultants?utm_source=qr&igsh=MW53MWw4bjMwdjBkdw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:scale-110 transition-transform"
                  >
                    <InstagramIcon className="w-8 h-8" />
                  </a>
                  <a
                    href="#"
                    onClick={e => e.preventDefault()}
                    aria-label="LinkedIn"
                    className="hover:scale-110 transition-transform cursor-pointer"
                  >
                    <LinkedInIcon className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Head Office + Embedded Google Map Card */}
          <div className="bg-white rounded-2xl border border-[#D4DFEC] shadow-sm overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#0D1B33] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#05699F]">
                    Head Office
                  </span>
                  <h3 className="text-lg font-bold text-[#0D1B33]">Ahmedabad, Gujarat</h3>
                </div>
              </div>
              <p className="text-sm text-[#42536B] leading-relaxed">
                1402-B, Yash Anant, Ashram Road, Opposite old Reserve Bank of India, Navrangpura,
                Ahmedabad – 380009
              </p>
              <a
                href="https://maps.google.com/?q=Trimity+consultants+Ahmedabad"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#05699F] hover:text-[#0D1B33] transition-colors"
              >
                <span>Open in Google Maps →</span>
              </a>
            </div>

            <div className="h-56 w-full border-t border-[#D4DFEC]">
              <iframe
                title="Trimity Consultants Ahmedabad Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7364348934548!2d72.56746927477057!3d23.03344761592329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e850012f70905%3A0x7f2d3941fce84972!2sTrimity%20consultants!5e0!3m2!1sen!2sin!4v1772123993824!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navigation />

      {/* Architectural Light Blueprint Hero */}
      <header className="pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#D4DFEC] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF6FC] border border-[#05699F]/25 text-xs font-bold uppercase tracking-[0.16em] text-[#05699F] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#05699F]" aria-hidden="true" />
              MEPF Engineering Desk • Ahmedabad
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0D1B33]">
              Get In Touch
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#42536B] leading-relaxed max-w-xl">
              Share your building scope or consult directly with Trimity Consultants for Plumbing, HVAC, Electrical, and Fire Fighting design.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F7F9FC] border border-[#D4DFEC] rounded-2xl p-5 sm:p-6 shadow-xs">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white border border-[#E2ECF5] rounded-xl p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#05699F]">
                  Consultation Hours
                </span>
                <span className="block font-semibold text-[#0D1B33] mt-1">Mon – Fri</span>
                <span className="block text-xs text-[#42536B]">9:30 AM – 6:30 PM IST</span>
              </div>
              <div className="bg-white border border-[#E2ECF5] rounded-xl p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#05699F]">
                  Project Coverage
                </span>
                <span className="block font-semibold text-[#0D1B33] mt-1">India &amp; Africa</span>
                <span className="block text-xs text-[#42536B]">700+ Delivered Projects</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1">
        <Suspense fallback={null}>
          <ContactWorkspace />
        </Suspense>
      </div>

      <Footer />
    </main>
  )
}
