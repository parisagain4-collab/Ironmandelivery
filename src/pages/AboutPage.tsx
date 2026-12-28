import { Link } from 'react-router-dom'
import { SAFETY_STANDARDS, TESTIMONIALS } from '../data/content'
import { IMAGES } from '../lib/assets'

export function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={IMAGES.about} alt="Golden retriever after travel" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d1218]/75" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">About & reviews</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl text-white sm:text-5xl">
            A relocation company built around calm handling and honest updates.
          </h1>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Our mission</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Iron Man Delivery exists to move pets and priority packages with the same care a family would expect
              at the door. We plan the route, prepare the kennel, keep the cabin comfortable, and keep you informed
              until handover.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Clients relocating for work, family, or a PCS move can follow the trip themselves and share the live
              tracker with anyone who needs to know where their companion is.
            </p>
          </div>
          <img src={IMAGES.hero} alt="Travel crate prepared for a pet relocation" className="h-80 w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl text-white">Safety standards</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SAFETY_STANDARDS.map((item) => (
            <article key={item.title} className="metal-panel rounded-3xl p-5">
              <h3 className="font-display text-xl text-gold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl">Customer stories</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((story) => (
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
          <Link to="/contact" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  )
}
