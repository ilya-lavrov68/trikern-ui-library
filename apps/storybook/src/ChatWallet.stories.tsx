import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  Chat,
  ChatMessage,
  AIThinking,
  ChatComposer,
  Wallet,
  WalletActions,
  TransactionRow,
  type ChatMessageData,
} from '@trikern/react'

const meta: Meta = {
  title: 'Organisms/Chat & Wallet',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

const messages: ChatMessageData[] = [
  { id: '1', role: 'user', content: 'How much did we spend this month?', time: '09:42' },
  { id: '2', role: 'assistant', content: 'Total spending this month is €1,840 across 14 transactions.', time: '09:42' },
]

export const ChatStory: Story = {
  render: () => {
    const [msgs, setMsgs] = React.useState(messages)
    const [thinking, setThinking] = React.useState(false)
    return (
      <div className="mx-auto max-w-xl">
        <Chat>
          {msgs.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
          {thinking && <AIThinking />}
        </Chat>
        <ChatComposer
          placeholder="Ask a question…"
          onSend={(value) => {
            setMsgs((prev) => [...prev, { id: String(prev.length + 1), role: 'user' as const, content: value, time: 'now' }])
            setThinking(true)
          }}
        />
      </div>
    )
  },
}

export const WalletStory: Story = {
  render: () => (
    <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <Wallet
        variant="brand"
        balance="12,480.00"
        currency="€"
        label="Total balance"
        change={{ value: '+2.4%', positive: true }}
      />
      <Wallet variant="glass" balance="8,910.50" currency="€" label="Savings" />
      <div className="sm:col-span-2">
        <WalletActions />
      </div>
      <div className="sm:col-span-2">
        <div className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-4">
          <h3 className="mb-2 text-sm font-semibold">Recent activity</h3>
          <div className="flex flex-col gap-1">
            <TransactionRow title="Aurora subscription" description="Monthly plan" amount="-€49.00" positive={false} status="success" time="Today" />
            <TransactionRow title="Refund — Nimbus" description="Prorated refund" amount="+€120.00" positive={true} status="success" time="Yesterday" />
            <TransactionRow title="Top-up" description="Visa ••4242" amount="+€500.00" positive={true} status="processing" time="2 days ago" />
          </div>
        </div>
      </div>
    </div>
  ),
}
