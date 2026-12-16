import { motion } from 'framer-motion';
import { ArrowRight, Fuel, Gauge, Snowflake, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynamicContent } from '../../hooks/useDynamicContent';
import CardSkeleton from '../CardSkeleton';

export default function FeaturedSelfDriveSection() {
  const { items: fleetVehicles, loading } = useDynamicContent('fleets', [], (v) => ({
    slug: v.slug || String(v.id || v.name).toLowerCase().replace(/\s+/g, '-'),
    name: v.name || v.title,
    category: v.category || 'Sedan',
    rentalMode: v.rentalMode || v.rental_mode || 'Both',
    transmission: v.transmission || 'Manual / Automatic',
    fuelType: v.fuelType || v.fuel_type || 'Petrol / Diesel',
    passengers: v.passengers || (v.seats ? `${v.seats} Passengers` : '4 Passengers'),
    ac: v.ac || 'Air Conditioned',
    availabilityStatus: v.availabilityStatus || v.availability_status || 'Available upon confirmation',
    selfDriveHourly: v.self_drive_hourly || '',
    selfDriveDaily: v.self_drive_daily || '',
    image: v.image || v.image_url || '',
  }));

  const selfDriveCars = fleetVehicles.filter(
    (v) =>
      v.category !== 'Tempo Traveller' &&
      !v.name.toLowerCase().includes('bus') &&
      !v.name.toLowerCase().includes('tempo') &&
      (!v.rentalMode || v.rentalMode === 'Self Drive' || v.rentalMode === 'Both')
  );

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              SELF-DRIVE CAR RENTALS
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
              Featured Self-Drive Cars
            </h2>
            <p className="mt-2 text-sm text-[#64748B] max-w-xl">
              Drive yourself on your own schedule. Availability, pricing, and security deposit are confirmed by our team upon enquiry.
            </p>
          </div>
          <Link
            to="/self-drive"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#06283D] hover:text-[#C9A45C] transition-colors"
          >
            <span>Explore All Self-Drive Cars</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <CardSkeleton count={3} />
        ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {selfDriveCars.slice(0, 3).map((car, idx) => (
            <motion.div
              key={car.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-[#E8E2D8] bg-[#FFF9EE] shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative h-56 overflow-hidden bg-[#031725]">
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#031725]/85 backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-[#C9A45C] border border-[#C9A45C]/40">
                  Self Drive
                </span>
                <span className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#06283D]">
                  {car.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#06283D]">{car.name}</h3>
                <p className="mt-1 text-xs font-medium text-[#377B9F]">{car.availabilityStatus}</p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 border-y border-[#E8E2D8] py-3 text-xs text-[#64748B]">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#C9A45C]" />
                    <span>{car.passengers}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Gauge className="h-3.5 w-3.5 text-[#C9A45C]" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Fuel className="h-3.5 w-3.5 text-[#C9A45C]" />
                    <span>{car.fuelType}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Snowflake className="h-3.5 w-3.5 text-[#C9A45C]" />
                    <span>{car.ac}</span>
                  </div>
                </div>

                {(car.selfDriveHourly || car.selfDriveDaily) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {car.selfDriveHourly && (
                      <span className="rounded-full bg-white border border-[#C9A45C]/40 px-3 py-1 text-xs font-semibold text-[#06283D]">
                        {car.selfDriveHourly}
                      </span>
                    )}
                    {car.selfDriveDaily && (
                      <span className="rounded-full bg-[#C9A45C]/20 border border-[#C9A45C]/40 px-3 py-1 text-xs font-semibold text-[#06283D]">
                        {car.selfDriveDaily}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    to={`/self-drive/${car.slug}`}
                    className="flex-1 rounded-full border border-[#06283D] py-2.5 text-center text-xs font-semibold text-[#06283D] hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
                  >
                    View Details
                  </Link>
                  <Link
                    to="/booking"
                    state={{ rentalType: 'Self Drive', vehicleType: car.name }}
                    className="flex-1 rounded-full bg-[#C9A45C] py-2.5 text-center text-xs font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
                  >
                    Book Self-Drive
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
