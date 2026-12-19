'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Globe, Send } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ParticleField from '@/components/ParticleField'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '@/components/SocialIcons'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'

function ContactScopeAndConnect({
  contactInfoHovered,
}: {
  contactInfoHovered?: boolean
}) {
  void contactInfoHovered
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

  const handleWhatsAppSend = () => {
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
    <>
      {/* Selected Scope & Direct Inquiry Section */}
      <section id="project-inquiry" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#f7f9fc]">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg border border-[#d4dfec] p-6 sm:p-10">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#05699F]">
              Project Brief &amp; Direct Dispatch
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1B33] mt-1">
              Send Your Requirements Directly
            </h2>
          </div>

          {(servicesParam || propertyParam) && (
            <div className="mb-6 rounded-2xl border border-[#05699F]/30 bg-[#eef6fc] p-4 sm:p-5">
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
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#0f1c30] bg-white/80 rounded-xl p-3 border border-[#d4dfec] mt-2">
                  {detailsParam}
                </pre>
              )}
            </div>
          )}

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-6 rounded-2xl p-4 flex items-start gap-3 border ${
                feedback.kind === 'error'
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              <CheckCircle2
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  feedback.kind === 'error' ? 'text-red-600' : 'text-emerald-600'
                }`}
              />
              <p className="text-sm font-medium leading-relaxed">{feedback.text}</p>
            </div>
          )}

          <form onSubmit={handleEmailSend} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
              <div>
                <label htmlFor="contact-city" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Project Location
                </label>
                <input
                  id="contact-city"
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="e.g. Ahmedabad, Surat, Nairobi"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Selected Scope &amp; Project Details
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Tell us about your project, building type, or MEPF services required..."
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 focus:border-[#05699F] focus:outline-none focus:ring-2 focus:ring-[#05699F]/20"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={sendingEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 bg-[#0D1B33] text-white text-sm font-semibold hover:bg-[#05699F] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>{sendingEmail ? 'Sending Email...' : 'Send to Email'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <WhatsAppIcon variant="badge" className="w-5 h-5" />
                <span>Contact Us via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Connect With Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-primary-50 via-white to-primary-50 rounded-3xl p-12 text-center shadow-lg border border-primary-100"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <Globe className="w-8 h-8 text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Connect With Us
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Whether you're starting a new project or need expert consultation,
              we're here to help transform your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
              <a
                href={emailQuickHref}
                onClick={() =>
                  setFeedback({
                    kind: 'email',
                    text: 'Email app opened with your inquiry details addressed to trimitybackoffice@gmail.com!',
                  })
                }
                className="text-primary-600 font-semibold text-lg hover:text-primary-700 transition-colors"
              >
                trimitybackoffice@gmail.com
              </a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <a
                href={waQuickHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setFeedback({
                    kind: 'whatsapp',
                    text: 'WhatsApp message sent/opened successfully with your selected scope details!',
                  })
                }
                className="inline-flex items-center gap-2.5 text-emerald-700 font-semibold text-lg hover:text-emerald-600 transition-colors group"
              >
                <WhatsAppIcon variant="badge" className="w-7 h-7 group-hover:scale-110 transition-transform" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-gray-600 mt-4">
              www.trimity.co.in
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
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
                <WhatsAppIcon variant="badge" className="w-9 h-9" />
              </a>
              <a
                href="https://www.facebook.com/share/14aiejY2HNK/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:scale-110 transition-transform"
              >
                <FacebookIcon className="w-9 h-9" />
              </a>
              <a
                href="https://www.instagram.com/trimity_consultants?utm_source=qr&igsh=MW53MWw4bjMwdjBkdw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:scale-110 transition-transform"
              >
                <InstagramIcon className="w-9 h-9" />
              </a>
              <a
                href="#"
                onClick={e => e.preventDefault()}
                aria-label="LinkedIn"
                className="hover:scale-110 transition-transform cursor-pointer"
              >
                <LinkedInIcon className="w-9 h-9" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default function Contact() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const contactInfo = [
    {
      icon: <Phone className="w-12 h-12" />,
      title: "Call Us",
      content: "+91 96624 74538 | +91 95121 73874",
      color: "from-green-500 to-emerald-500",
      gradient: "from-green-50 to-emerald-50"
    },
    {
      icon: <Mail className="w-12 h-12" />,
      title: "Email Us",
      content: "trimitybackoffice@gmail.com",
      color: "from-orange-500 to-red-500",
      gradient: "from-orange-50 to-red-50"
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Working Hours",
      content: "Mon-Fri: 9:30 AM - 6:30 PM\nSat-Sun: Closed",
      color: "from-purple-500 to-pink-500",
      gradient: "from-purple-50 to-pink-50"
    }
  ]

  const workingHours = [
    { day: "Monday - Friday", time: "9:30 AM - 6:30 PM" },
    { day: "Saturday - Sunday", time: "Closed" }
  ]

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <ParticleField />

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 md:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden relative">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block mb-4 sm:mb-6"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Send className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
              </div>
            </motion.div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 px-4">
              Get In Touch
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-primary-100 max-w-2xl mx-auto px-4">
              Let's discuss your project requirements and explore how we can help bring your vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 h-full min-h-[280px] flex flex-col">
                  <motion.div 
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mx-auto mb-6 relative`}
                    animate={{
                      scale: hoveredCard === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.icon}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-white/20"
                      animate={{
                        scale: hoveredCard === index ? [1, 1.2, 1] : 1,
                        opacity: hoveredCard === index ? [0.5, 0, 0.5] : 0
                      }}
                      transition={{ duration: 1, repeat: hoveredCard === index ? Infinity : 0 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                  <div className="flex-1 flex items-center justify-center">
                    {item.title === "Call Us" ? (
                      <div className="text-gray-600 text-center leading-relaxed">
                        <a href="tel:+919662474538" className="hover:text-primary-600 transition-colors">+91 96624 74538</a>
                        {" | "}
                        <a href="tel:+919512173874" className="hover:text-primary-600 transition-colors">+91 95121 73874</a>
                      </div>
                    ) : (
                      <p className="text-gray-600 text-center leading-relaxed whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid md:grid-cols-2">
              {/* Map Embed */}
              <div className="h-96 md:h-auto relative group">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7364348934548!2d72.56746927477057!3d23.03344761592329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e850012f70905%3A0x7f2d3941fce84972!2sTrimity%20consultants!5e0!3m2!1sen!2sin!4v1772123993824!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </motion.div>
              </div>

              {/* Office Info */}
              <div className="p-12 bg-gradient-to-br from-gray-50 to-white">
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Our Office</h2>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 rounded-full bg-primary-600" />
                      </div>
                      <div>
                        <p className="text-lg text-gray-700 font-medium">Trimity Consultants</p>
                        <p className="text-gray-600">1402-B, Yash Anant</p>
                        <p className="text-gray-600">Ashram Road</p>
                        <p className="text-gray-600">Opposite old Reserve bank of India</p>
                        <p className="text-gray-600">Navrangpura, Ahmedabad</p>
                        <p className="text-gray-600 font-semibold">Gujarat 380009</p>
                      </div>
                    </div>
                  </div>

                  <motion.a
                    href="https://maps.google.com/?q=Trimity+consultants+Ahmedabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-8 inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Get Directions</span>
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Direct Scope Inquiry & Connect Section */}
      <Suspense fallback={null}>
        <ContactScopeAndConnect />
      </Suspense>

      <Footer />
    </main>
  )
}
