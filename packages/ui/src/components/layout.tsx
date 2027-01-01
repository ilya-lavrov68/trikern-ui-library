import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Layout helpers — primitive containers for composing pages and sections.
 * Keep them dependency-free and tree-shakeable.
 */

/** Container — centers content with a max width and responsive padding. */
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Max width breakpoint. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

const containerSize: Record<NonNullable<ContainerProps['size']>, string> = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
  full: 'max-w-full',
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'lg', ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', containerSize[size], className)}
      {...props}
    />
  ),
)
Container.displayName = 'Container'

/** Stack — vertical stack with consistent gap. */
export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: keyof typeof stackGap
  /** Align children along the cross axis. */
  align?: React.CSSProperties['alignItems']
}

export const stackGap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
} as const

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className, gap = 'md', align, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col', stackGap[gap], className)}
      style={align ? { alignItems: align } : undefined}
      {...props}
    />
  ),
)
Stack.displayName = 'Stack'

/** Flex — horizontal row with gap. */
export interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: keyof typeof stackGap
  align?: React.CSSProperties['alignItems']
  justify?: React.CSSProperties['justifyContent']
  /** Direction. */
  direction?: 'row' | 'col'
}

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ className, gap = 'md', align, justify, direction = 'row', ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex', direction === 'col' ? 'flex-col' : 'flex-row', stackGap[gap], className)}
      style={{ alignItems: align, justifyContent: justify }}
      {...props}
    />
  ),
)
Flex.displayName = 'Flex'

/** Grid — responsive grid with a column count. */
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: number | string
  gap?: keyof typeof stackGap
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, cols = 2, gap = 'md', ...props }, ref) => (
    <div
      ref={ref}
      className={cn('grid', `grid-cols-${cols}`, stackGap[gap], className)}
      {...props}
    />
  ),
)
Grid.displayName = 'Grid'

/** AspectRatio — preserve an aspect ratio box. */
export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number
}

export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ className, ratio = 16 / 9, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('relative overflow-hidden rounded-[var(--radius-lg)]', className)}
      style={{ aspectRatio: ratio }}
      {...props}
    />
  ),
)
AspectRatio.displayName = 'AspectRatio'

/** ScrollArea — a scrollable region with styled scrollbars. */
export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  maxHeight?: string | number
}

export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, maxHeight = 320, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('overflow-y-auto overscroll-contain', '[scrollbar-width:thin]', className)}
      style={{ maxHeight }}
      {...props}
    />
  ),
)
ScrollArea.displayName = 'ScrollArea'
