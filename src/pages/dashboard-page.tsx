import { ArrowRight, Database, ListChecks, Network, ShieldCheck, Waypoints } from 'lucide-react'
import { MotionIn } from '../components/MotionIn'
import { LinkButton } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatusPill } from '../components/ui/StatusPill'

const workspaceCards = [
  {
    title: 'Architecture briefing',
    description: 'Review the layered client-to-server model and the difference between ordinary HTTPS, obvious tunnel signatures, and high-level disguise concepts.',
    icon: Network,
    status: 'Read first',
    tone: 'warning' as const,
    to: '/architecture',
  },
  {
    title: 'Deployment planner',
    description: 'Track setup work as a checklist with local persistence and simple operational states.',
    icon: ListChecks,
    status: 'Actionable',
    tone: 'in-progress' as const,
    to: '/planner',
  },
  {
    title: 'Server inventory',
    description: 'Keep mock server metadata organized without storing UUIDs, keys, passwords, or full URIs.',
    icon: Database,
    status: 'Local only',
    tone: 'neutral' as const,
    to: '/inventory',
  },
  {
    title: 'Profile builder',
    description: 'Build non-secret profile summaries for handoff and documentation while flagging suspicious inputs.',
    icon: Waypoints,
    status: 'Safe fields only',
    tone: 'done' as const,
    to: '/profiles',
  },
]

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="rounded-[36px]">
          <PageHeader
            description="Use this workspace as an operator-facing dashboard for planning, metadata hygiene, and internal explanation. It is intentionally narrow: no backend, no secret storage, and no detailed evasion playbooks."
            eyebrow="Ops overview"
            title="Dashboard command surface"
          />
        </Card>
      </MotionIn>

      <section className="space-y-4">
        <SectionHeading eyebrow="Workspace" title="Modules" />
        <div className="grid gap-4 xl:grid-cols-2">
          {workspaceCards.map((card, index) => (
            <MotionIn delay={index * 0.05} key={card.title}>
              <Card className="flex h-full flex-col gap-5 rounded-[28px]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-strong)]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <StatusPill label={card.status} tone={card.tone} />
                </div>
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-7 text-[var(--text-muted)]">
                    {card.description}
                  </p>
                </div>
                <div className="mt-auto">
                  <LinkButton to={card.to} variant="ghost">
                    Open module
                    <ArrowRight className="h-4 w-4" />
                  </LinkButton>
                </div>
              </Card>
            </MotionIn>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-[28px]">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
            Defensive framing
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--text-muted)]">
            <li>Document the workflow conceptually instead of as an evasion recipe.</li>
            <li>Store only safe metadata that helps operators stay organized.</li>
            <li>Separate labels and placeholders from secret material entirely.</li>
          </ul>
        </Card>

        <Card className="rounded-[28px]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
              What never gets saved
            </h2>
          </div>
          <ul className="mt-4 grid gap-3 text-sm leading-7 text-[var(--text-muted)]">
            <li>Private keys</li>
            <li>UUID secrets</li>
            <li>Passwords</li>
            <li>Full connection URIs</li>
          </ul>
        </Card>
      </section>
    </div>
  )
}
