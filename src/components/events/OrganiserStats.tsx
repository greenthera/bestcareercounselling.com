import { CalendarClock, MapPin, Star, Users, type LucideIcon } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { Reveal } from '@/components/ui/reveal'

interface Stat {
  value: number
  suffix: string
  label: string
  detail?: string
  icon: LucideIcon
}

// Same figures as the site-wide TrustStrip, so the numbers match everywhere.
const STATS: Stat[] = [
  { value: 30, suffix: '+', label: 'Years in career guidance', detail: 'Guiding families since 1996', icon: CalendarClock },
  { value: 100000, suffix: '+', label: 'Students guided', detail: 'Across streams, degrees and careers', icon: Users },
  { value: 950, suffix: '+', label: '5-star Google reviews', detail: '5.0 rating on Google', icon: Star },
  { value: 4, suffix: '', label: 'Cities served', icon: MapPin },
]

function StatCard({ stat, start, index }: { stat: Stat; start: boolean; index: number }) {
  const count = useCountUp(stat.value, { start })
  // Before the count-up starts (and in the prerendered HTML) show the real figure, not 0.
  const shown = start ? count : stat.value
  const Icon = stat.icon

  return (
    <Reveal delay={index * 80} as="li">
      <div className="flex h-full flex-col rounded-[1.4rem] border border-neutral-border bg-white p-4 shadow-sm sm:rounded-[1.6rem] sm:p-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow text-ink sm:h-11 sm:w-11">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-4 text-xl font-bold tabular-nums text-brand-green min-[400px]:text-2xl sm:mt-5 sm:text-4xl md:text-5xl">
          {shown.toLocaleString('en-IN')}
          {stat.suffix}
        </p>
        <p className="mt-1.5 text-sm font-semibold leading-snug text-ink sm:mt-2 sm:text-base">{stat.label}</p>
        {stat.detail && <p className="mt-1 hidden text-sm text-muted-ink sm:block">{stat.detail}</p>}
      </div>
    </Reveal>
  )
}

export function OrganiserStats() {
  const { ref, isInView } = useInView<HTMLUListElement>()

  return (
    <section className="px-4 py-6 md:px-8 md:py-8" aria-labelledby="organiser-stats-heading">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-soft-cream px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 isolate transform-gpu">
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-yellow/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:items-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
              <span className="h-px w-6 bg-brand-green" aria-hidden="true" />
              The organiser
            </p>
            <h2 id="organiser-stats-heading" className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              Best Career Counselling <span className="text-brand-green">in numbers</span>
            </h2>
            <p className="mt-3 text-muted-ink">
              Kishan &amp; Meeta Patel have spent three decades helping students and parents make informed education
              and career decisions.
            </p>
          </Reveal>

          <ul ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4">
            {STATS.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} start={isInView} index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
