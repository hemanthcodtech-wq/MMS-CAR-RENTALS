import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynamicContent } from '../../hooks/useDynamicContent';
import CardSkeleton from '../CardSkeleton';

export default function DestinationsSection() {
  const { items: destinations, loading } = useDynamicContent('destinations', [], (d) => ({
    slug: d.slug || String(d.id || d.name).toLowerCase().replace(/\s+/g, '-'),
    name: d.name || d.title,
    category: d.category || 'Destination',
    shortDesc: d.shortDesc || d.description || '',
    image: d.image || d.image_url || '',
  }));

  return (
    <section className="py-20 lg:py-28 bg-[#031725] text-[#FFF9EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              POPULAR DESTINATIONS
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#FFF9EE]">
              Discover Beautiful Places.
            </h2>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C9A45C] hover:text-[#DEC184] transition-colors"
          >
            <span>Explore All Destinations</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <CardSkeleton count={3} dark />
        ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group relative h-[400px] overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={dest.image}
                alt={dest.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031725] via-[#031725]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#C9A45C]">
                  <MapPin className="h-3 w-3" /> {dest.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#FFF9EE]">
                  {dest.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#FFF9EE]/75 line-clamp-2">
                  {dest.shortDesc}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="text-xs font-semibold text-[#C9A45C] hover:underline"
                  >
                    Explore
                  </Link>
                  <span className="text-white/30">•</span>
                  <Link
                    to="/booking"
                    state={{ dropLocation: dest.name }}
                    className="text-xs font-semibold text-[#FFF9EE] hover:text-[#C9A45C]"
                  >
                    Plan a Trip
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
