import { createContext, useContext } from 'react'

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  text: string
  failed?: boolean
}

export type ChatContextValue = {
  isOpen: boolean
  messages: ChatMessage[]
  isSending: boolean
  open: () => void
  close: () => void
  send: (question: string) => void
}

export const ChatContext = createContext<ChatContextValue | null>(null)

export function useChat(): ChatContextValue {
  const value = useContext(ChatContext)
  if (!value) throw new Error('useChat must be used inside <ChatProvider>')
  return value
}
