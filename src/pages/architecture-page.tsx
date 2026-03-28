import { MotionIn } from '../components/MotionIn'
import { LinkButton } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ArchitectureSchematic, architectureNotes } from '../features/visuals'

const supportCards = [
  {
    title: 'Normal HTTPS',
    text: 'Routine browser traffic is the baseline comparison. The page uses it to explain what looks ordinary to networks that permit the destination.',
  },
  {
    title: 'Obvious VPN traffic',
    text: 'Some tunnel protocols are easier to classify because their metadata and behavior differ from common web sessions.',
  },
  {
    title: 'Disguise layer concept',
    text: 'The outer presentation can resemble normal HTTPS while the relay handles the session differently underneath. This stays conceptual here.',
  },
  {
    title: 'Partial connectivity',
    text: 'Blocked internet often still means some destinations or routes remain reachable. Connectivity is frequently uneven rather than fully absent.',
  },
]

export function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="rounded-[36px]">
          <PageHeader
            actions={<LinkButton to="/planner" variant="primary">Continue to planner</LinkButton>}
            description="This page explains the request path at a high level: user, policy boundary, HTTPS-like presentation layer, relay server, and destination internet."
            eyebrow="Route model"
            title="Architecture and traffic framing"
          />
        </Card>
      </MotionIn>

      <ArchitectureSchematic />

      <section className="space-y-4">
        <SectionHeading eyebrow="Quick notes" title="What to remember" />
        <div className="grid gap-4 lg:grid-cols-3">
          {architectureNotes.map((note, index) => (
            <MotionIn delay={index * 0.05} key={note}>
              <Card className="rounded-[24px]">
                <p className="text-sm leading-7 text-[var(--text-muted)]">{note}</p>
              </Card>
            </MotionIn>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          description="These supporting cards reinforce the vocabulary used throughout the dashboard and stay intentionally high level."
          eyebrow="Supporting context"
          title="Traffic framing cards"
        />
        <div className="grid gap-4 xl:grid-cols-2">
          {supportCards.map((card, index) => (
            <MotionIn delay={index * 0.05} key={card.title}>
              <Card className="rounded-[28px]">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)]">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  {card.text}
                </p>
              </Card>
            </MotionIn>
          ))}
        </div>
      </section>
    </div>
  )
}
