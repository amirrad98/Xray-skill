import { cn } from '../../lib/cn'

type ToggleProps = {
  checked: boolean
  description?: string
  label: string
  onChange: (checked: boolean) => void
}

export function Toggle({
  checked,
  description,
  label,
  onChange,
}: ToggleProps) {
  return (
    <label className="flex items-start justify-between gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface-glass)] p-4">
      <div className="space-y-1">
        <div className="text-sm font-semibold text-[var(--text)]">{label}</div>
        {description ? (
          <p className="text-sm leading-6 text-[var(--text-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        aria-checked={checked}
        aria-label={label}
        className={cn(
          'focus-ring relative mt-1 inline-flex h-8 w-14 shrink-0 rounded-full border transition',
          checked
            ? 'border-transparent bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))]'
            : 'border-[var(--border)] bg-[var(--surface)]',
        )}
        onClick={() => onChange(!checked)}
        role="switch"
        type="button"
      >
        <span
          className={cn(
            'absolute top-1 h-6 w-6 rounded-full bg-white transition-transform',
            checked ? 'translate-x-7' : 'translate-x-1',
          )}
        />
      </button>
    </label>
  )
}
