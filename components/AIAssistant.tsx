'use client'

import { useState, useEffect, useRef, Fragment } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Sparkles, RotateCcw } from 'lucide-react'
import WhatsAppIcon from '@/components/WhatsAppIcon'

const WHATSAPP_URL =
  'https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20discuss%20an%20MEPF%20project.'

const KB: Record<string, string> = {
  '📍 Head Office & Hours':
    "Trimity Consultants' **Head Office** is located at:\n\n📍 **1402-B, Yash Anant, Ashram Road, Opposite old Reserve Bank of India, Navrangpura, Ahmedabad, Gujarat 380009, India**\n\n⏰ **Hours:** Mon – Fri, 9:30 AM – 6:30 PM IST (Sat–Sun Closed)\n📞 **Phone:** +91 96624 74538 | +91 95121 73874\n✉️ **Email:** trimitybackoffice@gmail.com\n\n🗺️ [Get Directions & Contact Info](/contact)",
  '⚡ MEPF Services':
    "Trimity provides end-to-end **MEPF** engineering & consulting:\n\n• **Mechanical (HVAC):** Chilled water plants, VRV/VRF, ventilation & stairwell pressurization\n• **Electrical & ELV:** Load calc, HT/LT substations, DG sets, lighting, CCTV & fire alarms\n• **Plumbing (PHE):** Water supply, drainage, STP recycling & rainwater harvesting\n• **Fire Fighting:** NBC compliant sprinklers, hydrants & fire detection\n• **BIM 3D Coordination:** Revit clash-free design\n\n🔗 [Explore All Services](/services)",
  '👨‍💼 Founder & Team':
    "**Leadership & Core Team at Trimity Consultants:**\n\n• **Mr. Ketul Lathia** — Founder & Principal MEPF Consultant (Civil Engineer, **IGBC-AP**, Member of Fire & Safety Association of India; career since 2006)\n• **Mrs. Binjal Lathia** — Admin, Operations, Accounts & Compliance\n• **Mr. Piyush Diwan** — Project Manager\n• **Mr. Vraj Patel** — Project Co-ordinator\n• **Mr. Darshit Darji** — Junior Engineer\n\n🔗 [Meet Our Team](/about)",
  '🏡 Bungalow Plumbing Guide':
    "Founder **Ketul Lathia** published our featured guide: **\"Plumbing in Bungalow Projects: What Is Worth Knowing Before You Build\"**.\n\nIt covers 8 practical engineering principles: simple design, zero daily valves, water-source-driven planning, early structural coordination, and smart rainwater harvesting.\n\n📖 [Read Full Article](/blogs/plumbing-in-bungalow-projects)",
  '📄 Request RFP Quote':
    "Consultancy fees are tailored to built-up area, building type, and MEPF scope.\n\n• Submit project drawings via [Vendor & RFP Page](/vendor-rfp)\n• Call **+91 96624 74538** / **+91 95121 73874**\n• Message us on [WhatsApp](https://wa.me/919662474538?text=Hello%20Trimity%20Consultants,%20I%20would%20like%20to%20request%20an%20MEPF%20proposal.)",
}

const QUICK_SUGGESTIONS = [
  '📍 Head Office & Hours',
  '⚡ MEPF Services',
  '👨‍💼 Founder & Team',
  '🏡 Bungalow Plumbing Guide',
  '📄 Request RFP Quote',
]

interface Message {
  role: 'user' | 'ai'
  text: string
  typed?: boolean
}

function renderInline(text: string, onNavigate?: () => void) {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g
  const parts = text.split(tokenRegex)

  return parts.map((part, i) => {
    if (!part) return null

    // Markdown link: [label](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      const [, label, href] = linkMatch
      const isExternal = href.startsWith('http://') || href.startsWith('https://')
      const isWhatsApp = href.includes('wa.me')

      if (isExternal) {
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 font-semibold underline decoration-1 underline-offset-2 transition-colors ${
              isWhatsApp
                ? 'text-emerald-400 hover:text-emerald-300'
                : 'text-sky-300 hover:text-sky-200'
            }`}
          >
            {isWhatsApp && <WhatsAppIcon variant="glyph" className="w-3.5 h-3.5 inline-block" />}
            <span>{label}</span>
          </a>
        )
      }

      return (
        <Link
          key={i}
          href={href}
          onClick={onNavigate}
          className="font-semibold text-sky-300 hover:text-sky-200 underline decoration-sky-400/50 underline-offset-2 transition-colors"
        >
          {label}
        </Link>
      )
    }

    // Bold: **text**
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }

    return <Fragment key={i}>{part}</Fragment>
  })
}

function Fmt({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const lines = text.split('\n')

  return (
    <div className="text-xs sm:text-sm leading-relaxed space-y-1">
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim()
        if (!trimmed) {
          return <div key={idx} className="h-1.5" />
        }
        if (/^---+$/.test(trimmed)) {
          return <hr key={idx} className="my-2 border-slate-700/60" />
        }
        const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/)
        if (headingMatch) {
          return (
            <div key={idx} className="font-bold text-sky-200 pt-1">
              {renderInline(headingMatch[1], onNavigate)}
            </div>
          )
        }
        const bulletNormalized = rawLine.replace(/^(\s*)[*-]\s+/, '$1• ')
        return <div key={idx}>{renderInline(bulletNormalized, onNavigate)}</div>
      })}
    </div>
  )
}

function TypedText({
  text,
  onNavigate,
  onProgress,
}: {
  text: string
  onNavigate?: () => void
  onProgress?: () => void
}) {
  // Split into safe chunks so markdown links aren't sliced mid-syntax
  const chunks = useRef<string[]>([])
  const [count, setCount] = useState(0)

  useEffect(() => {
    const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|\S+\s*)/g).filter(Boolean)
    chunks.current = tokens
    setCount(0)
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setCount(i)
      onProgress?.()
      if (i >= tokens.length) {
        clearInterval(timer)
      }
    }, 18)
    return () => clearInterval(timer)
  }, [text])

  const visibleText = chunks.current.slice(0, count).join('')
  return <Fmt text={visibleText} onNavigate={onNavigate} />
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: "Hi! I am **Trimity Assistant**. Ask me anything about Trimity Consultants' MEPF services, Ketul Lathia's bungalow plumbing guide, projects, or office contact details.",
      typed: false,
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, thinking, open])

  const respond = async (q: string) => {
    if (thinking || !q.trim()) return
    const userQuery = q.trim()
    const historySnapshot = messages.map(({ role, text }) => ({ role, text }))

    setInput('')
    setMessages(m => [...m, { role: 'user', text: userQuery }])
    setThinking(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery, history: historySnapshot }),
      })
      const data = await res.json()
      const ans =
        data.reply ||
        KB[userQuery] ||
        'Please reach us at **+91 96624 74538** | **+91 95121 73874** or email **trimitybackoffice@gmail.com** for assistance.'
      setThinking(false)
      setMessages(m => [...m, { role: 'ai', text: ans, typed: true }])
    } catch {
      const ans =
        KB[userQuery] ||
        'Please reach us at **+91 96624 74538** | **+91 95121 73874** or visit our [Contact Page](/contact) for assistance.'
      setThinking(false)
      setMessages(m => [...m, { role: 'ai', text: ans, typed: true }])
    }
  }

  return (
    <>
      {/* Floating Action Dock (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3.5 pointer-events-none">
        {/* Clean Borderless WhatsApp App Icon (Shifted over blue AI icon) */}
        <AnimatePresence>
          {!open && (
            <div className="relative pointer-events-auto group">
              {/* Hover Tooltip for WhatsApp */}
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 transform translate-x-2 group-hover:translate-x-0 whitespace-nowrap z-50">
                <div className="bg-slate-900/95 text-white text-xs px-3 py-1.5 rounded-lg shadow-xl backdrop-blur-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-medium">Chat on WhatsApp</span>
                  <div className="absolute left-full top-1/2 -translate-y-1/2 -ml-1 border-4 border-transparent border-l-slate-900/95" />
                </div>
              </div>

              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Trimity Consultants on WhatsApp"
                title="Chat on WhatsApp"
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="block cursor-pointer drop-shadow-[0_10px_20px_rgba(18,184,82,0.38)]"
              >
                <WhatsAppIcon variant="badge" className="w-12 h-12 sm:w-14 sm:h-14" />
              </motion.a>
            </div>
          )}
        </AnimatePresence>

        {/* AI Assistant Blue Icon with Hover Message */}
        <div className="relative pointer-events-auto group">
          {/* Tooltip / Hover Callout Message */}
          {!open && (
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 transform translate-x-2 group-hover:translate-x-0 whitespace-nowrap z-50">
              <div className="bg-slate-900/95 text-white text-xs px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                <span>
                  Hi! I am <strong className="text-sky-300 font-semibold">Trimity Assistant</strong> — Ask me anything!
                </span>
                <div className="absolute left-full top-1/2 -translate-y-1/2 -ml-1 border-4 border-transparent border-l-slate-900/95" />
              </div>
            </div>
          )}

          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Trimity AI Assistant"
            title="Hi! I am Trimity Assistant - Ask me anything"
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white shadow-2xl flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.span>
              ) : (
                <motion.span
                  key="ai"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </motion.span>
              )}
            </AnimatePresence>

            {/* Active online pulse dot */}
            {!open && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5" title="Hi! I am Trimity Assistant — Online">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Chat Window Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[590px] max-h-[calc(100vh-7.5rem)] flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-950/95 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800">
              <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm tracking-wide">Trimity Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-emerald-400 text-[11px] font-medium">MEPF Engineering AI • Online</p>
                </div>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Switch to WhatsApp Chat"
                aria-label="Chat on WhatsApp"
                className="hover:scale-110 transition-transform flex-shrink-0"
              >
                <WhatsAppIcon variant="badge" className="w-8 h-8" />
              </a>
              <button
                onClick={() => {
                  setMessages([
                    {
                      role: 'ai',
                      text: "Hi! I am **Trimity Assistant**. Ask me anything about Trimity Consultants' MEPF services, Ketul Lathia's bungalow plumbing guide, projects, or office contact details.",
                      typed: true,
                    },
                  ])
                  setInput('')
                }}
                title="Reset Chat"
                className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 scrollbar-thin scrollbar-thumb-slate-800">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2.5`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex-shrink-0 flex items-center justify-center mt-0.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-tr-xs shadow-lg'
                        : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-tl-xs shadow-md'
                    }`}
                  >
                    {msg.role === 'ai' && msg.typed && i === messages.length - 1 ? (
                      <TypedText
                        text={msg.text}
                        onNavigate={() => setOpen(false)}
                        onProgress={scrollToBottom}
                      />
                    ) : (
                      <Fmt text={msg.text} onNavigate={() => setOpen(false)} />
                    )}
                  </div>
                </motion.div>
              ))}

              {thinking && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex-shrink-0 flex items-center justify-center shadow-md">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 px-4 py-3 rounded-2xl rounded-tl-xs flex gap-1.5 items-center">
                    {[0, 0.15, 0.3].map(d => (
                      <motion.span
                        key={d}
                        className="w-2 h-2 block rounded-full bg-sky-400"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: d }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Suggestion Pills */}
            <div className="px-4 pb-2 pt-2 flex flex-wrap gap-1.5 border-t border-slate-800/60 bg-slate-950/80">
              {QUICK_SUGGESTIONS.map(q => (
                <button
                  key={q}
                  onClick={() => respond(q)}
                  className="text-[11px] px-3 py-1.5 rounded-full border border-sky-500/30 text-sky-300 bg-sky-950/30 hover:bg-sky-500/20 hover:text-white transition-all cursor-pointer truncate max-w-full"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex gap-2 items-center">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && respond(input)}
                placeholder="Ask about services, founder, bungalow plumbing..."
                className="flex-1 bg-slate-950 text-white placeholder-slate-400 text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-800 outline-none focus:border-sky-500 transition-all min-w-0"
              />
              <button
                onClick={() => respond(input)}
                disabled={!input.trim() || thinking}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center disabled:opacity-30 cursor-pointer flex-shrink-0 hover:brightness-110 active:scale-95 transition-all shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
