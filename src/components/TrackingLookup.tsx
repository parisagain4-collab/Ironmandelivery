import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEMO_CODES } from '../lib/seed'

interface TrackingLookupProps {
  initialCode?: string
  showSamples?: boolean
  tone?: 'dark' | 'light'
}

export function TrackingLookup({
  initialCode = '',
  showSamples = false,
  tone = 'dark',
}: TrackingLookupProps) {
  const navigate = useNavigate()
  const [code, setCode] = useState(initialCode)
  const [error, setError] = useState('')
  const light = tone === 'light'

  function go(nextCode: string) {
    const normalized = nextCode.trim().toUpperCase()
    if (!/^IMD-(PET|PKG)-\d{4}$/.test(normalized)) {
      setError('Enter a valid Iron Man Delivery tracking code.')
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
    <div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="tracking-code">
          Tracking code
        </label>
        <input
          id="tracking-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Enter tracking code"
          className={light ? 'field-light min-w-0 flex-1' : 'field min-w-0 flex-1'}
        />
        <button
          type="submit"
          className="rounded-2xl bg-gold px-5 py-3 text-sm font-bold text-ink hover:bg-[#d4b36d]"
        >
          Track shipment
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-amber">{error}</p>}
      {showSamples && (
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_CODES.map((demo) => (
            <button
              key={demo}
              type="button"
              onClick={() => {
                setCode(demo)
                go(demo)
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                light
                  ? 'border-ink/10 bg-white text-ink hover:border-gold'
                  : 'border-white/10 bg-white/5 text-silver hover:border-gold/50 hover:text-gold'
              }`}
            >
              {demo}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
