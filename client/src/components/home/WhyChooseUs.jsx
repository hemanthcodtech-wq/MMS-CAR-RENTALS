import { motion } from 'framer-motion';

const values = [
  {
    num: '01',
    title: 'Customer-First Approach',
    desc: 'Every trip is planned around your comfort, schedule, and travel preferences.',
  },
  {
    num: '02',
    title: 'Comfortable Travel Experiences',
    desc: 'Clean, well-maintained vehicles equipped for relaxed city and highway journeys.',
  },
  {
    num: '03',
    title: 'Professional Service',
    desc: 'Courteous, punctual chauffeurs focused on a smooth and respectful travel experience.',
  },
  {
    num: '04',
    title: 'Flexible Trip Planning',
    desc: 'Customizable local, outstation, pilgrimage, and holiday itineraries.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'Clear confirmation of vehicle availability, trip details, and pricing before you travel.',
  },
  {
    num: '06',
    title: 'Attention to Safety',
    desc: 'Responsible driving standards and well-serviced vehicles for peace of mind.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFF9EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            WHY CHOOSE US
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
            Travel with Confidence.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {values.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="border-t border-[#C9A45C]/50 pt-6"
            >
              <span className="font-serif text-sm font-semibold text-[#C9A45C]">{item.num}</span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#06283D]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
