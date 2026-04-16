import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
        <div>
          <p className="section-label">About</p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal-900 sm:text-5xl">Built on craftsmanship and local pride</h1>
          <p className="mt-6 text-lg leading-relaxed text-charcoal-700">
            Omega Hardwood Flooring LLC was founded to bring dependable craftsmanship back to home flooring projects. With over 15 years of hands-on experience in installation, restoration, and staining, the team focuses on durable results and transparent communication from estimate to final walkthrough.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-700">
            Every home has different wood species, traffic patterns, and style goals. That is why each project starts with practical recommendations and finishes with detail-focused execution.
          </p>
        </div>

        <div className="rounded-2xl border border-oak-200 bg-white p-8 shadow-soft">
          <h2 className="font-serif text-2xl text-charcoal-900">Why Choose Us</h2>
          <ul className="mt-6 space-y-4 text-charcoal-700">
            <li>- High-quality materials and proven finishing systems</li>
            <li>- Skilled craftsmanship with careful attention to detail</li>
            <li>- Local expertise with responsive scheduling</li>
            <li>- Respectful crews and clean project delivery</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
