import { createFileRoute } from '@tanstack/react-router'

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80',
    alt: 'Before and after hardwood floor refinishing in a living space',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    alt: 'Warm stained hardwood floor in modern interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
    alt: 'Kitchen with newly installed natural hardwood flooring',
  },
  {
    src: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80',
    alt: 'Restored hardwood with satin finish and clean grain lines',
  },
  {
    src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
    alt: 'Custom-stained hardwood floor in a hallway',
  },
  {
    src: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80',
    alt: 'Polished hardwood planks in bedroom renovation project',
  },
] as const

export const Route = createFileRoute('/portfolio')({
  component: PortfolioPage,
})

function PortfolioPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <p className="section-label">Portfolio</p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal-900 sm:text-5xl">Before & After Transformations</h1>
      <p className="mt-5 max-w-3xl text-lg text-charcoal-700">
        A sample of restoration, repair, and installation projects completed across local homes. Placeholder imagery is used and can be replaced with project photography.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((image, index) => (
          <figure key={image.src} className={`overflow-hidden rounded-xl border border-oak-200 bg-white shadow-soft ${index % 3 === 0 ? 'lg:row-span-2' : ''}`}>
            <img
              src={image.src}
              alt={image.alt}
              className="h-full min-h-[220px] w-full object-cover transition duration-500 hover:scale-105"
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </div>
  )
}
