import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './render-route'

describe('profile builder', () => {
  it('warns when a value looks like a secret', async () => {
    const user = userEvent.setup()

    renderRoute('/profiles')

    await user.clear(screen.getByLabelText(/short id placeholder marker/i))
    await user.type(
      screen.getByLabelText(/short id placeholder marker/i),
      'vless://example-secret',
    )

    expect(screen.getByText(/possible secret detected/i)).toBeInTheDocument()
  })
})
