import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Gallery } from './Gallery'

describe('Gallery', () => {
  it('has a "Gallery" section', () => {
    render(<Gallery />)

    expect(screen.getByRole('heading', { level: 2, name: 'Gallery' })).toBeInTheDocument()
  })

  it('shows photos that all have alt text and load lazily, or a message when there are none', () => {
    render(<Gallery />)

    // The photos are kept out of git, so on a fresh clone there may be none
    const images = screen.queryAllByRole('img')
    if (images.length === 0) {
      expect(screen.getByText('Photos coming soon.')).toBeInTheDocument()
      return
    }
    for (const image of images) {
      expect(image.getAttribute('alt')).toBeTruthy()
      expect(image).toHaveAttribute('loading', 'lazy')
      expect(image).toHaveAttribute('width')
      expect(image).toHaveAttribute('height')
    }
  })
})
