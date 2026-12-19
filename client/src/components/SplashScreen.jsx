import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';

export default function SplashScreen({ onComplete }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('mms_splash_seen');
    return !reduced && !seen;
  });

  useEffect(() => {
    if (!show) {
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem('mms_splash_seen', '1');
      setShow(false);
      onComplete?.();
    }, 1850);

    return () => clearTimeout(timer);
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] } }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#031725] text-[#FFF9EE] px-6"
        >
          {/* AM Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="mb-5 flex h-40 w-40 items-center justify-center rounded-full border-2 border-[#C9A45C] bg-gradient-to-br from-[#FFF9EE] via-[#FFF9EE] to-[#F3E5C8] p-2.5 shadow-[0_0_30px_rgba(201,164,92,0.4)]"
          >
            <img src={logo} alt="AM CAR TRAVELS" className="h-full w-full rounded-full object-contain" />
          </motion.div>

          {/* Golden Road Line & Car Silhouette */}
          <div className="relative w-64 sm:w-80 h-6 flex items-center justify-center mb-4 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-[1.5px] w-full origin-left bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
            />
            <motion.svg
              initial={{ x: -140, opacity: 0 }}
              animate={{ x: 140, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.0, ease: 'easeInOut' }}
              viewBox="0 0 64 24"
              className="absolute h-5 w-12 text-[#C9A45C]"
              fill="currentColor"
            >
              <path d="M12 16a3 3 0 1 0 6 0 3 3 0 0 0-6 0zm34 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM4 13l4-6h26l10 5 12 2v3h-4a5 5 0 0 0-10 0H20a5 5 0 0 0-10 0H4v-4z" />
            </motion.svg>
          </div>

          {/* Wordmark */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.45 }}
            className="font-serif text-2xl sm:text-4xl tracking-[0.22em] text-[#FFF9EE] text-center"
          >
            MMS CAR RENTALS
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.4 }}
            className="mt-2 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C9A45C]"
          >
            Your Journey. Your Choice.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
