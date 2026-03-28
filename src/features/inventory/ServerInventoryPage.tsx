import { PencilLine, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { initialInventory, inventoryStorageKey, protocolOptions, serverStatuses, type ProtocolType, type ServerRecord, type ServerStatus } from '../../data/inventory'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { StatusPill } from '../../components/ui/StatusPill'
import { readStoredValue, writeStoredValue } from '../../lib/storage'

type Draft = Omit<ServerRecord, 'id' | 'lastCheckedAt'>

const emptyDraft: Draft = {
  provider: '',
  region: '',
  ipLabel: '',
  protocolType: 'vless',
  notes: '',
  status: 'active',
}

function containsSensitiveMaterial(value: string) {
  const lowered = value.toLowerCase()
  return ['password', 'private key', 'secret', 'vless://', 'vmess://', '://'].some((item) =>
    lowered.includes(item),
  )
}

function nextId(records: ServerRecord[]) {
  const ids = records.map((record) => Number(record.id.replace(/[^0-9]/g, '')) || 0)
  return `srv-${String((Math.max(0, ...ids) || 0) + 1).padStart(3, '0')}`
}

export function ServerInventoryPage() {
  const [records, setRecords] = useState<ServerRecord[]>(() =>
    readStoredValue<ServerRecord[]>(inventoryStorageKey, initialInventory),
  )
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ServerStatus | 'all'>('all')
  const [error, setError] = useState('')

  useEffect(() => {
    writeStoredValue(inventoryStorageKey, records)
  }, [records])

  useEffect(() => {
    const onReset = () => {
      setRecords(initialInventory)
      setDraft(emptyDraft)
      setEditingId(null)
    }
    window.addEventListener('xray-ops:reset-demo-data', onReset)
    return () => window.removeEventListener('xray-ops:reset-demo-data', onReset)
  }, [])

  const filtered = useMemo(() => {
    return records
      .filter((record) =>
        [record.provider, record.region, record.ipLabel, record.protocolType, record.notes]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
      .filter((record) => (statusFilter === 'all' ? true : record.status === statusFilter))
      .sort((a, b) => b.lastCheckedAt.localeCompare(a.lastCheckedAt))
  }, [query, records, statusFilter])

  const saveRecord = () => {
    if (!draft.provider.trim() || !draft.region.trim() || !draft.ipLabel.trim()) {
      setError('Provider, region, and IP label are required.')
      return
    }
    if (Object.values(draft).some((value) => containsSensitiveMaterial(String(value)))) {
      setError('Sensitive values are not allowed. Keep records to non-secret metadata only.')
      return
    }

    const nextRecord: ServerRecord = {
      id: editingId ?? nextId(records),
      ...draft,
      lastCheckedAt: new Date().toISOString(),
    }

    setRecords((current) => {
      if (editingId) {
        return current.map((record) => (record.id === editingId ? nextRecord : record))
      }
      return [nextRecord, ...current]
    })

    setDraft(emptyDraft)
    setEditingId(null)
    setError('')
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-[36px]">
        <PageHeader
          description="Store only safe server metadata such as provider, region, profile type, and review notes. Secrets and full connection URIs are rejected."
          eyebrow="Server inventory"
          title="Local mock record manager"
        />
      </Card>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="rounded-[32px]">
          <SectionHeading eyebrow="Records" title="Inventory list" />
          <div className="mt-6 space-y-4">
            <label className="flex items-center gap-3 rounded-[22px] border border-[var(--border)] bg-[var(--surface-glass)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-soft)]" />
              <input
                aria-label="Search inventory"
                className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-soft)]"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search provider, region, label, protocol, notes"
                value={query}
              />
            </label>

            <div className="flex flex-wrap gap-2">
              {(['all', ...serverStatuses.map((status) => status.value)] as const).map((value) => (
                <button
                  className={`focus-ring rounded-full border px-4 py-2 text-sm ${
                    statusFilter === value
                      ? 'border-[var(--border-strong)] bg-[var(--surface-soft)] text-[var(--text)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                  key={value}
                  onClick={() => setStatusFilter(value)}
                  type="button"
                >
                  {value === 'all'
                    ? 'All statuses'
                    : serverStatuses.find((status) => status.value === value)?.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filtered.map((record) => (
                <div
                  className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-glass)] p-4"
                  key={record.id}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                          {record.ipLabel}
                        </h3>
                        <StatusPill
                          label={
                            serverStatuses.find((status) => status.value === record.status)?.label ??
                            record.status
                          }
                          tone={
                            record.status === 'active'
                              ? 'done'
                              : record.status === 'needs_review'
                                ? 'warning'
                                : 'neutral'
                          }
                        />
                      </div>
                      <p className="text-sm text-[var(--text-soft)]">
                        {record.provider} · {record.region} · {record.protocolType}
                      </p>
                      <p className="text-sm leading-7 text-[var(--text-muted)]">{record.notes}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        aria-label={`Edit ${record.ipLabel}`}
                        className="focus-ring rounded-full border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        onClick={() => {
                          setEditingId(record.id)
                          setDraft({
                            provider: record.provider,
                            region: record.region,
                            ipLabel: record.ipLabel,
                            protocolType: record.protocolType,
                            notes: record.notes,
                            status: record.status,
                          })
                        }}
                        type="button"
                      >
                        <PencilLine className="h-4 w-4" />
                      </button>
                      <button
                        aria-label={`Delete ${record.ipLabel}`}
                        className="focus-ring rounded-full border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-orange-400/60 hover:text-[var(--text)]"
                        onClick={() =>
                          setRecords((current) =>
                            current.filter((item) => item.id !== record.id),
                          )
                        }
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {filtered.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--text-soft)]">
                  No records match the current search and filter state.
                </div>
              ) : null}
            </div>
          </div>
        </Card>

        <Card className="rounded-[32px]">
          <SectionHeading
            eyebrow="CRUD"
            title={editingId ? 'Edit record' : 'Add record'}
          />
          <div className="mt-6 space-y-4">
            <Field label="Provider" onChange={(value) => setDraft((current) => ({ ...current, provider: value }))} value={draft.provider} />
            <Field label="Region" onChange={(value) => setDraft((current) => ({ ...current, region: value }))} value={draft.region} />
            <Field label="IP label" onChange={(value) => setDraft((current) => ({ ...current, ipLabel: value }))} value={draft.ipLabel} />
            <SelectField
              label="Protocol type"
              onChange={(value) =>
                setDraft((current) => ({ ...current, protocolType: value as ProtocolType }))
              }
              options={protocolOptions}
              value={draft.protocolType}
            />
            <SelectField
              label="Status"
              onChange={(value) =>
                setDraft((current) => ({ ...current, status: value as ServerStatus }))
              }
              options={serverStatuses}
              value={draft.status}
            />
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--text)]">Notes</span>
              <textarea
                className="focus-ring w-full rounded-[22px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-soft)]"
                onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
                placeholder="Non-sensitive operational notes only"
                rows={4}
                value={draft.notes}
              />
            </label>
            {error ? <p className="text-sm text-orange-300">{error}</p> : null}
            <button
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] px-4 py-3 text-sm font-semibold text-slate-950"
              onClick={saveRecord}
              type="button"
            >
              <Plus className="h-4 w-4" />
              {editingId ? 'Save changes' : 'Add record'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function Field({
  label,
  onChange,
  value,
}: {
  label: string
  onChange: (value: string) => void
  value: string
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[var(--text)]">{label}</span>
      <input
        className="focus-ring w-full rounded-[22px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-soft)]"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </label>
  )
}

function SelectField({
  label,
  onChange,
  options,
  value,
}: {
  label: string
  onChange: (value: string) => void
  options: Array<{ label: string; value: string }>
  value: string
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[var(--text)]">{label}</span>
      <select
        className="focus-ring w-full rounded-[22px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)]"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
