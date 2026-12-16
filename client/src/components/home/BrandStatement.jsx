import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BrandStatement() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-[#031725] text-[#FFF9EE]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/80 via-[#06283D]/70 to-[#031725]/90" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A45C]">
          AM CAR TRAVELS
        </span>
        <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-[#FFF9EE]">
          The Journey Matters as Much as the Destination.
        </h2>
        <p className="mt-6 text-base sm:text-lg text-[#FFF9EE]/85 max-w-2xl mx-auto leading-relaxed">
          Travel comfortably, discover new places and create meaningful memories with AM CAR TRAVELS.
        </p>
        <div className="mt-9">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-8 py-4 text-sm font-semibold text-[#031725] shadow-xl hover:bg-[#DEC184] transition-all"
          >
            <span>Plan Your Next Journey</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
