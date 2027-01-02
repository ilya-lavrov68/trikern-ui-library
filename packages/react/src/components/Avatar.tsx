import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Skeleton } from './Skeleton'
import { Gradient } from './Gradient'
import { type GradientName } from '@trikern/tokens'

/**
 * Avatar — user or entity image with graceful initials fallback.
 */
const avatarVariants = cva(
  [
    'relative inline-flex items-center justify-center overflow-hidden rounded-full',
    'bg-[color:var(--tk-surface-sunken)] text-[color:var(--tk-text-secondary)] font-semibold',
    'select-none',
  ],
  {
    variants: {
      size: {
        xs: 'h-7 w-7 text-[0.625rem]',
        sm: 'h-8 w-8 text-[0.75rem]',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
      },
      /** Shape: rounded-square for a modern "chip" feel, or circular. */
      shape: {
        circle: 'rounded-full',
        'rounded-square': 'rounded-[var(--radius-lg)]',
      },
      ring: {
        /** Tonal ring (no border): a slightly stronger surface step. */
        true: 'ring-2 ring-[color:var(--tk-surface-container-high)]',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'circle',
      ring: false,
    },
  },
)

/** Size → height class, for the `+N` overflow chip in AvatarGroup. */
const avatarSizeHeight: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-7 w-7 text-[0.625rem]',
  sm: 'h-8 w-8 text-[0.75rem]',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  src?: string
  alt?: string
  /** Name used for initials and the accessible label. */
  name?: string
  loading?: boolean
  /** Draw a subtle border ring around the avatar. */
  ring?: boolean
  /** Draw a colourful gradient ring around the avatar (brand reference). */
  gradientRing?: GradientName
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0]?.slice(0, 1) ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.slice(0, 1) ?? '' : ''
  return (first + last).toUpperCase()
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, shape, src, alt, name, loading, ring, gradientRing, children, ...props }, ref) => {
    const showImage = !!src && !loading
    const inner = (
      <span
        ref={ref}
        className={cn(avatarVariants({ size, shape, ring }), className)}
        {...props}
      >
        {loading ? (
          <Skeleton circle className="absolute inset-0" />
        ) : showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? 'avatar'}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden>{children ?? (name ? initials(name) : '?')}</span>
        )}
      </span>
    )
    if (gradientRing) {
      return (
        <Gradient
          name={gradientRing}
          direction="to-top-right"
          className="inline-flex rounded-full p-[2px]"
        >
          {inner}
        </Gradient>
      )
    }
    return inner
  },
)
Avatar.displayName = 'Avatar'

export { avatarVariants }

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum visible avatars; the rest collapse into a `+N` overlay. */
  max?: number
  size?: AvatarProps['size']
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max = 4, size = 'md', children, ...props }, ref) => {
    const items = React.Children.toArray(children).filter(React.isValidElement)
    const visible = items.slice(0, max)
    const overflow = items.length - visible.length
    return (
      <div
        ref={ref}
        className={cn('flex items-center', className)}
        {...props}
      >
        {visible.map((child, i) => (
          <span
            key={i}
            className="-ml-2 first:ml-0 ring-2 ring-[color:var(--tk-surface-base)] rounded-full"
          >
            {React.cloneElement(child as React.ReactElement<AvatarProps>, { size })}
          </span>
        ))}
        {overflow > 0 && (
          <span
            className={cn(
              '-ml-2 inline-flex items-center justify-center rounded-full ring-2 ring-[color:var(--tk-surface-base)]',
              'bg-[color:var(--tk-surface-sunken)] text-[color:var(--tk-text-secondary)] font-semibold',
              avatarSizeHeight[size ?? 'md'],
            )}
          >
            +{overflow}
          </span>
        )}
      </div>
    )
  },
)
AvatarGroup.displayName = 'AvatarGroup'
