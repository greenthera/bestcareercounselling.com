import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ExpoPromo } from './ExpoPromo'

describe('ExpoPromo', () => {
  it('shows the expo name, date and time, and links to the event page', () => {
    render(
      <MemoryRouter>
        <ExpoPromo />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 2, name: /best mba expo 2026 surat/i })).toBeInTheDocument()
    expect(screen.getByText('Sunday, 20 December 2026')).toBeInTheDocument()
    expect(screen.getByText('10:00 AM – 8:00 PM')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view event details/i })).toHaveAttribute('href', '/events/best-mba-expo-2026')
  })
})
