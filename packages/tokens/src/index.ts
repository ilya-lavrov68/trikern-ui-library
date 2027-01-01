/**
 * @trikern/tokens — the single source of truth for the Trikern design system.
 *
 * Platform-agnostic values (colours, radii, spacing, motion, typography)
 * consumed by both the web package (`@trikern/react`) and the React Native
 * package (`@trikern/react-native`). Keep the visual language identical
 * across platforms.
 */

/* ------------------------------------------------------------------ *
 * Brand & status colours (hex)
 * ------------------------------------------------------------------ */
export const brand = {
  blue: '#1857FB',
  ink: '#1C1A20',
  white: '#FFFFFF',
} as const

export const status = {
  success: '#12A66B',
  warning: '#E0A11B',
  danger: '#E5484D',
  info: '#3D7BFF',
  violet: '#7C5CFF',
} as const

/** Semantic colour roles — light theme defaults. */
export const colors = {
  primary: brand.blue,
  primaryHover: '#1F4ABD',
  primaryActive: '#204198',
  ink: brand.ink,
  success: status.success,
  warning: status.warning,
  danger: status.danger,
  info: status.info,
  violet: status.violet,
} as const

/* ------------------------------------------------------------------ *
 * Gradients — soft, used sparingly (per the brand references).
 * Each gradient is an ordered list of colour stops.
 * ------------------------------------------------------------------ */
export const gradients = {
  /** Warm amber → orange (promotional / card accents). */
  warm: ['#8C490E', '#AF5C12'],
  /** Deep magenta → pink (connection trays). */
  pastel: ['#66395A', '#D565A4', '#591B60'],
  /** Deep teal → bright cyan (AI / planning headers). */
  teal: ['#095C73', '#66AEBA'],
  /** Brand blue → lighter brand blue (from the Trikern logo). */
  brand: ['#1857FB', '#4074FB'],
  /** Sunset red → deep red. */
  sunset: ['#FB626B', '#B71545'],
  /** Deep violet → blue. */
  indigo: ['#3619B6', '#6D82E5'],
} as const

export type GradientName = keyof typeof gradients

/* ------------------------------------------------------------------ *
 * Radii — large & generous, a Trikern signature (values in dp/px)
 * ------------------------------------------------------------------ */
export const radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  '2xl': 32,
  '3xl': 44,
  pill: 999,
} as const

export type Radius = keyof typeof radii

/* ------------------------------------------------------------------ *
 * Spacing scale (dp/px)
 * ------------------------------------------------------------------ */
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const

export type Spacing = keyof typeof spacing

/* ------------------------------------------------------------------ *
 * Motion — durations (ms) and easings
 * ------------------------------------------------------------------ */
export const motion = {
  duration: {
    instant: 80,
    fast: 140,
    base: 220,
    slow: 360,
    slower: 560,
  },
  /** Easing as CSS cubic-bezier strings (RN maps to timing functions). */
  ease: {
    out: 'cubic-bezier(0.22, 1, 0.36, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    emphasized: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  },
} as const

/* ------------------------------------------------------------------ *
 * Matte-glass blur steps (px)
 * ------------------------------------------------------------------ */
export const glassBlur = {
  sm: 10,
  md: 18,
  lg: 28,
  xl: 44,
} as const

/** Default glass noise opacity. */
export const glassNoiseOpacity = 0.04

/* ------------------------------------------------------------------ *
 * Typography
 * ------------------------------------------------------------------ */
export const typography = {
  fontFamily: {
    sans: "'Inter Variable', system-ui, -apple-system, sans-serif",
    display: "'Sora Variable', 'Inter Variable', system-ui, sans-serif",
    mono: "'Space Grotesk', ui-monospace, monospace",
  },
  size: {
    xs: 12,
    sm: 14,
    md: 15,
    lg: 18,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
  },
} as const

/* ------------------------------------------------------------------ *
 * Z-index scale
 * ------------------------------------------------------------------ */
export const zIndex = {
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  toast: 1400,
  tooltip: 1500,
} as const

/** Convenience: a flat token object for quick access. */
export const tokens = {
  brand,
  status,
  colors,
  gradients,
  radii,
  spacing,
  motion,
  glassBlur,
  glassNoiseOpacity,
  typography,
  zIndex,
} as const

export type Tokens = typeof tokens
