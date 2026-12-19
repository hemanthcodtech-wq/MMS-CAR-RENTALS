import { motion } from 'framer-motion';
import { ArrowRight, FileCheck2, Fuel, Gauge, ShieldCheck, Snowflake, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import fleetHero from '../assets/heroes/fleet-hero.jpg';
import SEOHead from '../components/SEOHead';
import FAQSection from '../components/home/FAQSection';
import SelfDriveProcess from '../components/home/SelfDriveProcess';
import { useDynamicContent } from '../hooks/useDynamicContent';
import CardSkeleton from '../components/CardSkeleton';

const requiredDocs = [
  'Aadhar Card (Original at Pickup)',
  'Driving License (Original at Pickup)',
  'Employee ID',
  'Local Address Proof (Rental Agreement / Gas Bill – Last Month)',
  'Refundable Security Deposit: ₹15,000 – ₹50,000 (Two-wheeler owners: deposit may be waived)',
];

export default function SelfDrivePage() {
  const [category, setCategory] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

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
    terms: v.terms || 'Pricing, security deposit, and kilometre allowance are confirmed upon enquiry.',
    image: v.image || v.image_url || '',
  }));

  const selfDriveCars = fleetVehicles.filter(
    (v) =>
      v.category !== 'Tempo Traveller' &&
      !v.name.toLowerCase().includes('bus') &&
      !v.name.toLowerCase().includes('tempo') &&
      (!v.rentalMode || v.rentalMode === 'Self Drive' || v.rentalMode === 'Both')
  );

  const filtered = selfDriveCars.filter((car) => {
    const matchCat = category === 'All' || car.category === category;
    const matchTrans =
      transmission === 'All' ||
      car.transmission.toLowerCase().includes(transmission.toLowerCase());
    const matchFuel =
      fuel === 'All' || car.fuelType.toLowerCase().includes(fuel.toLowerCase());
    return matchCat && matchTrans && matchFuel;
  });

  return (
    <>
      <SEOHead
        title="Self-Drive Car Rentals"
        description="Choose your preferred self-drive car, plan your own route, and travel on your terms with MMS CAR RENTALS."
      />

      {/* Cinematic Hero */}
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${fleetHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            SELF-DRIVE CAR RENTALS
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Freedom to Drive.
            <br />
            <span className="text-[#C9A45C]">Freedom to Explore.</span>
          </h1>
          <p className="mt-4 text-base text-[#FFF9EE]/85 max-w-2xl mx-auto">
            Choose your preferred vehicle, plan your own route and experience the freedom of travelling on your terms.
          </p>
        </div>
      </section>

      {/* Date Selection & Filters */}
      <section className="py-12 bg-[#FFF9EE] border-b border-[#E8E2D8]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6 shadow-sm grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full rounded-lg border border-[#E8E2D8] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                Return Date
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full rounded-lg border border-[#E8E2D8] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#E8E2D8] px-3 py-2 text-sm"
              >
                <option value="All">All Categories</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Premium MPV">Premium MPV</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                Transmission
              </label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full rounded-lg border border-[#E8E2D8] px-3 py-2 text-sm"
              >
                <option value="All">All Transmissions</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                Fuel Type
              </label>
              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full rounded-lg border border-[#E8E2D8] px-3 py-2 text-sm"
              >
                <option value="All">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Drive Vehicle Cards */}
      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-7xl px-6">
          {loading ? (
            <CardSkeleton count={6} />
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-10 text-center text-sm text-[#64748B]">
              No vehicles match the selected filters. Please adjust your filters or contact our team.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((car, idx) => (
                <motion.div
                  key={car.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="relative h-56 overflow-hidden bg-[#031725]">
                    <img
                      src={car.image}
                      alt={car.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#031725]/85 px-3 py-1 text-xs font-medium text-[#C9A45C]">
                      {car.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-2xl font-semibold text-[#06283D]">{car.name}</h2>
                    <p className="mt-1 text-xs font-medium text-[#377B9F]">
                      {car.availabilityStatus}
                    </p>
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
                          <span className="rounded-full bg-[#FFF9EE] border border-[#C9A45C]/40 px-3 py-1 text-xs font-semibold text-[#06283D]">
                            {car.selfDriveHourly}
                          </span>
                        )}
                        {car.selfDriveDaily && (
                          <span className="rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/40 px-3 py-1 text-xs font-semibold text-[#06283D]">
                            {car.selfDriveDaily}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="mt-3 text-xs text-[#64748B]">{car.terms}</p>
                    <div className="mt-5 flex items-center gap-3">
                      <Link
                        to={`/self-drive/${car.slug}`}
                        className="flex-1 rounded-full border border-[#06283D] py-2.5 text-center text-xs font-semibold text-[#06283D] hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
                      >
                        View Details
                      </Link>
                      <Link
                        to="/booking"
                        state={{
                          rentalType: 'Self Drive',
                          vehicleType: car.name,
                          pickupDate,
                          returnDate,
                        }}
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

      <SelfDriveProcess />

      {/* Required Documents & Rental Terms */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E8E2D8] bg-[#FFF9EE] p-8">
            <div className="flex items-center gap-2.5 mb-4">
              <FileCheck2 className="h-5 w-5 text-[#C9A45C]" />
              <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                Required Documents &amp; Eligibility
              </h2>
            </div>
            <p className="text-sm text-[#64748B] mb-4">
              Documents are verified securely during booking confirmation and vehicle handover—never requested through unsecured public forms.
            </p>
            <ul className="space-y-2.5 text-sm text-[#06283D]">
              {requiredDocs.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <span className="text-[#C9A45C] font-bold">•</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E8E2D8] bg-[#FFF9EE] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <ShieldCheck className="h-5 w-5 text-[#C9A45C]" />
                <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                  Self-Drive Rental Policy
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#64748B]">
                • <strong>5-Seater:</strong> ₹3,000 – ₹5,000 / day (24 hrs) • <strong>7-Seater:</strong> ₹3,500 – ₹6,000 / day (24 hrs)
                <br />• <strong>Kilometre Limit:</strong> 300 km / day (Extra km: ₹7 – ₹10 / km)
                <br />• <strong>Advance Booking Fee:</strong> ₹1,000 • Full payment &amp; deposit cleared at pickup.
                <br />• <strong>Fuel &amp; FASTag:</strong> Borne by customer. Documents &amp; deposit returned on vehicle return.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/legal/self-drive-policy"
                className="inline-flex items-center gap-2 rounded-full border border-[#06283D] px-6 py-2.5 text-xs font-semibold text-[#06283D] hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
              >
                Read Full Rental Policy
              </Link>
              <Link
                to="/booking"
                state={{ rentalType: 'Self Drive', pickupDate, returnDate }}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-6 py-2.5 text-xs font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
