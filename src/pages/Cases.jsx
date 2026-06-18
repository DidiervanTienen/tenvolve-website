import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Utensils, Car, Briefcase, Store, Wrench, Heart } from 'lucide-react'
import CTASection from '../components/CTASection'

const cases = [
  {
    industry: 'Horeca',
    Icon: Utensils,
    title: 'Meer reserveringen via lokale advertenties',
    challenge: 'Een lokaal restaurant had moeite nieuwe klanten te bereiken en was sterk afhankelijk van mond-tot-mondreclame. Online aanwezigheid was minimaal.',
    solution: 'We startten met een gerichte Meta Ads campagne voor de regio, gecombineerd met professionele food fotografie en een consistente Instagram aanwezigheid. Iedere maand bijgesteld op basis van de data.',
    result: 'Meer online reserveringen, betere zichtbaarheid in de regio en een groeiende Instagram-following die structureel nieuwe gasten aantrekt.',
    tags: ['Meta Ads', 'Social media', 'Content creatie'],
    color: 'orange',
    gradient: 'from-orange-500/15 to-transparent',
    border: 'border-orange-500/20',
    tagStyle: 'bg-orange-500/15 text-orange-300',
  },
  {
    industry: 'Automotive',
    Icon: Car,
    title: 'Meer leads via Google & social media',
    challenge: 'Een autobedrijf wilde kwalitatieve leads genereren en zijn online aanwezigheid professionaliseren. De bestaande website was verouderd en genereerde weinig aanvragen.',
    solution: 'Nieuwe website met focus op conversie, gecombineerd met Google Ads voor actief zoekende kopers en Instagram-campagnes voor merkbekendheid. Lead forms ingericht voor directe aanvragen.',
    result: 'Een structurele stroom van leadaanvragen via zowel Google als Meta, met een lagere kosten-per-lead dan voorheen.',
    tags: ['Google Ads', 'Meta Ads', 'Website'],
    color: 'blue',
    gradient: 'from-blue-500/15 to-transparent',
    border: 'border-blue-500/20',
    tagStyle: 'bg-blue-500/15 text-blue-300',
  },
  {
    industry: 'Dienstverlening',
    Icon: Briefcase,
    title: 'Professionele website en online zichtbaarheid',
    challenge: 'Een adviesbureau had een verouderde website die geen vertrouwen wekte bij potentiële klanten. Nieuwe klanten kwamen bijna uitsluitend via via.',
    solution: 'Nieuw website ontwerp met heldere dienstverlening en sterke call-to-actions, aangevuld met Google Ads campagnes voor directe zichtbaarheid bij de juiste zoektermen.',
    result: 'Een professionele online aanwezigheid die aansluit bij de kwaliteit van de dienstverlening en structureel nieuwe aanvragen oplevert.',
    tags: ['Website', 'Google Ads', 'Strategie'],
    color: 'purple',
    gradient: 'from-purple-500/15 to-transparent',
    border: 'border-purple-500/20',
    tagStyle: 'bg-purple-500/15 text-purple-300',
  },
  {
    industry: 'Retail',
    Icon: Store,
    title: 'Online en offline bereik vergroten',
    challenge: 'Een lokale winkel wilde naast de fysieke locatie ook online zichtbaarder worden en omzet genereren via social media.',
    solution: 'Social media management met consistente uitstraling en productcontent, gecombineerd met Reels en Meta Ads gericht op de directe omgeving.',
    result: 'Meer bezoekers in de winkel dankzij lokale bekendheid én een groeiend online bereik dat de merkvoorkeur versterkt.',
    tags: ['Social media', 'Meta Ads', 'Content creatie'],
    color: 'emerald',
    gradient: 'from-emerald-500/15 to-transparent',
    border: 'border-emerald-500/20',
    tagStyle: 'bg-emerald-500/15 text-emerald-300',
  },
  {
    industry: 'Technisch',
    Icon: Wrench,
    title: 'Branche-specifieke leadgeneratie',
    challenge: 'Een technisch bedrijf had moeite zichzelf online te onderscheiden van concurrenten en ontvng weinig aanvragen via de website.',
    solution: 'Herschreven website met duidelijke waardepropositie, gecombineerd met Google Ads op relevante zoektermen en een sterke LinkedIn aanwezigheid.',
    result: 'Duidelijk onderscheidend vermogen online en meer gerichte aanvragen van de juiste potentiële klanten.',
    tags: ['Website', 'Google Ads', 'LinkedIn'],
    color: 'cyan',
    gradient: 'from-cyan-500/15 to-transparent',
    border: 'border-cyan-500/20',
    tagStyle: 'bg-cyan-500/15 text-cyan-300',
  },
  {
    industry: 'Zorg & Welzijn',
    Icon: Heart,
    title: 'Meer cliënten via gerichte campagnes',
    challenge: 'Een zorgaanbieder wilde specifieke doelgroepen bereiken en had geen duidelijke online strategie.',
    solution: 'Doelgroepgerichte Meta Ads campagnes met empathische boodschappen, gecombineerd met een landingspagina gericht op vertrouwen en conversie.',
    result: 'Meer aanmeldingen uit de juiste doelgroep, met een boodschap die aansluit bij de waarden van de organisatie.',
    tags: ['Meta Ads', 'Strategie', 'Copywriting'],
    color: 'pink',
    gradient: 'from-pink-500/15 to-transparent',
    border: 'border-pink-500/20',
    tagStyle: 'bg-pink-500/15 text-pink-300',
  },
]

function CaseCard({ c, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = c.Icon

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 2) * 0.15 }}
      className={`glass border ${c.border} rounded-2xl overflow-hidden`}
    >
      <div className={`h-3 bg-gradient-to-r ${c.gradient}`} />
      <div className="p-7">
        <div className="flex items-start justify-between mb-5">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.gradient} border ${c.border} flex items-center justify-center`}>
            <Icon size={22} className="text-white" />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${c.tagStyle}`}>{c.industry}</span>
        </div>

        <h2 className="text-xl font-bold text-white mb-6">{c.title}</h2>

        <div className="space-y-5">
          {[
            { label: 'Uitdaging', text: c.challenge },
            { label: 'Aanpak', text: c.solution },
            { label: 'Resultaat', text: c.result },
          ].map(item => (
            <div key={item.label}>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{item.label}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {c.tags.map(tag => (
            <span key={tag} className={`px-2.5 py-1 rounded-full text-xs font-medium ${c.tagStyle}`}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Cases() {
  return (
    <main className="pt-20">
      <div className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-sm font-semibold text-purple-400 uppercase tracking-widest mb-4">Cases</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Resultaten uit de <span className="gradient-text">praktijk</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl leading-relaxed">
            Elk bedrijf heeft andere uitdagingen. Hieronder vind je voorbeelden van hoe we samenwerken — en wat dat oplevert.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => <CaseCard key={c.title} c={c} index={i} />)}
        </div>
      </div>

      <CTASection />
    </main>
  )
}
