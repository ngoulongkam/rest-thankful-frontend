import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Location } from './Location'

describe('Location', () => {
  it('has a "Find us" section', () => {
    render(<Location />)

    expect(screen.getByRole('heading', { level: 2, name: 'Find us' })).toBeInTheDocument()
  })

  it('shows the address', () => {
    render(<Location />)

    expect(screen.getByText('Marine Drive')).toBeInTheDocument()
    expect(screen.getByText('Llandudno')).toBeInTheDocument()
    expect(screen.getByText('LL30 2XD')).toBeInTheDocument()
  })

  it('links to Google Maps safely', () => {
    render(<Location />)
    const link = screen.getByRole('link', { name: /google maps/i })

    expect(link.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\//)
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
