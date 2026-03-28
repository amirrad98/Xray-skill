/* eslint-disable react-refresh/only-export-components */

import { motion } from 'framer-motion'
import { Activity, CircleSlash2, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useSettings } from '../../app/settings-provider'
import { Card } from '../../components/ui/Card'

const cards = [
  {
    icon: Activity,
    title: 'Reachable IP',
    body: 'The host answers traffic. Reachability alone does not imply trust, reputation, or long-term stability.',
  },
  {
    icon: CircleSlash2,
    title: 'Blocked IP',
    body: 'The path is denied, reset, or unstable for the relevant service. Blocking can be selective and partial.',
  },
  {
    icon: ShieldAlert,
    title: 'Low-reputation IP',
    body: 'The address may still be reachable while carrying enough historical noise to trigger extra scrutiny.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean IP',
    body: 'People usually mean an address with reliable reachability, lower abuse history, and fewer reputation-based false positives.',
  },
]

export const cleanIpNotes = [
  'Reachability and reputation are related, but not identical.',
  'Blocked and low-reputation addresses are different failure modes.',
  'A clean IP is a baseline condition, not a guarantee.',
]

export function CleanIpExplainer() {
  const { animationsEnabled } = useSettings()

  return (
    <section className="space-y-4" aria-labelledby="clean-ip-title">
      <Card className="rounded-[32px]">
        <div className="space-y-3">
          <p className="eyebrow">Clean IP explainer</p>
          <h2
            className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)] md:text-3xl"
            id="clean-ip-title"
          >
            Reachability and reputation are not the same thing
          </h2>
          <p className="max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
            A clean IP is shorthand for reliable routing plus lower abuse history. The
            dashboard treats this as an explanatory label, not a magic fix.
          </p>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {cards.map((card, index) => (
            <motion.div
              animate={animationsEnabled ? { opacity: 1, y: 0 } : undefined}
              initial={animationsEnabled ? { opacity: 0, y: 14 } : false}
              key={card.title}
              transition={{ delay: index * 0.06, duration: 0.36 }}
            >
              <Card className="h-full rounded-[24px]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-strong)]">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{card.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Card>
    </section>
  )
}
