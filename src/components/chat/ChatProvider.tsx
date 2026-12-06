import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChatContext, type ChatMessage } from './chat-context'
import { askFlowise } from './flowise'
import { profile } from '@/content/profile'

function newId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isSending, setIsSending] = useState(false)
  const [chatId, setChatId] = useState(newId)
  const pending = useRef<AbortController | null>(null)

  useEffect(() => () => pending.current?.abort(), [])

  async function send(raw: string) {
    const question = raw.trim()
    if (!question || isSending) return

    setMessages((list) => [...list, { id: newId(), role: 'user', text: question }])
    setIsSending(true)
    const controller = new AbortController()
    pending.current = controller

    try {
      const reply = await askFlowise(question, chatId, controller.signal)
      if (reply.chatId && reply.chatId !== chatId) setChatId(reply.chatId)
      setMessages((list) => [...list, { id: newId(), role: 'assistant', text: reply.text }])
    } catch (error) {
      // Only an unmount aborts this controller; a timeout aborts the request inside askFlowise.
      if (controller.signal.aborted) return
      console.error('Chat request failed', error)
      setMessages((list) => [
        ...list,
        {
          id: newId(),
          role: 'assistant',
          text: `I couldn't reach the assistant just now. Try again in a moment, or email Ian at ${profile.email}.`,
          failed: true,
        },
      ])
    } finally {
      if (pending.current === controller) pending.current = null
      setIsSending(false)
    }
  }

  const value = {
    isOpen,
    messages,
    isSending,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    send: (question: string) => void send(question),
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
