import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const startTime = Date.now()
    const endValue = parseFloat(target)
    const timer = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * endValue * 10) / 10)
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {prefix}{typeof target === 'string' && target.includes('.') ? count.toFixed(1) : Math.floor(count)}{suffix}
    </span>
  )
}

const metrics = [
  { label: 'Gemiddeld bereik', value: '48200', display: '48.2K', suffix: '', color: 'blue', change: '+24% vs vorige maand' },
  { label: 'Klikken op advertenties', value: '3100', display: '3.1K', suffix: '', color: 'purple', change: '+18% vs vorige maand' },
  { label: 'Gegenereerde leads', value: '127', display: '127', suffix: '', color: 'cyan', change: '+31% vs vorige maand' },
  { label: 'Conversieratio', value: '4.1', display: '4.1%', suffix: '%', color: 'emerald', change: '+0.8% vs vorige maand' },
  { label: 'Kosten per lead', value: '12', display: '€12', suffix: '', prefix: '€', color: 'orange', change: '-€4 vs vorige maand' },
]

const colorMap = {
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', bar: 'bg-gradient-to-r from-blue-500 to-blue-600' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', bar: 'bg-gradient-to-r from-purple-500 to-purple-600' },
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400', bar: 'bg-gradient-to-r from-cyan-500 to-cyan-600' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400', bar: 'bg-gradient-to-r from-emerald-500 to-emerald-600' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400', bar: 'bg-gradient-to-r from-orange-500 to-orange-600' },
}

const chartData = [22, 35, 28, 48, 42, 58, 52, 68, 72, 65, 80, 88]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec']

export default function DashboardSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className="max-w-2xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-4"
          >
            Resultaten & inzichten
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
          >
            Geen ingewikkelde rapportages,{' '}
            <span className="gradient-text">maar duidelijk inzicht</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Wat jouw marketing oplevert, zie je in één oogopslag. Helder, begrijpelijk en altijd up-to-date.
          </motion.p>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative glass rounded-3xl border border-white/8 overflow-hidden shadow-2xl"
        >
          {/* Dashboard header */}
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xs font-black">T</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Tenvolve Dashboard</p>
                <p className="text-xs text-slate-500">Voorbeeld campagne — geen echte klantdata</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-semibold">● Live</span>
          </div>

          <div className="p-6">
            {/* Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              {metrics.map((m, i) => {
                const c = colorMap[m.color]
                return (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className={`p-4 rounded-2xl ${c.bg} border ${c.border}`}
                  >
                    <p className="text-xs text-slate-500 mb-1 leading-tight">{m.label}</p>
                    <p className={`text-2xl font-black ${c.text}`}>
                      <AnimatedCounter
                        target={m.value}
                        suffix={m.suffix}
                        prefix={m.prefix || ''}
                      />
                    </p>
                    <p className="text-xs text-emerald-400 mt-1 font-medium">{m.change}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Chart */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="rounded-2xl bg-white/3 border border-white/5 p-5"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold text-white">Bereik per maand</p>
                  <p className="text-xs text-slate-500">Visualisatie op basis van campagnedata</p>
                </div>
                <div className="flex gap-2">
                  {['Bereik', 'Klikken'].map((l, i) => (
                    <span key={l} className={`px-2.5 py-1 rounded-full text-xs font-medium ${i === 0 ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>{l}</span>
                  ))}
                </div>
              </div>

              {/* Bar chart */}
              <div className="flex items-end gap-2 h-32">
                {chartData.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      className="w-full rounded-t-sm bg-gradient-to-t from-blue-600 to-purple-500"
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ delay: 0.9 + i * 0.06, duration: 0.5 }}
                      style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                    />
                    <span className="text-xs text-slate-600 hidden sm:block">{months[i].slice(0, 3)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        <p className="text-center text-sm text-slate-600 mt-4">
          * Dit is een visueel voorbeeld. Resultaten variëren per branche, budget en strategie.
        </p>
      </div>
    </section>
  )
}
