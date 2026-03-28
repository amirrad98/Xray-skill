import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { plannerStorageKey, type PlannerStep } from '../data/planner'
import { renderRoute } from './render-route'

describe('deployment planner', () => {
  it('persists checklist status changes to local storage', async () => {
    window.localStorage.clear()
    const user = userEvent.setup()

    renderRoute('/planner')

    await user.click(screen.getAllByRole('button', { name: /done/i })[0])

    const stored = JSON.parse(
      window.localStorage.getItem(plannerStorageKey) ?? '[]',
    ) as PlannerStep[]

    expect(stored[0]?.status).toBe('done')
  })
})
