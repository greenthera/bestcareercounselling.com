import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './Layout'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="*" element={<p>page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('Layout mobile bottom bar', () => {
  it('shows the Call / WhatsApp / Book bar on regular pages', () => {
    renderAt('/')
    expect(screen.getByRole('navigation', { name: /quick actions/i })).toBeInTheDocument()
  })

  it('hides it on event pages and drops the floating WhatsApp button to the screen edge', () => {
    renderAt('/events/best-mba-expo-2026')
    expect(screen.queryByRole('navigation', { name: /quick actions/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /chat on whatsapp/i }).className).toContain('bottom-6')
  })
})
