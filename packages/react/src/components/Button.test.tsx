import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Button, ButtonLink, IconButton } from '@trikern/react'
import { SettingsIcon } from '@solar-icons/react/linear'

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('applies the primary variant by default', () => {
    const { container } = render(<Button>Save</Button>)
    expect(container.querySelector('button')).toHaveClass(
      'bg-[color:var(--tk-primary)]',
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
})

describe('ButtonLink', () => {
  it('renders an anchor with the button classes', () => {
    const { container } = render(<ButtonLink href="/x">Docs</ButtonLink>)
    const a = container.querySelector('a')
    expect(a).toHaveAttribute('href', '/x')
    expect(a).toHaveClass('bg-[color:var(--tk-primary)]')
  })
})

describe('IconButton', () => {
  it('renders an accessible label', () => {
    render(<IconButton icon={SettingsIcon} label="Settings" />)
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  })
})
