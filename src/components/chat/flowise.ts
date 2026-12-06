/**
 * Minimal client for a Flowise chatflow's prediction endpoint. It sends the
 * same `{ question, chatId }` body as the official embed, so Flowise keeps
 * one conversation per chatId.
 *
 * Override the defaults with VITE_FLOWISE_API_HOST and VITE_FLOWISE_CHATFLOW_ID.
 */
const apiHost = import.meta.env.VITE_FLOWISE_API_HOST ?? 'https://cloud.flowiseai.com'
const chatflowId = import.meta.env.VITE_FLOWISE_CHATFLOW_ID ?? '3914889f-6c98-47a5-84b4-d4a057a3ee4c'

const TIMEOUT_MS = 60_000

export type FlowiseReply = { text: string; chatId?: string }

export async function askFlowise(question: string, chatId: string, signal: AbortSignal): Promise<FlowiseReply> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(new DOMException('Timed out', 'TimeoutError')), TIMEOUT_MS)
  const onAbort = () => controller.abort(signal.reason)
  signal.addEventListener('abort', onAbort, { once: true })

  try {
    const res = await fetch(`${apiHost}/api/v1/prediction/${chatflowId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, chatId }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Assistant returned ${res.status}`)

    const data: unknown = await res.json()
    const reply = data as { text?: unknown; json?: unknown; chatId?: unknown }
    const text =
      typeof reply.text === 'string' ? reply.text : reply.json !== undefined ? JSON.stringify(reply.json, null, 2) : ''
    if (!text.trim()) throw new Error('Assistant sent an empty reply')

    return { text, chatId: typeof reply.chatId === 'string' ? reply.chatId : undefined }
  } finally {
    window.clearTimeout(timer)
    signal.removeEventListener('abort', onAbort)
  }
}
