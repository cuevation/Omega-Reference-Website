import { Link, createFileRoute } from '@tanstack/react-router'

const services = [
  {
    title: 'New Hardwood Installation',
    description:
      'Complete installation for new homes, remodels, and room additions, including subfloor prep and layout planning.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M3 5h18v4H3zM3 11h18v8H3z" />
        <path d="M8 11v8M16 11v8" />
      </svg>
    ),
  },
  {
    title: 'Hardwood Refinishing',
    description:
      'Dust-controlled sanding and professional finishing to recover natural grain and protect against daily wear.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M5 17c2-4 4-10 10-10 2.5 0 4 1.5 4 4 0 5-6 7-10 7z" />
        <path d="M7 19h10" />
      </svg>
    ),
  },
  {
    title: 'Floor Repair',
    description:
      'Board replacement and corrective repairs for squeaks, soft spots, pet damage, scratches, and water impact areas.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 6h16M4 12h16M4 18h16" />
        <path d="M9 4v16" />
      </svg>
    ),
  },
  {
    title: 'Custom Staining',
    description:
      'From light natural tones to rich deep finishes, custom stains are sampled on-site before final application.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11z" />
      </svg>
    ),
  },
] as const

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <p className="section-label">Services</p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal-900 sm:text-5xl">Hardwood Flooring Services</h1>
      <p className="mt-5 max-w-3xl text-lg text-charcoal-700">
        Omega Hardwood Flooring LLC delivers careful workmanship from first measurement to final finish. Every estimate is free and tailored to the condition and goals of your space.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.title} className="rounded-2xl border border-oak-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:border-amber-300">
            <div className="mb-5 inline-flex rounded-full border border-amber-300 bg-amber-100/60 p-3 text-amber-800">
              {service.icon}
            </div>
            <h2 className="text-2xl font-semibold text-charcoal-900">{service.title}</h2>
            <p className="mt-3 text-charcoal-700">{service.description}</p>
            <Link to="/estimate" className="mt-6 inline-flex text-sm font-semibold text-amber-800 transition hover:text-amber-700">
              Request Estimate {'->'}
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
