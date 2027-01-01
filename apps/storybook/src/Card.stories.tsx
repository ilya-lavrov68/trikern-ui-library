import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  Button,
  Badge,
} from '@trikern/react'

const meta: Meta = {
  title: 'Molecules/Card',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const Variants: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Elevated</CardTitle>
          <CardDescription>Solid raised surface with a soft shadow.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            The default card — clean, raised, and readable.
          </p>
        </CardBody>
      </Card>

      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Bordered</CardTitle>
          <CardDescription>Flat, no shadow.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            A lightweight surface defined by its edge.
          </p>
        </CardBody>
      </Card>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>Matte glass</CardTitle>
          <CardDescription>Blur + noise texture.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            The signature Trikern surface — frosted, not glossy.
          </p>
        </CardBody>
      </Card>

      <Card variant="sunken">
        <CardHeader>
          <CardTitle>Sunken</CardTitle>
          <CardDescription>Inset surface.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            Drops below the surrounding content.
          </p>
        </CardBody>
      </Card>
    </div>
  ),
}

export const Interactive: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card variant="interactive">
        <CardHeader>
          <CardTitle>Interactive card</CardTitle>
          <CardDescription>Lifts on hover — links to detail.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            Hover me to see the lift and shadow.
          </p>
        </CardBody>
      </Card>

      <Card variant="glass-interactive">
        <CardHeader>
          <CardTitle>Glass interactive</CardTitle>
          <CardDescription>Matte glass that responds.</CardDescription>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-[color:var(--tk-text-secondary)]">
            A glass surface with hover feedback.
          </p>
        </CardBody>
      </Card>
    </div>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Card variant="elevated" className="max-w-sm">
      <CardHeader>
        <CardTitle>Wallet balance</CardTitle>
        <CardDescription>Your available funds</CardDescription>
      </CardHeader>
      <CardBody>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-3xl font-semibold tabular-nums">$48,290.50</span>
          <Badge variant="success">+12.4%</Badge>
        </div>
      </CardBody>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">History</Button>
        <Button>Withdraw</Button>
      </CardFooter>
    </Card>
  ),
}
