import { STORAGE_KEYS } from '../app/storage-keys'

export type ProtocolType = 'vless' | 'vless+tls' | 'fallback'
export type ServerStatus = 'active' | 'paused' | 'needs_review'

export type ServerRecord = {
  id: string
  ipLabel: string
  lastCheckedAt: string
  notes: string
  protocolType: ProtocolType
  provider: string
  region: string
  status: ServerStatus
}

export const inventoryStorageKey = STORAGE_KEYS.inventory

export const protocolOptions: Array<{ label: string; value: ProtocolType }> = [
  { value: 'vless', label: 'VLESS' },
  { value: 'vless+tls', label: 'VLESS + TLS fallback' },
  { value: 'fallback', label: 'Fallback profile' },
]

export const serverStatuses: Array<{ label: string; value: ServerStatus }> = [
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'needs_review', label: 'Needs review' },
]

export const initialInventory: ServerRecord[] = [
  {
    id: 'srv-001',
    provider: 'ExampleCloud',
    region: 'us-west-1',
    ipLabel: 'lab-edge-01',
    protocolType: 'vless',
    notes: 'Sanitized demo record for a primary inbound.',
    status: 'active',
    lastCheckedAt: '2026-03-27T15:00:00.000Z',
  },
  {
    id: 'srv-002',
    provider: 'NorthStack',
    region: 'eu-central-1',
    ipLabel: 'fallback-lon-02',
    protocolType: 'vless+tls',
    notes: 'Fallback profile kept for comparison and documentation.',
    status: 'needs_review',
    lastCheckedAt: '2026-03-26T09:45:00.000Z',
  },
]
