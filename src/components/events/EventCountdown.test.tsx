import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EventCountdown } from './EventCountdown'

const START = '2026-12-20T10:00:00+05:30'
const END = '2026-12-20T20:00:00+05:30'

describe('EventCountdown', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows days, hours and minutes left before the event', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-18T08:30:00+05:30'))
    render(<EventCountdown start={START} end={END} />)
    expect(screen.getByRole('timer')).toHaveAccessibleName('2 days, 1 hours and 30 minutes to go')
  })

  it('says the event is happening while it is on', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-20T12:00:00+05:30'))
    render(<EventCountdown start={START} end={END} />)
    expect(screen.getByText(/happening now/i)).toBeInTheDocument()
  })

  it('says the event has ended afterwards', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-21T09:00:00+05:30'))
    render(<EventCountdown start={START} end={END} />)
    expect(screen.getByText(/this event has ended/i)).toBeInTheDocument()
  })
})
