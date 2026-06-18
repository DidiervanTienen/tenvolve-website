import { useEffect, useState, useRef } from 'react'
import { motion, useTransform } from 'framer-motion'

function AnimatedCounter({ target, suffix = '', decimals = 0, active }) {
  const [val, setVal] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const start = Date.now()
    const dur = 1400

    const tick = () => {
      const p = Math.min((Date.now() - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(+(eased * target).toFixed(decimals))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, target, decimals])

  return <>{val.toLocaleString('nl-NL')}{suffix}</>
}

const BARS = [42, 61, 49, 74, 66, 91, 78]
const DAYS = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']
const LINE = [28, 41, 35, 56, 48, 72, 61, 85, 76, 94]

function BarChart({ active }) {
  const max = Math.max(...BARS)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 64 }}>
      {BARS.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <motion.div
            style={{
              width: '100%',
              borderRadius: 2,
              background:
                i === 5
                  ? 'linear-gradient(to top, #3b82f6, #8b5cf6)'
                  : 'rgba(59,130,246,0.28)',
            }}
            initial={{ height: 0 }}
            animate={active ? { height: Math.round((v / max) * 54) } : { height: 0 }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: 'easeOut' }}
          />
          <span style={{ fontSize: 6, color: '#475569', lineHeight: 1 }}>{DAYS[i]}</span>
        </div>
      ))}
    </div>
  )
}

function LineChart({ active }) {
  const W = 148, H = 44
  const max = Math.max(...LINE), min = Math.min(...LINE)
  const pts = LINE.map((v, i) => {
    const x = (i / (LINE.length - 1)) * W
    const y = H - ((v - min) / (max - min)) * (H - 8) - 4
    return [x, y]
  })
  const polyline = pts.map(p => p.join(',')).join(' ')
  const fill = [...pts.map(p => p.join(',')), `${W},${H}`, `0,${H}`].join(' ')

  return (
    <svg width={W} height={H} style={{ overflow: 'visible', display: 'block' }}>
      <defs>
        <linearGradient id="lg1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </linearGradient>
        <clipPath id="lc1">
          <motion.rect
            x="0" y="-4" height={H + 8}
            initial={{ width: 0 }}
            animate={active ? { width: W } : { width: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.1 }}
          />
        </clipPath>
      </defs>
      <g clipPath="url(#lc1)">
        <polygon points={fill} fill="url(#lg1)" />
        <polyline points={polyline} fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export default function DashboardScreen({ screenOpacity, scrollProgress }) {
  const [active, setActive] = useState(false)

  // Activate counters after intro animation completes (~2.5s)
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 2600)
    return () => clearTimeout(t)
  }, [])

  const kpis = [
    { label: 'Bereik', value: 24800, color: '#3b82f6' },
    { label: 'Leads', value: 284, color: '#8b5cf6' },
    { label: 'Conversies', value: 47, color: '#06b6d4' },
    { label: 'CTR', value: 3.8, suffix: '%', decimals: 1, color: '#10b981' },
  ]

  const activity = [
    { text: 'Nieuwe lead via Instagram', time: '2m', dot: '#8b5cf6' },
    { text: 'Google Ads CTR +0.4%', time: '1u', dot: '#3b82f6' },
    { text: 'Campagne geoptimaliseerd', time: '3u', dot: '#10b981' },
  ]

  return (
    <motion.div className="w-full h-full overflow-hidden" style={{ opacity: screenOpacity }}>
      <div
        style={{
          width: '100%', height: '100%',
          background: '#0d1117',
          color: '#f8fafc',
          fontFamily: 'Inter, system-ui, sans-serif',
          padding: 10,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: 7,
        }}
      >
        {/* Top bar */}
        <motion.div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
          initial={{ opacity: 0, y: -8 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 18, height: 18, borderRadius: 5,
              background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 8, fontWeight: 900, color: '#fff' }}>T</span>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600 }}>Tenvolve Dashboard</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 7, color: '#475569' }}>Jun 2025</span>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
          </div>
        </motion.div>

        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 8, padding: 7,
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: 0.06 * i }}
            >
              <div style={{ fontSize: 6.5, color: '#64748b', marginBottom: 3 }}>{k.label}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: k.color, lineHeight: 1 }}>
                <AnimatedCounter target={k.value} suffix={k.suffix || ''} decimals={k.decimals || 0} active={active} />
              </div>
              <div style={{ fontSize: 6.5, color: '#10b981', marginTop: 2 }}>↑ +12%</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          <motion.div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 8, padding: 8,
            }}
            initial={{ opacity: 0 }}
            animate={active ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.22 }}
          >
            <div style={{ fontSize: 7.5, color: '#94a3b8', fontWeight: 500, marginBottom: 6 }}>Campagne prestaties</div>
            <BarChart active={active} />
          </motion.div>

          <motion.div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 8, padding: 8,
            }}
            initial={{ opacity: 0 }}
            animate={active ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div style={{ fontSize: 7.5, color: '#94a3b8', fontWeight: 500, marginBottom: 6 }}>Website verkeer</div>
            <LineChart active={active} />
            <div style={{ fontSize: 6.5, color: '#06b6d4', marginTop: 4 }}>+23% t.o.v. vorige maand</div>
          </motion.div>
        </div>

        {/* Activity feed */}
        <motion.div
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 8, padding: 8, flex: 1,
          }}
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.38 }}
        >
          <div style={{ fontSize: 7.5, color: '#94a3b8', fontWeight: 500, marginBottom: 6 }}>Recente activiteit</div>
          {activity.map((a, i) => (
            <motion.div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingTop: i > 0 ? 5 : 0,
                marginTop: i > 0 ? 5 : 0,
                borderTop: i > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
              initial={{ opacity: 0, x: -8 }}
              animate={active ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.42 + i * 0.07 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: a.dot, flexShrink: 0 }} />
                <span style={{ fontSize: 7.5, color: '#cbd5e1' }}>{a.text}</span>
              </div>
              <span style={{ fontSize: 7, color: '#334155' }}>{a.time}</span>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ textAlign: 'center', fontSize: 6, color: '#1e293b' }}>
          * visueel voorbeeld — fictieve data
        </div>
      </div>
    </motion.div>
  )
}
