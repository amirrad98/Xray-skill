import { AlertTriangle, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS } from '../app/storage-keys'
import { MotionIn } from '../components/MotionIn'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatusPill } from '../components/ui/StatusPill'

type ProfileDraft = {
  host: string
  port: string
  securityType: string
  serverLabel: string
  serverName: string
  shortId: string
  transportType: string
}

const defaultDraft: ProfileDraft = {
  serverLabel: 'Primary relay',
  host: '198.51.100.24',
  port: '443',
  transportType: 'tcp',
  securityType: 'reality',
  serverName: 'edge.example.invalid',
  shortId: 'demo-id',
}

function looksSensitive(value: string) {
  const normalized = value.trim().toLowerCase()
  return (
    normalized.startsWith('vless://') ||
    normalized.startsWith('vmess://') ||
    normalized.includes('private key') ||
    normalized.includes('begin ') ||
    /[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i.test(normalized) ||
    /[a-z0-9+/_=-]{40,}/i.test(normalized)
  )
}

function readInitialDraft() {
  if (typeof window === 'undefined') {
    return defaultDraft
  }

  const raw = window.localStorage.getItem(STORAGE_KEYS.profileDraft)
  if (!raw) {
    return defaultDraft
  }

  try {
    return { ...defaultDraft, ...(JSON.parse(raw) as Partial<ProfileDraft>) }
  } catch {
    return defaultDraft
  }
}

export function ProfileBuilderPage() {
  const [draft, setDraft] = useState<ProfileDraft>(readInitialDraft)

  useEffect(() => {
    const onReset = () => setDraft(defaultDraft)
    window.addEventListener('xray-ops:reset-demo-data', onReset)
    return () => window.removeEventListener('xray-ops:reset-demo-data', onReset)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profileDraft, JSON.stringify(draft))
  }, [draft])

  const sensitiveWarning = useMemo(
    () => Object.values(draft).some((value) => looksSensitive(value)),
    [draft],
  )

  const fields: Array<{ key: keyof ProfileDraft; label: string; hint: string }> = [
    { key: 'serverLabel', label: 'Server label', hint: 'Human-readable name only.' },
    { key: 'host', label: 'Host / IP', hint: 'Use a fake or redacted address in docs.' },
    { key: 'port', label: 'Port', hint: 'Display only; no link generation.' },
    { key: 'transportType', label: 'Transport type', hint: 'For profile classification.' },
    { key: 'securityType', label: 'Security type', hint: 'Conceptual label only.' },
    { key: 'serverName', label: 'SNI / server name placeholder', hint: 'Placeholder hostname only.' },
    { key: 'shortId', label: 'Short ID placeholder marker', hint: 'Do not paste real identifiers.' },
  ]

  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="rounded-[36px]">
          <PageHeader
            description="Create a safe profile summary for operators and teammates. The builder accepts only non-secret metadata and warns when inputs look like full URIs, private keys, or UUID secrets."
            eyebrow="Profile metadata"
            title="Connection profile builder"
          />
        </Card>
      </MotionIn>

      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="rounded-[30px]">
          <SectionHeading
            description="These fields are descriptive only. The builder never creates a connection URI."
            eyebrow="Input form"
            title="Safe fields"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label className="space-y-2" key={field.key}>
                <span className="text-sm font-semibold text-[var(--text)]">{field.label}</span>
                <input
                  aria-label={field.label}
                  className="focus-ring w-full rounded-[20px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)]"
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                  }
                  value={draft[field.key]}
                />
                <p className="text-xs leading-6 text-[var(--text-soft)]">{field.hint}</p>
              </label>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="rounded-[30px]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Preview summary</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                  Non-secret profile card
                </h2>
              </div>
              <StatusPill label={sensitiveWarning ? 'Review input' : 'Safe summary'} tone={sensitiveWarning ? 'warning' : 'done'} />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ['Server label', draft.serverLabel],
                ['Host / IP', draft.host],
                ['Port', draft.port],
                ['Transport', draft.transportType],
                ['Security', draft.securityType],
                ['SNI placeholder', draft.serverName],
                ['Short ID marker', draft.shortId],
              ].map(([label, value]) => (
                <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface-glass)] p-4" key={label}>
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-soft)]">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--text)]">{value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[30px]">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                  Output boundary
                </h2>
                <p className="text-sm leading-7 text-[var(--text-muted)]">
                  This builder is intentionally incomplete. It is for internal documentation and handoff, not for exporting share links or usable client bundles.
                </p>
              </div>
            </div>
          </Card>

          {sensitiveWarning ? (
            <Card className="rounded-[30px] border-[var(--border-strong)] bg-[linear-gradient(135deg,rgba(249,115,22,0.08),rgba(251,191,36,0.08))]">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/12 text-orange-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                    Possible secret detected
                  </h2>
                  <p className="text-sm leading-7 text-[var(--text-muted)]">
                    One or more fields look like a UUID, private key, share link, or another sensitive token. Replace it with a placeholder before saving the summary.
                  </p>
                </div>
              </div>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
