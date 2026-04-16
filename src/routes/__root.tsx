import { Link, Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Estimate', to: '/estimate' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Omega Hardwood Flooring LLC' },
      {
        name: 'description',
        content:
          'Omega Hardwood Flooring LLC provides premium hardwood installation, refinishing, repair, and custom staining with free estimates.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Work+Sans:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-oak-50 text-charcoal-900 antialiased">
        <header className="sticky top-0 z-50 border-b border-oak-200/80 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
            <Link to="/" className="text-lg font-semibold tracking-wide text-charcoal-900 sm:text-xl">
              Omega Hardwood Flooring LLC
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-oak-200 text-charcoal-700 transition hover:border-amber-500 hover:text-amber-700 md:hidden"
              data-mobile-toggle
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Toggle navigation menu</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
            <nav className="hidden items-center gap-6 text-sm font-medium text-charcoal-700 md:flex">
              {navLinks.map((item) => (
                <Link key={item.to} to={item.to} className="transition-colors hover:text-amber-700">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <nav id="mobile-menu" className="hidden border-t border-oak-200 bg-white px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-charcoal-700">
              {navLinks.map((item) => (
                <Link key={`mobile-${item.to}`} to={item.to} className="rounded-md py-1 transition hover:text-amber-700">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        <main>
          <Outlet />
        </main>

        <footer className="border-t border-oak-200 bg-charcoal-950 text-oak-100">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
            <div>
              <h3 className="font-serif text-xl text-white">Omega Hardwood Flooring LLC</h3>
              <p className="mt-3 text-sm text-oak-300">
                Free estimates for installation, refinishing, repair, and custom staining.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-300">Quick Links</h4>
              <ul className="mt-3 space-y-2 text-sm text-oak-200">
                {navLinks.map((item) => (
                  <li key={`footer-${item.to}`}>
                    <Link to={item.to} className="transition-colors hover:text-amber-300">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-300">Contact</h4>
              <div className="mt-3 space-y-2 text-sm text-oak-200">
                <p>(555) 274-6604</p>
                <p>hello@omegahardwoodfloors.com</p>
                <p>Serving Greater Metro Area and surrounding communities</p>
              </div>
            </div>
          </div>
        </footer>

        <Scripts />
        <script src="/site.js" defer></script>
      </body>
    </html>
  )
}
