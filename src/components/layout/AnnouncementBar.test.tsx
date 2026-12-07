import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AnnouncementBar } from './AnnouncementBar'

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AnnouncementBar />
    </MemoryRouter>,
  )
}

afterEach(() => {
  vi.useRealTimers()
})

describe('AnnouncementBar', () => {
  it('renders the seasonal message', () => {
    renderAt()
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('dismisses when the close button is clicked', async () => {
    renderAt()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /dismiss/i }))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('promotes the expo, linking to its page, while it is upcoming', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-07T10:00:00+05:30'))
    renderAt('/')
    expect(screen.getByRole('link', { name: /best mba expo 2026.*register now/i })).toHaveAttribute(
      'href',
      '/events/best-mba-expo-2026',
    )
  })

  it('shows the seasonal message instead on the expo page itself', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-07T10:00:00+05:30'))
    renderAt('/events/best-mba-expo-2026')
    expect(screen.queryByRole('link', { name: /register now/i })).not.toBeInTheDocument()
  })

  it('goes back to the seasonal message after the expo', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-22T10:00:00+05:30'))
    renderAt('/')
    expect(screen.queryByRole('link', { name: /register now/i })).not.toBeInTheDocument()
  })
})
