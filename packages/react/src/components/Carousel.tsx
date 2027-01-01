import * as React from 'react'
import { cva } from "class-variance-authority"
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * Carousel — a content slider with prev/next controls and dot indicators.
 * Pure CSS transitions, no dependency. Supports autoplay and looping.
 */

const carouselVariant = cva('relative overflow-hidden rounded-[var(--radius-xl)]', {
  variants: {},
})

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Autoplay interval in ms (0 = off). */
  autoplay?: number
  /** Pause autoplay while the user interacts. */
  pauseOnHover?: boolean
  /** Show dot indicators. */
  showDots?: boolean
  /** Show prev/next arrow buttons. */
  showArrows?: boolean
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ className, autoplay = 0, pauseOnHover = true, showDots = true, showArrows = true, children, ...props }, ref) => {
    const [index, setIndex] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    const slides = React.Children.toArray(children)
    const count = slides.length

    const go = React.useCallback(
      (next: number) => {
        if (count === 0) return
        setIndex(((next % count) + count) % count)
      },
      [count],
    )

    React.useEffect(() => {
      if (!autoplay || paused || count <= 1) return
      const id = setInterval(() => setIndex((i) => (i + 1) % count), autoplay)
      return () => clearInterval(id)
    }, [autoplay, paused, count])

    return (
      <div
        ref={ref}
        className={cn(carouselVariant(), className)}
        onMouseEnter={() => pauseOnHover && setPaused(true)}
        onMouseLeave={() => pauseOnHover && setPaused(false)}
        {...props}
      >
        <div
          className="flex transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="w-full shrink-0">
              {slide}
            </div>
          ))}
        </div>

        {showArrows && count > 1 && (
          <>
            <CarouselArrow side="prev" onClick={() => go(index - 1)} label="Previous slide" />
            <CarouselArrow side="next" onClick={() => go(index + 1)} label="Next slide" />
          </>
        )}

        {showDots && count > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-[var(--duration-base)]',
                  i === index
                    ? 'w-6 bg-[color:var(--tk-primary)]'
                    : 'w-1.5 bg-[color:var(--tk-text-tertiary)]/50 hover:bg-[color:var(--tk-text-secondary)]',
                )}
              />
            ))}
          </div>
        )}
      </div>
    )
  },
)
Carousel.displayName = 'Carousel'

function CarouselArrow({
  side,
  onClick,
  label,
}: {
  side: 'prev' | 'next'
  onClick: () => void
  label: string
}) {
  return (
    <Button
      variant="glass"
      size="icon"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'absolute top-1/2 h-9 w-9 -translate-y-1/2 shadow-[var(--tk-shadow-md)]',
        side === 'prev' ? 'left-3' : 'right-3',
      )}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d={side === 'prev' ? 'M10 4L6 8l4 4' : 'M6 4l4 4-4 4'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Button>
  )
}

