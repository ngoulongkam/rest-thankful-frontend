import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ExternalLink } from './ExternalLink'

describe('ExternalLink', () => {
  it('opens safely in a new tab', () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>)
    const link = screen.getByRole('link', { name: /example/i })

    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('tells screen reader users that it opens in a new tab', () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>)

    expect(
      screen.getByRole('link', { name: 'Example (opens in a new tab)' }),
    ).toBeInTheDocument()
  })
})
