import { useEffect, useRef } from 'react'
import { motion, useTransform } from 'framer-motion'

function ParticleCanvas() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const COUNT = 32
    const pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.1 + 0.3,
      a: Math.random() * 0.3 + 0.06,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < COUNT; i++) {
        const p = pts[i]
        p.x = (p.x + p.vx + canvas.width) % canvas.width
        p.y = (p.y + p.vy + canvas.height) % canvas.height

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(147,197,253,${p.a})`
        ctx.fill()

        for (let j = i + 1; j < COUNT; j++) {
          const q = pts[j]
          const dx = p.x - q.x, dy = p.y - q.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(147,197,253,${0.045 * (1 - d / 120)})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }
      }

      // 15 fps via setTimeout so the main thread stays idle between frames
      animRef.current = setTimeout(draw, 66)
    }

    animRef.current = setTimeout(draw, 66)
    window.addEventListener('resize', resize)
    return () => {
      clearTimeout(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

export default function HeroBackground({ scrollProgress }) {
  const glowOpacity = useTransform(scrollProgress, [0, 0.12, 0.88, 1], [0.4, 1, 1, 0])

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      <div className="absolute inset-0 grid-bg opacity-[0.18]" />

      {/* Central glow behind laptop */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: glowOpacity }}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 1000,
            height: 700,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse, rgba(59,130,246,0.10) 0%, rgba(139,92,246,0.07) 40%, transparent 68%)',
            filter: 'blur(55px)',
          }}
        />
      </motion.div>

      {/* Blue top-left accent */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -220, left: -180,
          width: 640, height: 640,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Purple bottom-right accent */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -220, right: -180,
          width: 640, height: 640,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.11) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Cyan right-center hint */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '30%', right: -100,
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <ParticleCanvas />
    </div>
  )
}
