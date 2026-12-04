import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { VideoCarousel } from './VideoCarousel'

const VIDEOS = [
  { id: 'aaa', title: 'Video A', description: 'About video A' },
  { id: 'bbb', title: 'Video B' },
  { id: 'ccc', title: 'Video C', description: 'About video C' },
]

const currentCover = () => screen.getByRole('img', { name: /^video [abc]$/i })

describe('VideoCarousel', () => {
  it('shows the first video cover before the player loads', () => {
    render(<VideoCarousel videos={VIDEOS} />)
    expect(currentCover()).toHaveAccessibleName('Video A')
    expect(currentCover()).toHaveAttribute('src', 'https://i.ytimg.com/vi/aaa/oar2.jpg')
  })

  it('loops endlessly in both directions with the arrows', async () => {
    const user = userEvent.setup()
    render(<VideoCarousel videos={VIDEOS} />)

    await user.click(screen.getByRole('button', { name: 'Previous video' }))
    expect(currentCover()).toHaveAccessibleName('Video C')

    await user.click(screen.getByRole('button', { name: 'Next video' }))
    await user.click(screen.getByRole('button', { name: 'Next video' }))
    expect(currentCover()).toHaveAccessibleName('Video B')
  })

  it('jumps to a video from its dot', async () => {
    const user = userEvent.setup()
    render(<VideoCarousel videos={VIDEOS} />)
    await user.click(screen.getByRole('button', { name: 'Play Video C' }))
    expect(currentCover()).toHaveAccessibleName('Video C')
    expect(screen.getByRole('button', { name: 'Play Video C' })).toHaveAttribute('aria-current', 'true')
  })

  it('shows the current video title and description, and changes them with the video', async () => {
    const user = userEvent.setup()
    render(<VideoCarousel videos={VIDEOS} />)
    expect(screen.getByText('About video A')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next video' }))
    expect(screen.queryByText('About video A')).not.toBeInTheDocument()
    expect(screen.getAllByText('Video B').length).toBeGreaterThan(0)
  })
})
