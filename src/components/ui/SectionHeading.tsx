type SectionHeadingProps = {
  description?: string
  eyebrow?: string
  title: string
}

export function SectionHeading({
  description,
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <div className="space-y-2">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text)] md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-3xl text-sm leading-7 text-[var(--text-muted)] md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}
