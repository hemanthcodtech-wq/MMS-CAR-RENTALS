import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const slides = [
  {
    id: 1,
    badge: 'Self-Drive & Chauffeur-Driven',
    heading: ['Your Journey.', 'Your Choice.'],
    description:
      'Experience the freedom of self-drive car rentals or enjoy comfortable chauffeur-driven travel with MMS CAR RENTALS.',
    primaryBtn: { label: 'Explore Self-Drive Cars', to: '/self-drive' },
    secondaryBtn: { label: 'Book a Car with Driver', to: '/booking' },
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 2,
    badge: 'Freedom to Drive',
    heading: ['Freedom to Drive.', 'Freedom to Explore.'],
    description:
      'Choose your preferred vehicle, plan your own route and experience the freedom of travelling on your terms.',
    primaryBtn: { label: 'Explore Self-Drive Cars', to: '/self-drive' },
    secondaryBtn: { label: 'View Complete Fleet', to: '/fleet' },
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 3,
    badge: 'Chauffeur-Driven Comfort',
    heading: ['Drive Yourself or', 'Ride in Comfort.'],
    description:
      'Make every family vacation, airport transfer, and outstation trip a comfortable travel experience.',
    primaryBtn: { label: 'Book a Car with Driver', to: '/booking' },
    secondaryBtn: { label: 'Explore Packages', to: '/packages' },
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80',
  },
];

export default function HeroSlider() {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-[#031725]">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative h-full w-full">
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#031725]/90 via-[#06283D]/65 to-[#031725]/40" />

                <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-20 pb-28">
                  <motion.span
                    initial={{ opacity: 0, y: 12 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 inline-block w-fit rounded-full border border-[#C9A45C]/50 bg-[#031725]/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C9A45C]"
                  >
                    {slide.badge}
                  </motion.span>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                    className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.1] text-[#FFF9EE] max-w-3xl"
                  >
                    {slide.heading[0]}
                    <br />
                    <span className="text-[#C9A45C]">{slide.heading[1]}</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.65, delay: 0.2 }}
                    className="mt-5 max-w-xl text-base sm:text-lg text-[#FFF9EE]/85 leading-relaxed"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.65, delay: 0.3 }}
                    className="mt-8 flex flex-wrap items-center gap-4"
                  >
                    <Link
                      to={slide.primaryBtn.to}
                      className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-sm font-semibold text-[#031725] shadow-lg hover:bg-[#DEC184] transition-all"
                    >
                      <span>{slide.primaryBtn.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={slide.secondaryBtn.to}
                      className="inline-flex items-center gap-2 rounded-full border border-[#FFF9EE]/40 bg-white/5 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-[#FFF9EE] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-all"
                    >
                      {slide.secondaryBtn.label}
                    </Link>
                  </motion.div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
