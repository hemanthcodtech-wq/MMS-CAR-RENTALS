import { useState } from 'react';
import { Link } from 'react-router-dom';
import packagesHero from '../assets/heroes/packages-hero.jpg';
import SEOHead from '../components/SEOHead';
import { destinationCategories } from '../data/destinations';
import { useDynamicContent } from '../hooks/useDynamicContent';
import CardSkeleton from '../components/CardSkeleton';

export default function DestinationsPage() {
  const [cat, setCat] = useState('All');
  const { items: destinations, loading } = useDynamicContent('destinations', [], (d) => ({
    slug: d.slug || String(d.id || d.name).toLowerCase().replace(/\s+/g, '-'),
    name: d.name || d.title,
    category: d.category || 'Destination',
    shortDesc: d.shortDesc || d.description || '',
    image: d.image || d.image_url || '',
  }));
  const filtered =
    cat === 'All' ? destinations : destinations.filter((d) => d.category === cat);

  return (
    <>
      <SEOHead
        title="Destinations"
        description="Discover hill stations, pilgrimage circuits, heritage trails, and coastal getaways with AM CAR TRAVELS."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${packagesHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            POPULAR DESTINATIONS
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Discover Beautiful Places.
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {destinationCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  cat === c
                    ? 'bg-[#06283D] text-[#FFF9EE]'
                    : 'border border-[#E8E2D8] bg-white text-[#06283D]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {loading ? (
            <CardSkeleton count={3} />
          ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dest) => (
              <div
                key={dest.slug}
                className="overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-sm"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
                    {dest.category}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#06283D]">
                    {dest.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B]">{dest.shortDesc}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="flex-1 rounded-full border border-[#06283D] py-2 text-center text-xs font-semibold text-[#06283D]"
                    >
                      Explore Destination
                    </Link>
                    <Link
                      to="/booking"
                      state={{ dropLocation: dest.name }}
                      className="flex-1 rounded-full bg-[#C9A45C] py-2 text-center text-xs font-semibold text-[#031725]"
                    >
                      Plan a Trip
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>
    </>
  );
}
