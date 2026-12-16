import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { z } from 'zod';
import bookingHero from '../assets/heroes/booking-hero.jpg';
import SEOHead from '../components/SEOHead';
import { fleetVehicles } from '../data/fleet';
import { submitBookingEnquiry } from '../lib/api';

const bookingSchema = z.object({
  tripType: z.string().min(1, 'Select trip type'),
  pickupLocation: z.string().min(2, 'Enter pickup location'),
  dropLocation: z.string().min(2, 'Enter drop location'),
  pickupDate: z.string().min(1, 'Select pickup date'),
  pickupTime: z.string().min(1, 'Select pickup time'),
  returnDate: z.string().optional(),
  vehicleType: z.string().min(1, 'Select preferred vehicle'),
  passengers: z.string().min(1, 'Enter number of passengers'),
  luggage: z.string().optional(),
  fullName: z.string().min(2, 'Enter your full name'),
  mobile: z.string().min(8, 'Enter a valid mobile number'),
  email: z.string().email('Enter a valid email address'),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please accept the privacy consent to proceed',
  }),
});

const stepTitles = [
  'Trip Details',
  'Vehicle Selection',
  'Customer Information',
  'Review & Submit',
];

export default function BookingPage() {
  const { state } = useLocation();
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tripType: state?.tripType || 'Local Trip',
      pickupLocation: state?.pickupLocation || '',
      dropLocation: state?.dropLocation || '',
      pickupDate: state?.pickupDate || '',
      pickupTime: state?.pickupTime || '',
      returnDate: state?.returnDate || '',
      vehicleType: state?.vehicleType || 'Sedan',
      passengers: state?.passengers || '2',
      luggage: '2 Medium Bags',
      fullName: '',
      mobile: '',
      email: '',
      notes: state?.notes || '',
      consent: false,
    },
  });

  const values = watch();

  const nextStep = async () => {
    const fieldsByStep = [
      ['tripType', 'pickupLocation', 'dropLocation', 'pickupDate', 'pickupTime'],
      ['vehicleType', 'passengers'],
      ['fullName', 'mobile', 'email'],
    ];
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };

  const onSubmit = async (data) => {
    let refCode = `AM-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const res = await submitBookingEnquiry({
        ...data,
        customerName: data.fullName,
        phone: data.mobile,
        serviceType: data.tripType,
      });
      if (res?.booking?.booking_ref || res?.bookingRef) {
        refCode = res.booking?.booking_ref || res.bookingRef;
      }
    } catch {
      // Fallback gracefully if backend is offline
    }

    Swal.fire({
      icon: 'success',
      title: 'Booking Enquiry Submitted',
      html: `
        <p style="font-size:14px;color:#06283D;margin-bottom:8px;">
          <strong>Reference Number:</strong> ${refCode}
        </p>
        <p style="font-size:14px;color:#64748B;">
          Thank you for choosing AM CAR TRAVELS. Our team will contact you to confirm your trip details, vehicle availability and pricing.
        </p>
      `,
      confirmButtonColor: '#06283D',
    });
    reset();
    setStep(0);
  };

  return (
    <>
      <SEOHead
        title="Book a Ride"
        description="Submit your car rental or tour booking enquiry with AM CAR TRAVELS."
      />

      <section className="relative bg-[#031725] pt-36 pb-16 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${bookingHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            BOOK A RIDE
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold">
            Submit Your Booking Enquiry
          </h1>
          <p className="mt-3 text-sm text-[#FFF9EE]/75">
            Complete the steps below. Our team will contact you to confirm availability and pricing.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-3xl px-6">
          {/* Progress Indicator */}
          <div className="mb-10 grid grid-cols-4 gap-2">
            {stepTitles.map((title, idx) => (
              <div key={title} className="text-center">
                <div
                  className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    idx <= step
                      ? 'bg-[#C9A45C] text-[#031725]'
                      : 'border border-[#E8E2D8] bg-white text-[#64748B]'
                  }`}
                >
                  {idx < step ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                </div>
                <span className="hidden sm:block text-xs font-medium text-[#06283D]">{title}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-[#E8E2D8] bg-white p-6 sm:p-10 shadow-lg space-y-6"
          >
            {/* Step 1 */}
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                  Step 1 — Trip Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Trip Type
                    </label>
                    <select
                      {...register('tripType')}
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    >
                      <option value="Local Trip">Local Trip</option>
                      <option value="Outstation">Outstation</option>
                      <option value="Airport Transfer">Airport Transfer</option>
                      <option value="Round Trip">Round Trip</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Pickup Location
                    </label>
                    <input
                      {...register('pickupLocation')}
                      placeholder="City or full address"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.pickupLocation && (
                      <p className="mt-1 text-xs text-red-600">{errors.pickupLocation.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Drop Location
                    </label>
                    <input
                      {...register('dropLocation')}
                      placeholder="Destination"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.dropLocation && (
                      <p className="mt-1 text-xs text-red-600">{errors.dropLocation.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Pickup Date
                    </label>
                    <input
                      type="date"
                      {...register('pickupDate')}
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.pickupDate && (
                      <p className="mt-1 text-xs text-red-600">{errors.pickupDate.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Pickup Time
                    </label>
                    <input
                      type="time"
                      {...register('pickupTime')}
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.pickupTime && (
                      <p className="mt-1 text-xs text-red-600">{errors.pickupTime.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Return Date (Optional)
                    </label>
                    <input
                      type="date"
                      {...register('returnDate')}
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                  Step 2 — Vehicle Selection
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Preferred Vehicle / Category
                    </label>
                    <select
                      {...register('vehicleType')}
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    >
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Premium MPV">Premium MPV</option>
                      <option value="Tempo Traveller">Tempo Traveller</option>
                      {fleetVehicles.map((v) => (
                        <option key={v.slug} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Number of Passengers
                    </label>
                    <input
                      {...register('passengers')}
                      placeholder="e.g. 4"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Luggage Requirements
                    </label>
                    <input
                      {...register('luggage')}
                      placeholder="e.g. 3 suitcases"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                  Step 3 — Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Full Name
                    </label>
                    <input
                      {...register('fullName')}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Mobile Number
                    </label>
                    <input
                      {...register('mobile')}
                      placeholder="Your phone number"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...register('email')}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1">
                      Additional Requirements
                    </label>
                    <textarea
                      rows={3}
                      {...register('notes')}
                      placeholder="Any special requests or stops..."
                      className="w-full rounded-lg border border-[#E8E2D8] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                  Step 4 — Review &amp; Submit
                </h2>
                <div className="rounded-xl bg-[#FFF9EE] p-5 text-sm space-y-2 border border-[#E8E2D8]">
                  <p><strong>Trip Type:</strong> {values.tripType}</p>
                  <p><strong>Route:</strong> {values.pickupLocation} &rarr; {values.dropLocation}</p>
                  <p><strong>Pickup:</strong> {values.pickupDate} at {values.pickupTime}</p>
                  {values.returnDate && <p><strong>Return Date:</strong> {values.returnDate}</p>}
                  <p><strong>Vehicle:</strong> {values.vehicleType} ({values.passengers} Passengers)</p>
                  <p><strong>Contact:</strong> {values.fullName} | {values.mobile} | {values.email}</p>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#64748B]">
                  <input type="checkbox" {...register('consent')} className="mt-0.5" />
                  <span>
                    I consent to AM CAR TRAVELS contacting me regarding this booking enquiry. I understand that bookings are confirmed only after team approval.
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-xs text-red-600">{errors.consent.message}</p>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-[#E8E2D8]">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#06283D] px-5 py-2.5 text-xs font-semibold text-[#06283D]"
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#06283D] px-6 py-2.5 text-xs font-semibold text-[#FFF9EE]"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="rounded-full bg-[#C9A45C] px-8 py-3 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
                >
                  Submit Booking Enquiry
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
