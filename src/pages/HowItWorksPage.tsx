import { HOW_WE_WORK, FAQS, SAFETY_STANDARDS } from '../data/content'
import { IMAGES } from '../lib/assets'

export function HowItWorksPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={IMAGES.journey} alt="Pets traveling in a secure crate" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d1218]/75" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">How it works & safety</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl text-white sm:text-5xl">
            A clear process, humane care, and a live record of every mile.
          </h1>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl">The six-step journey</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {HOW_WE_WORK.map((step) => (
              <article key={step.step} className="paper-card rounded-3xl p-6">
                <div className="text-xs font-bold tracking-[0.18em] text-emerald">{step.step}</div>
                <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl text-white">Climate and kennel safety</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SAFETY_STANDARDS.map((item) => (
            <article key={item.title} className="metal-panel rounded-3xl p-5">
              <h3 className="font-display text-xl text-gold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="metal-panel mt-8 rounded-3xl p-6">
          <h3 className="font-display text-2xl text-white">Humane transport commitments</h3>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-steel">
            <li>Pets travel in kennels sized for comfort, never loose in a cargo hold of mixed freight.</li>
            <li>Handlers plan hydration, feeding, and walk breaks around the length of the route.</li>
            <li>If the van pauses, the reason and expected resume time appear immediately on the tracker.</li>
            <li>Families can follow the same live record from any phone using a shareable tracking link.</li>
          </ul>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-3xl">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details key={item.q} className="paper-card rounded-2xl px-5 py-4">
                <summary className="cursor-pointer font-semibold">{item.q}</summary>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
