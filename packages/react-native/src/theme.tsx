import * as React from 'react'
import { Appearance, type ColorSchemeName } from 'react-native'
import { tokens } from '@trikern/tokens'

/**
 * Theme system for @trikern/react-native.
 *
 * Mirrors the web package: light + dark themes driven by the same tokens.
 * Falls back to the device appearance when no explicit preference is set.
 */

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

export interface ThemeContextValue {
  /** Resolved theme actually applied. */
  theme: Theme
  /** The user's preference (may be 'system'). */
  preference: ThemePreference
  /** Update the preference. */
  setPreference: (p: ThemePreference) => void
  /** Toggle between light and dark. */
  toggle: () => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

function systemTheme(): Theme {
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light'
}

function storedPreference(): ThemePreference {
  // RN has no localStorage; consumers can persist via AsyncStorage and pass
  // an initial `preference`. Default to system.
  return 'system'
}

export interface ThemeProviderProps {
  /** Force a preference, bypassing the system. */
  preference?: ThemePreference
  children: React.ReactNode
}

export function ThemeProvider({ preference = storedPreference(), children }: ThemeProviderProps) {
  const [pref, setPreferenceState] = React.useState<ThemePreference>(preference)
  const theme: Theme = pref === 'system' ? systemTheme() : pref

  const setPreference = React.useCallback((p: ThemePreference) => setPreferenceState(p), [])
  const toggle = React.useCallback(
    () => setPreferenceState(systemTheme() === 'dark' ? 'light' : 'dark'),
    [],
  )

  // React to device appearance changes when in 'system' mode.
  React.useEffect(() => {
    if (pref !== 'system') return
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      // setPreferenceState is stable enough; re-render on system change
      setPreferenceState('system')
      void colorScheme
    })
    return () => sub.remove()
  }, [pref])

  const value = React.useMemo(() => ({ theme, preference: pref, setPreference, toggle }), [theme, pref, setPreference, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) {
    // Graceful fallback when used outside a provider — assume light.
    return {
      theme: 'light',
      preference: 'system',
      setPreference: () => {},
      toggle: () => {},
    }
  }
  return ctx
}

/**
 * Resolved colour palette for the active theme.
 * Light surfaces are light translucent; dark surfaces are deep translucent —
 * the same matte-glass language as the web package.
 */
export function useColors() {
  const { theme } = useTheme()
  const t = tokens
  const dark = theme === 'dark'

  return React.useMemo(
    () => ({
      // surfaces
      surface: dark ? '#15131A' : '#FFFFFF',
      surfaceRaised: dark ? '#1E1B25' : '#FFFFFF',
      surfaceSunken: dark ? '#100E15' : '#F3F3F4',
      // MD3 surface-container scale — tonal steps for differentiating
      // elements WITHOUT borders (the reference has no rims; separation is
      // by shade). lowest ~ page, highest ~ strongest grouping surface.
      surfaceContainerLowest: dark ? '#100E15' : '#FFFFFF',
      surfaceContainerLow: dark ? '#18161D' : '#F5F5F6',
      surfaceContainer: dark ? '#1E1B25' : '#F0F0F1',
      surfaceContainerHigh: dark ? '#272429' : '#E9E9EA',
      surfaceContainerHighest: dark ? '#322F35' : '#E2E2E3',
      glass: dark ? 'rgba(30, 27, 37, 0.72)' : 'rgba(255, 255, 255, 0.72)',
      glassStrong: dark ? 'rgba(30, 27, 37, 0.9)' : 'rgba(255, 255, 255, 0.9)',
      // lines
      border: dark ? 'rgba(255,255,255,0.08)' : 'rgba(29,27,32,0.10)',
      borderStrong: dark ? 'rgba(255,255,255,0.16)' : 'rgba(29,27,32,0.18)',
      // text
      textPrimary: dark ? '#F5F5F7' : t.brand.ink,
      textSecondary: dark ? 'rgba(245,245,247,0.66)' : 'rgba(29,27,32,0.62)',
      textTertiary: dark ? 'rgba(245,245,247,0.42)' : 'rgba(29,27,32,0.42)',
      textOnPrimary: t.brand.white,
      // inverse pair — monochrome filled/active surfaces (no brand blue)
      surfaceInverse: dark ? '#F7F7F8' : t.brand.ink,
      textInverse: dark ? '#1D1B20' : t.brand.white,
      // brand & status
      primary: t.colors.primary,
      primaryHover: t.colors.primaryHover,
      primarySoft: dark ? 'rgba(26,88,251,0.22)' : 'rgba(26,88,251,0.10)',
      primarySoftText: dark ? '#9DB9FF' : '#1F4ABD',
      success: t.colors.success,
      warning: t.colors.warning,
      danger: t.colors.danger,
      info: t.colors.info,
      violet: t.colors.violet,
      scrim: dark ? 'rgba(0,0,0,0.6)' : 'rgba(29,27,32,0.35)',
    }),
    [theme],
  )
}

export { tokens }
