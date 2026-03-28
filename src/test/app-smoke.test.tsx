import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './render-route'

describe('app shell', () => {
  it('renders the landing page and safety notice', () => {
    renderRoute('/')

    expect(
      screen.getByRole('heading', {
        name: /manage the parts you can document/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/users must comply with local law/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /open dashboard/i })).toBeInTheDocument()
  })
})
