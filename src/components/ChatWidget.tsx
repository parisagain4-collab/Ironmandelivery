import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useApp } from '../context/AppContext'
import { answerTrackingQuestion } from '../lib/chat'

const QUICK_REPLIES = [
  'Where is my shipment right now?',
  'Why is the van paused?',
  'How is my pet doing?',
  'When will it arrive?',
]

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
}

export function ChatWidget() {
  const { shipments, contact, activeCode, getShipment } = useApp()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [rememberedCode, setRememberedCode] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'hello',
      role: 'assistant',
      text: 'Hello, I am the Iron Man Delivery tracking assistant. I answer from the live shipment record. Share a tracking code if you have one.',
    },
  ])
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    list.scrollTop = list.scrollHeight
  }, [messages, open])

  const activeShipment = useMemo(() => {
    const code = activeCode || rememberedCode
    return code ? getShipment(code) ?? null : null
  }, [activeCode, rememberedCode, getShipment])
  const liveShipments = useMemo(() => {
    if (!activeShipment) return shipments
    return [activeShipment, ...shipments.filter((item) => item.code !== activeShipment.code)]
  }, [activeShipment, shipments])

  function ask(question: string) {
    const trimmed = question.trim()
    if (!trimmed) return
    const answer = answerTrackingQuestion(trimmed, activeShipment, liveShipments, contact)
    if (answer.shipmentCode) setRememberedCode(answer.shipmentCode)
    setMessages((current) => [
      ...current,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      { id: `a-${Date.now()}`, role: 'assistant', text: answer.text },
    ])
    setInput('')
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    ask(input)
  }

  return (
    <div className="fixed bottom-5 right-4 z-50 sm:right-5">
      {open && (
        <div className="metal-panel mb-3 flex h-[min(72vh,580px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 px-4 py-3">
            <div className="font-display text-sm text-white">Tracking assistant</div>
            <div className="text-xs text-steel">
              {activeShipment ? `Watching ${activeShipment.code}` : 'Ask about a live shipment'}
            </div>
          </div>
          <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                  message.role === 'assistant' ? 'bg-white/10 text-silver' : 'ml-auto bg-gold/20 text-white'
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => ask(chip)}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-steel hover:text-gold"
              >
                {chip}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a live shipment"
              className="field min-w-0 flex-1 py-2 text-sm"
            />
            <button type="submit" className="rounded-xl bg-gold px-3 py-2 text-sm font-bold text-ink">
              Send
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close tracking assistant' : 'Open tracking assistant'}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7A2.5 2.5 0 0 1 16.5 16H10l-4 3.5V16H7.5A2.5 2.5 0 0 1 5 13.5v-7Z" />
          </svg>
        )}
      </button>
    </div>
  )
}
