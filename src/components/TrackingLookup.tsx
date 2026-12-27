import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEMO_CODES } from '../lib/seed'

interface TrackingLookupProps {
  initialCode?: string
  compact?: boolean
}

export function TrackingLookup({ initialCode = '', compact = false }: TrackingLookupProps) {
  const navigate = useNavigate()
  const [code, setCode] = useState(initialCode)
  const [error, setError] = useState('')

  function go(nextCode: string) {
    const normalized = nextCode.trim().toUpperCase()
    if (!/^IMD-(PET|PKG)-\d{4}$/.test(normalized)) {
      setError('Enter a tracking code like IMD-PET-8492.')
      return
    }
    setError('')
    navigate(`/track/${normalized}`)
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    go(code)
  }

  return (
    <div className={compact ? '' : 'hero-track fade-up rounded-3xl p-4 sm:p-5'}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="tracking-code">
          Tracking code
        </label>
        <input
          id="tracking-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Enter tracking code"
          className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#0d131a] px-4 py-3 text-titanium outline-none ring-arc/40 placeholder:text-steel focus:ring-2"
        />
        <button
          type="submit"
          className="rounded-2xl bg-gradient-to-r from-arc to-gold px-5 py-3 font-display text-sm font-semibold text-graphite"
        >
          Track shipment
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-amber">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {DEMO_CODES.map((demo) => (
          <button
            key={demo}
            type="button"
            onClick={() => {
              setCode(demo)
              go(demo)
            }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-titanium hover:border-arc/50 hover:text-arc"
          >
            {demo}
          </button>
        ))}
      </div>
    </div>
  )
}
