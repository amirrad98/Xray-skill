import { ShieldAlert } from 'lucide-react'
import { Card } from './ui/Card'

export function SafetyBanner() {
  return (
    <Card className="rounded-[24px] border-[var(--border-strong)] bg-[linear-gradient(135deg,rgba(245,158,11,0.08),rgba(45,212,191,0.08))] p-4 shadow-none">
      <div className="flex flex-col gap-3 md:flex-row md:items-start">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/12 text-amber-300">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">
            Safety Notice
          </p>
          <p className="max-w-4xl text-sm leading-6 text-[var(--text-muted)]">
            This dashboard is educational and defensive. It avoids bypass tactics,
            stealth tuning, exploit steps, and secret material. Users must comply with
            local law, provider terms, and platform policy.
          </p>
        </div>
      </div>
    </Card>
  )
}
