import { useRef, useEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import HeroBackground from './HeroBackground'
import LaptopFrame from './LaptopFrame'
import DashboardScreen from './DashboardScreen'

// ─── Mobile simplified mockup ─────────────────────────────────────────────
function MobileHero({ scrollProgress }) {
  const screenOpacity = useTransform(scrollProgress, [0.1, 0.3], [0, 1])
  const scale = useTransform(scrollProgress, [0.5, 0.9], [1, 1.4])
  const opacity = useTransform(scrollProgress, [0, 0.05, 0.82, 0.94], [0, 1, 1, 0])
  const overlayOpacity = useTransform(scrollProgress, [0.88, 1], [0, 1])

  return (
    <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center px-5">
      <HeroBackground scrollProgress={scrollProgress} />

      <div className="relative z-10 text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-4 text-xs text-blue-300 font-medium">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          Online marketing bureau
        </div>
        <h1 className="text-3xl font-black leading-tight mb-3">
          <span className="text-white">Van </span>
          <span className="gradient-text">zichtbaarheid</span>
          <br />
          <span className="text-white">naar resultaat</span>
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
          Tenvolve helpt bedrijven online groeien met campagnes, content en websites die resultaat opleveren.
        </p>
        <div className="flex flex-col gap-3 items-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}
          >
            Plan een kennismaking <ArrowRight size={15} />
          </Link>
          <Link
            to="/diensten"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white glass"
          >
            Bekijk onze diensten
          </Link>
        </div>
      </div>

      {/* Flat screen mockup */}
      <motion.div
        className="relative z-10 w-full max-w-[320px]"
        style={{ scale, opacity }}
      >
        <div
          className="rounded-xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 0 60px rgba(59,130,246,0.18)',
            aspectRatio: '16/10',
          }}
        >
          <DashboardScreen screenOpacity={screenOpacity} scrollProgress={scrollProgress} />
        </div>
        {/* Browser chrome */}
        <div
          className="absolute -top-6 left-0 right-0 h-6 rounded-t-xl flex items-center px-3 gap-2"
          style={{ background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.08)', borderBottom: 'none' }}
        >
          <div className="flex gap-1.5">
            {['#ff5f56', '#ffbd2e', '#27c93f'].map(c => (
              <div key={c} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
            ))}
          </div>
          <div className="flex-1 h-3 rounded-full mx-2 flex items-center px-2" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <span style={{ fontSize: 6, color: '#475569' }}>tenvolve.nl/dashboard</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-[#0a0f1e] pointer-events-none z-30"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  )
}

// ─── Desktop full laptop hero ──────────────────────────────────────────────
function DesktopHero({ scrollProgress }) {
  // Lid stays open (screen visible), no closing animation needed
  const lidAngle = useTransform(scrollProgress, [0, 1], [-38, -38])
  const screenOpacity = useTransform(scrollProgress, [0, 0], [1, 1])
  const closingProgress = useTransform(scrollProgress, [0, 1], [0, 0])

  // Laptop adds extra Y rotation on top of LaptopFrame's built-in TILT_Y=-22
  // So wrapper starts at 0, and adds -88 → total Y goes from -22 to -110
  const laptopRotateY = useTransform(scrollProgress, [0.15, 0.80], [0, -88])
  const laptopOpacity  = useTransform(scrollProgress, [0.55, 0.85], [1, 0])

  // Subtle dark overlay only at the very end to transition to next section
  const overlayOpacity = useTransform(scrollProgress, [0.80, 1.0], [0, 1])
  const scrollHintOpacity = useTransform(scrollProgress, [0.02, 0.10], [1, 0])


  return (
    // overflow:clip does NOT break position:sticky (unlike overflow:hidden)
    <div
      className="sticky top-0 h-screen flex items-center"
      style={{ overflow: 'clip' }}
    >
      <HeroBackground scrollProgress={scrollProgress} />

      {/* Two-column layout: text left, laptop right */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 lg:px-16 flex items-center gap-6 lg:gap-12">

        {/* ── Left column: hero text — stays visible throughout scroll ── */}
        <motion.div
          className="flex-shrink-0 w-64 lg:w-80 xl:w-96"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5 text-xs text-blue-300 font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Online marketing bureau
          </div>

          <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-black leading-tight mb-4 text-white">
            Van{' '}
            <span className="gradient-text">zichtbaarheid</span>
            <br />
            naar resultaat
          </h1>

          <p className="text-slate-400 text-sm xl:text-base leading-relaxed mb-7">
            Tenvolve helpt bedrijven online groeien met campagnes, content en websites die niet alleen goed ogen, maar ook resultaat opleveren.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}
            >
              Plan een kennismaking <ArrowRight size={15} />
            </Link>
            <Link
              to="/diensten"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white glass glass-hover"
            >
              Bekijk onze diensten
            </Link>
          </div>
        </motion.div>

        {/* ── Right column: laptop rotates left and fades on scroll ── */}
        <div className="flex-1 flex items-center justify-center" style={{ perspective: 1200 }}>
          <motion.div
            style={{
              opacity: laptopOpacity,
              rotateY: laptopRotateY,
              position: 'relative',
              width: '100%',
              transformStyle: 'preserve-3d',
            }}
          >
            <LaptopFrame lidAngle={lidAngle} closingProgress={closingProgress}>
              <DashboardScreen
                screenOpacity={screenOpacity}
                scrollProgress={scrollProgress}
              />
            </LaptopFrame>

            {/* Glow beneath */}
            <div
              style={{
                position: 'absolute', bottom: -30, left: '10%',
                width: '80%', height: 40,
                background: 'radial-gradient(ellipse, rgba(59,130,246,0.20) 0%, transparent 70%)',
                filter: 'blur(16px)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <motion.div
          className="flex flex-col items-center gap-1.5"
          style={{ opacity: scrollHintOpacity }}
        >
          <span className="text-slate-500 text-xs tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={14} className="text-slate-500" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Transition overlay */}
      <motion.div
        className="absolute inset-0 bg-[#0a0f1e] pointer-events-none z-30"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  )
}

// ─── Main export ───────────────────────────────────────────────────────────
export default function LaptopHero() {
  const heroRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section ref={heroRef} style={{ height: '150vh', border: 'none', outline: 'none' }}>
      {isMobile
        ? <MobileHero scrollProgress={scrollYProgress} />
        : <DesktopHero scrollProgress={scrollYProgress} />
      }
    </section>
  )
}
