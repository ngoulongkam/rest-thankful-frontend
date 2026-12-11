import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { About } from './About'

describe('About', () => {
  it('has an "About us" section', () => {
    render(<About />)

    expect(screen.getByRole('heading', { level: 2, name: 'About us' })).toBeInTheDocument()
  })

  it('describes the cafe and where it is', () => {
    render(<About />)

    expect(screen.getByText(/coffee shop on Marine Drive in Llandudno/)).toBeInTheDocument()
    expect(screen.getByText(/Great Orme/)).toBeInTheDocument()
  })

  it('does not reuse the text copied from another website', () => {
    render(<About />)

    expect(screen.queryByText(/heart of gold/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/visitconwy/i)).not.toBeInTheDocument()
  })

  it('gives its photo alt text, if the photo is present', () => {
    render(<About />)

    // The photo is kept out of git, so it is optional
    for (const image of screen.queryAllByRole('img')) {
      expect(image.getAttribute('alt')).toBeTruthy()
    }
  })
})
