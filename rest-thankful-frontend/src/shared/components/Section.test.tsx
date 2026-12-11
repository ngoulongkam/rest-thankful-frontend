import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Section } from './Section'

describe('Section', () => {
  it('is a named region with a heading and a link target id', () => {
    const { container } = render(
      <Section id="demo" title="Demo title">
        <p>Content</p>
      </Section>,
    )

    expect(screen.getByRole('region', { name: 'Demo title' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Demo title' })).toBeInTheDocument()
    expect(container.querySelector('#demo')).toBeInTheDocument()
    expect(screen.getByText('Content')).toBeInTheDocument()
  })
})
