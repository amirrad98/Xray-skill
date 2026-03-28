import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '../../lib/cn'

const baseStyles =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50'

const variants = {
  ghost:
    'border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]',
  primary:
    'border-transparent bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] text-slate-950 hover:brightness-110',
  subtle:
    'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]',
}

type Variant = keyof typeof variants

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'subtle', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  ),
)

Button.displayName = 'Button'

type LinkButtonProps = LinkProps & {
  className?: string
  variant?: Variant
}

export function LinkButton({
  className,
  variant = 'subtle',
  ...props
}: LinkButtonProps) {
  return <Link className={cn(baseStyles, variants[variant], className)} {...props} />
}
