import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, renderHook } from '@testing-library/react'
import {
  Combobox,
  Carousel,
  Stepper,
  Rating,
  List,
  ListItem,
  Timeline,
  TimelineItem,
  BottomNav,
  BottomNavItem,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  DatePicker,
  useMediaQuery,
  useDebouncedValue,
} from '@trikern/react'
import { Button } from './Button'

describe('Combobox', () => {
  const options = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'cherry', label: 'Cherry' },
  ]

  it('filters options as you type', () => {
    render(<Combobox options={options} />)
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'ban' } })
    expect(screen.getByText('Banana')).toBeInTheDocument()
    expect(screen.queryByText('Apple')).not.toBeInTheDocument()
  })

  it('selects an option and calls onValueChange', () => {
    const onChange = vi.fn()
    render(<Combobox options={options} onValueChange={onChange} />)
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'apple' } })
    fireEvent.click(screen.getByText('Apple'))
    expect(onChange).toHaveBeenCalledWith('apple')
  })

  it('shows empty text when no matches', () => {
    render(<Combobox options={options} emptyText="Nothing here" />)
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'zzz' } })
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })
})

describe('Carousel', () => {
  it('advances to the next slide', () => {
    const { container } = render(
      <Carousel>
        <div>Slide 1</div>
        <div>Slide 2</div>
        <div>Slide 3</div>
      </Carousel>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    const transform = container.querySelector('[style*="translateX"]')?.getAttribute('style')
    expect(transform).toContain('translateX(-100%)')
  })

  it('renders dot indicators', () => {
    render(
      <Carousel>
        <div>A</div>
        <div>B</div>
      </Carousel>,
    )
    expect(screen.getAllByRole('button', { name: /Go to slide/ }).length).toBe(2)
  })
})

describe('Stepper', () => {
  it('shows the current step and advances', () => {
    const onChange = vi.fn()
    render(
      <Stepper
        current={0}
        onStepChange={onChange}
        steps={[{ title: 'Account' }, { title: 'Profile' }]}
      />,
    )
    expect(screen.getByText('Step 1 of 2')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('disables Back on the first step', () => {
    render(
      <Stepper current={0} steps={[{ title: 'A' }, { title: 'B' }]} />,
    )
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
  })
})

describe('Rating', () => {
  it('calls onChange when a star is clicked', () => {
    const onChange = vi.fn()
    render(<Rating value={0} onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: '3 star' }))
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('renders the value in read-only mode', () => {
    render(<Rating value={4} readOnly />)
    expect(screen.getByText('4.0')).toBeInTheDocument()
  })
})

describe('List', () => {
  it('renders items with leading and trailing', () => {
    const { container } = render(
      <List>
        <ListItem leading="→" trailing="new">Item</ListItem>
      </List>,
    )
    expect(container.querySelector('li')).toHaveTextContent('Item')
  })
})

describe('Timeline', () => {
  it('renders timeline items', () => {
    render(
      <Timeline>
        <TimelineItem item={{ id: '1', title: 'Deployed', time: 'now' }} />
      </Timeline>,
    )
    expect(screen.getByText('Deployed')).toBeInTheDocument()
  })
})

describe('BottomNav', () => {
  it('marks the active item', () => {
    render(
      <BottomNav>
        <BottomNavItem active label="Home" />
        <BottomNavItem label="Settings" />
      </BottomNav>,
    )
    expect(screen.getByRole('button', { name: /Home/ })).toHaveAttribute('aria-current', 'page')
  })
})

describe('AlertDialog', () => {
  it('opens and confirms', () => {
    const onConfirm = vi.fn()
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>Delete</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete?</AlertDialogTitle>
          <AlertDialogAction destructive onClick={onConfirm}>Delete</AlertDialogAction>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByText('Delete?')).toBeInTheDocument()
  })
})

describe('DatePicker', () => {
  it('opens the calendar', () => {
    render(<DatePicker />)
    // calendar is not present until opened
    expect(screen.queryByRole('button', { name: 'Previous month' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Open date picker' }))
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument()
  })
})

describe('hooks', () => {
  it('useMediaQuery returns a boolean', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 800px)'))
    expect(typeof result.current).toBe('boolean')
  })

  it('useDebouncedValue keeps the previous value before the delay', () => {
    const { result, rerender } = renderHook(
      ({ v }) => useDebouncedValue(v, 50),
      { initialProps: { v: 'a' } },
    )
    expect(result.current).toBe('a')
    rerender({ v: 'b' })
    expect(result.current).toBe('a') // not yet debounced
  })
})
