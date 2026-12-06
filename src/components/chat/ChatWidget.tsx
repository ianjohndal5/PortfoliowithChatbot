import { lazy, Suspense } from 'react'
import { MessageCircle } from 'lucide-react'
import { useChat } from './chat-context'

const ChatPanel = lazy(() => import('./ChatPanel'))

/** Floating "Ask my AI" button, plus the chat panel once it's opened. */
export function ChatWidget() {
  const { isOpen, open } = useChat()

  return (
    <>
      <button
        type="button"
        onClick={open}
        hidden={isOpen}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border-2 border-rule bg-accent px-5 py-3 font-semibold text-on-accent shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="size-5" aria-hidden />
        Ask my AI
      </button>
      {isOpen && (
        <Suspense fallback={null}>
          <ChatPanel />
        </Suspense>
      )}
    </>
  )
}
