import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Avatar } from './Avatar'
import { Button } from './Button'
import { Input } from './Input'

/**
 * Chat — a message thread with user/assistant bubbles and an AI "thinking"
 * block. Reference-driven for AI-agent interfaces.
 */

export type ChatRole = 'user' | 'assistant' | 'system'

export interface ChatMessageData {
  id: string
  role: ChatRole
  content: React.ReactNode
  /** Optional timestamp. */
  time?: string
  /** Optional status for assistant messages. */
  status?: 'sent' | 'thinking' | 'done'
}

const chatVariant = 'flex flex-col gap-4'

export interface ChatProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Chat = React.forwardRef<HTMLDivElement, ChatProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn(chatVariant, className)} {...props}>
      {children}
    </div>
  ),
)
Chat.displayName = 'Chat'

const bubbleVariant = cva(
  [
    'max-w-[80%] rounded-[var(--radius-lg)] px-4 py-2.5 text-sm leading-relaxed',
    'shadow-[var(--tk-shadow-xs)]',
  ],
  {
    variants: {
      role: {
        user: 'ml-auto rounded-br-sm bg-[color:var(--tk-primary)] text-[color:var(--tk-primary-text)]',
        assistant:
          'mr-auto rounded-bl-sm border border-[color:var(--tk-card-border)] bg-[color:var(--tk-card-bg)] text-[color:var(--tk-text-primary)]',
        system: 'mx-auto rounded-[var(--radius-pill)] bg-[color:var(--tk-surface-sunken)] text-center text-xs text-[color:var(--tk-text-secondary)]',
      },
    },
    defaultVariants: { role: 'assistant' },
  },
)

export interface ChatMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role">, VariantProps<typeof bubbleVariant> {
  message: ChatMessageData
  /** Show the avatar for assistant messages. */
  showAvatar?: boolean
}

export const ChatMessage = React.forwardRef<HTMLDivElement, ChatMessageProps>(
  ({ className, role, message, showAvatar = true, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      aria-label={`${message.role} message`}
      className={cn('flex items-end gap-2', role === 'user' ? 'flex-row-reverse' : 'flex-row', className)}
      {...props}
    >
      {showAvatar && role === 'assistant' && (
        <Avatar size="sm" name="Trikern AI" className="mb-0.5">
          TA
        </Avatar>
      )}
      <div className={cn(bubbleVariant({ role }))}>
        {message.content}
        {message.time && (
          <span className="mt-1 block text-[0.625rem] opacity-60">{message.time}</span>
        )}
      </div>
    </div>
  ),
)
ChatMessage.displayName = 'ChatMessage'

/**
 * AIThinking — an animated "thinking" placeholder for assistant responses.
 */
export interface AIThinkingProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode
}

export const AIThinking = React.forwardRef<HTMLDivElement, AIThinkingProps>(
  ({ className, label = 'Thinking…', ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-label={typeof label === 'string' ? label : 'AI is thinking'}
      className={cn(
        'flex items-center gap-2 rounded-[var(--radius-lg)] border border-[color:var(--tk-card-border)] bg-[color:var(--tk-card-bg)] px-4 py-3',
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-1" aria-hidden>
        <span className="h-2 w-2 animate-bounce rounded-full bg-[color:var(--tk-primary)] [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[color:var(--tk-primary)] [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[color:var(--tk-primary)]" />
      </span>
      <span className="text-sm text-[color:var(--tk-text-secondary)]">{label}</span>
    </div>
  ),
)
AIThinking.displayName = 'AIThinking'

/**
 * ChatComposer — a compact input + send button for the bottom of a chat.
 */
export interface ChatComposerProps extends React.HTMLAttributes<HTMLFormElement> {
  onSend?: (value: string) => void
  placeholder?: string
  disabled?: boolean
}

export const ChatComposer = React.forwardRef<HTMLFormElement, ChatComposerProps>(
  ({ className, onSend, placeholder = 'Message…', disabled, ...props }, ref) => {
    const [value, setValue] = React.useState('')
    const submit = (e: React.FormEvent) => {
      e.preventDefault()
      if (!value.trim() || disabled) return
      onSend?.(value.trim())
      setValue('')
    }
    return (
      <form ref={ref} onSubmit={submit} className={cn('flex items-center gap-2', className)} {...props}>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-label="Message"
        />
        <Button type="submit" disabled={disabled || !value.trim()}>
          Send
        </Button>
      </form>
    )
  },
)
ChatComposer.displayName = 'ChatComposer'
