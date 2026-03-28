import { ArrowRight, Blocks, Database, ShieldCheck, Waypoints } from 'lucide-react'
import { MotionIn } from '../components/MotionIn'
import { LinkButton } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatusPill } from '../components/ui/StatusPill'

const conceptCards = [
  {
    title: 'VLESS',
    text: 'A lightweight protocol label for client and server expectations. This UI treats it as documentation vocabulary, not secret material.',
    icon: Waypoints,
  },
  {
    title: 'REALITY',
    text: 'Presented here only as a high-level disguise-layer concept. The dashboard does not turn that concept into a bypass guide.',
    icon: ShieldCheck,
  },
  {
    title: 'TLS fallback',
    text: 'Track fallback profile families such as VLESS + TLS without generating full connection links.',
    icon: Blocks,
  },
  {
    title: 'Clean IP concept',
    text: 'Explain reachability, blocking, and reputation in practical terms without overselling any single label.',
    icon: Database,
  },
]

export function LandingPage() {
  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="overflow-hidden rounded-[36px] p-0">
          <div className="grid gap-8 p-6 md:p-8 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <StatusPill label="Educational only" tone="warning" />
              <PageHeader
                actions={
                  <>
                    <LinkButton to="/dashboard" variant="primary">
                      Open dashboard
                      <ArrowRight className="h-4 w-4" />
                    </LinkButton>
                    <LinkButton to="/architecture" variant="ghost">
                      View architecture
                    </LinkButton>
                  </>
                }
                description="A polished local workspace for understanding Xray / VLESS concepts, tracking setup work, and documenting safe metadata without exposing keys, passwords, or full connection URIs."
                eyebrow="Private deployment workflow"
                title="Manage the parts you can document, not the secrets you should never store."
              />
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-[32px] border border-[var(--border)] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_45%),linear-gradient(180deg,rgba(15,23,42,0.22),rgba(15,23,42,0))] p-6">
              <div className="grid gap-4">
                {[
                  ['Policy boundary', 'Local-only storage'],
                  ['Fallback tracking', 'VLESS + TLS notes'],
                  ['Profile output', 'Summary card only'],
                  ['Checklist state', 'Not started / In progress / Done'],
                ].map(([label, value], index) => (
                  <div
                    className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4"
                    key={label}
                  >
                    <p className="text-xs uppercase tracking-[0.26em] text-[var(--text-soft)]">
                      0{index + 1}
                    </p>
                    <p className="mt-2 text-sm text-[var(--text-soft)]">{label}</p>
                    <p className="mt-3 text-lg font-semibold text-[var(--text)]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </MotionIn>

      <section className="space-y-4">
        <SectionHeading
          description="Each card keeps the explanation conceptual and defensive. The app is for planning and documentation, not for generating operational bypass artifacts."
          eyebrow="Core concepts"
          title="What this dashboard covers"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {conceptCards.map((card, index) => (
            <MotionIn delay={index * 0.05} key={card.title}>
              <Card className="h-full rounded-[28px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-strong)]">
                  <card.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{card.text}</p>
              </Card>
            </MotionIn>
          ))}
        </div>
      </section>
    </div>
  )
}
