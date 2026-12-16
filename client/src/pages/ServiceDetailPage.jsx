import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { services } from '../data/services';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug) || services[0];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEOHead title={service.title} description={service.shortDesc} />

      {/* Hero */}
      <section className="relative bg-[#031725] pt-36 pb-24 text-[#FFF9EE]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${service.heroImage})` }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            AM CAR TRAVELS SERVICE
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">{service.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#FFF9EE]/85 max-w-2xl mx-auto">
            {service.shortDesc}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#06283D]">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">{service.intro}</p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#06283D] mb-4">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[#06283D]">
                    <CheckCircle2 className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#06283D] mb-4">
                Suitable Vehicle Options
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.suitableVehicles.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-[#E8E2D8] bg-white px-4 py-1.5 text-xs font-semibold text-[#06283D]"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {service.faqs?.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#06283D] mb-4">
                  Service FAQs
                </h3>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-[#E8E2D8] bg-white p-5">
                      <h4 className="font-serif text-lg font-medium text-[#06283D]">{faq.q}</h4>
                      <p className="mt-1.5 text-sm text-[#64748B]">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#C9A45C]/40 bg-[#031725] p-7 text-[#FFF9EE]">
              <h3 className="font-serif text-2xl font-semibold">Book {service.title}</h3>
              <p className="mt-2 text-sm text-[#FFF9EE]/75">
                Share your pickup, destination, and travel dates. Our team will confirm availability and pricing.
              </p>
              <Link
                to="/booking"
                state={{ service: service.title }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3 text-sm font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
              >
                <span>Proceed to Booking</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
              <h4 className="font-serif text-xl font-semibold text-[#06283D] mb-4">
                Related Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/services/${r.slug}`}
                      className="text-[#06283D] hover:text-[#C9A45C] transition-colors"
                    >
                      {r.title} &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
