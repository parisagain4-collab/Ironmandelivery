import { useApp } from '../context/AppContext'
import { TrackingLookup } from '../components/TrackingLookup'
import { COMPANY_EMAIL } from '../types'

const JOURNEY = [
  { title: 'Consult & book', text: 'Share pet or package details, travel dates, and care notes with dispatch.' },
  { title: 'Prep & crate check', text: 'Climate crate fit, documents, and pickup window are confirmed.' },
  { title: 'Pickup', text: 'A handler collects your pet or parcel and logs the first live checkpoint.' },
  { title: 'Comfort transit', text: 'Cabin telemetry, hydration, and walk breaks stay visible on the tracker.' },
  { title: 'Rest or delivery window', text: 'If the van pauses, the reason and resume time appear immediately.' },
  { title: 'Arrival reunion', text: 'Out-for-delivery and delivered checkpoints close the journey.' },
]

const SAFETY = [
  { title: 'Climate-monitored cabin', text: 'Crate temperature is logged on every pet shipment and shown live.' },
  { title: 'Hydration & walk cadence', text: 'Handlers record water and walk check-ins, including halfway rest stops.' },
  { title: 'Secure handoff', text: 'Checkpoint history documents pickup, transit, pause, and delivery events.' },
  { title: 'Shareable live links', text: 'Dispatch can send a snapshot link that opens the latest status on any device.' },
]

const FAQS = [
  {
    q: 'How do I track a shipment?',
    a: 'Enter your IMD tracking code in the hero lookup. Demo codes IMD-PET-8492, IMD-PKG-3104, and IMD-PKG-1847 are ready to try.',
  },
  {
    q: 'What happens if the van pauses?',
    a: 'The tracker shows an amber PAUSED / STOP banner with the exact reason and expected resume time, plus a checkpoint on the timeline.',
  },
  {
    q: 'Can family follow a pet trip from another phone?',
    a: 'Yes. Dispatch can copy a shareable live tracking link. Opening it loads the latest location, pause status, and pet-care telemetry.',
  },
  {
    q: 'How do I contact Iron Man Delivery?',
    a: `Email ${COMPANY_EMAIL}. Phone and office address will be posted here once dispatch adds them in Contact Settings.`,
  },
]

export function HomePage() {
  const { contact } = useApp()
  const phone = contact.phone.trim() || `Coming Soon — email ${COMPANY_EMAIL}`
  const address = contact.address.trim() || `Coming Soon — email ${COMPANY_EMAIL}`

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="fade-up">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Live pet & package tracking</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-titanium sm:text-5xl">
            Warm care. Metallic precision. Every mile in view.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-steel">
            Iron Man Delivery relocates pets and priority packages with climate-safe handling, a six-step journey,
            and AfterShip-style live checkpoints you can share with family.
          </p>
          <div className="mt-6">
            <TrackingLookup />
          </div>
        </div>
        <div className="metal-panel fade-up rounded-[2rem] p-6">
          <div className="text-xs uppercase tracking-[0.18em] text-arc">Featured live trip</div>
          <h2 className="mt-2 font-display text-2xl text-titanium">Max is resting in Memphis</h2>
          <p className="mt-2 text-steel">
            Golden Retriever Max is paused halfway on IMD-PET-8492 for a scheduled hydration and walk break. Cabin
            temperature is holding at 70°F.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-titanium">
            <li>Dallas, TX → Chicago, IL</li>
            <li>Amber pause banner with resume time</li>
            <li>Handler check-in already logged</li>
          </ul>
        </div>
      </section>

      <section id="journey" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="font-display text-3xl text-titanium">Six-step journey</h2>
        <p className="mt-2 max-w-2xl text-steel">
          Inspired by trusted pet-relocation standards: clear stages from booking through reunion, with live
          telemetry in between.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JOURNEY.map((step, index) => (
            <article key={step.title} className="metal-panel rounded-3xl p-5">
              <div className="text-xs font-bold text-gold">0{index + 1}</div>
              <h3 className="mt-2 font-display text-lg text-titanium">{step.title}</h3>
              <p className="mt-2 text-sm text-steel">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="font-display text-3xl text-titanium">Kennel & climate safety</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SAFETY.map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-display text-lg text-arc">{item.title}</h3>
              <p className="mt-2 text-sm text-steel">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="font-display text-3xl text-titanium">FAQ</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((item) => (
            <details key={item.q} className="metal-panel rounded-2xl px-5 py-4">
              <summary className="cursor-pointer font-semibold text-titanium">{item.q}</summary>
              <p className="mt-2 text-sm text-steel">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-8">
        <div className="metal-panel rounded-3xl p-6">
          <h2 className="font-display text-3xl text-titanium">Contact dispatch</h2>
          <p className="mt-3 text-steel">
            Email:{' '}
            <a className="text-arc" href={`mailto:${COMPANY_EMAIL}`}>
              {COMPANY_EMAIL}
            </a>
          </p>
          <p className="text-steel">Phone: {phone}</p>
          <p className="text-steel">Office: {address}</p>
          <p className="text-steel">Hours: {contact.hours}</p>
        </div>
      </section>
    </div>
  )
}
