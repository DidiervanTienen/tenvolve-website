import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Clock, Target, Shield } from 'lucide-react'

const traits = [
  { icon: MessageCircle, label: 'Directe communicatie', text: 'Geen accountmanagers of doorverbinden. Je hebt altijd contact met degene die het werk doet.' },
  { icon: Clock, label: 'Snel schakelen', text: 'Omdat de lijnen kort zijn, kunnen we snel reageren als er iets verandert of bijgestuurd moet worden.' },
  { icon: Target, label: 'Gericht op jouw groei', text: 'We werken niet met standaard pakketten. Alles is afgestemd op jouw situatie, doelen en mogelijkheden.' },
  { icon: Shield, label: 'Transparant en eerlijk', text: 'We beloven geen gouden bergen. Wel een eerlijk gesprek over wat wel en niet werkt voor jouw bedrijf.' },
]

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="over" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-purple-600/8 blur-3xl pointer-events-none" />
      <div className="absolute left-0 top-0 w-64 h-64 rounded-full bg-blue-600/8 blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6">
        <div ref={ref}>
          {/* Text */}
          <div className="text-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4"
            >
              Over Tenvolve
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
            >
              Persoonlijke samenwerking,{' '}
              <span className="gradient-text">zonder ingewikkeld bureauverhaal</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-10"
            >
              Bij Tenvolve heb je direct contact met degene die jouw strategie bedenkt, campagnes bouwt en resultaten analyseert. Dat zorgt voor korte lijnen, duidelijke afspraken en sneller schakelen.
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {traits.map((t, i) => {
                const Icon = t.icon
                return (
                  <motion.div
                    key={t.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="p-4 rounded-xl glass border border-white/6 hover:border-white/12 transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center mb-3">
                      <Icon size={16} className="text-blue-400" />
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">{t.label}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{t.text}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
