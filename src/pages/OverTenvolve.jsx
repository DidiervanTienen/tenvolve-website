import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Heart, Zap, Eye, Award } from 'lucide-react'
import CTASection from '../components/CTASection'

const values = [
  { icon: Heart, title: 'Eerlijk', text: 'We beloven geen onrealistische resultaten. Wel een transparant gesprek over wat werkt en wat niet.' },
  { icon: Zap, title: 'Daadkrachtig', text: 'Geen eindeloze vergaderingen of bureaucratisch gedoe. We schakelen snel en houden het overzichtelijk.' },
  { icon: Eye, title: 'Helder', text: 'Duidelijke communicatie, begrijpelijke rapportages en altijd weten wat er speelt met jouw marketing.' },
  { icon: Award, title: 'Resultaatgericht', text: 'Marketing heeft maar één doel: bijdragen aan jouw groei. Dat is de maatstaf voor alles wat we doen.' },
]

export default function OverTenvolve() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <main className="pt-20">
      {/* Hero */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">Over Tenvolve</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Persoonlijke samenwerking,{' '}
            <span className="gradient-text">zonder ingewikkeld bureauverhaal</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl leading-relaxed">
            Bij Tenvolve heb je direct contact met degene die jouw strategie bedenkt, campagnes bouwt en resultaten analyseert.
          </motion.p>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
            className="relative">
            <div className="aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden glass border border-white/8 flex items-center justify-center">
              <div className="text-center p-12">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-6 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-500/30">
                  D
                </div>
                <p className="text-white font-bold text-xl">Didier van Tienen</p>
                <p className="text-slate-400 mt-1">Oprichter Tenvolve</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {['Meta Ads', 'Google Ads', 'Strategie', 'Content'].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 text-xs font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div ref={ref}>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-4xl font-black text-white mb-6">Waarom Tenvolve?</motion.h2>

            <div className="space-y-6 text-slate-400 leading-relaxed">
              <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
                Tenvolve is opgericht met één gedachte: marketing moet simpeler, eerlijker en effectiever. Veel bedrijven betalen voor marketingbureaus die veel beloven, maar weinig transparantie bieden over wat het nou echt oplevert.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
                Bij Tenvolve is dat anders. Je hebt direct contact met de persoon die jouw campagnes beheert, jouw content maakt en jouw resultaten analyseert. Geen accountmanagers, geen doorverbinden.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}>
                We werken graag met ondernemers die serieus online willen groeien en begrijpen dat goede marketing een investering is — niet een kostenpost.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-white mb-4">Hoe we werken</h2>
          <p className="text-slate-400">De principes die alles wat we doen sturen.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl glass border border-white/8 hover:border-white/16 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <CTASection />
    </main>
  )
}
