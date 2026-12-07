import { Link } from 'react-router-dom'
import { CalendarDays, Clock } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { PillCtaEndcap } from '@/components/ui/pill-cta-endcap'
import { expoDetails } from '@/data/bestMbaExpo2026'

const EXPO_PATH = '/events/best-mba-expo-2026'

// Minimal home-page banner for Best MBA Expo 2026: name, date and time, and a link to the event page.
export function ExpoPromo() {
  return (
    <section className="px-4 pt-[72px] md:px-8 md:pt-[88px]" aria-labelledby="expo-promo-heading">
      <Reveal className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-brand-green p-7 text-warm-white sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="expo-promo-heading" className="text-3xl font-bold leading-tight md:text-4xl">
              Best MBA Expo 2026 <span className="text-brand-yellow">Surat</span>
            </h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-warm-white/80">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                {expoDetails.dateLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                {expoDetails.timeLabel}
              </span>
            </p>
          </div>

          <Link
            to={EXPO_PATH}
            data-location="home-expo-promo"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-brand-yellow py-2.5 pl-6 pr-2 text-sm font-semibold text-ink transition-all duration-300 hover:bg-brand-yellow/90 hover:shadow-[0_10px_30px_-8px_rgba(255,204,1,0.5)]"
          >
            View event details
            <PillCtaEndcap tone="dark" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
