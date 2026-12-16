import { ArrowRight, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { destinations } from '../data/destinations';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const dest = destinations.find((d) => d.slug === slug) || destinations[0];

  return (
    <>
      <SEOHead title={dest.name} description={dest.shortDesc} />
      <section className="relative bg-[#031725] pt-36 pb-24 text-[#FFF9EE]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${dest.image})` }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
            <MapPin className="h-3.5 w-3.5" /> {dest.category}
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">{dest.name}</h1>
          <p className="mt-4 text-base text-[#FFF9EE]/85">{dest.shortDesc}</p>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-4xl px-6 space-y-8">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#06283D]">About This Destination</h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">{dest.intro}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D] mb-3">
                Highlights &amp; Places to Visit
              </h3>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-[#64748B]">
                {dest.placesToVisit.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D] mb-3">
                Trip Details
              </h3>
              <p className="text-sm text-[#64748B]">
                <strong>Suggested Duration:</strong> {dest.duration}
              </p>
              <p className="mt-2 text-sm text-[#64748B]">
                <strong>Suitable Vehicles:</strong> {dest.suitableVehicles.join(', ')}
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/booking"
              state={{ dropLocation: dest.name }}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8 py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
            >
              <span>Plan a Trip to {dest.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
