import { render, screen, within } from '@testing-library/react'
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

  it('has a menu with a link to every section, and each link has a matching section', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')

    expect(links.map((link) => link.textContent)).toEqual([
      'About',
      'Gallery',
      'Hours',
      'Contact',
      'Location',
    ])
    for (const link of links) {
      const id = link.getAttribute('href')!.slice(1)
      expect(container.querySelector(`#${id}`), `section #${id}`).toBeInTheDocument()
    }
  })

  it('shows every section on the one page', () => {
    render(<App />)

    for (const name of ['About us', 'Gallery', 'Opening hours', 'Find us', 'Contact']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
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
