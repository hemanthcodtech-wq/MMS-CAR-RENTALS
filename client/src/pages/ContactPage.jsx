import { CalendarCheck, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import bookingHero from '../assets/heroes/booking-hero.jpg';
import SEOHead from '../components/SEOHead';
import FAQSection from '../components/home/FAQSection';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { submitContactQuery } from '../lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: services[0].title,
    date: '',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitContactQuery({
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        travelDate: form.date,
        message: form.message,
      });
    } catch {
      // Fallback gracefully if backend is offline
    }
    Swal.fire({
      icon: 'success',
      title: 'Enquiry Received',
      text: 'Thank you for contacting AM CAR TRAVELS. Our team will get back to you shortly.',
      confirmButtonColor: '#06283D',
    });
    setForm({
      name: '',
      phone: '',
      email: '',
      service: services[0].title,
      date: '',
      message: '',
    });
  };

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Contact AM CAR TRAVELS for car rentals, outstation trips, airport transfers, and tour package enquiries."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${bookingHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            CONTACT US
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Let&apos;s Plan Your Next Journey.
          </h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Column: Contact Cards, Action Pills, Embedded Map */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                GET IN TOUCH
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#06283D]">
                {siteConfig.companyName}
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Whether you need a local ride, an airport transfer, an outstation trip, or a customised holiday package, our team is ready to assist you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#C9A45C]/30">
                <Phone className="w-5 h-5 text-[#C9A45C] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Call Us</h3>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-2 block text-sm text-[#64748B] hover:text-[#06283D] font-medium"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#C9A45C]/30">
                <Mail className="w-5 h-5 text-[#C9A45C] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Email Us</h3>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-2 block text-sm text-[#64748B] break-all hover:text-[#06283D] font-medium"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#C9A45C]/30 sm:col-span-2">
                <MapPin className="w-5 h-5 text-[#C9A45C] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Visit Our Office</h3>
                <p className="mt-1 text-sm text-[#64748B]">{siteConfig.contact.address}</p>
                <p className="mt-1 text-xs text-[#64748B]">Hours: {siteConfig.contact.hours}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Us
                  </a>
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9A45C] text-[#031725] text-xs font-semibold hover:bg-[#DEC184] transition-colors"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" /> Book Your Ride
                  </Link>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-[#E8E2D8] shadow-sm h-64">
              <iframe
                title="AM CAR TRAVELS Location"
                src={
                  siteConfig.contact.mapEmbedUrl ||
                  'https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed'
                }
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="bg-[#FFF9EE] p-6 sm:p-8 rounded-2xl border border-[#C9A45C]/30 h-fit">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#06283D]">
                Send an Enquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm"
                />
                <input
                  required
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm"
                />
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm"
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm sm:col-span-2"
                />
              </div>
              <textarea
                rows={4}
                required
                placeholder="Your message or travel requirements..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#C9A45C] px-8 py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
