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
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'hello',
      role: 'assistant',
      text: 'Hi, I am the Iron Man Delivery tracking assistant. I only answer from the live shipment record. Ask for a tracking code if you have one.',
    },
  ])
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    list.scrollTop = list.scrollHeight
  }, [messages, open])

  const activeShipment = useMemo(
    () => (activeCode ? getShipment(activeCode) ?? null : null),
    [activeCode, getShipment],
  )
  const liveShipments = useMemo(() => {
    if (!activeShipment) return shipments
    return [activeShipment, ...shipments.filter((item) => item.code !== activeShipment.code)]
  }, [activeShipment, shipments])

  function ask(question: string) {
    const trimmed = question.trim()
    if (!trimmed) return
    const answer = answerTrackingQuestion(trimmed, activeShipment, liveShipments, contact)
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
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="metal-panel mb-3 flex h-[min(78vh,620px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-3xl">
          <div className="border-b border-white/10 px-4 py-3">
            <div className="font-display text-sm text-titanium">Live tracking assistant</div>
            <div className="text-xs text-steel">
              {activeShipment ? `Watching ${activeShipment.code}` : 'No tracking code selected'}
            </div>
          </div>
          <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                  message.role === 'assistant' ? 'bg-white/10 text-titanium' : 'ml-auto bg-arc/20 text-titanium'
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
                className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-steel hover:text-arc"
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
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0d131a] px-3 py-2 text-sm text-titanium outline-none"
            />
            <button type="submit" className="rounded-xl bg-arc px-3 py-2 text-sm font-semibold text-graphite">
              Send
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto flex h-14 items-center rounded-full bg-gradient-to-r from-arc to-gold px-5 font-display text-sm font-semibold text-graphite shadow-lg"
      >
        {open ? 'Close chat' : 'Ask tracker'}
      </button>
    </div>
  )
}
