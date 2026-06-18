import { useState, useRef } from 'react'
import { motion, useTransform, useMotionValue } from 'framer-motion'

// ─── Dimensions ────────────────────────────────────────────────────────────
const W           = 520   // laptop width
const LID_H       = 340   // screen area height
const KEYBOARD_H  = 195   // keyboard surface depth (foreshortened in 3/4 view)
const EDGE_H      = 18    // visible front edge thickness
const BEZEL_TOP   = 13
const BEZEL_SIDE  = 13
const BEZEL_BTM   = 20

// ─── Fixed 3/4 view angles ─────────────────────────────────────────────────
const TILT_X = -28   // degrees — tilts top back so keyboard is visible
const TILT_Y = -22   // degrees — slight yaw for 3/4 perspective

// ─── Keyboard ──────────────────────────────────────────────────────────────
const keyBase = {
  background: 'linear-gradient(175deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)',
  borderRadius: 3,
  border: '1px solid rgba(255,255,255,0.07)',
  boxShadow: '0 2px 4px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
}

function KeyRow({ count, h = 17, gap = 3.5, wideEdge = false }) {
  return (
    <div style={{ display: 'flex', gap }}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            flex: wideEdge && (i === 0 || i === count - 1) ? 1.65 : 1,
            height: h,
            ...keyBase,
          }}
        />
      ))}
    </div>
  )
}

function KeyboardLayout() {
  return (
    <div style={{ padding: '10px 30px 12px', height: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
      {/* Function row */}
      <KeyRow count={15} h={9} gap={3} />
      <div style={{ height: 3 }} />
      {/* Number / QWERTY / ASDF / ZXCV rows */}
      <KeyRow count={14} gap={3.5} />
      <KeyRow count={13} gap={3.5} wideEdge />
      <KeyRow count={12} gap={3.5} wideEdge />
      <KeyRow count={12} gap={3.5} wideEdge />
      {/* Space row */}
      <div style={{ display: 'flex', gap: 3.5 }}>
        {[0.65, 0.65, 4.8, 0.65, 0.65].map((flex, i) => (
          <div key={i} style={{ flex, height: 17, ...keyBase }} />
        ))}
      </div>
      {/* Trackpad */}
      <div style={{
        width: 152,
        height: 45,
        background: 'rgba(255,255,255,0.025)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.055)',
        margin: '6px auto 0',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.03), 0 2px 8px rgba(0,0,0,0.5)',
      }} />
    </div>
  )
}

// ─── Main component ─────────────────────────────────────────────────────────
export default function LaptopFrame({ lidAngle, closingProgress, children }) {
  const [idleActive, setIdleActive] = useState(false)
  const introFinished = useRef(false)

  // Clamshell: as closingProgress goes 0→1, rotate assembly upward (+24deg)
  // so while lid closes DOWN, assembly tips UP → both halves meet in middle
  const fallbackClosing = useMotionValue(0)
  const closeRotateX = useTransform(
    closingProgress ?? fallbackClosing,
    [0, 1],
    [0, 24]
  )

  const handleIntroComplete = () => {
    if (!introFinished.current) {
      introFinished.current = true
      setIdleActive(true)
    }
  }

  return (
    <div
      style={{
        width: '100%',
        perspective: 1100,
        perspectiveOrigin: '50% 42%',
        userSelect: 'none',
      }}
    >
      {/* ── CLAMSHELL CLOSE WRAPPER (scroll-driven) ── */}
      <motion.div style={{ rotateX: closeRotateX, transformStyle: 'preserve-3d', display: 'flex', justifyContent: 'center', willChange: 'transform' }}>

      {/* ── INTRO ANIMATION + BASE TILT ── */}
      <motion.div
        initial={{ rotateX: -5, rotateY: -65, scale: 0.74, opacity: 0 }}
        animate={{ rotateX: TILT_X, rotateY: TILT_Y, scale: 1, opacity: 1 }}
        transition={{
          rotateX: { duration: 2.5, ease: [0.16, 1, 0.3, 1] },
          rotateY: { duration: 2.5, ease: [0.16, 1, 0.3, 1] },
          scale:   { duration: 2.5, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.8, delay: 0.15 },
        }}
        onAnimationComplete={handleIntroComplete}
        style={{
          display: 'flex',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* ── IDLE FLOAT ── */}
        <motion.div
          animate={idleActive ? { y: [0, -10, 0] } : {}}
          transition={idleActive ? {
            duration: 4.6,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1],
          } : {}}
          style={{
            display: 'flex',
            flexDirection: 'column',
            transformStyle: 'preserve-3d',
            position: 'relative',
          }}
        >
          {/* Back-glow behind the screen */}
          <div style={{
            position: 'absolute',
            top: LID_H * 0.15,
            left: -100,
            right: -100,
            height: LID_H * 0.8,
            background: 'radial-gradient(ellipse, rgba(59,130,246,0.14) 0%, rgba(139,92,246,0.06) 45%, transparent 70%)',
            filter: 'blur(36px)',
            pointerEvents: 'none',
            zIndex: -1,
          }} />

          {/* ──────────── LID ──────────── */}
          <motion.div
            style={{
              width: W,
              height: LID_H,
              flexShrink: 0,
              transformOrigin: 'center bottom',
              rotateX: lidAngle,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* FRONT FACE — screen */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: '#0b0b0d',
              borderRadius: '12px 12px 2px 2px',
              border: '1px solid rgba(255,255,255,0.08)',
              borderBottom: 'none',
              overflow: 'hidden',
            }}>
              {/* Screen display */}
              <div style={{
                position: 'absolute',
                top: BEZEL_TOP, left: BEZEL_SIDE, right: BEZEL_SIDE, bottom: BEZEL_BTM,
                background: '#0d1117',
                borderRadius: 5,
                overflow: 'hidden',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.035)',
              }}>
                {children}
              </div>
              {/* Camera */}
              <div style={{
                position: 'absolute', top: 6, left: '50%',
                transform: 'translateX(-50%)',
                width: 5, height: 5, borderRadius: '50%',
                background: '#1a1a1c',
                border: '1px solid rgba(255,255,255,0.07)',
              }} />
              {/* Screen glow at top */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '32%',
                background: 'linear-gradient(to bottom, rgba(59,130,246,0.05), transparent)',
                pointerEvents: 'none',
              }} />
              {/* Glass reflection shimmer */}
              <div style={{
                position: 'absolute', top: 0, left: '-20%', width: '40%', height: '100%',
                background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.025) 50%, transparent 100%)',
                pointerEvents: 'none',
              }} />
            </div>

            {/* BACK FACE — aluminum exterior */}
            <div style={{
              position: 'absolute', inset: 0,
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: 'linear-gradient(150deg, #3a3a3c 0%, #282828 48%, #1c1c1e 100%)',
              borderRadius: '12px 12px 2px 2px',
              border: '1px solid rgba(255,255,255,0.10)',
              borderBottom: 'none',
            }}>
              {/* Top highlight */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '42%',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.045), transparent)',
                borderRadius: '12px 12px 0 0',
              }} />
              {/* Logo placeholder */}
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 22, height: 22, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.055)',
              }} />
            </div>
          </motion.div>

          {/* ──────────── HINGE STRIP ──────────── */}
          <div style={{
            width: W, height: 4, flexShrink: 0,
            background: '#2a2a2c',
            position: 'relative',
          }}>
            {/* Left barrel */}
            <div style={{
              position: 'absolute', left: W * 0.18 - 26, top: 0,
              width: 52, height: 4,
              background: 'linear-gradient(to bottom, #4a4a4c, #343434)',
              borderRadius: '0 0 3px 3px',
            }} />
            {/* Right barrel */}
            <div style={{
              position: 'absolute', left: W * 0.82 - 26, top: 0,
              width: 52, height: 4,
              background: 'linear-gradient(to bottom, #4a4a4c, #343434)',
              borderRadius: '0 0 3px 3px',
            }} />
          </div>

          {/* ──────────── KEYBOARD SURFACE ──────────── */}
          <div style={{
            width: W, height: KEYBOARD_H, flexShrink: 0,
            background: 'linear-gradient(180deg, #272729 0%, #1f1f21 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Shadow near hinge */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 28,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.38), transparent)',
              zIndex: 1, pointerEvents: 'none',
            }} />
            {/* Keyboard backlight */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at 50% 48%, rgba(59,130,246,0.055), transparent 68%)',
              pointerEvents: 'none',
            }} />
            <KeyboardLayout />
          </div>

          {/* ──────────── FRONT EDGE ──────────── */}
          <div style={{
            width: W, height: EDGE_H, flexShrink: 0,
            background: 'linear-gradient(180deg, #3e3e40 0%, #1e1e20 100%)',
            borderRadius: '0 0 10px 10px',
            border: '1px solid rgba(255,255,255,0.07)',
            borderTop: '1px solid rgba(255,255,255,0.22)',
            overflow: 'hidden',
          }}>
            <div style={{ height: 1, background: 'rgba(255,255,255,0.12)' }} />
          </div>

          {/* ──────────── FLOOR SHADOW ──────────── */}
          <div style={{
            width: '85%', height: 38, alignSelf: 'center', flexShrink: 0,
            background: 'radial-gradient(ellipse, rgba(59,130,246,0.20) 0%, rgba(0,0,0,0.50) 42%, transparent 72%)',
            filter: 'blur(15px)',
            marginTop: 8,
            pointerEvents: 'none',
          }} />
        </motion.div>
      </motion.div>

      </motion.div>{/* end clamshell wrapper */}
    </div>
  )
}
