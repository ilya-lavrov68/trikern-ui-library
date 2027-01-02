import { cn } from '../utils/cn'

/**
 * Trikern mark — the three-armed "Y" (tri-kern) drawn as a single path.
 * Geometry derived from the brand logotype: a vertical stem meeting two
 * diagonal arms at 120°, with a small central notch.
 */
export function LogoMark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('h-6 w-6', className)}
      {...props}
    >
      <path d="M42 4h16v34.6l28.9 18.4-8.6 13.5L50 52.3 21.7 70.5 13.1 57 42 38.6V4z" />
    </svg>
  )
}

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** 'mark' shows only the symbol; 'lockup' adds the wordmark. */
  variant?: 'mark' | 'lockup'
  /** Colour scheme — 'auto' follows the surrounding text colour. */
  tone?: 'auto' | 'light' | 'dark' | 'brand'
  /** Show the "UI" suffix (used by the library's own docs). */
  suffix?: boolean
}

const toneClass: Record<NonNullable<LogoProps['tone']>, string> = {
  auto: 'text-current',
  light: 'text-white',
  dark: 'text-[#1d1b20]',
  // Monochrome: the brand tone is the strong text colour, not brand blue.
  brand: 'text-[color:var(--tk-text-primary)]',
}

export function Logo({
  variant = 'lockup',
  tone = 'auto',
  suffix = false,
  className,
  ...props
}: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Trikern"
      className={cn('inline-flex items-center gap-2.5 select-none', toneClass[tone], className)}
      {...props}
    >
      <LogoMark className="h-[1.35em] w-[1.35em] shrink-0" />
      {variant === 'lockup' && (
        <span className="font-display text-[1.15em] leading-none font-semibold tracking-tight">
          Trikern{suffix && <span className="ml-2 font-medium opacity-70">UI</span>}
        </span>
      )}
    </span>
  )
}
