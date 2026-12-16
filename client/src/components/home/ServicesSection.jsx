import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Car, Compass, Palmtree, Plane, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services as defaultServices } from '../../data/services';
import { useDynamicContent } from '../../hooks/useDynamicContent';

const iconMap = {
  Car,
  Compass,
  Plane,
  Sparkles,
  Palmtree,
  Briefcase,
};

export default function ServicesSection() {
  const { items: services, loading } = useDynamicContent('service-pages', defaultServices, (item) => ({
    slug: item.slug || item.id || 'service',
    title: item.title || item.name,
    iconName: item.iconName || 'Car',
    shortDesc: item.shortDesc || item.description || item.summary || '',
    heroImage: item.heroImage || item.image || defaultServices[0].heroImage,
  }));

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              WHAT WE OFFER
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
              Our Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#06283D] hover:text-[#C9A45C] transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Car;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E8E2D8] bg-[#FFF9EE] shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/85 via-[#031725]/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/60 bg-[#031725]/80 text-[#C9A45C]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#06283D]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {service.shortDesc}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E8E2D8] pt-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#06283D] hover:text-[#C9A45C] transition-colors"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/booking"
                      state={{ service: service.title }}
                      className="rounded-full bg-[#C9A45C] px-4 py-1.5 text-xs font-semibold text-[#031725] hover:bg-[#DEC184] transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
