/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { STORAGE_KEYS } from './storage-keys'

type Theme = 'dark' | 'light'

type StoredSettings = {
  animationsEnabled: boolean
  theme: Theme
}

type SettingsContextValue = StoredSettings & {
  resetDemoData: () => void
  setAnimationsEnabled: (value: boolean) => void
  toggleTheme: () => void
}

const defaultSettings: StoredSettings = {
  theme: 'dark',
  animationsEnabled: true,
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

function readSettings(): StoredSettings {
  if (typeof window === 'undefined') return defaultSettings

  const raw = window.localStorage.getItem(STORAGE_KEYS.settings)
  if (!raw) return defaultSettings

  try {
    const parsed = JSON.parse(raw) as Partial<StoredSettings>
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      animationsEnabled: parsed.animationsEnabled ?? true,
    }
  } catch {
    return defaultSettings
  }
}

export function SettingsProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useState<StoredSettings>(readSettings)

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings))
  }, [settings])

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      resetDemoData: () => {
        window.localStorage.removeItem(STORAGE_KEYS.planner)
        window.localStorage.removeItem(STORAGE_KEYS.inventory)
        window.localStorage.removeItem(STORAGE_KEYS.profileDraft)
        window.dispatchEvent(new CustomEvent('xray-ops:reset-demo-data'))
      },
      setAnimationsEnabled: (value) => {
        setSettings((current) => ({ ...current, animationsEnabled: value }))
      },
      toggleTheme: () => {
        setSettings((current) => ({
          ...current,
          theme: current.theme === 'dark' ? 'light' : 'dark',
        }))
      },
    }),
    [settings],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const value = useContext(SettingsContext)

  if (!value) {
    throw new Error('useSettings must be used within SettingsProvider')
  }

  return value
}
