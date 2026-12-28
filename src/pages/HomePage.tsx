import { Link } from 'react-router-dom'
import { TrackingLookup } from '../components/TrackingLookup'
import { HOW_WE_WORK, SERVICE_CARDS, TESTIMONIALS } from '../data/content'
import { IMAGES } from '../lib/assets'

export function HomePage() {
  return (
    <div>
      <section className="relative flex min-h-[82vh] items-end overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="Golden retriever secured in a travel crate for relocation"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1218] via-[#0d1218]/70 to-[#0d1218]/35" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Pet relocation & express delivery</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">
            Safe passage for the companions and parcels that matter most.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-silver">
            Iron Man Delivery moves pets and priority packages with climate-controlled care, a clear six-step
            journey, and live tracking you can share with family.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink">
              Request a Quote
            </Link>
            <Link to="/track" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">
              Track Shipment
            </Link>
          </div>
          <div className="mt-8 max-w-xl rounded-3xl border border-white/10 bg-[#0d1218]/80 p-4 backdrop-blur">
            <TrackingLookup />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald">Services</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Care for every traveler</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            From family pets to priority freight, each service is planned around safety, timing, and a live record
            you can follow.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {SERVICE_CARDS.map((card) => (
              <article key={card.title} className="paper-card overflow-hidden rounded-3xl">
                <img src={card.image} alt={card.alt} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display text-2xl">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
          <Link to="/services" className="mt-8 inline-flex text-sm font-bold text-emerald hover:underline">
            View full service details
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">How we work</p>
        <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">Six clear stages, start to finish</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_WE_WORK.map((step) => (
            <article key={step.step} className="metal-panel rounded-3xl p-5">
              <div className="text-xs font-bold tracking-[0.18em] text-gold">{step.step}</div>
              <h3 className="mt-2 font-display text-xl text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald">Client stories</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Trusted on real routes</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((story) => (
              <article key={story.name} className="paper-card rounded-3xl p-6">
                <div className="text-gold">★★★★★</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{story.quote}</p>
                <div className="mt-4 font-semibold">{story.name}</div>
                <div className="text-sm text-slate-500">
                  {story.route} · {story.pet}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={IMAGES.about} alt="Golden retriever after a safe arrival" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d1218]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl text-white sm:text-5xl">Ready to plan the journey?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-silver">
            Request a quote for pet relocation or tracked delivery, or open the live tracker if your shipment is
            already underway.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink">
              Request a Quote
            </Link>
            <Link to="/track" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">
              Track Shipment
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
