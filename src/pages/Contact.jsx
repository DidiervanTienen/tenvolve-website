import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MessageCircle, Star, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '', service: '' })
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Replace with actual form submission
    setSent(true)
  }

  return (
    <main className="pt-20">
      {/* Header */}
      <div className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-600/10 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-4">Contact</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Laten we kennismaken
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-xl">
            Vertel ons over jouw bedrijf en doelen. We nemen snel contact op voor een vrijblijvend gesprek.
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div ref={ref} className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Direct contact</h2>
            <div className="space-y-4 mb-10">
              {[
                { icon: Mail, label: 'E-mail', value: 'didier.vantienen@tenvolve.nl', href: 'mailto:didier.vantienen@tenvolve.nl' },
                { icon: Phone, label: 'Telefoon', value: '06-86662826', href: 'tel:0686662826' },
                { icon: MessageCircle, label: 'WhatsApp', value: 'Stuur een bericht', href: 'https://wa.me/31686662826' },
                { icon: Star, label: 'Google review', value: 'Laat een review achter', href: 'https://www.google.com/maps/place/Tenvolve+%7C+Online/@52.5657145,4.739955,13z/data=!3m1!4b1!4m6!3m5!1s0x2ecbf8cf564c2daf:0x4700ec4da7735743!8m2!3d52.5657144!4d4.739955!16s%2Fg%2F11nhhd4l_b?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D' },
              ].map(item => {
                const Icon = item.icon
                return (
                  <a key={item.label} href={item.href} target={item.label === 'WhatsApp' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl glass border border-white/8 hover:border-white/16 transition-all group">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">{item.label}</p>
                      <p className="text-white text-sm font-medium group-hover:text-blue-300 transition-colors">{item.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>

            <div className="p-6 rounded-2xl glass border border-white/8">
              <h3 className="text-white font-semibold mb-2">Wat kun je verwachten?</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  'Reactie binnen 1 werkdag',
                  'Vrijblijvend kennismakingsgesprek',
                  'Eerlijk advies over jouw situatie',
                  'Geen verplichtingen, geen verborgen kosten',
                ].map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="glass border border-emerald-500/30 rounded-2xl p-12 text-center">
                <CheckCircle size={48} className="text-emerald-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Bericht verstuurd!</h3>
                <p className="text-slate-400">Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass border border-white/8 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Stuur een bericht</h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Naam *</label>
                    <input required name="name" value={form.name} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
                      placeholder="Jouw naam" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">E-mailadres *</label>
                    <input required name="email" type="email" value={form.email} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
                      placeholder="jouw@email.nl" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Telefoonnummer</label>
                    <input name="phone" value={form.phone} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
                      placeholder="06-..." />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 font-medium mb-2">Bedrijfsnaam</label>
                    <input name="company" value={form.company} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
                      placeholder="Jouw bedrijf" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-slate-400 font-medium mb-2">Waar ben je naar op zoek?</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 focus:outline-none focus:border-blue-500/50 transition-colors text-sm">
                    <option value="" className="bg-[#0d1526]">Selecteer een dienst</option>
                    <option value="ads" className="bg-[#0d1526]">Online adverteren (Meta/Google)</option>
                    <option value="social" className="bg-[#0d1526]">Social media management</option>
                    <option value="content" className="bg-[#0d1526]">Content creatie</option>
                    <option value="website" className="bg-[#0d1526]">Website ontwikkeling</option>
                    <option value="strategy" className="bg-[#0d1526]">Marketingstrategie</option>
                    <option value="all" className="bg-[#0d1526]">Meerdere diensten / nog niet zeker</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm text-slate-400 font-medium mb-2">Vertel over jouw bedrijf en doelen *</label>
                  <textarea required name="message" value={form.message} onChange={handleChange} rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors text-sm resize-none"
                    placeholder="Wat doe je, wie is je doelgroep en wat wil je bereiken?" />
                </div>

                <button type="submit"
                  className="w-full flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:from-blue-500 hover:to-purple-500 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99]">
                  <Send size={18} />
                  Verstuur bericht
                </button>

                <p className="text-center text-xs text-slate-600 mt-4">
                  Door dit formulier in te sturen ga je akkoord met onze privacyverklaring.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
