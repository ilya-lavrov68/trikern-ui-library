import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Button, ButtonLink, IconButton } from '@trikern/react'
import { Settings } from '@keyline-icons/react/fill'

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('applies the filled variant by default', () => {
    const { container } = render(<Button>Save</Button>)
    expect(container.querySelector('button')).toHaveClass(
      'bg-[color:var(--tk-btn-filled-bg)]',
    )
  })

  it('applies size variants', () => {
    const { container } = render(<Button size="lg">Save</Button>)
    expect(container.querySelector('button')).toHaveClass(
      'h-[var(--tk-btn-height-lg)]',
    )
  })

  it('calls onClick when clicked', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Save</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is disabled when loading', () => {
    render(<Button loading>Saving</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })

  it('spans full width when fullWidth is set', () => {
    const { container } = render(<Button fullWidth>Save</Button>)
    expect(container.querySelector('button')).toHaveClass('w-full')
  })

  it('does not jump on press — no translate transform on any variant', () => {
    const variants = [
      'filled', 'filled-tonal', 'elevated', 'outlined', 'text',
      'ghost', 'soft', 'outline', 'destructive', 'outline-destructive', 'glass',
    ] as const
    const { container } = render(
      <>
        {variants.map((v) => (
          <Button key={v} variant={v}>{v}</Button>
        ))}
      </>,
    )
    const buttons = container.querySelectorAll('button')
    buttons.forEach((b) => {
      // A press must not move the button: no translate / transform utility.
      expect(b.className).not.toMatch(/translate|-translate|scale-/)
    })
  })
})

describe('ButtonLink', () => {
  it('renders an anchor with the button classes', () => {
    const { container } = render(<ButtonLink href="/x">Docs</ButtonLink>)
    const a = container.querySelector('a')
    expect(a).toHaveAttribute('href', '/x')
    expect(a).toHaveClass('bg-[color:var(--tk-btn-filled-bg)]')
  })
})

describe('IconButton', () => {
  it('renders an accessible label', () => {
    render(<IconButton icon={Settings} label="Settings" />)
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  })

  it('does not jump on press — no translate transform on any variant', () => {
    const variants = ['ghost', 'soft', 'outline', 'filled-tonal', 'glass', 'destructive'] as const
    const { container } = render(
      <>
        {variants.map((v) => (
          <IconButton key={v} variant={v} icon={Settings} label={v} />
        ))}
      </>,
    )
    const buttons = container.querySelectorAll('button')
    buttons.forEach((b) => {
      expect(b.className).not.toMatch(/translate|-translate|scale-/)
    })
  })
})
