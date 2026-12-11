import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { OpeningHours } from './OpeningHours'

describe('OpeningHours', () => {
  it('has an "Opening hours" section', () => {
    render(<OpeningHours />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Opening hours' }),
    ).toBeInTheDocument()
  })

  it('shows the hours and the January closure', () => {
    render(<OpeningHours />)

    expect(screen.getByText('Every day, 10am to 5pm')).toBeInTheDocument()
    expect(
      screen.getByText('Closed in January. Usually reopens from February.'),
    ).toBeInTheDocument()
  })
})
