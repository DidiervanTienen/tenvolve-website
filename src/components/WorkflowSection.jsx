import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Coffee, Search, Map, Zap, TrendingUp } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Coffee,
    title: 'Kennismaken',
    description: 'We starten met een vrijblijvend gesprek. Wat zijn jouw doelen, uitdagingen en waar liggen de kansen? Geen verkooppraatje, gewoon een eerlijk gesprek.',
    color: 'blue',
  },
  {
    number: '02',
    icon: Search,
    title: 'Analyse',
    description: 'We analyseren je huidige situatie: wat doet je concurrentie, hoe ziet je doelgroep eruit en wat heeft eerder gewerkt? Data als startpunt.',
    color: 'purple',
  },
  {
    number: '03',
    icon: Map,
    title: 'Strategie',
    description: 'Op basis van de analyse maken we een concreet plan. Welke kanalen, welk budget, welke boodschap? Helder en realistisch.',
    color: 'cyan',
  },
  {
    number: '04',
    icon: Zap,
    title: 'Creatie & uitvoering',
    description: 'We bouwen de campagnes, maken de content en zetten alles live. Snel en zorgvuldig, altijd in lijn met jouw merk.',
    color: 'emerald',
  },
  {
    number: '05',
    icon: TrendingUp,
    title: 'Meten & optimaliseren',
    description: 'Elke maand een helder overzicht van de resultaten. We analyseren, verbeteren en schalen wat werkt — continu.',
    color: 'orange',
  },
]

const colorMap = {
  blue: { bg: 'bg-blue-500', border: 'border-blue-500/40', text: 'text-blue-400', ring: 'ring-blue-500/30' },
  purple: { bg: 'bg-purple-500', border: 'border-purple-500/40', text: 'text-purple-400', ring: 'ring-purple-500/30' },
  cyan: { bg: 'bg-cyan-500', border: 'border-cyan-500/40', text: 'text-cyan-400', ring: 'ring-cyan-500/30' },
  emerald: { bg: 'bg-emerald-500', border: 'border-emerald-500/40', text: 'text-emerald-400', ring: 'ring-emerald-500/30' },
  orange: { bg: 'bg-orange-500', border: 'border-orange-500/40', text: 'text-orange-400', ring: 'ring-orange-500/30' },
}

function StepCard({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const c = colorMap[step.color]
  const Icon = step.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="flex gap-6 items-start"
    >
      {/* Step indicator */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          animate={inView ? { scale: [0, 1.2, 1] } : { scale: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`w-14 h-14 rounded-2xl ${c.bg}/15 border ${c.border} flex items-center justify-center ring-4 ${c.ring} shadow-lg`}
        >
          <Icon size={22} className={c.text} />
        </motion.div>
        {index < steps.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`w-0.5 flex-1 min-h-12 mt-3 origin-top bg-gradient-to-b from-white/10 to-transparent`}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className={`text-xs font-bold ${c.text} uppercase tracking-widest`}>{step.number}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-md">{step.description}</p>
      </div>
    </motion.div>
  )
}

export default function WorkflowSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="werkwijze" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/8 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: heading */}
          <div ref={ref} className="lg:sticky lg:top-32">
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-4"
            >
              Hoe we werken
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
            >
              Van eerste idee naar{' '}
              <span className="gradient-text">meetbaar resultaat</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-8"
            >
              Een duidelijk proces met vaste stappen. Geen verrassingen, wel resultaten.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl glass border border-white/8"
            >
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="text-white font-semibold">Korte lijnen, directe communicatie.</span>{' '}
                Je hebt altijd contact met de persoon die jouw campagnes daadwerkelijk bouwt en beheert.
              </p>
            </motion.div>
          </div>

          {/* Right: steps */}
          <div>
            {steps.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
