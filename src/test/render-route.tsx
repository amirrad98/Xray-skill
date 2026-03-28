import { render } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { routes } from '../app/routes'
import { SettingsProvider } from '../app/settings-provider'

export function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })

  return render(
    <SettingsProvider>
      <RouterProvider router={router} />
    </SettingsProvider>,
  )
}
