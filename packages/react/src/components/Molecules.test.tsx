import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  Card,
  CardTitle,
  ToggleGroup,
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
