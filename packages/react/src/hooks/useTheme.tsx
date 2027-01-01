import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

const STORAGE_KEY = 'trikern-theme'

interface ThemeContextValue {
  /** Resolved theme actually applied to the DOM. */
  theme: Theme
  /** User preference (may be 'system'). */
  preference: ThemePreference
  setPreference: (p: ThemePreference) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function systemTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function storedPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system'
  const v = window.localStorage.getItem(STORAGE_KEY)
  return v === 'light' || v === 'dark' || v === 'system' ? v : 'system'
}

export interface ThemeProviderProps {
  children: ReactNode
  /** Initial preference. Defaults to the stored value, then 'system'. */
  defaultPreference?: ThemePreference
  /** Element the `data-theme` attribute is written to. Defaults to document root. */
  target?: HTMLElement
}

export function ThemeProvider({
  children,
  defaultPreference,
  target,
}: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ThemePreference>(
    () => defaultPreference ?? storedPreference(),
  )
  const [system, setSystem] = useState<Theme>(systemTheme)

  const theme: Theme = preference === 'system' ? system : preference

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setSystem(mq.matches ? 'dark' : 'light')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = target ?? document.documentElement
    el.setAttribute('data-theme', theme)
    el.style.colorScheme = theme
  }, [theme, target])

  const setPreference = useCallback((p: ThemePreference) => {
    setPreferenceState(p)
    try {
      window.localStorage.setItem(STORAGE_KEY, p)
    } catch {
      /* storage unavailable (private mode) — ignore */
    }
  }, [])

  const toggle = useCallback(() => {
    setPreference(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setPreference])

  const value = useMemo(
    () => ({ theme, preference, setPreference, toggle }),
    [theme, preference, setPreference, toggle],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
