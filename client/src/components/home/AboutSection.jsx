import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFF9EE] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Asymmetric Overlapping Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-6"
          >
            <div className="relative z-10 overflow-hidden rounded-2xl border border-[#C9A45C]/40 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
                alt="Luxury vehicle on a scenic road"
                loading="lazy"
                className="h-[380px] sm:h-[460px] w-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-8 z-20 w-56 overflow-hidden rounded-xl border-2 border-[#C9A45C] bg-[#031725] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80"
                alt="Scenic road journey"
                loading="lazy"
                className="h-40 w-full object-cover"
              />
            </div>
            <div className="absolute -top-5 -left-5 h-28 w-28 rounded-tl-2xl border-t-2 border-l-2 border-[#C9A45C]" />
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 lg:pl-8"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              YOUR TRUSTED TRAVEL PARTNER
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#06283D]">
              More Than a Ride.
              <br />
              <span className="text-[#377B9F]">A Better Travel Experience.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#64748B]">
              With over <strong>12+ years of experience</strong> led by <strong>Mahaboob Basha</strong>, AM CAR TRAVELS provides convenient and comfortable road travel experiences <strong>all over Bangalore</strong> for individuals, families and businesses.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Whether you are planning a local journey, an outstation trip, an airport transfer or a holiday, our goal is to make your travel experience simple and enjoyable.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#06283D] px-7 py-3.5 text-sm font-semibold text-[#FFF9EE] hover:bg-[#031725] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#C9A45C]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
