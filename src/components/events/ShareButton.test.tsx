import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ShareButton } from './ShareButton'

const props = { title: 'Expo', text: 'Come along', url: 'https://example.com/events/expo' }

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('ShareButton', () => {
  it('opens the native share sheet with the title, text and link when supported', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'share', { value: share, configurable: true })
    Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true })

    await userEvent.setup().click(renderButton())
    expect(share).toHaveBeenCalledWith(props)

    Reflect.deleteProperty(navigator, 'share')
    Reflect.deleteProperty(navigator, 'canShare')
  })

  it('does nothing when the visitor closes the share sheet', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('cancelled', 'AbortError'))
    Object.defineProperty(navigator, 'share', { value: share, configurable: true })
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')

    await user.click(renderButton())
    expect(share).toHaveBeenCalled()
    expect(writeText).not.toHaveBeenCalled()
    expect(screen.getByRole('button')).toHaveTextContent('Share this event')

    Reflect.deleteProperty(navigator, 'share')
  })

  it('copies the link instead when the Web Share API is not available', async () => {
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')

    await user.click(renderButton())
    expect(writeText).toHaveBeenCalledWith(props.url)
    expect(await screen.findByRole('button', { name: /link copied/i })).toBeInTheDocument()
  })
})

function renderButton() {
  render(<ShareButton {...props} />)
  return screen.getByRole('button', { name: /share this event/i })
}
