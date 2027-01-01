import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  Card,
  CardTitle,
  Alert,
  Stat,
  SegmentedControl,
  ToggleGroup,
  Breadcrumb,
  Pagination,
  InputGroup,
  EmptyState,
  CommandPalette,
} from '@trikern/react'

describe('Card', () => {
  it('renders with the elevated variant by default', () => {
    const { container } = render(
      <Card>
        <CardTitle>Hello</CardTitle>
      </Card>,
    )
    expect(container.querySelector('.tk-card-radius, div')).toBeInTheDocument()
    expect(container.querySelector('h3')).toHaveTextContent('Hello')
  })

  it('applies the glass variant', () => {
    const { container } = render(<Card variant="glass">content</Card>)
    expect(container.querySelector('div')?.className).toContain('tk-glass')
  })
})

describe('Alert', () => {
  it('renders with an alert role for danger', () => {
    render(<Alert variant="danger" title="Error">Boom</Alert>)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('calls onDismiss when the dismiss button is clicked', () => {
    const onDismiss = vi.fn()
    render(<Alert variant="info" onDismiss={onDismiss}>Body</Alert>)
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onDismiss).toHaveBeenCalledOnce()
  })
})

describe('Stat', () => {
  it('renders the label and animated value', async () => {
    render(<Stat label="Revenue" value={1000} prefix="$" />)
    expect(screen.getByText('Revenue')).toBeInTheDocument()
    expect(await screen.findByText('$1,000', {}, { timeout: 2000 })).toBeInTheDocument()
  })
})

describe('SegmentedControl', () => {
  it('reports the selected value', () => {
    const onChange = vi.fn()
    render(
      <SegmentedControl
        value="a"
        onValueChange={onChange}
        options={[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole('radio', { name: 'B' }))
    expect(onChange).toHaveBeenCalledWith('b')
  })
})

describe('ToggleGroup', () => {
  it('toggles a single value', () => {
    const onChange = vi.fn()
    render(
      <ToggleGroup value="x" onValueChange={onChange}>
        <button value="x">X</button>
        <button value="y">Y</button>
      </ToggleGroup>,
    )
    fireEvent.click(screen.getByRole('radio', { name: 'Y' }))
    expect(onChange).toHaveBeenCalledWith('y')
  })
})

describe('Breadcrumb', () => {
  it('marks the last item as current', () => {
    render(
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Current' },
        ]}
      />,
    )
    expect(screen.getByText('Current')).toHaveAttribute('aria-current', 'page')
  })
})

describe('Pagination', () => {
  it('navigates to the next page', () => {
    const onChange = vi.fn()
    render(<Pagination page={2} totalPages={5} onPageChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('disables prev on the first page', () => {
    render(<Pagination page={1} totalPages={5} onPageChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
  })
})

describe('InputGroup', () => {
  it('renders adornments around the input', () => {
    const { container } = render(
      <InputGroup>
        <span data-testid="pre">@</span>
        <input aria-label="field" />
      </InputGroup>,
    )
    expect(container.querySelector('[data-testid="pre"]')).toBeInTheDocument()
    expect(container.querySelector('input')).toBeInTheDocument()
  })
})

describe('EmptyState', () => {
  it('renders title and description', () => {
    render(
      <EmptyState title="No data" description="Nothing here yet" />,
    )
    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('Nothing here yet')).toBeInTheDocument()
  })
})

describe('CommandPalette', () => {
  it('renders commands and filters by query', () => {
    render(
      <CommandPalette
        open
        onOpenChange={() => {}}
        commands={[
          { id: '1', label: 'New project', group: 'File' },
          { id: '2', label: 'Settings', group: 'System' },
        ]}
        label="Commands"
      />,
    )
    const input = screen.getByPlaceholderText('Type a command or search…')
    fireEvent.change(input, { target: { value: 'settings' } })
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.queryByText('New project')).not.toBeInTheDocument()
  })
})
