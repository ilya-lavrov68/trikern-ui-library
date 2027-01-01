export * from './color.primitives'

/** Radii — large and generous, a Trikern signature. */
export const radii = {
  xs: '0.375rem',
  sm: '0.625rem',
  md: '0.875rem',
  lg: '1.125rem',
  xl: '1.5rem',
  '2xl': '2rem',
  '3xl': '2.75rem',
  pill: '999px',
} as const

export type Radius = keyof typeof radii

/** Motion tokens — durations and easings. */
export const motion = {
  duration: {
    instant: '80ms',
    fast: '140ms',
    base: '220ms',
    slow: '360ms',
    slower: '560ms',
  },
  ease: {
    out: 'cubic-bezier(0.22, 1, 0.36, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    emphasized: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  },
} as const

/** Matte-glass blur steps. Always paired with the noise texture in CSS. */
export const glassBlur = {
  sm: '10px',
  md: '18px',
  lg: '28px',
  xl: '44px',
} as const

/** Z-index scale. */
export const zIndex = {
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  toast: 1400,
  tooltip: 1500,
} as const

/** Breakpoints (mobile-first). */
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const
