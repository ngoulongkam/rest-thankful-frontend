import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('shows the cafe name as the main heading', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Rest & Be Thankful Cafe' }),
    ).toBeInTheDocument()
  })

  it('has a hero image with alt text', () => {
    render(<Hero />)
    const photo = screen.getByRole('img')

    // The photo (or the placeholder shown when the photo file is missing)
    // must always describe itself
    expect(photo.getAttribute('alt')).toMatch(/inside the cafe|placeholder/i)
    // The first photo on the page must load straight away, not lazily
    expect(photo).not.toHaveAttribute('loading', 'lazy')
  })

  it('has a "Find us" link to the location section', () => {
    render(<Hero />)

    expect(screen.getByRole('link', { name: 'Find us' })).toHaveAttribute(
      'href',
      '#location',
    )
  })
})
