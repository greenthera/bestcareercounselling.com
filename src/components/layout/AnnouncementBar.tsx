import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { getSeasonalMessage } from './seasonalMessage'
import { useToday } from '@/hooks/useToday'
import { expoDetails } from '@/data/bestMbaExpo2026'

const EXPO_PATH = '/events/best-mba-expo-2026'
// The last day the expo strip shows: the event day itself (useToday is day-rounded).
const EXPO_LAST_DAY = new Date(expoDetails.endDate).setUTCHours(0, 0, 0, 0)

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)
  const today = useToday()
  const { pathname } = useLocation()
  // No strip at all on the expo page itself: it has its own registration buttons.
  if (dismissed || pathname.startsWith(EXPO_PATH)) return null

  // Promote the expo until it's over, then fall back to the usual seasonal message.
  const showExpo = today.getTime() <= EXPO_LAST_DAY

  return (
    <div className="flex items-center justify-center gap-3 bg-brand-green px-4 py-2 text-center text-sm text-warm-white" role="status">
      {showExpo ? (
        <Link
          to={EXPO_PATH}
          data-location="announcement-bar-expo"
          className="group underline-offset-4 hover:underline"
        >
          <span className="font-semibold text-brand-yellow">Best MBA Expo 2026</span>
          <span className="text-warm-white/80">
            <span className="sm:hidden"> · 20 Dec ·</span>
            <span className="hidden sm:inline"> · Sun, 20 Dec · Surat · Free entry.</span>
          </span>{' '}
          <span className="font-semibold">
            Register now <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </Link>
      ) : (
        <span>{getSeasonalMessage(today)}</span>
      )}
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        className="shrink-0 rounded p-1 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow"
      >
        <X size={14} />
      </button>
    </div>
  )
}
