import { ContactDetails } from '../components/ContactDetails'
import { QuoteForm } from '../components/QuoteForm'

export function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Contact & quote</p>
        <h1 className="mt-3 font-display text-4xl text-white">Tell us where the journey begins.</h1>
        <p className="mt-4 leading-7 text-steel">
          Share the route, dates, and whether you are moving a pet or a package. Dispatch will reply with next
          steps and a clear quote.
        </p>
        <div className="metal-panel mt-8 rounded-3xl p-5">
          <ContactDetails />
        </div>
      </div>
      <div className="metal-panel rounded-3xl p-5 sm:p-6">
        <h2 className="font-display text-2xl text-white">Request a quote</h2>
        <p className="mt-2 text-sm text-steel">Messages go directly to the Iron Man Delivery inbox.</p>
        <div className="mt-5">
          <QuoteForm />
        </div>
      </div>
    </div>
  )
}
