import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Megaphone, Share2, Camera, Globe, Map, LineChart, CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'

const services = [
  {
    icon: Megaphone,
    title: 'Online adverteren',
    subtitle: 'Meta Ads & Google Ads',
    description: 'Gerichte advertentiecampagnes die potentiële klanten bereiken op het juiste moment, via het juiste kanaal.',
    details: 'We beheren zowel Meta Ads (Facebook & Instagram) als Google Ads campagnes. Van zoekadvertenties voor actief zoekende klanten tot visuele campagnes voor merkbekendheid. Alles wordt doorlopend gemeten en geoptimaliseerd.',
    includes: ['Campagnestrategie & opzet', 'Doelgroepanalyse & targeting', 'Advertentieteksten & visuals', 'A/B-testen & optimalisatie', 'Maandelijkse rapportage'],
    gradient: 'from-blue-600 to-blue-700',
    color: 'blue',
  },
  {
    icon: Share2,
    title: 'Social media management',
    subtitle: 'Strategie & dagelijkse uitvoering',
    description: 'Een consistente en professionele aanwezigheid op social media, zonder dat jij er dagelijks tijd aan hoeft te besteden.',
    details: 'We nemen het social media beheer volledig van je over. Van strategie en contentplanning tot het plaatsen van posts, reageren op berichten en bijhouden van statistieken.',
    includes: ['Contentkalender & planning', 'Tekst, visual & video content', 'Plaatsing op alle kanalen', 'Community management', 'Maandelijkse analyse'],
    gradient: 'from-purple-600 to-purple-700',
    color: 'purple',
  },
  {
    icon: Camera,
    title: 'Content creatie',
    subtitle: 'Video, foto & advertentiemateriaal',
    description: 'Content die jouw merk versterkt, opvalt in de feed en aanzet tot actie.',
    details: 'Van productfoto\'s en videocontent tot advertentiebanners en reels. Alles wordt gemaakt met jouw doelgroep in gedachten en sluit aan op jouw merkidentiteit.',
    includes: ['Professionele fotografie', 'Video- en reelproductie', 'Advertentiemateriaal (static & video)', 'Copywriting', 'Branded templates'],
    gradient: 'from-pink-600 to-pink-700',
    color: 'pink',
  },
  {
    icon: Globe,
    title: 'Website ontwikkeling',
    subtitle: 'Snel, modern & converterend',
    description: 'Een website die bezoekers omzet in klanten — snel, mobiel geoptimaliseerd en op maat gemaakt.',
    details: 'We bouwen websites met focus op conversie en gebruiksvriendelijkheid. Of het nu gaat om een informatiepagina, leadgeneratiepagina of complete webshop: alles is gebouwd op resultaat.',
    includes: ['Maatwerk design & ontwikkeling', 'Mobielvriendelijk & snel', 'SEO-technische opzet', 'Contactformulier & integraties', 'Onderhoud & updates'],
    gradient: 'from-cyan-600 to-cyan-700',
    color: 'cyan',
  },
  {
    icon: Map,
    title: 'Marketingstrategie',
    subtitle: 'Richting en focus',
    description: 'Een heldere strategie die aansluit op jouw doelen, zodat elke euro marketing effectief wordt ingezet.',
    details: 'Voordat we campagnes bouwen, begrijpen we jouw bedrijf, markt en doelgroep. Op basis daarvan maken we een concreet plan: welke kanalen, welke boodschap en welk budget.',
    includes: ['Doelgroepanalyse', 'Concurrentieonderzoek', 'Kanaalselectie & prioritering', 'Budgetverdeling', 'Groeiplan op maat'],
    gradient: 'from-emerald-600 to-emerald-700',
    color: 'emerald',
  },
  {
    icon: LineChart,
    title: 'Rapportage & optimalisatie',
    subtitle: 'Data die iets zegt',
    description: 'Begrijpelijke rapportages en doorlopende optimalisatie, zodat jouw marketing blijft verbeteren.',
    details: 'Iedere maand ontvang je een helder overzicht van de resultaten. Geen spreadsheets vol getallen, maar inzichten die je helpen om betere beslissingen te nemen. En wij verbeteren continu op basis van die data.',
    includes: ['Maandelijkse rapportage', 'Campagneanalyse & inzichten', 'Optimalisatieadvies', 'Benchmarking', 'Voortgangsgesprekken'],
    gradient: 'from-orange-600 to-orange-700',
    color: 'orange',
  },
]

const colorBorder = {
  blue: 'border-blue-500/25', purple: 'border-purple-500/25', pink: 'border-pink-500/25',
  cyan: 'border-cyan-500/25', emerald: 'border-emerald-500/25', orange: 'border-orange-500/25',
}
const colorText = {
  blue: 'text-blue-400', purple: 'text-purple-400', pink: 'text-pink-400',
  cyan: 'text-cyan-400', emerald: 'text-emerald-400', orange: 'text-orange-400',
}

function ServiceDetail({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = service.icon
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`grid lg:grid-cols-2 gap-12 items-center py-16 border-b border-white/5 last:border-0`}
    >
      <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
        <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} items-center justify-center mb-6 shadow-lg`}>
          <Icon size={24} className="text-white" />
        </div>
        <div className="mb-2">
          <span className={`text-sm font-semibold ${colorText[service.color]} uppercase tracking-wider`}>{service.subtitle}</span>
        </div>
        <h2 className="text-3xl font-black text-white mb-4">{service.title}</h2>
        <p className="text-slate-300 text-lg leading-relaxed mb-4">{service.description}</p>
        <p className="text-slate-400 leading-relaxed mb-8">{service.details}</p>
        <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-500 hover:to-purple-500 transition-all hover:scale-[1.02] shadow-lg shadow-blue-500/20">
          Vrijblijvend bespreken <ArrowRight size={16} />
        </Link>
      </div>

      <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
        <div className={`glass border ${colorBorder[service.color]} rounded-2xl p-8`}>
          <p className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">Wat is inbegrepen</p>
          <ul className="space-y-3">
            {service.includes.map(item => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 size={18} className={`${colorText[service.color]} shrink-0 mt-0.5`} />
                <span className="text-slate-300 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export default function Diensten() {
  return (
    <main className="pt-20">
      {/* Page header */}
      <div className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4"
          >
            Diensten
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black tracking-tight text-white mb-6"
          >
            Wat Tenvolve{' '}
            <span className="gradient-text">voor je doet</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl leading-relaxed"
          >
            Van strategie tot uitvoering en van content tot rapportage. Alles gericht op meetbaar resultaat.
          </motion.p>
        </div>
      </div>

      {/* Services detail */}
      <div className="max-w-7xl mx-auto px-6">
        {services.map((s, i) => <ServiceDetail key={s.title} service={s} index={i} />)}
      </div>

      <CTASection />
    </main>
  )
}
