import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { SendHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useChat } from './chat-context'
import { ChatText } from './ChatText'

const starters = ['What has Ian built?', 'What does he work with?', 'How can I contact him?']

function Bubble({ from, failed, children }: { from: 'user' | 'assistant'; failed?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        'max-w-[85%] rounded-[18px] px-4 py-2.5 break-words',
        from === 'user'
          ? 'self-end rounded-br-md bg-accent text-on-accent whitespace-pre-wrap'
          : 'self-start rounded-bl-md bg-surface-2 text-ink',
        failed && 'border border-dashed border-muted',
      )}
    >
      {children}
    </div>
  )
}

export default function ChatPanel() {
  const { messages, isSending, send, close } = useChat()
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const [opener] = useState(() => (document.activeElement instanceof HTMLElement ? document.activeElement : null))

  useEffect(() => {
    inputRef.current?.focus()
    return () => {
      if (opener?.isConnected) opener.focus()
    }
  }, [opener])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages.length, isSending])

  function submit(event?: FormEvent) {
    event?.preventDefault()
    if (!draft.trim() || isSending) return
    send(draft)
    setDraft('')
  }

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(640px,calc(100dvh-24px))] flex-col overflow-hidden rounded-[24px] border border-black/10 bg-surface text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px] dark:border-white/10"
    >
      <header className="flex items-start justify-between gap-4 bg-ground px-5 py-4 text-on-ground">
        <div>
          <h2 id="chat-title" className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.02em]">
            Ask about Ian
          </h2>
          <p className="text-[13px] text-on-ground-muted">An AI assistant. It can get things wrong.</p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close chat"
          className="-mr-1 grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/10"
        >
          <X className="size-5" aria-hidden />
        </button>
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-5 text-[15px] leading-relaxed"
      >
        <Bubble from="assistant">Hi! Ask me about Ian's projects, the tools he uses, or how to reach him.</Bubble>
        {messages.map((message) => (
          <Bubble key={message.id} from={message.role} failed={message.failed}>
            {message.role === 'assistant' ? <ChatText text={message.text} /> : message.text}
          </Bubble>
        ))}
        {isSending && (
          <Bubble from="assistant">
            <span className="animate-pulse">Thinking…</span>
          </Bubble>
        )}
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {starters.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => send(question)}
                className="rounded-full border border-ink/20 px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-2"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={submit} className="flex items-end gap-2 border-t border-ink/10 p-3">
        <label htmlFor="chat-input" className="sr-only">
          Your question
        </label>
        <textarea
          id="chat-input"
          ref={inputRef}
          rows={1}
          value={draft}
          maxLength={1000}
          placeholder="Ask a question"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              submit()
            }
          }}
          className="max-h-32 min-h-11 flex-1 resize-none rounded-[18px] bg-page px-4 py-2.5 text-[15px] leading-6 [field-sizing:content] placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-0"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isSending}
          aria-label="Send"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-opacity disabled:opacity-40"
        >
          <SendHorizontal className="size-5" aria-hidden />
        </button>
      </form>
    </section>
  )
}
