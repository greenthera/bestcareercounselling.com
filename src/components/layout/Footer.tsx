import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { services } from '@/data/services'
import { locations } from '@/data/locations'
import { contactEmails } from '@/data/contact'
import { buildGoogleMapsSearchUrl } from '@/lib/maps'
import logo from '@/assets/logo.webp'
import { useToday } from '@/hooks/useToday'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/who-we-are', label: 'Who We Are' },
  { to: '/what-we-do', label: 'What We Do' },
  { to: '/contact-us', label: 'Contact Us' },
  { to: '/events/best-mba-expo-2026', label: 'Best MBA Expo 2026', highlight: true },
]

export function Footer() {
  const year = useToday().getFullYear()
  const surat = locations.find((location) => location.city === 'Surat') ?? locations[0]

  return (
    <footer className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-ink text-warm-white">
        <div className="grid gap-10 px-6 py-12 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="inline-block shrink-0 rounded-2xl bg-white p-3">
                <img src={logo} alt="" loading="lazy" decoding="async" width={165} height={192} className="h-14 w-auto" />
              </div>
              <span className="text-lg font-bold text-warm-white">Best Career Counselling</span>
            </div>
            <p className="mt-3 text-sm text-warm-white/60">
              Career counselling and guidance for students, parents and working professionals across Gujarat.
            </p>
            <p className="mt-4 text-sm font-medium text-brand-yellow">Google 5.0★ · 950+ Reviews</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-warm-white/50">Navigation</p>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  {link.highlight ? (
                    // Upcoming event: yellow, with a small raised yellow "Register" tag.
                    <Link
                      to={link.to}
                      data-location="footer-expo"
                      className="group inline-flex items-center gap-2 font-semibold text-brand-yellow transition-colors hover:text-warm-white"
                    >
                      {link.label}
                      {/* Yellow tag; a soft halo fades out from its edges (the tag itself stays still). */}
                      <span className="relative -top-1.5 animate-tag-glow rounded-[3px] bg-brand-yellow px-1.5 py-[3px] text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-ink motion-reduce:animate-none">
                        Register
                      </span>
                    </Link>
                  ) : (
                    <Link to={link.to} className="text-warm-white/75 transition-colors hover:text-brand-yellow">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-warm-white/50">Services</p>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/what-we-do#${service.id}`} className="text-warm-white/75 transition-colors hover:text-brand-yellow">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-warm-white/50">Contact</p>
            <div className="space-y-3">
              <a
                href="tel:+918758175187"
                data-location="footer-call"
                className="flex items-center gap-2 text-sm text-warm-white/75 transition-colors hover:text-brand-yellow"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                +91 87581 75187
              </a>

              <div className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-warm-white/75" aria-hidden="true" />
                <div className="space-y-1.5">
                  {contactEmails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-words text-sm leading-5 text-warm-white/75 transition-colors hover:text-brand-yellow"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={surat.mapLink ?? buildGoogleMapsSearchUrl(surat.mapQuery ?? surat.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-sm text-warm-white/75 transition-colors hover:text-brand-yellow"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {surat.address}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="flex flex-col gap-2 px-6 py-4 text-xs text-warm-white/50 md:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1">
              <p>© {year} All rights reserved.</p>
              <p>
                Design and developed by{' '}
                <a
                  href="https://shivantra.com/?utm_source=bestcareercounselling.com&utm_medium=referral&utm_campaign=client_footer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-yellow transition-colors hover:text-warm-white"
                >
                  Shivantra
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/privacy-policy" className="transition-colors hover:text-warm-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-warm-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
