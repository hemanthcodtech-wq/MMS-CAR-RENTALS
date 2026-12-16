import { motion } from 'framer-motion';
import { Briefcase, Snowflake, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fleetCategories } from '../../data/fleet';
import { useDynamicContent } from '../../hooks/useDynamicContent';
import CardSkeleton from '../CardSkeleton';

export default function FleetSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { items: fleetVehicles, loading } = useDynamicContent('fleets', [], (v) => ({
    slug: v.slug || String(v.id || v.name).toLowerCase().replace(/\s+/g, '-'),
    name: v.name || v.title,
    category: v.category || 'Sedan',
    passengers: v.passengers || (v.seats ? `${v.seats} Passengers` : '4 Passengers'),
    luggage: v.luggage || '3 Bags',
    ac: v.ac || 'Air Conditioned',
    amenities: Array.isArray(v.amenities) ? v.amenities : ['Comfortable Cabin', 'AC', 'Clean Interiors'],
    image: v.image || v.image_url || '',
  }));

  const filtered =
    activeCategory === 'All'
      ? fleetVehicles
      : fleetVehicles.filter((v) => v.category === activeCategory);

  return (
    <section className="py-20 lg:py-28 bg-[#FFF9EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            OUR PREMIUM FLEET
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
            Find the Perfect Ride for Every Journey.
          </h2>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {fleetCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#06283D] text-[#FFF9EE] shadow-md'
                  : 'border border-[#E8E2D8] bg-white text-[#06283D] hover:border-[#C9A45C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <CardSkeleton count={3} />
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E8E2D8] bg-white p-10 text-center text-sm text-[#64748B]">
            Vehicles in this category are confirmed upon enquiry. Please contact our team for availability.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((vehicle, idx) => (
              <motion.div
                key={vehicle.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden bg-[#031725]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#031725]/80 backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-[#C9A45C] border border-[#C9A45C]/40">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#06283D]">
                    {vehicle.name}
                  </h3>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#E8E2D8] py-3 text-xs text-[#64748B]">
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#C9A45C]" />
                      <span>{vehicle.passengers}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#C9A45C]" />
                      <span>{vehicle.luggage}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Snowflake className="h-3.5 w-3.5 text-[#C9A45C]" />
                      <span>AC</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {vehicle.amenities.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-[#FFF9EE] px-2.5 py-1 text-[11px] font-medium text-[#06283D]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Link
                      to={`/fleet/${vehicle.slug}`}
                      className="flex-1 rounded-full border border-[#06283D] py-2.5 text-center text-xs font-semibold text-[#06283D] hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/booking"
                      state={{ vehicleType: vehicle.name }}
                      className="flex-1 rounded-full bg-[#C9A45C] py-2.5 text-center text-xs font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
                    >
                      Enquire Now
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
