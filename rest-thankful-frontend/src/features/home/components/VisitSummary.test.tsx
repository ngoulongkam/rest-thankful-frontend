import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { VisitSummary } from './VisitSummary'

describe('VisitSummary', () => {
  it('shows the opening hours and the January closure', () => {
    render(<VisitSummary />)

    expect(screen.getByText('Every day, 10am to 5pm')).toBeInTheDocument()
    expect(
      screen.getByText('Closed in January. Usually reopens from February.'),
    ).toBeInTheDocument()
  })

  it('shows the address', () => {
    render(<VisitSummary />)

    expect(screen.getByText('Marine Drive')).toBeInTheDocument()
    expect(screen.getByText('Llandudno')).toBeInTheDocument()
    expect(screen.getByText('LL30 2XD')).toBeInTheDocument()
  })

  it('has a phone link that can be tapped to call', () => {
    render(<VisitSummary />)

    expect(screen.getByRole('link', { name: '01492 870 004' })).toHaveAttribute(
      'href',
      'tel:+441492870004',
    )
  })

  it('links to Google Maps safely', () => {
    render(<VisitSummary />)
    const link = screen.getByRole('link', { name: /google maps/i })

    expect(link.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\//)
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('is the target of the #visit link', () => {
    const { container } = render(<VisitSummary />)

    expect(container.querySelector('#visit')).toBeInTheDocument()
  })
})
