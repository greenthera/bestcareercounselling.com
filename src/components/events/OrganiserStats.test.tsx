import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { OrganiserStats } from './OrganiserStats'

describe('OrganiserStats', () => {
  it('shows the organiser figures (real values before any count-up starts)', () => {
    render(<OrganiserStats />)
    expect(screen.getByRole('heading', { name: /best career counselling in numbers/i })).toBeInTheDocument()
    expect(screen.getByText('30+')).toBeInTheDocument()
    expect(screen.getByText('1,00,000+')).toBeInTheDocument()
    expect(screen.getByText('950+')).toBeInTheDocument()
    expect(screen.getByText(/5-star google reviews/i)).toBeInTheDocument()
    expect(screen.getByText(/cities served/i)).toBeInTheDocument()
  })
})
