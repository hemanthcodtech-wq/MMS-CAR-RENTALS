import { ArrowRight, Check, X } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { tourPackages } from '../data/packages';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const pkg = tourPackages.find((p) => p.slug === slug) || tourPackages[0];

  return (
    <>
      <SEOHead title={pkg.name} description={pkg.placesCovered} />

      <section className="relative bg-[#031725] pt-36 pb-24 text-[#FFF9EE]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${pkg.image})` }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            {pkg.duration}
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">{pkg.name}</h1>
          <p className="mt-4 text-base text-[#FFF9EE]/85">{pkg.placesCovered}</p>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-5xl px-6 space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#06283D] mb-6">
              Suggested Itinerary
            </h2>
            <div className="space-y-4">
              {pkg.itinerary.map((item) => (
                <div key={item.day} className="rounded-xl border border-[#E8E2D8] bg-white p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
                    {item.day}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#06283D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D] mb-4">Inclusions</h3>
              <ul className="space-y-2.5 text-sm text-[#06283D]">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#06283D] mb-4">Exclusions</h3>
              <ul className="space-y-2.5 text-sm text-[#64748B]">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2">
                    <X className="h-4 w-4 text-[#64748B] shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-[#031725] p-8 text-[#FFF9EE] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold">Customize This Package</h3>
              <p className="mt-1 text-sm text-[#FFF9EE]/75">{pkg.priceNote}</p>
            </div>
            <Link
              to="/booking"
              state={{ service: 'Holiday Tour Packages', notes: `Custom enquiry for ${pkg.name}` }}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors shrink-0"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
