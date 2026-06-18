import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lightbulb, Palette, BarChart3 } from 'lucide-react'

const pillars = [
  {
    icon: Lightbulb,
    title: 'Strategie',
    description: 'We beginnen altijd met een helder plan. Wie is jouw doelgroep, wat zijn je doelen en waar liggen de kansen? Dat vormt de basis voor alles wat we doen.',
    gradient: 'from-blue-500/20 to-blue-600/5',
    iconColor: 'text-blue-400',
    border: 'border-blue-500/20',
    glow: 'shadow-blue-500/10',
  },
  {
    icon: Palette,
    title: 'Creatie',
    description: 'Sterke visuals, overtuigende teksten en content die opvalt in een drukke feed. Alles wordt gemaakt met jouw merk en doelgroep in gedachten.',
    gradient: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-400',
    border: 'border-purple-500/20',
    glow: 'shadow-purple-500/10',
  },
  {
    icon: BarChart3,
    title: 'Optimalisatie',
    description: 'Data zonder context is nutteloos. Wij vertalen cijfers naar inzichten en passen campagnes continu aan — zodat jouw budget zo effectief mogelijk wordt ingezet.',
    gradient: 'from-cyan-500/20 to-cyan-600/5',
    iconColor: 'text-cyan-400',
    border: 'border-cyan-500/20',
    glow: 'shadow-cyan-500/10',
  },
]

function PillarCard({ pillar, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = pillar.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`group relative p-8 rounded-2xl glass glass-hover border ${pillar.border} transition-all duration-300 hover:shadow-2xl ${pillar.glow} cursor-default`}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className="relative">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.gradient} border ${pillar.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={22} className={pillar.iconColor} />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
        <p className="text-slate-400 leading-relaxed text-sm">{pillar.description}</p>
      </div>
    </motion.div>
  )
}

export default function TrustSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className="max-w-2xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4"
          >
            Onze aanpak
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
          >
            Marketing die verder gaat dan{' '}
            <span className="gradient-text">alleen zichtbaar zijn</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg leading-relaxed"
          >
            Wij combineren slimme strategie, sterke content en duidelijke data. Zo weet je niet alleen dat je marketing draait, maar ook wat het daadwerkelijk oplevert.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => <PillarCard key={p.title} pillar={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
