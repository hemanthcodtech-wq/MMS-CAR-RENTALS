import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Car, Clock, KeyRound, MapPin, Search, UserCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fleetVehicles } from '../../data/fleet';
import MagneticButton from '../MagneticButton';

const driverTripTypes = ['Local Trip', 'Outstation', 'Airport Transfer', 'Round Trip'];

export default function QuickBookingWidget() {
  const navigate = useNavigate();
  const [rentalType, setRentalType] = useState('Self Drive');
  const [tripType, setTripType] = useState('Local Trip');
  const [form, setForm] = useState({
    pickupLocation: '',
    dropLocation: '',
    pickupDate: '',
    pickupTime: '',
    returnDate: '',
    returnTime: '',
    passengers: '4',
    vehicleType: 'Sedan',
    transmission: 'Any',
  });

  const isSelfDrive = rentalType === 'Self Drive';
  const showReturnDate = isSelfDrive || tripType === 'Round Trip' || tripType === 'Outstation';

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/booking', {
      state: {
        rentalType,
        tripType: isSelfDrive ? 'Self Drive' : tripType,
        ...form,
      },
    });
  };

  return (
    <section className="relative z-20 mx-auto -mt-16 sm:-mt-20 max-w-6xl px-4 sm:px-6">
      <div className="rounded-2xl border border-[#E8E2D8] bg-[#FFFFFF] p-5 sm:p-8 shadow-2xl">
        {/* Prominent Rental Type Selector */}
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2D8] pb-4">
          <div className="inline-flex rounded-full bg-[#FFF9EE] p-1 border border-[#E8E2D8]">
            <button
              type="button"
              onClick={() => setRentalType('Self Drive')}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                isSelfDrive
                  ? 'bg-[#06283D] text-[#FFF9EE] shadow-md'
                  : 'text-[#06283D] hover:text-[#C9A45C]'
              }`}
            >
              <KeyRound className="h-4 w-4 text-[#C9A45C]" />
              <span>Self Drive</span>
            </button>
            <button
              type="button"
              onClick={() => setRentalType('With Driver')}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                !isSelfDrive
                  ? 'bg-[#06283D] text-[#FFF9EE] shadow-md'
                  : 'text-[#06283D] hover:text-[#C9A45C]'
              }`}
            >
              <UserCheck className="h-4 w-4 text-[#C9A45C]" />
              <span>With Driver</span>
            </button>
          </div>

          {!isSelfDrive && (
            <div className="flex flex-wrap gap-2">
              {driverTripTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTripType(type)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    tripType === type
                      ? 'bg-[#C9A45C] text-[#031725]'
                      : 'bg-[#FFF9EE] text-[#06283D] hover:bg-[#C9A45C]/20'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={rentalType}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" /> Pickup Location
              </label>
              <input
                type="text"
                required
                placeholder="Bangalore pickup area"
                value={form.pickupLocation}
                onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />{' '}
                {isSelfDrive ? 'Return Location' : 'Drop Location'}
              </label>
              <input
                type="text"
                required
                placeholder={isSelfDrive ? 'Return location' : 'Enter destination'}
                value={form.dropLocation}
                onChange={(e) => setForm({ ...form, dropLocation: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <Calendar className="h-3.5 w-3.5 text-[#C9A45C]" /> Pickup Date
              </label>
              <input
                type="date"
                required
                value={form.pickupDate}
                onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <Clock className="h-3.5 w-3.5 text-[#C9A45C]" /> Pickup Time
              </label>
              <input
                type="time"
                required
                value={form.pickupTime}
                onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            {showReturnDate && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <Calendar className="h-3.5 w-3.5 text-[#C9A45C]" /> Return Date
                </label>
                <input
                  type="date"
                  required={isSelfDrive}
                  value={form.returnDate}
                  onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                  className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>
            )}

            {isSelfDrive && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <Car className="h-3.5 w-3.5 text-[#C9A45C]" /> Transmission
                </label>
                <select
                  value={form.transmission}
                  onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                  className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
                >
                  <option value="Any">Any Transmission</option>
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>
            )}

            {!isSelfDrive && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <Users className="h-3.5 w-3.5 text-[#C9A45C]" /> Passengers
                </label>
                <select
                  value={form.passengers}
                  onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                  className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, '8+'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Passenger' : 'Passengers'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Preferred Vehicle
              </label>
              <select
                value={form.vehicleType}
                onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-[#FFF9EE]/50 px-3.5 py-2.5 text-sm text-[#06283D] focus:border-[#C9A45C] focus:outline-none"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Premium MPV">Premium MPV</option>
                {!isSelfDrive && <option value="Tempo Traveller">Tempo Traveller</option>}
                {fleetVehicles
                  .filter((v) =>
                    isSelfDrive
                      ? v.rentalMode === 'Self Drive' || v.rentalMode === 'Both'
                      : true
                  )
                  .map((v) => (
                    <option key={v.slug} value={v.name}>
                      {v.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <MagneticButton
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#031725] shadow-md hover:bg-[#DEC184] transition-all"
              >
                <Search className="h-4 w-4" />
                <span>{isSelfDrive ? 'Find Self-Drive Car' : 'Find Your Ride'}</span>
              </MagneticButton>
            </div>
          </motion.form>
        </AnimatePresence>
      </div>
    </section>
  );
}
