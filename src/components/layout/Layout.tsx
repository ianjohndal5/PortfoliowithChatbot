import { Outlet } from 'react-router'
import { ChatProvider } from '@/components/chat/ChatProvider'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { ScrollManager } from './ScrollManager'

/** The shell around every page: scroll handling, the skip link and the chat assistant. */
export function Layout() {
  return (
    <ChatProvider>
      <ScrollManager />
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-5 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Outlet />
      <ChatWidget />
    </ChatProvider>
  )
}
