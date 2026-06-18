import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Megaphone, Share2, Camera, Globe, Map, LineChart, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: Megaphone,
    title: 'Online adverteren',
    short: 'Meta Ads & Google Ads',
    description: 'Gerichte campagnes op Meta en Google die meer leads, verkopen en zichtbaarheid opleveren. Afgestemd op jouw doelgroep en budget.',
    gradient: 'from-blue-600 to-blue-700',
    glow: 'blue',
  },
  {
    icon: Share2,
    title: 'Social media management',
    short: 'Strategie & uitvoering',
    description: 'Consistente merkuitstraling op social media. Van strategie en planning tot dagelijkse uitvoering en community management.',
    gradient: 'from-purple-600 to-purple-700',
    glow: 'purple',
  },
  {
    icon: Camera,
    title: 'Content creatie',
    short: 'Video, foto & copy',
    description: 'Professionele content die jouw merk versterkt en je doelgroep aanspreekt. Van social posts tot advertentiemateriaal.',
    gradient: 'from-pink-600 to-pink-700',
    glow: 'pink',
  },
  {
    icon: Globe,
    title: 'Website ontwikkeling',
    short: 'Snel, modern & converterend',
    description: 'Websites die niet alleen mooi zijn, maar ook bezoekers omzetten in klanten. Gericht op snelheid, gebruiksvriendelijkheid en resultaat.',
    gradient: 'from-cyan-600 to-cyan-700',
    glow: 'cyan',
  },
  {
    icon: Map,
    title: 'Marketingstrategie',
    short: 'Plan & richting',
    description: 'Een heldere strategie die aansluit op jouw doelen, doelgroep en budget. Het fundament voor alle marketing die daarna volgt.',
    gradient: 'from-emerald-600 to-emerald-700',
    glow: 'emerald',
  },
  {
    icon: LineChart,
    title: 'Rapportage & optimalisatie',
    short: 'Data & groei',
    description: 'Duidelijke dashboards en maandelijkse analyses. We verbeteren continu op basis van echte data, geen gevoel.',
    gradient: 'from-orange-600 to-orange-700',
    glow: 'orange',
  },
]

const glowColors = {
  blue: 'shadow-blue-500/20 group-hover:shadow-blue-500/40',
  purple: 'shadow-purple-500/20 group-hover:shadow-purple-500/40',
  pink: 'shadow-pink-500/20 group-hover:shadow-pink-500/40',
  cyan: 'shadow-cyan-500/20 group-hover:shadow-cyan-500/40',
  emerald: 'shadow-emerald-500/20 group-hover:shadow-emerald-500/40',
  orange: 'shadow-orange-500/20 group-hover:shadow-orange-500/40',
}

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative p-7 rounded-2xl glass border border-white/8 hover:border-white/16 transition-all duration-300 cursor-default shadow-xl ${glowColors[service.glow]}`}
    >
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={20} className="text-white" />
      </div>

      <div className="mb-1">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{service.short}</span>
      </div>
      <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>

      <Link
        to="/diensten"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link"
      >
        Meer bekijken
        <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  )
}

export default function ServicesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="diensten" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="max-w-2xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-sm font-semibold text-purple-400 uppercase tracking-widest mb-4"
          >
            Wat we doen
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
          >
            Alles onder één dak,{' '}
            <span className="gradient-text">niets half gedaan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Van advertenties tot websites en van content tot rapportages — wij verzorgen het van A tot Z.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
