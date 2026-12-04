import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BestMbaExpo2026 from './BestMbaExpo2026'

describe('BestMbaExpo2026 page', () => {
  it('renders the event hero, details, institutions, registration form and SEO', () => {
    const { container } = render(
      <MemoryRouter>
        <BestMbaExpo2026 />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: /best mba expo 2026/i })).toBeInTheDocument()
    expect(screen.getAllByText(/sunday, 20 december 2026/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: /participating institutions/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /brookstone institute of global studies/i })).toHaveAttribute(
      'href',
      'https://www.brookstone.ae/?utm_source=bestcareercounselling.com&utm_medium=referral&utm_campaign=best-mba-expo-2026',
    )
    expect(screen.queryByText(/mega mba conclave/i)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /event schedule/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /register now/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /register for free/i })[0]).toHaveAttribute('href', '#register')
    const calendarLinks = screen.getAllByRole('link', { name: /add to calendar/i })
    expect(calendarLinks).toHaveLength(2)
    calendarLinks.forEach((link) => expect(link).toHaveAttribute('href', '/events/best-mba-expo-2026.ics'))
    expect(screen.getByRole('link', { name: /open in google maps/i })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps'),
    )
    expect(screen.getAllByRole('link', { name: '+91 8758175187' }).every((a) => a.getAttribute('href') === 'tel:+918758175187')).toBe(true)
    expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://bestcareercounselling.com/og/best-mba-expo-2026.png',
    )
    expect(document.title).toBe('Best MBA Expo 2026 Surat – Meet 20+ Colleges')
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://bestcareercounselling.com/events/best-mba-expo-2026',
    )

    const schemas = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
      JSON.parse(s.textContent ?? '{}'),
    )
    const event = schemas.find((schema) => schema['@type'] === 'EducationEvent')
    expect(event.startDate).toBe('2026-12-20T10:00:00+05:30')
    expect(event.location.name).toBe('1990 By Crazy Bite')
    expect(event.isAccessibleForFree).toBe(true)
    expect(schemas.some((schema) => schema['@type'] === 'FAQPage')).toBe(true)
  })
})
