import { STORAGE_KEYS } from '../app/storage-keys'

export type PlannerStepStatus = 'not_started' | 'in_progress' | 'done'

export type PlannerStep = {
  detail: string
  id: string
  label: string
  status: PlannerStepStatus
}

export const plannerStorageKey = STORAGE_KEYS.planner

export const plannerStatusOptions: Array<{
  label: string
  value: PlannerStepStatus
}> = [
  { value: 'not_started', label: 'Not started' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

export const defaultPlannerSteps: PlannerStep[] = [
  {
    id: 'provider',
    label: 'Choose VPS provider',
    detail: 'Record the provider name, billing assumptions, and support posture.',
    status: 'not_started',
  },
  {
    id: 'region',
    label: 'Choose region',
    detail: 'Document latency, jurisdiction, and route stability considerations.',
    status: 'not_started',
  },
  {
    id: 'os',
    label: 'Install OS',
    detail: 'Track base image, patch baseline, and management expectations.',
    status: 'not_started',
  },
  {
    id: 'xray',
    label: 'Install Xray',
    detail: 'Note package source and service verification without storing secrets.',
    status: 'not_started',
  },
  {
    id: 'inbound',
    label: 'Configure inbound',
    detail: 'Capture non-sensitive metadata like transport family and service port.',
    status: 'not_started',
  },
  {
    id: 'firewall',
    label: 'Validate firewall',
    detail: 'Confirm intended access rules for management and service exposure.',
    status: 'not_started',
  },
  {
    id: 'reachability',
    label: 'Test reachability',
    detail: 'Record whether basic connectivity checks succeed from a clean network.',
    status: 'not_started',
  },
  {
    id: 'fallback',
    label: 'Add fallback',
    detail: 'Document the fallback family and why it exists, not the secrets behind it.',
    status: 'not_started',
  },
]
