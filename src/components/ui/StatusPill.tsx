import { cn } from '../../lib/cn'

type Tone = 'done' | 'in-progress' | 'neutral' | 'warning'

const tones: Record<Tone, string> = {
  done: 'bg-emerald-500/12 text-emerald-300 ring-emerald-500/20',
  'in-progress': 'bg-sky-500/12 text-sky-300 ring-sky-500/20',
  neutral: 'bg-slate-400/10 text-slate-300 ring-white/10',
  warning: 'bg-amber-500/12 text-amber-300 ring-amber-500/20',
}

export function StatusPill({
  label,
  tone = 'neutral',
}: {
  label: string
  tone?: Tone
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ring-1',
        tones[tone],
      )}
    >
      {label}
    </span>
  )
}
