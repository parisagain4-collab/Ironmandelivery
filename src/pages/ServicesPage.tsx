import { Link } from 'react-router-dom'
import { IMAGES } from '../lib/assets'

const PET_SERVICES = [
  {
    title: 'Dogs',
    text: 'Door-to-door dog relocation in climate-controlled carriers, with scheduled walk breaks and live checkpoint updates.',
    image: IMAGES.dogs,
  },
  {
    title: 'Cats',
    text: 'Quiet, secure cat transport with fitted travel kennels, calm handling, and photo or telemetry check-ins.',
    image: IMAGES.cats,
  },
  {
    title: 'Small Pets',
    text: 'Ground transport for rabbits and other small companions, using species-appropriate crates and rest planning.',
    image: IMAGES.smallPets,
  },
  {
    title: 'Military / PCS Relocations',
    text: 'Pet moves coordinated around PCS dates, documents, and arrival windows, with updates from pickup through handover.',
    image: IMAGES.hero,
  },
  {
    title: 'Approved Kennels',
    text: 'Travel kennels sized so the pet can stand, turn, and lie down. We can supply a kennel or inspect the one you already have.',
    image: IMAGES.kennels,
  },
  {
    title: 'Photo & Telemetry Check-ins',
    text: 'Cabin temperature, hydration, walk breaks, and handler notes stay visible on the live tracker throughout the trip.',
    image: IMAGES.journey,
  },
]

const PACKAGE_SERVICES = [
  {
    title: 'Priority Parcels',
    text: 'Tracked priority parcels with checkpoint history from pickup through delivery confirmation.',
    image: IMAGES.packages,
  },
  {
    title: 'White-Glove Fragile',
    text: 'Careful handling for framed art, home goods, and other fragile items that need a documented chain of custody.',
    image: IMAGES.packages,
  },
  {
    title: 'Nationwide Express',
    text: 'Express freight across major corridors, with live van location, ETA, and a shareable tracking link.',
    image: IMAGES.freight,
  },
]

export function ServicesPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={IMAGES.kennels} alt="Secure travel kennel" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d1218]/75" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Services</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl text-white sm:text-5xl">
            Pet transport and tracked delivery, planned with care.
          </h1>
          <p className="mt-4 max-w-2xl text-silver">
            Every booking includes a clear itinerary, professional handling, and a live record you can follow from
            the first checkpoint to handover.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl">Pet transport</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PET_SERVICES.map((service) => (
              <article key={service.title} className="paper-card overflow-hidden rounded-3xl">
                <img src={service.image} alt={service.title} className="h-44 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display text-2xl">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl text-white">Package delivery</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PACKAGE_SERVICES.map((service) => (
            <article key={service.title} className="metal-panel overflow-hidden rounded-3xl">
              <img src={service.image} alt={service.title} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{service.text}</p>
              </div>
            </article>
          ))}
        </div>
        <Link to="/contact" className="mt-10 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink">
          Request a Quote
        </Link>
      </section>
    </div>
  )
}
