import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutHero from '../assets/heroes/about-hero.jpg';
import SEOHead from '../components/SEOHead';
import FleetSection from '../components/home/FleetSection';
import TrustHighlights from '../components/home/TrustHighlights';
import WhyChooseUs from '../components/home/WhyChooseUs';

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about AM CAR TRAVELS, our vision, mission, and commitment to comfortable, safe, and customer-focused road travel."
      />

      {/* Page Hero */}
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${aboutHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            ABOUT AM CAR TRAVELS
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            More Than a Ride. A Better Travel Experience.
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-base text-[#FFF9EE]/80">
            Convenient and comfortable road travel experiences for individuals, families, and businesses.
          </p>
        </div>
      </section>

      <TrustHighlights />

      {/* Story, Vision & Mission */}
      <section className="py-20 bg-[#FFF9EE]">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/40 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
              alt="AM CAR TRAVELS"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
                OUR STORY
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#06283D]">
                Dedicated to Comfortable Road Travel
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Led by <strong>Mahaboob Basha</strong> with over <strong>12+ years of experience</strong>, AM CAR TRAVELS provides reliable, comfortable road travel services <strong>all over Bangalore</strong> and beyond for individuals, families, and businesses. Whether you are planning a local journey, an outstation trip, an airport transfer, or a holiday, our goal is to make your travel experience simple and enjoyable.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D]">Our Vision</h3>
              <p className="mt-2 text-sm text-[#64748B]">
                To become a trusted travel partner known for comfortable journeys, professional service and customer satisfaction.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D]">Our Mission</h3>
              <p className="mt-2 text-sm text-[#64748B]">
                To simplify road travel through convenient booking, suitable vehicle options and customer-focused transportation services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <FleetSection />

      {/* Booking CTA */}
      <section className="bg-[#06283D] py-16 text-center text-[#FFF9EE]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Ready to Plan Your Next Journey?
          </h2>
          <p className="mt-3 text-sm text-[#FFF9EE]/80">
            Submit your trip details and our team will confirm vehicle availability and pricing.
          </p>
          <Link
            to="/booking"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
