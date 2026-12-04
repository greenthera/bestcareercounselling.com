import {
  Award,
  BadgePercent,
  BarChart3,
  Building2,
  Cpu,
  HeartPulse,
  Landmark,
  Megaphone,
  MonitorSmartphone,
  Rocket,
  Truck,
  Briefcase,
  CalendarDays,
  CalendarPlus,
  Clock,
  Coffee,
  Compass,
  ExternalLink,
  Gift,
  Globe2,
  GraduationCap,
  Handshake,
  Layers,
  ListChecks,
  MapPin,
  MessagesSquare,
  MapPinned,
  Phone,
  Plane,
  Presentation,
  Scale,
  Sparkles,
  Ticket,
  TrendingUp,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { PillCtaEndcap } from '@/components/ui/pill-cta-endcap'
import { PlaceholderVisual } from '@/components/ui/placeholder-visual'
import { PageSeo } from '@/components/seo/PageSeo'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { ORGANIZATION_ID } from '@/components/seo/ids'
import { FAQSection } from '@/components/home/FAQSection'
import { AdmissionsGallery } from '@/components/online-admissions/AdmissionsGallery'
import { EventRegistrationForm } from '@/components/events/EventRegistrationForm'
import { EventCountdown } from '@/components/events/EventCountdown'
import { OrganiserStats } from '@/components/events/OrganiserStats'
import { ShareButton } from '@/components/events/ShareButton'
import { VideoCarousel } from '@/components/events/VideoCarousel'
import { pageSeo } from '@/data/seo'
import { bestMbaExpo2026Faqs } from '@/data/faqs'
import {
  expoDetails,
  WHY_ATTEND,
  EXPO_VIDEOS,
  PAST_EVENTS,
  INSTITUTIONS,
  INSTITUTION_REGIONS,
  MBA_SPECIALISATIONS,
  OTHER_PROGRAMMES,
  SCHEDULE,
  type ExpoInstitution,
} from '@/data/bestMbaExpo2026'
import { buildGoogleMapsSearchUrl } from '@/lib/maps'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_URL } from '@/lib/seo'
import heroPhoto from '@/assets/career-counsellors-at-event.webp'
import heroPhoto960 from '@/assets/career-counsellors-at-event-960.webp'
import introPhoto from '@/assets/career-counselling-event-conversation.webp'

const seo = pageSeo.bestMbaExpo2026
const OG_IMAGE = `${SITE_URL}/og/best-mba-expo-2026.png`
// Tags links to participating colleges' websites so each college can see, in its own
// analytics, that the visit came from this expo page. Existing query parameters are kept.
function withReferralUtm(url: string) {
  const tagged = new URL(url)
  tagged.searchParams.set('utm_source', 'bestcareercounselling.com')
  tagged.searchParams.set('utm_medium', 'referral')
  tagged.searchParams.set('utm_campaign', 'best-mba-expo-2026')
  return tagged.toString()
}

// What the Share buttons send to the device's share sheet (WhatsApp, Messages, Mail, ...).
const SHARE_DATA = {
  title: 'Best MBA Expo 2026 – Surat',
  text: 'Meet 20+ MBA colleges at Best MBA Expo 2026, Surat. Sunday, 20 December, 10 AM – 8 PM. Free entry with pre-registration. Hosted by Best Career Counselling.',
  url: `${SITE_URL}${seo.path}`,
}
const OG_IMAGE_ALT =
  'Best MBA Expo 2026, Surat: free entry, 20 December 2026, 10 AM to 8 PM at 1990 By Crazy Bite, Piplod. Presented by Best Career Counselling.'
const mapsUrl = buildGoogleMapsSearchUrl(expoDetails.mapQuery)
const whatsAppUrl = buildWhatsAppUrl("Hi, I'd like to know more about Best MBA Expo 2026 in Surat.")

const eventSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationEvent',
  name: 'Best MBA Expo 2026 – Surat',
  description: seo.description,
  startDate: expoDetails.startDate,
  endDate: expoDetails.endDate,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  isAccessibleForFree: true,
  url: `${SITE_URL}${seo.path}`,
  image: OG_IMAGE,
  location: {
    '@type': 'Place',
    name: expoDetails.venueName,
    address: {
      '@type': 'PostalAddress',
      streetAddress: expoDetails.streetAddress,
      addressLocality: expoDetails.addressLocality,
      addressRegion: expoDetails.addressRegion,
      postalCode: expoDetails.postalCode,
      addressCountry: 'IN',
    },
  },
  organizer: { '@id': ORGANIZATION_ID, '@type': 'Organization', name: 'Best Career Counselling', url: SITE_URL },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${SITE_URL}${seo.path}#register`,
    validFrom: '2026-11-30T00:00:00+05:30',
  },
}

const INSTITUTION_STATS = [
  { value: `${INSTITUTIONS.length}+`, label: 'Institutions' },
  { value: `${new Set(INSTITUTIONS.map((i) => i.city).filter(Boolean)).size}`, label: 'Cities' },
  { value: '2', label: 'Countries' },
]

const HERO_FACTS = [
  { icon: CalendarDays, value: expoDetails.dateLabel },
  { icon: Clock, value: expoDetails.timeLabel },
  { icon: MapPin, value: `${expoDetails.venueName}, Piplod, Surat` },
]

// One icon per WHY_ATTEND reason, in the same order.
const WHY_ATTEND_ICONS: LucideIcon[] = [Users, GraduationCap, Scale, ListChecks, Compass, UserCheck, BadgePercent]

// One icon per MBA_SPECIALISATIONS entry, in the same order.
const SPECIALISATION_ICONS: LucideIcon[] = [
  Building2,
  Megaphone,
  Landmark,
  Users,
  BarChart3,
  Globe2,
  Truck,
  MonitorSmartphone,
  Rocket,
  HeartPulse,
  Cpu,
]

// One icon per OTHER_PROGRAMMES entry, in the same order.
const OTHER_PROGRAMME_ICONS: LucideIcon[] = [Briefcase, Globe2, Award, Plane]

// One icon per SCHEDULE slot, in the same order.
const SCHEDULE_ICONS: LucideIcon[] = [Ticket, Handshake, TrendingUp, Coffee, Presentation, MessagesSquare, ListChecks, Sparkles]

const REGISTRATION_PERKS = [
  { icon: Ticket, title: 'Free visitor entry', text: 'Registering in advance reserves your entry.' },
  { icon: Gift, title: 'First 50 benefits', text: 'Special offers for the first 50 eligible pre-registered students.' },
  { icon: Layers, title: `${INSTITUTIONS.length}+ institutions`, text: 'Compare MBA and PGDM options in one visit.' },
  { icon: UserCheck, title: 'Personal guidance', text: 'One-on-one admission counselling on the day.' },
]

function InstitutionLogo({ institution, size = 'md' }: { institution: ExpoInstitution; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-9 w-20 rounded-full px-2' : 'h-14 w-24 rounded-xl px-2 sm:w-28'
  if (!institution.logo) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center bg-brand-yellow/25 text-[11px] font-bold tracking-wide text-ink ${box}`}
        aria-hidden="true"
      >
        {institution.short}
      </span>
    )
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center border border-neutral-border bg-white py-1 ${box}`}
    >
      <img
        src={institution.logo}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </span>
  )
}

function RegisterLink({ className = '', location = 'expo-register' }: { className?: string; location?: string }) {
  return (
    <a
      href="#register"
      data-location={location}
      className={`group inline-flex items-center gap-2 rounded-full bg-brand-yellow py-2.5 pl-6 pr-2 text-sm font-semibold text-ink transition-all duration-300 hover:bg-brand-yellow/90 hover:shadow-[0_10px_30px_-8px_rgba(255,204,1,0.5)] ${className}`}
    >
      Register for Free
      <PillCtaEndcap tone="dark" className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  )
}

function SectionHeading({
  eyebrow,
  lead,
  highlight,
  description,
  tone = 'light',
}: {
  eyebrow: string
  lead: string
  highlight: string
  description?: string
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-brand-yellow' : 'text-brand-green'}`}
      >
        <span className={`h-px w-6 ${dark ? 'bg-brand-yellow' : 'bg-brand-green'}`} aria-hidden="true" />
        {eyebrow}
        <span className={`h-px w-6 ${dark ? 'bg-brand-yellow' : 'bg-brand-green'}`} aria-hidden="true" />
      </p>
      <h2 className={`mt-3 text-3xl font-bold md:text-4xl ${dark ? 'text-warm-white' : 'text-ink'}`}>
        {lead} <span className={dark ? 'text-brand-yellow' : 'text-brand-green'}>{highlight}</span>
      </h2>
      {description && <p className={`mt-3 ${dark ? 'text-warm-white/60' : 'text-muted-ink'}`}>{description}</p>}
    </Reveal>
  )
}

export default function BestMbaExpo2026() {
  return (
    <>
      <PageSeo {...seo} image={OG_IMAGE} imageAlt={OG_IMAGE_ALT} />
      <JsonLd data={eventSchema} />
      <Breadcrumbs items={[{ label: 'Events' }, { label: 'Best MBA Expo 2026', path: seo.path }]} />

      {/* Hero */}
      <section className="px-4 pb-4 pt-6 md:px-8 md:pt-8">
        <div className="relative mx-auto max-w-7xl animate-reveal-in overflow-hidden rounded-[2rem] bg-brand-green text-warm-white motion-reduce:animate-none">
          <div className="absolute inset-0" aria-hidden="true">
            <PlaceholderVisual
              label=""
              src={heroPhoto}
              srcSet={`${heroPhoto960} 960w, ${heroPhoto} 1400w`}
              sizes="(min-width: 1280px) 1280px, 100vw"
              priority
              className="opacity-25 mix-blend-luminosity"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-brand-green via-brand-green/95 to-brand-green/70"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:p-14">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
                  <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                  Free entry
                </span>
                <span className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-warm-white/80">
                  Pre-registration required
                </span>
              </div>

              <p className="mt-6 text-sm font-medium text-warm-white/70">
                Presented by <span className="font-semibold text-warm-white">Best Career Counselling</span>
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[58px]">
                <span className="block">Best MBA Expo 2026</span>{' '}
                <span className="relative mt-1 inline-block whitespace-nowrap text-brand-yellow">
                  Surat
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-full text-brand-yellow/60"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M2 9 C 50 2, 150 2, 198 8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 text-xl font-semibold md:text-2xl">{expoDetails.tagline}</p>
              <p className="mt-3 max-w-xl text-base text-warm-white/70 md:text-lg">
                Explore MBA, PGDM and management education opportunities from leading institutions across India and
                Dubai, all under one roof in Surat.
              </p>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {HERO_FACTS.map((fact) => {
                  const Icon = fact.icon
                  return (
                    <li
                      key={fact.value}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                      {fact.value}
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/events/best-mba-expo-2026.ics"
                  download="best-mba-expo-2026.ics"
                  data-location="expo-hero-add-to-calendar"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-yellow px-5 py-2.5 text-sm font-semibold text-brand-yellow transition-colors hover:bg-brand-yellow hover:text-ink"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  Add to calendar
                </a>
                <a
                  href={expoDetails.phoneHref}
                  data-location="expo-hero-call"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {expoDetails.phoneDisplay}
                </a>
                <ShareButton
                  {...SHARE_DATA}
                  location="expo-hero-share"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                />
              </div>
            </div>

            {/* Event ticket */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between bg-brand-yellow px-6 py-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">Admit one</span>
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">Free</span>
                </div>
                <div className="px-6 pb-5 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-ink">Save the date</p>
                  <div className="mt-2 flex items-end gap-3">
                    <span className="text-7xl font-bold leading-none text-brand-green">20</span>
                    <span className="pb-1.5">
                      <span className="block text-xl font-bold leading-tight">December</span>
                      <span className="block text-sm text-muted-ink">2026 · Sunday</span>
                    </span>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium">
                    <Clock className="h-4 w-4 text-brand-green" aria-hidden="true" />
                    {expoDetails.timeLabel}
                  </p>
                </div>

                <div className="relative flex items-center" aria-hidden="true">
                  <span className="absolute -left-3 h-6 w-6 rounded-full bg-brand-green" />
                  <span className="mx-5 w-full border-t-2 border-dashed border-neutral-border" />
                  <span className="absolute -right-3 h-6 w-6 rounded-full bg-brand-green" />
                </div>

                <div className="space-y-4 px-6 pb-6 pt-5">
                  <EventCountdown start={expoDetails.startDate} end={expoDetails.endDate} tone="light" />
                  <p className="flex items-start gap-2 text-sm text-muted-ink">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    {expoDetails.venueName}, Dumas Road, Piplod, Surat
                  </p>
                  <p className="flex items-start gap-2 rounded-xl bg-soft-cream p-3 text-sm font-medium">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    Special benefits for the first 50 eligible pre-registered students
                  </p>
                  <RegisterLink className="h-12 w-full justify-center" location="expo-hero-ticket-register" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutions marquee */}
      <section className="px-4 pb-6 pt-2 md:px-8 md:pb-8" aria-label="Participating institutions preview">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center">
          <div className="flex shrink-0 items-center justify-between gap-4 md:block">
            <p className="text-sm font-semibold text-ink">
              Meet <span className="text-brand-green">{INSTITUTIONS.length}+ institutions</span>
              <span className="block text-xs font-medium text-muted-ink">from India &amp; Dubai</span>
            </p>
            <a
              href="#institutions"
              className="text-xs font-semibold text-brand-green underline-offset-4 hover:underline md:mt-1 md:inline-block"
            >
              View all →
            </a>
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max gap-3">
              {[0, 1].map((setIndex) => (
                <ul
                  key={setIndex}
                  className="flex shrink-0 gap-3 animate-marquee motion-reduce:animate-none"
                  aria-hidden={setIndex === 1}
                >
                  {INSTITUTIONS.map((institution) => (
                    <li
                      key={`${institution.name}-${setIndex}`}
                      className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-neutral-border bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink shadow-sm"
                    >
                      <InstitutionLogo institution={institution} size="sm" />
                      {institution.name}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expo videos */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
        <SectionHeading
          eyebrow="Watch"
          lead="See the expo in"
          highlight="action"
          description="Highlights from Best MBA Expo and previous education events by Best Career Counselling."
        />
        <VideoCarousel videos={EXPO_VIDEOS} className="mt-8" />
      </section>

      {/* Why attend */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-soft-cream">
              <div className="p-7 sm:p-9">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
                  <span className="h-px w-6 bg-brand-green" aria-hidden="true" />
                  Why attend
                </p>
                <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
                  One expo. Better <span className="text-brand-green">career decisions.</span>
                </h2>
                <p className="mt-4 font-semibold text-ink">
                  Are you planning to pursue an MBA? Confused about which college to choose? Want to compare courses,
                  understand admission requirements or speak directly with college representatives?
                </p>
                <p className="mt-3 text-muted-ink">
                  Best MBA Expo 2026 brings multiple educational institutions together under one roof, giving students
                  and parents an opportunity to explore management programmes, interact with admission representatives
                  and receive personalised admission guidance.
                </p>
              </div>
              <div className="mt-auto h-48 overflow-hidden sm:h-56">
                <PlaceholderVisual
                  label="A counsellor speaking with students and parents at an education event"
                  src={introPhoto}
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {WHY_ATTEND.map((reason, index) => {
              const Icon = WHY_ATTEND_ICONS[index] ?? Sparkles
              const isLast = index === WHY_ATTEND.length - 1
              return (
                <Reveal key={reason} delay={(index % 4) * 70} as="li" className={isLast ? 'sm:col-span-2' : undefined}>
                  <div
                    className={`group relative flex h-full items-start gap-4 overflow-hidden rounded-[1.6rem] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-col sm:justify-between sm:gap-6 sm:p-6 ${
                      isLast ? 'border-brand-yellow bg-brand-yellow/15' : 'border-neutral-border bg-white shadow-sm'
                    }`}
                  >
                    <span className="absolute right-4 top-3 text-4xl font-bold text-ink/5" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-tint text-brand-green transition-colors duration-300 group-hover:bg-brand-green group-hover:text-warm-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="relative pt-2 text-lg font-semibold leading-snug text-ink sm:pt-0">{reason}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Participating institutions */}
      <section id="institutions" className="scroll-mt-24 px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-soft-cream px-6 py-14 md:px-10 md:py-16">
          <div className="grid gap-8 lg:grid-cols-3">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-3xl font-bold text-ink md:text-4xl">
                Participating <span className="text-brand-green">institutions</span>
              </h2>
              <p className="mt-3 text-muted-ink">
                Meet admission representatives from management institutions across India and Dubai, all in one place.
              </p>

              <div className="mt-6 rounded-[1.6rem] bg-brand-green p-6 text-warm-white">
                <dl className="grid grid-cols-3 gap-3 text-center">
                  {INSTITUTION_STATS.map((stat) => (
                    <div key={stat.label}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="block text-3xl font-bold text-brand-yellow">{stat.value}</span>
                        <span className="mt-1 block text-xs text-warm-white/70" aria-hidden="true">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 flex items-start gap-2 border-t border-white/10 pt-5 text-sm text-warm-white/80">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                  More institutions are being finalised. Check back for updates.
                </p>
              </div>

              <RegisterLink className="mt-6" />
            </Reveal>

            {/* CSS columns rather than a grid, so short regions (Gujarat, International)
                stack under each other instead of being stretched to a tall neighbour's height. */}
            <div className="gap-4 sm:columns-2 lg:col-span-2">
              {INSTITUTION_REGIONS.map((group, groupIndex) => (
                <Reveal key={group.region} delay={groupIndex * 80} className="mb-4 break-inside-avoid">
                  <div className="rounded-[1.6rem] border border-neutral-border bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                        <MapPin className="h-5 w-5 text-brand-green" aria-hidden="true" />
                        {group.region}
                      </h3>
                      <span className="rounded-full bg-green-tint px-2.5 py-0.5 text-xs font-semibold text-brand-green">
                        {group.institutions.length}
                      </span>
                    </div>

                    <ul className="mt-4 divide-y divide-neutral-border">
                      {group.institutions.map((institution) => (
                        <li key={institution.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                          <InstitutionLogo institution={institution} />
                          <div className="min-w-0">
                            {institution.url ? (
                              <a
                                href={withReferralUtm(institution.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-location="expo-institution-link"
                                className="group inline text-sm font-semibold leading-snug text-ink transition-colors hover:text-brand-green hover:underline"
                              >
                                {institution.name}
                                <ExternalLink
                                  className="ml-1 inline h-3.5 w-3.5 -translate-y-px text-muted-ink transition-colors group-hover:text-brand-green"
                                  aria-hidden="true"
                                />
                                <span className="sr-only"> (opens official website in a new tab)</span>
                              </a>
                            ) : (
                              <p className="text-sm font-semibold leading-snug text-ink">{institution.name}</p>
                            )}
                            {(institution.city || institution.category) && (
                              <p className="mt-0.5 text-xs text-muted-ink">
                                {[institution.city, institution.category].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
        <SectionHeading
          eyebrow="Programmes"
          lead="Explore your future in"
          highlight="management"
          description="Find the programme that matches your ambitions, across different specialisations and career pathways."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <Reveal className="lg:col-start-1 lg:row-start-1">
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-green p-7 text-warm-white sm:p-9">
              <div className="relative flex items-start justify-between gap-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow text-ink">
                  <GraduationCap className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="text-right">
                  <span className="block text-5xl font-bold leading-none text-brand-yellow">
                    {MBA_SPECIALISATIONS.length}
                  </span>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.15em] text-warm-white/70">
                    Specialisations
                  </span>
                </p>
              </div>
              <h3 className="relative mt-6 text-3xl font-bold">MBA &amp; PGDM</h3>
              <p className="relative mt-3 text-warm-white/70">
                Compare specialisations side by side and ask representatives about eligibility, fees and placements.
              </p>
              <a
                href="#register"
                data-location="expo-programmes-register"
                className="group relative mt-6 inline-flex items-center gap-2 rounded-full bg-brand-yellow py-2.5 pl-5 pr-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-yellow/90"
              >
                Not sure which fits? Get guidance
                <PillCtaEndcap tone="dark" className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          {/* Specialisations: right column on desktop, second on mobile */}
          <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="h-full rounded-[2rem] border border-neutral-border bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-ink">
                MBA &amp; PGDM <span className="text-brand-green">specialisations</span>
              </h3>
              <ul className="mt-5 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-1">
                {MBA_SPECIALISATIONS.map((item, index) => {
                  const Icon = SPECIALISATION_ICONS[index] ?? GraduationCap
                  return (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-neutral-border py-3 last:border-b-0"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-tint text-brand-green">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <p className="flex-1 font-semibold text-ink">{item}</p>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-start-1 lg:row-start-2">
            <div className="flex h-full flex-col justify-center rounded-[2rem] bg-soft-cream p-6 sm:p-8">
              <h3 className="text-xl font-bold text-ink">
                Other management <span className="text-brand-green">opportunities</span>
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {OTHER_PROGRAMMES.map((item, index) => {
                  const Icon = OTHER_PROGRAMME_ICONS[index] ?? Briefcase
                  return (
                    <li key={item} className="flex items-center gap-3 rounded-[1.25rem] bg-white p-4 shadow-sm">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="text-sm font-semibold leading-snug text-ink">{item}</p>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-ink">
          Meet institutional representatives to understand their actual programme offerings, eligibility, fees,
          scholarships and admission processes.
        </p>
      </section>

      {/* Schedule */}
      <section className="px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-soft-cream px-6 py-14 md:px-10 md:py-16">
          <SectionHeading
            eyebrow={`${expoDetails.dateLabel} · 10 hours`}
            lead="Event"
            highlight="schedule"
            description={`Doors open ${expoDetails.timeLabel}. Drop in at any time that suits you.`}
          />

          <ol className="relative mx-auto mt-12 max-w-3xl">
            <div
              className="absolute bottom-6 left-[1.375rem] top-6 w-0.5 bg-gradient-to-b from-brand-green via-brand-green to-brand-yellow sm:left-[10.875rem]"
              aria-hidden="true"
            />
            {SCHEDULE.map((slot, index) => {
              const Icon = SCHEDULE_ICONS[index] ?? Clock
              const isBreak = slot.activity === 'Break'
              return (
                <Reveal key={slot.time} delay={index * 60} as="li" className="relative pb-4 last:pb-0">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                    <p className="hidden whitespace-nowrap text-sm font-bold uppercase tracking-wide text-brand-green sm:block sm:w-32 sm:shrink-0 sm:text-right">
                      {slot.time}
                    </p>
                    <div className="flex items-center gap-4 sm:flex-1">
                      <span
                        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md ring-4 ring-soft-cream ${
                          isBreak ? 'bg-white text-muted-ink' : 'bg-brand-green text-warm-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div
                        className={`flex-1 rounded-[1.25rem] px-5 py-4 ${
                          isBreak ? 'border border-dashed border-neutral-border bg-transparent' : 'bg-white shadow-sm'
                        }`}
                      >
                        <p className="whitespace-nowrap text-xs font-bold uppercase tracking-wide text-brand-green sm:hidden">
                          {slot.time}
                        </p>
                        <p className={`font-semibold ${isBreak ? 'text-muted-ink' : 'text-ink'}`}>{slot.activity}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ol>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-ink">
            Proposed programme. The expo remains open throughout the 10 AM – 8 PM period, so you can visit at any time.
          </p>
        </div>
      </section>

      <AdmissionsGallery
        heading="Previous events by"
        highlight="Best Career Counselling"
        description="Students, parents and university representatives at education events we've organised and been part of."
        pastEvents={PAST_EVENTS}
        className="py-6 md:py-8"
      />

      <FAQSection faqs={bestMbaExpo2026Faqs} className="py-6 md:py-8" />

      {/* Closing CTA */}
      <section className="px-4 py-6 md:px-8 md:py-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-green px-6 py-14 text-center text-warm-white md:px-10 md:py-16">
          <Reveal className="relative mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">Get in touch</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-[44px]">
              <span className="block">Explore your future. Meet your college.</span>{' '}
              <span className="block text-brand-yellow">Make your move.</span>
            </h2>
            <p className="mt-4 text-warm-white/60">
              <span className="font-semibold text-warm-white">Best Career Counselling</span> – Organiser of Best MBA
              Expo 2026, Surat.
            </p>
            <ul className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 text-left text-sm sm:grid-cols-2">
              {[
                { icon: Phone, label: 'Phone / WhatsApp', value: expoDetails.phoneDisplay, href: expoDetails.phoneHref },
                { icon: CalendarDays, label: 'Event date', value: expoDetails.shortDateLabel },
                { icon: Clock, label: 'Event time', value: expoDetails.shortTimeLabel },
                { icon: MapPin, label: 'Venue', value: `${expoDetails.venueName}, Piplod` },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-warm-white/60">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          data-location="expo-contact-call"
                          className="mt-0.5 block font-semibold leading-snug underline-offset-4 hover:text-brand-yellow hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 font-semibold leading-snug">{item.value}</p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="mx-auto mt-3 grid max-w-2xl gap-3 sm:grid-cols-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-location="expo-open-in-maps"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow sm:h-auto sm:py-2.5"
              >
                <MapPinned className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
              </a>
              <a
                href="/events/best-mba-expo-2026.ics"
                download="best-mba-expo-2026.ics"
                data-location="expo-add-to-calendar"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow sm:h-auto sm:py-2.5"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                Add to calendar
              </a>
              <ShareButton
                {...SHARE_DATA}
                location="expo-contact-share"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow sm:h-auto sm:py-2.5"
              />
            </div>
            {/* Full-width, equal buttons on phones; natural-width centred row from sm up. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
              <RegisterLink className="h-12 w-full justify-center sm:h-auto sm:w-auto" />
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-location="expo-final-whatsapp"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white/10 pl-2 pr-5 text-sm font-semibold text-warm-white transition-colors hover:bg-white/15 sm:h-auto sm:w-auto sm:py-2.5"
              >
                <PillCtaEndcap tone="yellow" icon={ExternalLink} />
                WhatsApp {expoDetails.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      {/* Registration */}
      <section id="register" className="scroll-mt-24 px-4 py-6 md:px-8 md:py-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-green px-6 py-12 text-warm-white md:px-10 md:py-16">
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">
                <span className="h-px w-6 bg-brand-yellow" aria-hidden="true" />
                Free registration
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">
                Register for <span className="text-brand-yellow">free!</span>
              </h2>
              <p className="mt-4 max-w-md text-warm-white/70">
                Pre-register for Best MBA Expo 2026 and explore your future in management education.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {REGISTRATION_PERKS.map((perk) => {
                  const Icon = perk.icon
                  return (
                    <li
                      key={perk.title}
                      className="flex gap-4 rounded-[1.25rem] bg-white/5 p-4 transition-colors hover:bg-white/10 sm:block"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold sm:mt-3">{perk.title}</p>
                        <p className="mt-1 text-sm text-warm-white/60">{perk.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <p className="mt-8 text-lg font-bold text-brand-yellow">Your MBA journey starts here!</p>
            </Reveal>
            <Reveal delay={100}>
              <EventRegistrationForm className="rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] sm:p-8" />
            </Reveal>
          </div>
        </div>
      </section>

      <OrganiserStats />
    </>
  )
}
