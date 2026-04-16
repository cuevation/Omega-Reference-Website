import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:py-20">
      <p className="section-label">Contact</p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal-900 sm:text-5xl">Let's discuss your flooring project</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <aside className="rounded-2xl border border-oak-200 bg-white p-7 shadow-soft">
          <h2 className="text-xl font-semibold text-charcoal-900">Contact Information</h2>
          <div className="mt-5 space-y-4 text-charcoal-700">
            <p><span className="font-semibold text-charcoal-900">Phone:</span> (555) 274-6604</p>
            <p><span className="font-semibold text-charcoal-900">Email:</span> hello@omegahardwoodfloors.com</p>
            <p><span className="font-semibold text-charcoal-900">Service Area:</span> Greater Metro Area and nearby communities</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-oak-200 bg-white p-7 shadow-soft sm:p-9">
          <form action="https://formspree.io/f/your-form-id" method="POST" className="space-y-5" data-formspree>
            <label className="field-label">
              Full Name
              <input type="text" name="name" required className="field-input" />
            </label>
            <label className="field-label">
              Email Address
              <input type="email" name="email" required className="field-input" />
            </label>
            <label className="field-label">
              Phone Number
              <input type="tel" name="phone" className="field-input" />
            </label>
            <label className="field-label">
              Message
              <textarea name="message" rows={5} required className="field-input min-h-[140px]"></textarea>
            </label>

            <button type="submit" className="btn-primary w-full justify-center">Send Message</button>
            <p className="form-message hidden rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
              Thank you. Your message has been submitted.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
