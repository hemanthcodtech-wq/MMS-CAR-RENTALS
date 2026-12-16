import fleetHero from '../assets/heroes/fleet-hero.jpg';
import SEOHead from '../components/SEOHead';
import FleetSection from '../components/home/FleetSection';

export default function FleetPage() {
  return (
    <>
      <SEOHead
        title="Our Fleet"
        description="Browse AM CAR TRAVELS fleet categories including Sedans, SUVs, Premium MPVs, and Tempo Travellers."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${fleetHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            OUR PREMIUM FLEET
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Clean, Comfortable Vehicles
          </h1>
          <p className="mt-4 text-base text-[#FFF9EE]/80">
            Choose from sedans, SUVs, premium MPVs, and group travellers tailored to your journey.
          </p>
        </div>
      </section>
      <FleetSection />
    </>
  );
}
