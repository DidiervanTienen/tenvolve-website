import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-cyan-600/10" />
      </motion.div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-gradient-to-r from-blue-600/15 to-purple-600/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="glass border border-white/10 rounded-3xl px-8 py-16 md:px-16 shadow-2xl"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-6"
          >
            Klaar om te groeien?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
            className="text-4xl lg:text-5xl font-black tracking-tight text-white mb-6"
          >
            Klaar om online{' '}
            <span className="gradient-text">verder te groeien?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.35 }}
            className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto"
          >
            Tijdens een vrijblijvende kennismaking bekijken we waar jouw grootste kansen liggen. Geen verplichtingen, wel een eerlijk gesprek.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/contact"
              className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-200 shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.03] active:scale-[0.98]"
            >
              Plan een gratis kennismaking
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="tel:0686662826"
              className="flex items-center gap-2.5 px-8 py-4 rounded-2xl glass border border-white/12 text-white font-semibold text-lg hover:bg-white/8 transition-all duration-200 hover:scale-[1.02]"
            >
              <Phone size={18} />
              06-86662826
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.55 }}
            className="mt-8 text-slate-600 text-sm"
          >
            Gratis & vrijblijvend — geen verplichtingen
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
