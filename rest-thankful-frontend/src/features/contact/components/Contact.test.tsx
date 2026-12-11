import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Contact } from './Contact'

describe('Contact', () => {
  it('has a "Contact" section', () => {
    render(<Contact />)

    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument()
  })

  it('has a phone link that can be tapped to call', () => {
    render(<Contact />)

    expect(screen.getByRole('link', { name: '01492 870 004' })).toHaveAttribute(
      'href',
      'tel:+441492870004',
    )
  })

  it('has no contact form', () => {
    render(<Contact />)

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
