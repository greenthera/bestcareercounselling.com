import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  GraduationCap,
  MapPin,
  Phone,
  Sparkles,
  Ticket,
  Briefcase,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { PillCtaEndcap } from '@/components/ui/pill-cta-endcap'
import { PageSeo } from '@/components/seo/PageSeo'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { ORGANIZATION_ID } from '@/components/seo/ids'
import { FAQSection } from '@/components/home/FAQSection'
import { AdmissionsGallery } from '@/components/online-admissions/AdmissionsGallery'
import { GoogleReviewsCarousel } from '@/components/trust/GoogleReviewsCarousel'
import { EventRegistrationForm } from '@/components/events/EventRegistrationForm'
import { EventCountdown } from '@/components/events/EventCountdown'
import { pageSeo } from '@/data/seo'
import { bestMbaExpo2026Faqs } from '@/data/faqs'
import {
  expoDetails,
  WHY_ATTEND,
  PAST_EVENTS,
  INSTITUTIONS,
  INSTITUTION_REGIONS,
  MBA_SPECIALISATIONS,
  OTHER_PROGRAMMES,
  SCHEDULE,
} from '@/data/bestMbaExpo2026'
import { buildGoogleMapsEmbedUrl, buildGoogleMapsSearchUrl } from '@/lib/maps'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_URL } from '@/lib/seo'

const seo = pageSeo.bestMbaExpo2026
const mapsUrl = buildGoogleMapsSearchUrl(expoDetails.mapQuery)
const mapEmbedUrl = buildGoogleMapsEmbedUrl(expoDetails.mapQuery)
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
  image: `${SITE_URL}/og-image.png`,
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

// Shown in the hero so visitors see who's participating straight away.
const HERO_INSTITUTIONS = INSTITUTIONS.slice(0, 8)

const EVENT_FACTS = [
  { icon: CalendarDays, label: 'Date', value: expoDetails.dateLabel },
  { icon: Clock, label: 'Time', value: expoDetails.timeLabel },
  { icon: MapPin, label: 'Venue', value: `${expoDetails.venueName}, Piplod, Surat` },
  { icon: Ticket, label: 'Entry', value: 'Free – pre-registration required' },
]

function RegisterLink({ className = '' }: { className?: string }) {
  return (
    <a
      href="#register"
      data-location="expo-register"
      className={`group inline-flex items-center gap-2 rounded-full bg-brand-yellow py-2.5 pl-6 pr-2 text-sm font-semibold text-ink transition-all duration-300 hover:bg-brand-yellow/90 hover:shadow-[0_10px_30px_-8px_rgba(255,204,1,0.5)] ${className}`}
    >
      Register for Free
      <PillCtaEndcap tone="dark" className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  )
}

export default function BestMbaExpo2026() {
  return (
    <>
      <PageSeo {...seo} />
      <JsonLd data={eventSchema} />
      <Breadcrumbs items={[{ label: 'Best MBA Expo 2026', path: seo.path }]} />

      {/* Hero */}
      <section className="px-4 pb-4 pt-8 md:px-8 md:pb-6 md:pt-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-6">
          <div className="flex animate-reveal-in flex-col justify-center rounded-[2rem] border border-neutral-border bg-white p-8 motion-reduce:animate-none lg:col-span-4 lg:p-11">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-green-tint px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-green">
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              Free entry · Pre-registration required
            </span>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-[46px]">
              Best MBA Expo 2026 –{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">Surat</span>
                <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-brand-yellow/70" aria-hidden="true" />
              </span>
            </h1>
            <p className="mt-4 text-xl font-semibold text-brand-green md:text-2xl">{expoDetails.tagline}</p>
            <p className="mt-1 text-sm font-medium text-muted-ink">
              Presented by <span className="font-semibold text-ink">Best Career Counselling</span>
            </p>
            <p className="mt-4 text-base text-muted-ink md:text-lg">
              Explore MBA, PGDM and management education opportunities from leading institutions across India and
              Dubai, all under one roof in Surat.
            </p>
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-green/60">Meet colleges like</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {HERO_INSTITUTIONS.map((institution) => (
                  <li
                    key={institution.name}
                    title={institution.name}
                    className="rounded-full bg-brand-yellow/25 px-3 py-1 text-xs font-bold tracking-wide text-ink"
                  >
                    {institution.short}
                  </li>
                ))}
                <li>
                  <a
                    href="#institutions"
                    className="inline-block rounded-full border border-brand-green/30 px-3 py-1 text-xs font-semibold text-brand-green transition-colors hover:bg-green-tint"
                  >
                    +{INSTITUTIONS.length - HERO_INSTITUTIONS.length} more
                  </a>
                </li>
              </ul>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <RegisterLink />
              <a
                href={expoDetails.phoneHref}
                data-location="expo-hero-call"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-border px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand-green hover:text-brand-green"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {expoDetails.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex animate-reveal-in flex-col justify-between rounded-[2rem] bg-brand-green p-8 text-warm-white [animation-delay:120ms] motion-reduce:animate-none lg:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">Save the date</p>
              <p className="mt-3 text-6xl font-bold leading-none">20</p>
              <p className="mt-1 text-2xl font-bold">December 2026</p>
              <p className="mt-1 text-warm-white/70">Sunday · {expoDetails.shortTimeLabel}</p>
              <div className="mt-6">
                <EventCountdown start={expoDetails.startDate} end={expoDetails.endDate} />
              </div>
            </div>
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                {expoDetails.venueName}, Dumas Road, Piplod, Surat
              </p>
              <p className="flex items-start gap-2">
                <Gift className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                Special benefits for the first 50 eligible pre-registered students
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Event details strip */}
      <section className="px-4 py-4 md:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_FACTS.map((fact, index) => {
            const Icon = fact.icon
            return (
              <Reveal key={fact.label} delay={index * 80}>
                <div className="flex h-full items-start gap-4 rounded-[1.6rem] border border-neutral-border bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-tint text-brand-green">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-green/60">{fact.label}</p>
                    <p className="mt-1 font-semibold text-ink">{fact.value}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Intro + why attend */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">
            Why <span className="text-brand-green">attend?</span>
          </h2>
          <p className="mt-3 font-semibold text-ink">
            Are you planning to pursue an MBA? Confused about which college to choose? Want to compare courses,
            understand admission requirements or speak directly with college representatives?
          </p>
          <p className="mt-2 text-muted-ink">
            Best MBA Expo 2026 brings multiple educational institutions together under one roof, giving students and
            parents an opportunity to explore management programmes, interact with admission representatives and
            receive personalised admission guidance.
          </p>
        </Reveal>

        <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_ATTEND.map((reason, index) => (
            <Reveal key={reason} delay={index * 70} as="li">
              <div className="flex h-full items-start gap-3 rounded-[1.6rem] border border-neutral-border bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                <p className="text-ink">{reason}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Participating institutions */}
      <section id="institutions" className="scroll-mt-24 px-4 py-8 md:px-8">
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
                          <span
                            className="flex h-11 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/25 px-1 text-[11px] font-bold tracking-wide text-ink"
                            aria-hidden="true"
                          >
                            {institution.short}
                          </span>
                          <div className="min-w-0">
                            {institution.url ? (
                              <a
                                href={institution.url}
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
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">
            Explore your future in <span className="text-brand-green">management</span>
          </h2>
          <p className="mt-2 text-muted-ink">
            Find the programme that matches your ambitions, across different specialisations and career pathways.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-4 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-[1.6rem] border border-neutral-border bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green text-warm-white">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold text-ink">MBA &amp; PGDM</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {MBA_SPECIALISATIONS.map((item) => (
                  <li key={item} className="rounded-full bg-green-tint px-3.5 py-1.5 text-sm text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-2">
            <div className="h-full rounded-[1.6rem] border border-neutral-border bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow text-ink">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold text-ink">Other management opportunities</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {OTHER_PROGRAMMES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-sm text-muted-ink">
          Meet institutional representatives to understand their actual programme offerings, eligibility, fees,
          scholarships and admission processes.
        </p>
      </section>

      {/* Schedule */}
      <section className="px-4 py-8 md:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-brand-green px-6 py-14 text-warm-white md:px-10 md:py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Event <span className="text-brand-yellow">schedule</span>
            </h2>
            <p className="mt-2 text-warm-white/60">
              {expoDetails.dateLabel} · {expoDetails.timeLabel} · 10 hours
            </p>
          </Reveal>

          <ol className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
            {SCHEDULE.map((slot, index) => (
              <Reveal key={slot.time} delay={index * 60} as="li">
                <div className="flex h-full items-center gap-4 rounded-[1.375rem] bg-white/5 p-4 transition-colors duration-300 hover:bg-white/10">
                  <span className="w-28 shrink-0 rounded-xl bg-brand-yellow px-3 py-2 text-center text-xs font-bold text-ink">
                    {slot.time}
                  </span>
                  <p className="font-semibold">{slot.activity}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-warm-white/60">
            Proposed programme. The expo remains open throughout the 10 AM – 8 PM period, so you can visit at any time.
          </p>
        </div>
      </section>

      {/* Registration */}
      <section id="register" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 md:px-8 md:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="text-3xl font-bold text-ink md:text-4xl">
              Register for <span className="text-brand-green">free!</span>
            </h2>
            <p className="mt-3 text-muted-ink">
              Pre-register for Best MBA Expo 2026 and explore your future in management education. Entry is free, and
              registering in advance reserves your visitor entry.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-[1.375rem] bg-soft-cream p-5">
              <Gift className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
              <p className="text-sm text-ink">
                <span className="font-semibold">Special promotional benefits</span> for the first 50 eligible
                pre-registered students, as per applicable college offers.
              </p>
            </div>
            <p className="mt-6 text-lg font-bold text-ink">Your MBA journey starts here!</p>
          </Reveal>
          <Reveal delay={100}>
            <EventRegistrationForm className="rounded-[2rem] border border-neutral-border bg-white p-6 shadow-sm sm:p-8" />
          </Reveal>
        </div>
      </section>

      {/* Venue */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">
            Visit the <span className="text-brand-green">venue</span>
          </h2>
          <p className="mt-2 text-muted-ink">
            Join us for a day of college discovery, career guidance and management education opportunities.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <Reveal className="flex h-full flex-col justify-center rounded-[1.6rem] border border-neutral-border bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green text-warm-white">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-xl font-bold text-ink">{expoDetails.venueName}</p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-location="expo-venue-directions"
              className="mt-2 block text-muted-ink transition-colors hover:text-brand-green hover:underline"
            >
              {expoDetails.fullAddress}
            </a>

            <div className="mt-5 space-y-2 border-t border-neutral-border pt-5 text-sm">
              <p className="flex items-center gap-2 text-ink">
                <CalendarDays className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                {expoDetails.dateLabel}
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Clock className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                {expoDetails.timeLabel}
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Ticket className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                Free registration
              </p>
              <a href={expoDetails.phoneHref} className="flex items-center gap-2 text-brand-green hover:underline">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {expoDetails.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-h-[280px] overflow-hidden rounded-[1.6rem] border border-neutral-border">
            <iframe
              title="Map showing the Best MBA Expo 2026 venue in Piplod, Surat"
              src={mapEmbedUrl}
              className="h-full min-h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Reveal>
        </div>
      </section>

      <AdmissionsGallery
        heading="Previous events by"
        highlight="Best Career Counselling"
        description="Students, parents and university representatives at education events we've organised and been part of."
        pastEvents={PAST_EVENTS}
      />

      <GoogleReviewsCarousel />

      <FAQSection faqs={bestMbaExpo2026Faqs} />

      {/* Closing CTA */}
      <section className="px-4 py-8 md:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-brand-green px-6 py-12 text-center text-warm-white md:px-10 md:py-14">
          <Reveal className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">Get in touch</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Explore your future. Meet your college. <span className="text-brand-yellow">Make your move.</span>
            </h2>
            <p className="mt-3 text-warm-white/60">
              <span className="font-semibold text-warm-white">Best Career Counselling</span> – Organiser of Best MBA
              Expo 2026, Surat.
            </p>
            <dl className="mx-auto mt-6 grid max-w-xl gap-3 text-left text-sm sm:grid-cols-2">
              {[
                { label: 'Phone / WhatsApp', value: expoDetails.phoneDisplay },
                { label: 'Event date', value: expoDetails.shortDateLabel },
                { label: 'Event time', value: expoDetails.shortTimeLabel },
                { label: 'Venue', value: `${expoDetails.venueName}, Piplod, Surat, Gujarat` },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/5 px-4 py-3">
                  <dt className="text-xs text-warm-white/60">{item.label}</dt>
                  <dd className="mt-0.5 font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <RegisterLink />
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-location="expo-final-whatsapp"
                className="group inline-flex items-center gap-2 rounded-full bg-white/10 py-2.5 pl-2 pr-5 text-sm font-semibold text-warm-white transition-colors hover:bg-white/15"
              >
                <PillCtaEndcap tone="yellow" icon={ExternalLink} />
                WhatsApp {expoDetails.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
