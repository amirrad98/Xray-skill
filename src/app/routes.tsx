import type { RouteObject } from 'react-router-dom'
import { AppShell } from '../components/AppShell'
import { DeploymentPlannerPage } from '../features/planner/DeploymentPlannerPage'
import { ServerInventoryPage } from '../features/inventory/ServerInventoryPage'
import { ArchitecturePage } from '../pages/architecture-page'
import { CleanIpPage } from '../pages/clean-ip-page'
import { DashboardPage } from '../pages/dashboard-page'
import { LandingPage } from '../pages/landing-page'
import { ProfileBuilderPage } from '../pages/profile-builder-page'
import { SettingsPage } from '../pages/settings-page'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'architecture', element: <ArchitecturePage /> },
      { path: 'planner', element: <DeploymentPlannerPage /> },
      { path: 'inventory', element: <ServerInventoryPage /> },
      { path: 'profiles', element: <ProfileBuilderPage /> },
      { path: 'clean-ip', element: <CleanIpPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
]
