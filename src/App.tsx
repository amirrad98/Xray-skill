import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './app/routes'
import { SettingsProvider } from './app/settings-provider'

const basename =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/$/, '')

const router = createBrowserRouter(routes, { basename })

export default function App() {
  return (
    <SettingsProvider>
      <RouterProvider router={router} />
    </SettingsProvider>
  )
}
