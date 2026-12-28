import { useState, type FormEvent } from 'react'
import { COMPANY_EMAIL } from '../types'

export function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      service: String(data.get('service') ?? ''),
      origin: String(data.get('origin') ?? ''),
      destination: String(data.get('destination') ?? ''),
      dates: String(data.get('dates') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    setStatus('sending')
    setError('')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          _subject: `Quote request from ${payload.name}`,
        }),
      })
      if (response.ok) {
        setStatus('sent')
        form.reset()
        return
      }
    } catch {
      // Fall through to mailto backup.
    }

    const body = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || 'Not provided'}`,
      `Service: ${payload.service}`,
      `Origin: ${payload.origin}`,
      `Destination: ${payload.destination}`,
      `Dates: ${payload.dates || 'Flexible'}`,
      '',
      payload.message,
    ].join('\n')
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
      `Quote request from ${payload.name}`,
    )}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
    setError(`Your email app should open as a backup. You can also write ${COMPANY_EMAIL} directly.`)
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-emerald/30 bg-emerald/10 p-5 text-emerald">
        Thank you. Dispatch will reply from {COMPANY_EMAIL}.
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className="field" />
        <input name="email" type="email" required placeholder="Your email" className="field" />
        <input name="phone" type="tel" placeholder="Phone number" className="field" />
        <select name="service" required defaultValue="" className="field">
          <option value="" disabled>
            Service needed
          </option>
          <option>Dog transport</option>
          <option>Cat transport</option>
          <option>Small pet transport</option>
          <option>Military / PCS relocation</option>
          <option>Priority package</option>
          <option>Express freight</option>
        </select>
        <input name="origin" required placeholder="Origin city" className="field" />
        <input name="destination" required placeholder="Destination city" className="field" />
      </div>
      <input name="dates" placeholder="Preferred travel dates" className="field" />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Pet or package details, kennel needs, and any care notes"
        className="field min-h-28"
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-2xl bg-gold px-4 py-3 text-sm font-bold text-ink disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Request a quote'}
      </button>
      {error && <p className="text-sm text-amber">{error}</p>}
      <p className="text-sm text-steel">
        Prefer email?{' '}
        <a className="text-gold hover:underline" href={`mailto:${COMPANY_EMAIL}`}>
          {COMPANY_EMAIL}
        </a>
      </p>
    </form>
  )
}
