import { useApp } from '../context/AppContext'
import { COMPANY_EMAIL } from '../types'

export function ContactDetails({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { contact } = useApp()
  const phone = contact.phone.trim()
  const address = contact.address.trim()
  const hours = contact.hours.trim()
  const label = tone === 'light' ? 'text-slate-500' : 'text-steel'
  const value = tone === 'light' ? 'text-ink' : 'text-silver'
  const link = tone === 'light' ? 'text-emerald' : 'text-gold'

  return (
    <dl className="space-y-3 text-sm">
      <div>
        <dt className={label}>Email</dt>
        <dd className={`mt-1 font-semibold ${value}`}>
          <a className={link} href={`mailto:${COMPANY_EMAIL}`}>
            {COMPANY_EMAIL}
          </a>
        </dd>
      </div>
      {phone && (
        <div>
          <dt className={label}>Phone</dt>
          <dd className={`mt-1 font-semibold ${value}`}>
            <a className={link} href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
              {phone}
            </a>
          </dd>
        </div>
      )}
      {address && (
        <div>
          <dt className={label}>Office</dt>
          <dd className={`mt-1 font-semibold ${value}`}>{address}</dd>
        </div>
      )}
      {hours && (
        <div>
          <dt className={label}>Dispatch hours</dt>
          <dd className={`mt-1 font-semibold ${value}`}>{hours}</dd>
        </div>
      )}
    </dl>
  )
}
