import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  Input,
  Textarea,
  Label,
  Kbd,
  Progress,
  CircularProgress,
  Separator,
  Skeleton,
} from '@trikern/react'

describe('Switch', () => {
  it('reflects checked state via aria-checked', () => {
    render(<Switch checked onCheckedChange={() => {}} label="Email" />)
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  })

  it('toggles on click and reports the new value', () => {
    const onChange = vi.fn()
    render(<Switch checked={false} onCheckedChange={onChange} />)
    fireEvent.click(screen.getByRole('switch'))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})

describe('Checkbox', () => {
  it('reports the checked state on change', () => {
    const onChange = vi.fn()
    render(<Checkbox checked={false} onCheckedChange={onChange} label="Agree" />)
    fireEvent.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})

describe('Radio', () => {
  it('selects a value from the group', () => {
    const onChange = vi.fn()
    render(
      <RadioGroup name="plan" value="pro" onValueChange={onChange}>
        <Radio value="pro" label="Pro" />
        <Radio value="free" label="Free" />
      </RadioGroup>,
    )
    const pro = screen.getByRole('radio', { name: 'Pro' })
    const free = screen.getByRole('radio', { name: 'Free' })
    expect(pro).toBeChecked()
    expect(free).not.toBeChecked()

    fireEvent.click(free)
    expect(onChange).toHaveBeenCalledWith('free')
  })
})

describe('Input', () => {
  it('forwards value and placeholder', () => {
    render(<Input placeholder="Search" value="x" readOnly />)
    const input = screen.getByPlaceholderText('Search')
    expect(input).toHaveValue('x')
  })

  it('renders adornments', () => {
    const { container } = render(
      <Input prefix={<span data-testid="pre">@</span>} suffix={<span data-testid="suf">!</span>} />,
    )
    expect(container.querySelector('[data-testid="pre"]')).toBeInTheDocument()
    expect(container.querySelector('[data-testid="suf"]')).toBeInTheDocument()
  })

  it('applies the error state class', () => {
    const { container } = render(<Input state="error" placeholder="bad" />)
    expect(container.querySelector('input')).toHaveClass('bg-[color:var(--tk-surface-container-highest)]')
  })
})

describe('Textarea', () => {
  it('renders and is resizable', () => {
    const { container } = render(<Textarea placeholder="Notes" />)
    expect(container.querySelector('textarea')).toBeInTheDocument()
    expect(container.querySelector('textarea')).toHaveClass('resize-y')
  })
})

describe('Label', () => {
  it('marks required fields with an asterisk', () => {
    const { container } = render(<Label required htmlFor="x">Name</Label>)
    expect(container.querySelector('label')).toHaveClass('after:content-["*"]')
  })
})

describe('Kbd', () => {
  it('renders a kbd element', () => {
    const { container } = render(<Kbd>⌘</Kbd>)
    expect(container.querySelector('kbd')).toBeInTheDocument()
  })
})

describe('Progress', () => {
  it('clamps values outside 0–100', () => {
    const { container } = render(<Progress value={150} aria-label="progress" />)
    const bar = container.querySelector('[role="progressbar"]')
    expect(bar).toHaveAttribute('aria-valuenow', '100')
  })

  it('renders the numeric value when showValue is set', () => {
    render(<Progress value={68} showValue aria-label="progress" />)
    expect(screen.getByText('68%')).toBeInTheDocument()
  })
})

describe('CircularProgress', () => {
  it('sets the progressbar aria values', () => {
    const { container } = render(<CircularProgress value={42} aria-label="circ" />)
    expect(container.querySelector('[role="progressbar"]')).toHaveAttribute(
      'aria-valuenow',
      '42',
    )
  })
})

describe('Separator', () => {
  it('renders with a separator role', () => {
    const { container } = render(<Separator />)
    expect(container.querySelector('[role="separator"]')).toBeInTheDocument()
  })
})

describe('Skeleton', () => {
  it('renders a status placeholder', () => {
    const { container } = render(<Skeleton />)
    expect(container.querySelector('[role="status"]')).toBeInTheDocument()
  })
})
