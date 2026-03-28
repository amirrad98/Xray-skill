import {
  Blocks,
  Database,
  Home,
  ListChecks,
  MoonStar,
  Network,
  Settings,
  ShieldCheck,
  SunMedium,
  Waypoints,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { useSettings } from '../app/settings-provider'
import { cn } from '../lib/cn'
import { SafetyBanner } from './SafetyBanner'

const navigation = [
  { icon: Home, label: 'Landing', to: '/' },
  { icon: Blocks, label: 'Dashboard', to: '/dashboard' },
  { icon: Network, label: 'Architecture', to: '/architecture' },
  { icon: ListChecks, label: 'Planner', to: '/planner' },
  { icon: Database, label: 'Inventory', to: '/inventory' },
  { icon: Waypoints, label: 'Profile Builder', to: '/profiles' },
  { icon: ShieldCheck, label: 'Clean IP', to: '/clean-ip' },
  { icon: Settings, label: 'Settings', to: '/settings' },
]

export function AppShell() {
  const { theme, toggleTheme } = useSettings()

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-5 px-4 py-4 md:px-6 md:py-6">
      <div className="grid flex-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel rounded-[32px] p-4 lg:sticky lg:top-6 lg:h-[calc(100svh-3rem)] lg:p-5">
          <div className="flex h-full flex-col gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] text-slate-950 shadow-[var(--shadow-soft)]">
                  <Waypoints className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Xray Ops Dashboard</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-soft)]">
                    Local-only workspace
                  </p>
                </div>
              </div>

              <button
                aria-label="Toggle theme"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--border-strong)]"
                onClick={toggleTheme}
                type="button"
              >
                {theme === 'dark' ? (
                  <SunMedium className="h-4 w-4" />
                ) : (
                  <MoonStar className="h-4 w-4" />
                )}
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
            </div>

            <nav aria-label="Primary" className="grid gap-2">
              {navigation.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'focus-ring flex items-center gap-3 rounded-[22px] border px-4 py-3 text-sm transition',
                      isActive
                        ? 'border-[var(--border-strong)] bg-[var(--surface-soft)] text-[var(--text)]'
                        : 'border-transparent text-[var(--text-muted)] hover:border-[var(--border)] hover:bg-[var(--surface-glass)] hover:text-[var(--text)]',
                    )
                  }
                  key={item.to}
                  to={item.to}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto rounded-[28px] border border-[var(--border)] bg-[var(--surface-glass)] p-4">
              <p className="eyebrow">Storage policy</p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                This dashboard stores only safe metadata and local mock data. Private
                keys, passwords, UUID secrets, and full URIs are intentionally excluded.
              </p>
            </div>
          </div>
        </aside>

        <main className="space-y-5">
          <SafetyBanner />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
