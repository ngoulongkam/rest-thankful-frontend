import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('has the main page landmarks', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument() // <header>
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument() // <footer>
  })

  it('has exactly one main heading', () => {
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('has a skip link as the first thing a keyboard user reaches', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.tab()

    const skipLink = screen.getByRole('link', { name: 'Skip to main content' })
    expect(skipLink).toHaveFocus()
    expect(skipLink).toHaveAttribute('href', '#main')
  })

  it('shows the wordmark and keeps the full name available as text', () => {
    render(<App />)

    expect(
      screen.getByRole('link', { name: 'R & BT - Rest & Be Thankful Cafe' }),
    ).toBeInTheDocument()
  })
})
