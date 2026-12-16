import aboutHero from '../assets/heroes/about-hero.jpg';
import SEOHead from '../components/SEOHead';
import GallerySection from '../components/home/GallerySection';

export default function GalleryPage() {
  return (
    <>
      <SEOHead
        title="Gallery"
        description="Browse illustrative travel and vehicle photography from AM CAR TRAVELS."
      />
      <section className="relative bg-[#031725] pt-36 pb-20 text-[#FFF9EE] text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${aboutHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/60 via-[#031725]/35 to-[#031725]/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            GALLERY
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Moments on the Road
          </h1>
        </div>
      </section>
      <GallerySection />
    </>
  );
}
