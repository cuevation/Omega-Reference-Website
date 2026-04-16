import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden woodgrain-overlay">
        <img
          src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1800&q=80"
          alt="Beautiful hardwood floor in a modern living room"
          className="h-[68vh] min-h-[480px] w-full object-cover"
        />
        <div className="hero-gradient absolute inset-0"></div>
        <div className="absolute inset-0 mx-auto flex w-full max-w-6xl items-center px-5">
          <div className="max-w-2xl fade-in-up">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">Free On-Site Estimates</p>
            <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
              Omega Hardwood Flooring LLC
            </h1>
            <p className="mt-6 text-lg text-oak-100 sm:text-xl">Crafted for Your Home. Built to Last.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/estimate" className="btn-primary">Get a Free Estimate</Link>
              <Link to="/portfolio" className="btn-secondary">View Portfolio</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="section-label">Trusted Hardwood Specialists</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal-900 sm:text-4xl">
              Precision work with materials chosen for long-term durability
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-charcoal-700">
              Omega Hardwood Flooring LLC helps homeowners transform worn or outdated floors into warm, high-value spaces. Every project is handled with care, clean jobsite standards, and craftsmanship that respects your home.
            </p>
          </div>
          <div className="rounded-2xl border border-oak-200 bg-white p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-charcoal-900">Why homeowners call Omega</h3>
            <ul className="mt-5 space-y-3 text-charcoal-700">
              <li>- Free estimates with clear project scope</li>
              <li>- Skilled installation and refinishing crews</li>
              <li>- Premium stains and protective finishes</li>
              <li>- Reliable timelines and professional communication</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-oak-100/70">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="section-label">Core Services</p>
              <h2 className="mt-3 font-serif text-3xl text-charcoal-900 sm:text-4xl">Hardwood solutions for every room</h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-amber-800 transition hover:text-amber-700">
              Explore all services
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'New Hardwood Installation',
                desc: 'Expert layout, leveling, and precise plank installation for a polished finish.',
              },
              {
                title: 'Hardwood Refinishing',
                desc: 'Sanding and refinishing that restores depth, warmth, and natural grain beauty.',
              },
              {
                title: 'Floor Repair',
                desc: 'Targeted repairs for scratches, gaps, cupping, and damaged boards.',
              },
              {
                title: 'Custom Staining',
                desc: 'Color matching and custom tone development to fit your interior style.',
              },
            ].map((service) => (
              <article key={service.title} className="group rounded-2xl border border-oak-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-soft">
                <h3 className="text-xl font-semibold text-charcoal-900">{service.title}</h3>
                <p className="mt-3 text-charcoal-700">{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
