import { useEffect, useState } from 'react'
import { useHydrated } from '@/hooks/useHydrated'

interface EventCountdownProps {
  /** ISO start time, e.g. '2026-12-20T10:00:00+05:30'. */
  start: string
  /** ISO end time — after this the countdown is replaced by an "event has ended" note. */
  end: string
  /** 'dark' for a green background (default), 'light' for a white card. */
  tone?: 'dark' | 'light'
}

function remaining(ms: number) {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000))
  return {
    days: Math.floor(totalMinutes / 1440),
    hours: Math.floor((totalMinutes % 1440) / 60),
    minutes: totalMinutes % 60,
  }
}

// Counts down to the event. Renders nothing while prerendering / hydrating, since the
// time left depends on the visitor's clock and would otherwise cause a hydration
// mismatch (and bake a stale countdown into the static HTML).
export function EventCountdown({ start, end, tone = 'dark' }: EventCountdownProps) {
  const hydrated = useHydrated()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  if (!hydrated) return null

  const light = tone === 'light'
  const noteClass = light ? 'text-sm font-semibold text-brand-green' : 'text-sm font-semibold text-brand-yellow'

  const startMs = new Date(start).getTime()
  const endMs = new Date(end).getTime()

  if (now >= endMs) {
    return <p className={noteClass}>This event has ended. Thank you for joining us!</p>
  }
  if (now >= startMs) {
    return <p className={noteClass}>Happening now – walk in until 8 PM!</p>
  }

  const { days, hours, minutes } = remaining(startMs - now)
  const units = [
    { value: days, label: days === 1 ? 'Day' : 'Days' },
    { value: hours, label: hours === 1 ? 'Hour' : 'Hours' },
    { value: minutes, label: minutes === 1 ? 'Min' : 'Mins' },
  ]

  return (
    <div role="timer" aria-label={`${days} days, ${hours} hours and ${minutes} minutes to go`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${light ? 'text-muted-ink' : 'text-warm-white/60'}`}
      >
        Starts in
      </p>
      <div className="mt-2 grid grid-cols-3 gap-2" aria-hidden="true">
        {units.map((unit) => (
          <div key={unit.label} className={`rounded-xl px-2 py-2 text-center ${light ? 'bg-green-tint' : 'bg-white/10'}`}>
            <span
              className={`block text-2xl font-bold tabular-nums ${light ? 'text-brand-green' : 'text-brand-yellow'}`}
            >
              {unit.value}
            </span>
            <span className={`block text-[11px] ${light ? 'text-muted-ink' : 'text-warm-white/70'}`}>{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
