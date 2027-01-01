/**
 * @trikern/ui — flat matte-glass component library.
 *
 * Import the stylesheet once in your app (it is intentionally NOT bundled
 * into the JS so you control how it is delivered):
 *   import '@trikern/ui/styles'
 *
 * Then use components:
 *   import { Button, GlassPanel, ThemeProvider } from '@trikern/ui'
 */

/* utils */
export { cn } from './utils/cn'

/* tokens */
export * from './tokens'

/* hooks */
export { ThemeProvider, useTheme, type Theme, type ThemePreference } from './hooks/useTheme'

/* foundation components */
export { Logo, LogoMark, type LogoProps } from './components/Logo'
export { Icon, type IconProps, type IconStyle } from './components/Icon'
export { GlassPanel, glassPanelVariants, type GlassPanelProps } from './components/GlassPanel'
