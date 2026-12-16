import { ArrowRight, Briefcase, Check, Snowflake, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { fleetVehicles } from '../data/fleet';

export default function VehicleDetailPage() {
  const { slug } = useParams();
  const vehicle = fleetVehicles.find((v) => v.slug === slug) || fleetVehicles[0];
  const related = fleetVehicles.filter((v) => v.slug !== vehicle.slug).slice(0, 3);

  return (
    <>
      <SEOHead title={vehicle.name} description={vehicle.description} />

      <section className="bg-[#031725] pt-32 pb-16 text-[#FFF9EE]">
        <div className="mx-auto max-w-6xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
            {vehicle.category}
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold">{vehicle.name}</h1>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-lg">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="h-[360px] sm:h-[440px] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#06283D]">Vehicle Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">{vehicle.description}</p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-[#06283D] mb-3">
                Features &amp; Amenities
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {vehicle.amenities.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#06283D]">
                    <Check className="h-4 w-4 text-[#C9A45C]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-7 shadow-sm space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#06283D]">Specifications</h3>
              <div className="space-y-3 text-sm text-[#06283D]">
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Users className="h-4 w-4 text-[#C9A45C]" /> Seating Capacity
                  </span>
                  <span className="font-semibold">{vehicle.passengers}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Briefcase className="h-4 w-4 text-[#C9A45C]" /> Luggage Capacity
                  </span>
                  <span className="font-semibold">{vehicle.luggage}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Snowflake className="h-4 w-4 text-[#C9A45C]" /> Climate Control
                  </span>
                  <span className="font-semibold">{vehicle.ac}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Suitable Trip Types
                </h4>
                <div className="flex flex-wrap gap-2">
                  {vehicle.suitableTrips.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#FFF9EE] px-3 py-1 text-xs font-medium text-[#06283D]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#64748B] bg-[#FFF9EE] p-3 rounded-lg">{vehicle.terms}</p>

              <Link
                to="/booking"
                state={{ vehicleType: vehicle.name }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
              >
                <span>Book This Vehicle</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h4 className="font-serif text-lg font-semibold text-[#06283D] mb-3">
                Other Vehicles
              </h4>
              <ul className="space-y-2 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/fleet/${r.slug}`} className="text-[#06283D] hover:text-[#C9A45C]">
                      {r.name} ({r.category}) &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
