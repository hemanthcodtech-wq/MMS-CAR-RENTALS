import bookingHero from '../assets/heroes/booking-hero.jpg';
import SEOHead from '../components/SEOHead';
import ServicesSection from '../components/home/ServicesSection';

export default function ServicesPage() {
  return (
    <>
      <SEOHead
        title="Our Services"
        description="Explore AM CAR TRAVELS services: Local Car Rentals, Outstation Trips, Airport Transfers, Pilgrimage Tours, Holiday Tour Packages, and Corporate Travel."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${bookingHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            TRAVEL SERVICES
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Tailored Road Travel Solutions
          </h1>
          <p className="mt-4 text-base text-[#FFF9EE]/80">
            From city errands to multi-day outstation holidays, we arrange comfortable vehicles for every journey.
          </p>
        </div>
      </section>
      <ServicesSection />
    </>
  );
}
