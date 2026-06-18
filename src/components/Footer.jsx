import { Link } from 'react-router-dom'
import { Share2, Users, Globe, Mail, Phone, Star } from 'lucide-react'
import Logo from './Logo'

const services = [
  'Online adverteren',
  'Social media management',
  'Content creatie',
  'Website ontwikkeling',
  'Marketingstrategie',
  'Rapportage & optimalisatie',
]

const pages = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/diensten' },
  { label: 'Over Tenvolve', href: '/over-tenvolve' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#080c18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <Logo size={36} />
              <span className="text-white font-bold text-xl">Tenvolve</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Marketing die verder gaat dan zichtbaar zijn. Strategie, creatie en data — helder en resultaatgericht.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/tenvolve" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <Share2 size={15} />
              </a>
              <a href="https://linkedin.com/company/tenvolve" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <Users size={15} />
              </a>
              <a href="https://facebook.com/tenvolve" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <Globe size={15} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigatie</h3>
            <ul className="space-y-2.5">
              {pages.map(p => (
                <li key={p.href}>
                  <Link to={p.href} className="text-slate-400 hover:text-white text-sm transition-colors">{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Diensten</h3>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s}>
                  <span className="text-slate-400 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:didier.vantienen@tenvolve.nl" className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors">
                  <Mail size={14} className="shrink-0" />
                  didier.vantienen@tenvolve.nl
                </a>
              </li>
              <li>
                <a href="tel:0686662826" className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors">
                  <Phone size={14} className="shrink-0" />
                  06-86662826
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/place/Tenvolve+%7C+Online/@52.5657145,4.739955,13z/data=!3m1!4b1!4m6!3m5!1s0x2ecbf8cf564c2daf:0x4700ec4da7735743!8m2!3d52.5657144!4d4.739955!16s%2Fg%2F11nhhd4l_b?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <Star size={14} className="shrink-0" />
                  Laat een review achter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Tenvolve. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacybeleid</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Algemene voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
