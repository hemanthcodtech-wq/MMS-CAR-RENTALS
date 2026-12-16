import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Fuel,
  Gauge,
  KeyRound,
  ShieldCheck,
  Snowflake,
  Users,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { fleetVehicles as defaultFleet } from '../data/fleet';
import { useDynamicContent } from '../hooks/useDynamicContent';

export default function SelfDriveDetailPage() {
  const { slug } = useParams();
  const { items: fleetVehicles, loading } = useDynamicContent('fleets', [], (v) => ({
    slug: v.slug || String(v.id || v.name).toLowerCase().replace(/\s+/g, '-'),
    name: v.name || v.title,
    category: v.category || 'Sedan',
    transmission: v.transmission || 'Manual / Automatic',
    fuelType: v.fuelType || v.fuel || 'Petrol / Diesel',
    passengers: v.passengers || (v.seats ? `${v.seats} Passengers` : '4 Passengers'),
    luggage: v.luggage || (v.bags ? `${v.bags} Bags` : '3 Bags'),
    ac: v.ac || 'Air Conditioned',
    selfDriveHourly: v.self_drive_hourly || '',
    selfDriveDaily: v.self_drive_daily || '',
    amenities: Array.isArray(v.features)
      ? v.features
      : Array.isArray(v.amenities)
        ? v.amenities
        : ['Air Conditioned', 'Clean Interiors', 'Music System', 'USB Charging'],
    image: v.image || v.image_url || '',
  }));

  const car =
    fleetVehicles.find((v) => v.slug === slug) ||
    defaultFleet.find((v) => v.slug === slug) ||
    fleetVehicles[0] ||
    defaultFleet[0];

  return (
    <>
      <SEOHead
        title={`${car.name} — Self-Drive`}
        description={`Rent ${car.name} for self-drive with MMS CAR TRAVELS. View per-hour and per-day rates, specifications, and rental terms.`}
      />

      {/* Hero */}
      <section className="bg-[#031725] pt-32 pb-14 text-[#FFF9EE]">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/self-drive"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:underline mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Self-Drive Cars
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#C9A45C]/50 bg-[#06283D] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
              Self-Drive
            </span>
            <span className="text-xs uppercase tracking-widest text-[#FFF9EE]/70">
              {car.category}
            </span>
          </div>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold">{car.name}</h1>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-lg">
              {loading && !car.image ? (
                <div className="h-[380px] w-full animate-pulse bg-[#E8E2D8]" />
              ) : (
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-[360px] sm:h-[440px] w-full object-cover"
                />
              )}
            </div>

            {/* Features */}
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#06283D] mb-4">
                Features &amp; Amenities
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {car.amenities.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#06283D]">
                    <CheckCircle2 className="h-4 w-4 text-[#C9A45C] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Self-Drive Terms & Policies */}
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-7 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                Self-Drive Rental Terms &amp; Policies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-[#64748B]">
                <div>
                  <h3 className="font-semibold text-[#06283D] flex items-center gap-1.5 mb-1">
                    <Fuel className="h-4 w-4 text-[#C9A45C]" /> Fuel, FASTag &amp; Km Limit
                  </h3>
                  <p>300 km/day limit (Extra km: ₹7–₹10/km). Fuel &amp; FASTag charges borne by customer.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#06283D] flex items-center gap-1.5 mb-1">
                    <FileCheck2 className="h-4 w-4 text-[#C9A45C]" /> Required Documents (Originals)
                  </h3>
                  <p>Aadhar Card, Driving License, Employee ID &amp; Local Address Proof (Rental Agreement / Gas Bill).</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#06283D] flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="h-4 w-4 text-[#C9A45C]" /> Security Deposit &amp; Advance
                  </h3>
                  <p>₹15,000–₹50,000 refundable deposit (two-wheeler owners may qualify for waiver). Advance fee: ₹1,000.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#06283D] flex items-center gap-1.5 mb-1">
                    <Clock className="h-4 w-4 text-[#C9A45C]" /> Pickup &amp; Cancellation
                  </h3>
                  <p>
                    See our{' '}
                    <Link to="/legal/self-drive-policy" className="text-[#06283D] underline">
                      Self-Drive Policy
                    </Link>{' '}
                    &amp;{' '}
                    <Link to="/legal/cancellation-policy" className="text-[#06283D] underline">
                      Cancellation Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Specs */}
          <div className="lg:col-span-5 space-y-6">
            {/* Pricing Card */}
            <div className="rounded-2xl border-2 border-[#C9A45C] bg-[#031725] p-7 text-[#FFF9EE] shadow-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
                <KeyRound className="h-4 w-4" /> Self-Drive Rental Rates
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <span className="text-xs text-[#FFF9EE]/70">Per Hour</span>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#C9A45C]">
                    {car.selfDriveHourly || 'On Enquiry'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <span className="text-xs text-[#FFF9EE]/70">Per Day</span>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#C9A45C]">
                    {car.selfDriveDaily || 'On Enquiry'}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#FFF9EE]/75">
                Final total, refundable security deposit, and kilometre allowance are confirmed by our team upon booking enquiry.
              </p>

              <Link
                to="/booking"
                state={{ rentalType: 'Self Drive', vehicleType: car.name }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
              >
                <span>Book {car.name} Self-Drive</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Specifications */}
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-7 shadow-sm space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#06283D]">
                Vehicle Specifications
              </h3>
              <div className="space-y-3 text-sm text-[#06283D]">
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Users className="h-4 w-4 text-[#C9A45C]" /> Seating
                  </span>
                  <span className="font-semibold">{car.passengers}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Gauge className="h-4 w-4 text-[#C9A45C]" /> Transmission
                  </span>
                  <span className="font-semibold">{car.transmission}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E2D8] pb-2.5">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Fuel className="h-4 w-4 text-[#C9A45C]" /> Fuel Type
                  </span>
                  <span className="font-semibold">{car.fuelType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <Snowflake className="h-4 w-4 text-[#C9A45C]" /> Climate Control
                  </span>
                  <span className="font-semibold">{car.ac}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
