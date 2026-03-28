import { AlertTriangle, RotateCcw } from 'lucide-react'
import { useSettings } from '../app/settings-provider'
import { MotionIn } from '../components/MotionIn'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { Toggle } from '../components/ui/Toggle'

export function SettingsPage() {
  const { animationsEnabled, resetDemoData, setAnimationsEnabled, theme, toggleTheme } =
    useSettings()

  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="rounded-[36px]">
          <PageHeader
            description="Control the look and behavior of the dashboard, clear local demo data, and review the privacy boundary."
            eyebrow="Preferences"
            title="Settings"
          />
        </Card>
      </MotionIn>

      <div className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
        <Card className="rounded-[30px] space-y-4">
          <Toggle
            checked={theme === 'dark'}
            description="Dark mode is the default visual surface for this dashboard."
            label="Dark theme"
            onChange={toggleTheme}
          />
          <Toggle
            checked={animationsEnabled}
            description="Subtle motion is used for page entrances and diagrams."
            label="Animations"
            onChange={setAnimationsEnabled}
          />
        </Card>

        <Card className="rounded-[30px] space-y-6">
          <div className="space-y-2">
            <p className="eyebrow">Local controls</p>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
              Reset demo data
            </h2>
            <p className="text-sm leading-7 text-[var(--text-muted)]">
              This clears locally persisted checklist items, inventory records, and profile drafts. It does not create or delete any server-side data.
            </p>
          </div>
          <Button
            onClick={() => {
              if (window.confirm('Reset local demo data?')) {
                resetDemoData()
              }
            }}
            variant="ghost"
          >
            <RotateCcw className="h-4 w-4" />
            Reset local demo data
          </Button>
        </Card>
      </div>

      <Card className="rounded-[30px]">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
              Privacy notice
            </h2>
            <p className="text-sm leading-7 text-[var(--text-muted)]">
              All data remains in local browser storage for v1. The dashboard is designed for safe metadata only and should never be used to store private keys, UUID secrets, passwords, or complete connection URIs.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
