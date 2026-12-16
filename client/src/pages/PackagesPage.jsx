import packagesHero from '../assets/heroes/packages-hero.jpg';
import SEOHead from '../components/SEOHead';
import PackagesSection from '../components/home/PackagesSection';

export default function PackagesPage() {
  return (
    <>
      <SEOHead
        title="Tour Packages"
        description="Explore customizable family holiday, pilgrimage, and weekend tour packages with AM CAR TRAVELS."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${packagesHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            TOUR PACKAGES
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Curated &amp; Customizable Journeys
          </h1>
          <p className="mt-4 text-base text-[#FFF9EE]/80">
            Every package enquiry can be tailored to your preferred destinations, duration, and vehicle choice.
          </p>
        </div>
      </section>
      <PackagesSection />
    </>
  );
}
