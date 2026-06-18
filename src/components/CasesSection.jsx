import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Utensils, Car, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'

const cases = [
  {
    industry: 'Horeca',
    Icon: Utensils,
    title: 'Meer reserveringen en lokale zichtbaarheid',
    challenge: 'Een lokaal restaurant had moeite om nieuwe klanten te bereiken en afhankelijk was van mond-tot-mondreclame.',
    solution: 'Lokale Meta Ads campagnes gecombineerd met professionele food fotografie en consistente social media aanwezigheid.',
    result: 'Duidelijke groei in online reserveringen en bereik binnen de regio.',
    color: 'orange',
    gradient: 'from-orange-900/40 to-orange-800/10',
    border: 'border-orange-500/20',
    tag: 'bg-orange-500/15 text-orange-300',
    icon: 'bg-orange-500/20 text-orange-400',
  },
  {
    industry: 'Automotive',
    Icon: Car,
    title: 'Social media en leadgeneratie',
    challenge: 'Een autobedrijf wilde meer kwalitatieve leads genereren en zijn online aanwezigheid professionaliseren.',
    solution: 'Google Ads voor actief zoekende kopers en Instagram-strategie voor merkbekendheid, aangevuld met lead forms.',
    result: 'Structurele stroom van leadaanvragen via zowel Google als Meta.',
    color: 'blue',
    gradient: 'from-blue-900/40 to-blue-800/10',
    border: 'border-blue-500/20',
    tag: 'bg-blue-500/15 text-blue-300',
    icon: 'bg-blue-500/20 text-blue-400',
  },
  {
    industry: 'Dienstverlening',
    Icon: Briefcase,
    title: 'Professionele website en advertising',
    challenge: 'Een dienstverlenend bedrijf had een verouderde website die geen vertrouwen wekte bij potentiële klanten.',
    solution: 'Nieuw website ontwerp met focus op conversie, gecombineerd met Google Ads campagnes voor directe zichtbaarheid.',
    result: 'Een professionele online aanwezigheid die aansluit bij de kwaliteit van de dienstverlening.',
    color: 'purple',
    gradient: 'from-purple-900/40 to-purple-800/10',
    border: 'border-purple-500/20',
    tag: 'bg-purple-500/15 text-purple-300',
    icon: 'bg-purple-500/20 text-purple-400',
  },
]

function CaseCard({ c, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = c.Icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`group relative rounded-2xl overflow-hidden glass border ${c.border} hover:border-opacity-50 transition-all duration-300 hover:shadow-2xl cursor-default`}
    >
      {/* Visual placeholder */}
      <div className={`h-44 bg-gradient-to-br ${c.gradient} relative overflow-hidden flex items-center justify-center`}>
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className={`w-16 h-16 rounded-2xl ${c.icon} border ${c.border} flex items-center justify-center backdrop-blur-sm`}>
          <Icon size={28} />
        </div>
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${c.tag}`}>
          {c.industry}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-4">{c.title}</h3>

        <div className="space-y-3">
          {[
            { label: 'Uitdaging', text: c.challenge },
            { label: 'Aanpak', text: c.solution },
            { label: 'Resultaat', text: c.result },
          ].map(item => (
            <div key={item.label}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function CasesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="cases" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="max-w-2xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-semibold text-orange-400 uppercase tracking-widest mb-4"
          >
            Cases
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
          >
            Resultaten uit de{' '}
            <span className="gradient-text">praktijk</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Elk bedrijf is anders. Hieronder een aantal voorbeelden van hoe we samenwerken en wat dat oplevert.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cases.map((c, i) => <CaseCard key={c.title} c={c} index={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/8 transition-all hover:scale-[1.02]"
          >
            Alle cases bekijken <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
