import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EventRegistrationForm } from './EventRegistrationForm'
import { ENTRY } from '@/lib/leadsForm'

describe('EventRegistrationForm', () => {
  let sendBeaconSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    sendBeaconSpy = vi.spyOn(navigator, 'sendBeacon').mockReturnValue(true)
  })

  afterEach(() => {
    sendBeaconSpy.mockRestore()
  })

  it('requires name, a valid mobile number and consent before saving', async () => {
    const user = userEvent.setup()
    render(<EventRegistrationForm />)

    await user.click(screen.getByRole('button', { name: /register now/i }))
    expect(await screen.findByText(/name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/mobile number is required/i)).toBeInTheDocument()
    expect(screen.getByText(/please agree/i)).toBeInTheDocument()
    expect(sendBeaconSpy).not.toHaveBeenCalled()
  })

  it('saves the registration, opens WhatsApp, and shows calendar, share and WhatsApp buttons', async () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue({} as Window)
    const user = userEvent.setup()
    render(<EventRegistrationForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Aarav Shah')
    await user.type(screen.getByLabelText(/mobile number/i), '9876543210')
    await user.type(screen.getByLabelText(/email address/i), 'aarav@example.com')
    await user.selectOptions(screen.getByLabelText(/current qualification/i), 'BBA')
    await user.selectOptions(screen.getByLabelText(/graduation year/i), '2026')
    await user.selectOptions(screen.getByLabelText(/interested course/i), 'MBA')
    await user.selectOptions(screen.getByLabelText(/approximate budget/i), '₹5–10 Lakh')
    await user.selectOptions(screen.getByLabelText(/preferred college location/i), 'Pune')
    await user.type(screen.getByLabelText(/your city/i), 'Surat')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /register now/i }))

    expect(await screen.findByText(/you're registered, aarav shah/i)).toBeInTheDocument()
    // WhatsApp opens in a new tab straight away, with the details the visitor filled in.
    expect(openSpy).toHaveBeenCalledWith(expect.stringContaining('https://wa.me/'), '_blank')
    const message = new URL(openSpy.mock.calls[0][0] as string).searchParams.get('text')
    expect(message).toBe(
      "Hi, I've registered for Best MBA Expo 2026 (20 December, Surat).\n\nName: Aarav Shah\nMobile: 9876543210\nEmail: aarav@example.com\nQualification: BBA\nGraduation Year: 2026\nInterested Course: MBA\nBudget: ₹5–10 Lakh\nPreferred College Location: Pune\nCity: Surat",
    )
    // Next steps on the thank-you screen.
    expect(screen.getByRole('link', { name: /add to calendar/i })).toHaveAttribute('href', '/events/best-mba-expo-2026.ics')
    expect(screen.getByRole('button', { name: /share this event/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /send confirmation by whatsapp/i })).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me'),
    )
    openSpy.mockRestore()

    expect(sendBeaconSpy).toHaveBeenCalledTimes(1)
    const params = sendBeaconSpy.mock.calls[0][1] as URLSearchParams
    expect(params.get(ENTRY.name)).toBe('Aarav Shah')
    expect(params.get(ENTRY.phone)).toBe('9876543210')
    expect(params.get(ENTRY.email)).toBe('aarav@example.com')
    expect(params.get(ENTRY.form_id)).toBe('best-mba-expo-2026')
    expect(params.get(ENTRY.notes)).toBe(
      'Event: Best MBA Expo 2026\nQualification: BBA\nGraduation Year: 2026\nInterested Course: MBA\nBudget: ₹5–10 Lakh\nPreferred College Location: Pune\nCity: Surat',
    )
  })
})
