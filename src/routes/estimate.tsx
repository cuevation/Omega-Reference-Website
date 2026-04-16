import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/estimate')({
  component: EstimatePage,
})

function EstimatePage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:py-20">
      <p className="section-label">Free Estimate</p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal-900 sm:text-5xl">Request an Estimate</h1>
      <p className="mt-5 text-lg text-charcoal-700">
        Share project details and the team will follow up with next steps. This form is for estimate intake only.
      </p>

      <div className="mt-10 rounded-2xl border border-oak-200 bg-white p-7 shadow-soft sm:p-9">
        <form
          className="space-y-5"
          action="https://formspree.io/f/your-form-id"
          method="POST"
          encType="multipart/form-data"
          data-formspree
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field-label">
              Full Name
              <input name="fullName" type="text" required className="field-input" />
            </label>
            <label className="field-label">
              Phone Number
              <input name="phone" type="tel" required className="field-input" />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field-label">
              Email Address
              <input name="email" type="email" required className="field-input" />
            </label>
            <label className="field-label">
              Property Address
              <input name="address" type="text" required className="field-input" />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field-label">
              Type of Service Needed
              <select name="serviceType" required className="field-input">
                <option value="">Select a service</option>
                <option>New Hardwood Installation</option>
                <option>Hardwood Refinishing</option>
                <option>Floor Repair</option>
                <option>Custom Staining</option>
              </select>
            </label>
            <label className="field-label">
              Estimated Square Footage
              <input name="sqft" type="number" min="1" required className="field-input" />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field-label">
              Preferred Timeline
              <select name="timeline" required className="field-input">
                <option value="">Select timeline</option>
                <option>As soon as possible</option>
                <option>Within 1 month</option>
                <option>1 to 3 months</option>
                <option>Just exploring options</option>
              </select>
            </label>
            <label className="field-label">
              Optional Photo Upload
              <input name="projectPhoto" type="file" accept="image/*" className="field-input file:mr-3 file:rounded-md file:border-0 file:bg-amber-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-amber-800" />
            </label>
          </div>

          <button type="submit" className="btn-primary w-full justify-center">Submit Request</button>
          <p className="form-message hidden rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
            Thank you. Your estimate request has been submitted.
          </p>
        </form>
      </div>
    </div>
  )
}
