import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDynamicContent } from '../../hooks/useDynamicContent';
import CardSkeleton from '../CardSkeleton';

export default function PackagesSection() {
  const { items: tourPackages, loading } = useDynamicContent('tours', [], (p) => ({
    slug: p.slug || String(p.id || p.title).toLowerCase().replace(/\s+/g, '-'),
    name: p.name || p.title,
    duration: p.duration || 'Customizable',
    placesCovered: p.placesCovered || p.description || '',
    image: p.image || p.image_url || '',
    priceNote: p.priceNote || 'Custom quote provided upon enquiry',
  }));

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              CURATED &amp; CUSTOMIZABLE
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
              Tour Packages
            </h2>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#06283D] hover:text-[#C9A45C] transition-colors"
          >
            <span>View All Packages</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <CardSkeleton count={3} />
        ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {tourPackages.map((pkg, idx) => (
            <motion.div
              key={pkg.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-[#E8E2D8] bg-[#FFF9EE] shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#031725]/85 px-3 py-1 text-xs font-medium text-[#C9A45C]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{pkg.duration}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#06283D]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{pkg.placesCovered}</p>
                  <p className="mt-3 text-xs font-medium text-[#377B9F]">{pkg.priceNote}</p>
                </div>

                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#E8E2D8]">
                  <Link
                    to={`/packages/${pkg.slug}`}
                    className="flex-1 rounded-full border border-[#06283D] py-2.5 text-center text-xs font-semibold text-[#06283D] hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
                  >
                    View Package
                  </Link>
                  <Link
                    to="/booking"
                    state={{ service: 'Holiday Tour Packages', notes: `Enquiry for ${pkg.name}` }}
                    className="flex-1 rounded-full bg-[#C9A45C] py-2.5 text-center text-xs font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
                  >
                    Book Package
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
