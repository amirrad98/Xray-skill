import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './app/routes'
import { SettingsProvider } from './app/settings-provider'

const router = createBrowserRouter(routes)

export default function App() {
  return (
    <SettingsProvider>
      <RouterProvider router={router} />
    </SettingsProvider>
  )
}
