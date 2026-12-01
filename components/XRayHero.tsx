'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import styles from './XRayHero.module.css'

type SystemKey = '' | 'air' | 'power' | 'water' | 'fire'

interface SystemOption {
  id: SystemKey
  label: string
  color: string
}

const SYSTEMS: SystemOption[] = [
  { id: '', label: 'X-ray lens', color: '#0d1b33' },
  { id: 'air', label: 'HVAC', color: '#22b978' },
  { id: 'power', label: 'Electrical', color: '#f59e0b' },
  { id: 'water', label: 'Plumbing', color: '#2f9be8' },
  { id: 'fire', label: 'Fire fighting', color: '#ee4d6e' },
]

const STATS = [
  { value: '700+', label: 'Projects' },
  { value: '50+', label: 'Satisfied clients' },
  { value: '100%', label: 'Quality' },
  { value: '18+', label: 'Years' },
]

const L = 90
const R = 530
const T = 140
const B = 630
const D = 90
const H = (B - T) / 5

export default function XRayHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [activeSystem, setActiveSystem] = useState<SystemKey>('')

  // Mutable animation state held in refs to avoid React re-renders during 60fps canvas draws
  const pickRef = useRef<SystemKey>('')
  const tRef = useRef(0)
  const lxRef = useRef(300)
  const lyRef = useRef(330)
  const txRef = useRef(300)
  const tyRef = useRef(330)
  const lastInputRef = useRef(-1e9)
  const seenRef = useRef(true)
  const fullRef = useRef(0)
  const stillRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const drawRef = useRef<() => void>(() => {})

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const g = canvas.getContext('2d')
    if (!g) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    stillRef.current = reducedMotionQuery.matches

    const poly = (pts: [number, number][], fill: string, stroke?: string) => {
      g.beginPath()
      pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])))
      g.closePath()
      g.fillStyle = fill
      g.fill()
      if (stroke) {
        g.strokeStyle = stroke
        g.lineWidth = 2
        g.stroke()
      }
    }

    const rect = (x: number, y: number, w: number, h: number, fill: string | CanvasGradient) => {
      g.fillStyle = fill
      g.fillRect(x, y, w, h)
    }

    const shell = (side: string, top: string) => {
      poly([[R, T], [R + D, T - 55], [R + D, B - 55], [R, B]], side, '#8fa6c4')
      poly([[L, T], [L + D, T - 55], [R + D, T - 55], [R, T]], top, '#8fa6c4')
    }

    const outside = () => {
      rect(20, B, 660, 10, '#b8c9de')
      shell('#9db4d1', '#dbe6f3')
      rect(L, T, R - L, B - T, '#f4f7fb')

      for (let f = 0; f < 5; f++) {
        const y = T + f * H
        rect(L, y, R - L, 8, '#c5d4e8')
        for (let i = 0; i < 6; i++) {
          const x = L + 16 + i * 70
          const door = f === 4 && (i === 2 || i === 3)
          const gr = g.createLinearGradient(x, y, x + 54, y + H)
          gr.addColorStop(0, '#7fb4dd')
          gr.addColorStop(0.5, '#2f648f')
          gr.addColorStop(1, '#1d4369')
          rect(x, y + 22, 54, door ? H - 22 : H - 34, gr)
          if ((i * 3 + f * 5) % 7 === 1) {
            rect(x, y + 22, 54, H - 34, 'rgba(255,196,92,.75)')
          }
          rect(x + 26, y + 22, 2, door ? H - 22 : H - 34, '#dbe6f3')
        }
      }

      for (let i = 1; i < 6; i++) {
        poly(
          [
            [R + i * 15, T - i * 9 + 4],
            [R + i * 15 + 4, T - i * 9 + 1],
            [R + i * 15 + 4, B - i * 9 - 4],
            [R + i * 15, B - i * 9 - 2],
          ],
          '#c5d4e8'
        )
      }

      g.strokeStyle = '#8fa6c4'
      g.lineWidth = 2
      g.strokeRect(L, T, R - L, B - T)
    }

    const line = (name: Exclude<SystemKey, ''>, col: string, w: number, pts: [number, number][], speed = 1) => {
      const pick = pickRef.current
      const on = !pick || pick === name
      g.globalAlpha = on ? 1 : 0.1
      g.lineJoin = 'round'
      g.lineCap = 'round'
      g.beginPath()
      pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])))
      g.strokeStyle = col
      g.shadowColor = col
      g.shadowBlur = on ? 12 : 0
      g.lineWidth = w
      g.stroke()

      g.shadowBlur = 0
      g.setLineDash([4, 14])
      g.lineDashOffset = -tRef.current * 40 * speed
      g.strokeStyle = '#fff'
      g.lineWidth = Math.max(2, w / 4)
      g.stroke()
      g.setLineDash([])
      g.globalAlpha = 1
    }

    const setAlpha = (name: Exclude<SystemKey, ''>) => {
      const pick = pickRef.current
      g.globalAlpha = !pick || pick === name ? 1 : 0.1
    }

    const dot = (x: number, y: number, r: number, col: string) => {
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fillStyle = col
      g.fill()
    }

    const inside = () => {
      const t = tRef.current
      const pick = pickRef.current

      rect(0, 0, 700, 700, '#08142b')
      g.strokeStyle = 'rgba(120,170,230,.12)'
      g.lineWidth = 1
      g.beginPath()
      for (let i = 0; i <= 700; i += 35) {
        g.moveTo(i, 0)
        g.lineTo(i, 700)
        g.moveTo(0, i)
        g.lineTo(700, i)
      }
      g.stroke()

      shell('rgba(47,90,150,.18)', 'rgba(47,90,150,.25)')
      g.strokeStyle = '#5d82b8'
      g.lineWidth = 2
      g.strokeRect(L, T, R - L, B - T)
      rect(20, B, 660, 3, '#5d82b8')

      for (let f = 0; f < 5; f++) {
        const y = T + f * H
        rect(L, y, R - L, 3, '#5d82b8')

        line('air', '#2ee59d', 13, [[150, 105], [150, y + 20], [345, y + 20]])
        line('power', '#ffb020', 3, [[490, B - 10], [490, y + 38], [200, y + 38]], 2)
        line('water', '#3fb2ff', 5, [[455, 100], [455, y + 70], [400, y + 70]])
        line('fire', '#ff4d73', 5, [[115, B + 25], [115, y + 10], [510, y + 10]], 0.7)

        for (let i = 0; i < 3; i++) {
          setAlpha('air')
          rect(205 + i * 60, y + 27, 26, 6, '#2ee59d')

          setAlpha('power')
          dot(230 + i * 85, y + 45, 6, '#ffe08a')
          g.fillStyle = 'rgba(255,208,90,.13)'
          g.beginPath()
          g.moveTo(230 + i * 85, y + 45)
          g.lineTo(205 + i * 85, y + H)
          g.lineTo(255 + i * 85, y + H)
          g.fill()
        }

        setAlpha('water')
        rect(380, y + 70, 30, 10, '#bfe4ff')

        setAlpha('fire')
        for (let i = 0; i < 5; i++) {
          const x = 170 + i * 80
          dot(x, y + 14, 4, '#ff4d73')
          if (pick === 'fire') {
            for (let k = 0; k < 5; k++) {
              const p = (t * 1.4 + k / 5) % 1
              dot(x + (k - 2) * 9 * p, y + 16 + p * 36, 1.8, '#a8dcff')
            }
          }
        }
        g.globalAlpha = 1
      }

      line('water', '#3fb2ff', 7, [[455, B + 40], [570, B + 40], [570, 70], [480, 70]])
      setAlpha('water')
      rect(420, 66, 75, 48, 'rgba(63,178,255,.45)')

      setAlpha('air')
      rect(110, 78, 95, 48, '#12624a')
      g.save()
      g.translate(157, 102)
      g.rotate(t * 5)
      g.fillStyle = '#b8ffe0'
      for (let i = 0; i < 4; i++) {
        g.rotate(Math.PI / 2)
        g.beginPath()
        g.ellipse(0, -11, 5, 11, 0, 0, Math.PI * 2)
        g.fill()
      }
      g.restore()

      setAlpha('power')
      rect(474, B - 52, 34, 44, '#ffb020')

      setAlpha('fire')
      rect(70, B + 14, 70, 30, '#8e2439')
      g.globalAlpha = 1
    }

    const draw = () => {
      const s = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.round(canvas.clientWidth * s)
      if (w <= 0) return

      if (canvas.width !== w || canvas.height !== w) {
        canvas.width = w
        canvas.height = w
      }

      g.setTransform(w / 700, 0, 0, w / 700, 0, 0)
      g.clearRect(0, 0, 700, 700)
      outside()

      const r = 135 + fullRef.current * 900
      const x = lxRef.current
      const y = lyRef.current

      g.save()
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.clip()
      inside()
      g.restore()

      if (fullRef.current < 0.5) {
        g.beginPath()
        g.arc(x, y, r, 0, Math.PI * 2)
        g.lineWidth = 7
        g.strokeStyle = '#d58a12'
        g.stroke()
      }
    }

    drawRef.current = draw

    const frame = (now: number) => {
      if (stillRef.current || !seenRef.current) {
        rafRef.current = null
        return
      }

      const t = now / 1000
      tRef.current = t
      if (now - lastInputRef.current > 3000) {
        txRef.current = 310 + Math.cos(t * 0.55) * 170
        tyRef.current = 370 + Math.sin(t * 0.83) * 190
      }
      lxRef.current += (txRef.current - lxRef.current) * 0.12
      lyRef.current += (tyRef.current - lyRef.current) * 0.12
      fullRef.current += ((pickRef.current ? 1 : 0) - fullRef.current) * 0.07
      draw()
      rafRef.current = requestAnimationFrame(frame)
    }

    const startLoop = () => {
      if (rafRef.current === null && !stillRef.current && seenRef.current) {
        rafRef.current = requestAnimationFrame(frame)
      }
    }

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }

    const observer = new IntersectionObserver(entries => {
      seenRef.current = entries[0]?.isIntersecting ?? true
      if (seenRef.current) {
        if (stillRef.current) draw()
        else startLoop()
      } else {
        stopLoop()
      }
    })
    observer.observe(canvas)

    const handleResize = () => {
      if (stillRef.current) draw()
    }
    window.addEventListener('resize', handleResize)

    const handleMotionChange = (e: MediaQueryListEvent) => {
      stillRef.current = e.matches
      if (e.matches) {
        stopLoop()
        fullRef.current = pickRef.current ? 1 : 0
        draw()
      } else {
        startLoop()
      }
    }
    reducedMotionQuery.addEventListener('change', handleMotionChange)

    if (stillRef.current) {
      draw()
    } else {
      startLoop()
    }

    return () => {
      stopLoop()
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  const handleAim = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const r = canvas.getBoundingClientRect()
    if (r.width <= 0 || r.height <= 0) return

    txRef.current = ((e.clientX - r.left) * 700) / r.width
    tyRef.current = ((e.clientY - r.top) * 700) / r.height
    lastInputRef.current = performance.now()

    if (stillRef.current) {
      lxRef.current = txRef.current
      lyRef.current = tyRef.current
      drawRef.current()
    }
  }

  const handleSelectSystem = (id: SystemKey) => {
    pickRef.current = id
    setActiveSystem(id)
    if (stillRef.current) {
      fullRef.current = id ? 1 : 0
      drawRef.current()
    }
  }

  return (
    <section className={styles.hero} aria-label="Trimity Consultants X-ray Building Overview">
      <div className={styles.top}>
        <div>
          <h1 className={styles.title}>See through your building.</h1>
          <p className={styles.lead}>
            Since 2019, Trimity Consultants has designed the systems behind the walls: HVAC,
            electrical, plumbing and fire fighting, coordinated from information to practical
            solution.
          </p>
          <div className={styles.cta}>
            <Link href="/services">Explore services</Link>
            <Link href="/contact">Contact us</Link>
          </div>
        </div>

        <div className={styles.canvasWrap}>
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            role="img"
            aria-label="Building with an X-ray lens revealing air ducts, electrical wiring, water pipes and fire sprinklers"
            onPointerMove={handleAim}
            onPointerDown={handleAim}
          />
          <p className={styles.hint}>
            Move over the building to look inside, or pick a system below.
          </p>
        </div>
      </div>

      <div className={styles.systems} role="group" aria-label="Choose what to show">
        {SYSTEMS.map(sys => (
          <button
            key={sys.id || 'lens'}
            type="button"
            className={styles.sysBtn}
            style={{ '--c': sys.color } as React.CSSProperties}
            aria-pressed={activeSystem === sys.id}
            onClick={() => handleSelectSystem(sys.id)}
          >
            {sys.label}
          </button>
        ))}
      </div>

      <div className={styles.stats}>
        {STATS.map(stat => (
          <div key={stat.label}>
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
