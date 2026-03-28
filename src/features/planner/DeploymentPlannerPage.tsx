import { CheckCircle2, CircleDashed, Clock3, RefreshCcw } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { defaultPlannerSteps, plannerStatusOptions, plannerStorageKey, type PlannerStep, type PlannerStepStatus } from '../../data/planner'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { readStoredValue, writeStoredValue } from '../../lib/storage'

const toneByStatus: Record<PlannerStepStatus, string> = {
  not_started: 'bg-slate-400/10 text-slate-300 ring-white/10',
  in_progress: 'bg-sky-500/12 text-sky-300 ring-sky-500/20',
  done: 'bg-emerald-500/12 text-emerald-300 ring-emerald-500/20',
}

function loadPlannerState() {
  return readStoredValue<PlannerStep[]>(plannerStorageKey, defaultPlannerSteps)
}

export function DeploymentPlannerPage() {
  const [steps, setSteps] = useState<PlannerStep[]>(loadPlannerState)

  useEffect(() => {
    writeStoredValue(plannerStorageKey, steps)
  }, [steps])

  useEffect(() => {
    const onReset = () => setSteps(defaultPlannerSteps)
    window.addEventListener('xray-ops:reset-demo-data', onReset)
    return () => window.removeEventListener('xray-ops:reset-demo-data', onReset)
  }, [])

  const progress = useMemo(() => {
    const completed = steps.filter((step) => step.status === 'done').length
    const active = steps.filter((step) => step.status === 'in_progress').length
    const percent = Math.round((completed / steps.length) * 100)
    return { active, completed, percent }
  }, [steps])

  const updateStatus = (stepId: string, status: PlannerStepStatus) => {
    setSteps((current) =>
      current.map((step) => (step.id === stepId ? { ...step, status } : step)),
    )
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-[36px]">
        <PageHeader
          description="Track a defensive rollout plan step by step. The checklist persists locally and stores only non-sensitive operational metadata."
          eyebrow="Deployment planner"
          title="Checklist and validation flow"
        />
      </Card>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Completed', value: progress.completed },
          { label: 'In progress', value: progress.active },
          { label: 'Progress', value: `${progress.percent}%` },
        ].map((stat) => (
          <Card className="rounded-[24px]" key={stat.label}>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-soft)]">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text)]">{stat.value}</p>
          </Card>
        ))}
      </section>

      <Card className="rounded-[32px]">
        <SectionHeading
          description="Statuses are local to this browser and can be updated independently for each step."
          eyebrow="Execution order"
          title="Planner steps"
        />
        <div className="mt-6 space-y-4">
          {steps.map((step, index) => (
            <div
              className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-glass)] p-4"
              key={step.id}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-sm font-semibold text-[var(--text)]">
                      {index + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                      {step.label}
                    </h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ring-1 ${toneByStatus[step.status]}`}>
                      {plannerStatusOptions.find((option) => option.value === step.status)?.label}
                    </span>
                  </div>
                  <p className="max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
                    {step.detail}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plannerStatusOptions.map((option) => (
                    <button
                      aria-pressed={step.status === option.value}
                      className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      key={option.value}
                      onClick={() => updateStatus(step.id, option.value)}
                      type="button"
                    >
                      {option.value === 'done' ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : option.value === 'in_progress' ? (
                        <Clock3 className="h-4 w-4" />
                      ) : (
                        <CircleDashed className="h-4 w-4" />
                      )}
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            onClick={() => setSteps(defaultPlannerSteps)}
            type="button"
          >
            <RefreshCcw className="h-4 w-4" />
            Reset checklist
          </button>
        </div>
      </Card>
    </div>
  )
}
