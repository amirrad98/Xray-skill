import { MotionIn } from '../components/MotionIn'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { CleanIpExplainer, cleanIpNotes } from '../features/visuals'

export function CleanIpPage() {
  return (
    <div className="space-y-8">
      <MotionIn>
        <Card className="rounded-[36px]">
          <PageHeader
            description="This page separates reachability, filtering, and abuse reputation so teams can talk about a clean IP without oversimplifying the term."
            eyebrow="Reachability"
            title="Clean IP explainer"
          />
        </Card>
      </MotionIn>

      <CleanIpExplainer />

      <section className="space-y-4">
        <SectionHeading eyebrow="Definitions" title="Comparison notes" />
        <div className="grid gap-4 lg:grid-cols-3">
          {cleanIpNotes.map((note, index) => (
            <MotionIn delay={index * 0.05} key={note}>
              <Card className="rounded-[24px]">
                <p className="text-sm leading-7 text-[var(--text-muted)]">{note}</p>
              </Card>
            </MotionIn>
          ))}
        </div>
      </section>
    </div>
  )
}
