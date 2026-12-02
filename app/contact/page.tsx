'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Globe, Send } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ParticleField from '@/components/ParticleField'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '@/components/SocialIcons'
import { useState } from 'react'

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

      {/* Additional Info Section */}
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
                href="mailto:trimitybackoffice@gmail.com"
                className="text-primary-600 font-semibold text-lg hover:text-primary-700 transition-colors"
              >
                trimitybackoffice@gmail.com
              </a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <a
                href="https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project."
                target="_blank"
                rel="noopener noreferrer"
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
                href="https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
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

      <Footer />
    </main>
  )
}
