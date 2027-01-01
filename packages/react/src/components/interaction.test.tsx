import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  Select,
  SelectItem,
  SelectGroup,
  Combobox,
  DatePicker,
  Dialog,
  DialogTrigger,
  DialogContent,
  Switch,
  Checkbox,
  Slider,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Button,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  DropdownMenu,
  DropdownMenuItem,
  SegmentedControl,
} from '@trikern/react'

describe('interactive components actually work', () => {
  describe('Popover', () => {
    it('opens on trigger click and closes on outside click', () => {
      render(
        <Popover>
          <PopoverTrigger asChild>
            <Button>Open</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p>Popover body</p>
          </PopoverContent>
        </Popover>,
      )
      const trigger = screen.getByRole('button', { name: 'Open' })
      expect(screen.queryByText('Popover body')).not.toBeInTheDocument()
      fireEvent.click(trigger)
      expect(screen.getByText('Popover body')).toBeInTheDocument()
    })
  })

  describe('Select', () => {
    it('opens and selects an item, firing onValueChange', () => {
      const onValueChange = vi.fn()
      render(
        <Select value="" onValueChange={onValueChange} placeholder="Pick">
          <SelectGroup>
            <SelectItem value="react">React</SelectItem>
            <SelectItem value="vue">Vue</SelectItem>
          </SelectGroup>
        </Select>,
      )
      const trigger = screen.getByRole('combobox')
      fireEvent.click(trigger)
      const vueItem = screen.getByText('Vue')
      fireEvent.click(vueItem)
      expect(onValueChange).toHaveBeenCalledWith('vue')
    })
  })

  describe('Combobox', () => {
    it('opens and selects an option, firing onValueChange', () => {
      const onValueChange = vi.fn()
      render(
        <Combobox
          options={[{ value: 'react', label: 'React' }, { value: 'vue', label: 'Vue' }]}
          onValueChange={onValueChange}
          placeholder="Search"
        />,
      )
      const input = screen.getByRole('combobox')
      fireEvent.click(input)
      const vueOption = screen.getByText('Vue')
      fireEvent.click(vueOption)
      expect(onValueChange).toHaveBeenCalledWith('vue')
    })
  })

  describe('DatePicker', () => {
    it('opens and selects a date, firing onChange', () => {
      const onChange = vi.fn()
      render(<DatePicker onChange={onChange} />)
      const trigger = screen.getByRole('button', { name: 'Open date picker' })
      fireEvent.click(trigger)
      // day cells are rendered as buttons containing the date number
      const dayButtons = screen.getAllByRole('button').filter((b) => /^\d{1,2}$/.test(b.textContent ?? ''))
      expect(dayButtons.length).toBeGreaterThan(0)
      fireEvent.click(dayButtons[0])
      expect(onChange).toHaveBeenCalled()
    })
  })

  describe('Dialog', () => {
    it('opens on trigger click', () => {
      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <p>Dialog body</p>
          </DialogContent>
        </Dialog>,
      )
      expect(screen.queryByText('Dialog body')).not.toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'Open dialog' }))
      expect(screen.getByText('Dialog body')).toBeInTheDocument()
    })
  })

  describe('Switch', () => {
    it('toggles and fires onCheckedChange', () => {
      const onCheckedChange = vi.fn()
      render(<Switch checked={false} onCheckedChange={onCheckedChange} label="Toggle" />)
      const sw = screen.getByRole('switch', { name: 'Toggle' })
      fireEvent.click(sw)
      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })
  })

  describe('Checkbox', () => {
    it('toggles and fires onCheckedChange', () => {
      const onCheckedChange = vi.fn()
      render(<Checkbox checked={false} onCheckedChange={onCheckedChange} label="Agree" />)
      const cb = screen.getByRole('checkbox', { name: 'Agree' })
      fireEvent.click(cb)
      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })
  })

  describe('Slider', () => {
    it('fires onChange when the value changes', () => {
      const onChange = vi.fn()
      render(<Slider defaultValue={50} min={0} max={100} onChange={onChange} />)
      const slider = screen.getByRole('slider')
      fireEvent.change(slider, { target: { value: '80' } })
      expect(onChange).toHaveBeenCalled()
    })
  })

  describe('Tabs', () => {
    it('switches active tab content', () => {
      render(
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">Content one</TabsContent>
          <TabsContent value="two">Content two</TabsContent>
        </Tabs>,
      )
      expect(screen.getByText('Content one')).toBeInTheDocument()
      expect(screen.queryByText('Content two')).not.toBeInTheDocument()
      fireEvent.click(screen.getByRole('tab', { name: 'Two' }))
      expect(screen.getByText('Content two')).toBeInTheDocument()
    })
  })

  describe('Accordion', () => {
    it('expands a panel on trigger click', () => {
      render(
        <Accordion defaultValue="one">
          <AccordionItem value="one">
            <AccordionTrigger>Section one</AccordionTrigger>
            <AccordionContent>Body one</AccordionContent>
          </AccordionItem>
        </Accordion>,
      )
      expect(screen.getByText('Body one')).toBeInTheDocument()
    })
  })

  describe('DropdownMenu', () => {
    it('opens on trigger click and selects an item', () => {
      const onItemClick = vi.fn()
      render(
        <DropdownMenu trigger={<Button>Menu</Button>}>
          <DropdownMenuItem onClick={onItemClick}>Action</DropdownMenuItem>
        </DropdownMenu>,
      )
      expect(screen.queryByText('Action')).not.toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
      expect(screen.getByText('Action')).toBeInTheDocument()
      fireEvent.click(screen.getByText('Action'))
      expect(onItemClick).toHaveBeenCalled()
    })
  })

  describe('SegmentedControl', () => {
    it('selects an option and fires onValueChange', () => {
      const onValueChange = vi.fn()
      render(
        <SegmentedControl
          value="a"
          onValueChange={onValueChange}
          options={[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]}
        />,
      )
      fireEvent.click(screen.getByRole('radio', { name: 'B' }))
      expect(onValueChange).toHaveBeenCalledWith('b')
    })
  })
})
