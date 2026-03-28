/* eslint-disable react-refresh/only-export-components */

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Globe,
  Layers3,
  Route,
  ServerCog,
  ShieldCheck,
} from 'lucide-react'
import { useSettings } from '../../app/settings-provider'
import { Card } from '../../components/ui/Card'

const steps = [
  {
    description: 'Creates ordinary encrypted web traffic from a browser or app.',
    icon: ShieldCheck,
    title: 'User device',
  },
  {
    description: 'Observes metadata, routing behavior, and policy signals.',
    icon: Route,
    title: 'ISP or network filter',
  },
  {
    description: 'The outer session is shaped to resemble familiar HTTPS.',
    icon: Layers3,
    title: 'HTTPS-like appearance',
  },
  {
    description: 'Terminates the session and forwards allowed requests onward.',
    icon: ServerCog,
    title: 'Remote server',
  },
  {
    description: 'The final reachable service on the destination internet.',
    icon: Globe,
    title: 'Destination internet',
  },
]

export const architectureNotes = [
  'Normal HTTPS is the baseline comparison, not a promise of invisibility.',
  'Obvious tunnel signatures are easier to classify than routine browser traffic.',
  'Blocked internet often still means partial connectivity, not zero connectivity.',
]

export function ArchitectureSchematic() {
  const { animationsEnabled } = useSettings()

  return (
    <section className="space-y-4" aria-labelledby="architecture-schematic-title">
      <Card className="rounded-[32px]">
        <div className="space-y-3">
          <p className="eyebrow">Architecture schematic</p>
          <h2
            className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)] md:text-3xl"
            id="architecture-schematic-title"
          >
            High-level path from client to destination
          </h2>
          <p className="max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
            This diagram is intentionally abstract. It explains the layered path from
            user to destination without documenting bypass tactics or secret
            configuration details.
          </p>
        </div>

        <div className="mt-6 grid gap-3 xl:grid-cols-[repeat(5,minmax(0,1fr))]">
          {steps.map((step, index) => (
            <motion.div
              animate={animationsEnabled ? { opacity: 1, y: 0 } : undefined}
              initial={animationsEnabled ? { opacity: 0, y: 14 } : false}
              key={step.title}
              transition={{ delay: index * 0.06, duration: 0.36 }}
            >
              <Card className="h-full rounded-[24px] border-[var(--border-strong)] bg-[linear-gradient(180deg,rgba(56,189,248,0.08),transparent_70%)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-strong)]">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--text-soft)]">
                    <ArrowRight className="h-3.5 w-3.5" />
                    next layer
                  </div>
                ) : null}
              </Card>
            </motion.div>
          ))}
        </div>
      </Card>
    </section>
  )
}
