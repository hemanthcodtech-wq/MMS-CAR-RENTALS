import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { useState } from 'react';
import { galleryCategories, galleryItems } from '../../data/gallery';

export default function GallerySection() {
  const [activeCat, setActiveCat] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    activeCat === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCat);

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            GALLERY
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#06283D]">
            Moments on the Road
          </h2>
          <p className="mt-2 text-xs text-[#64748B]">
            Note: Images shown below are illustrative travel and vehicle photography.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeCat === cat
                  ? 'bg-[#06283D] text-[#FFF9EE]'
                  : 'border border-[#E8E2D8] bg-[#FFF9EE] text-[#06283D] hover:border-[#C9A45C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[#E8E2D8] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#031725]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center text-[#FFF9EE]">
                <Maximize2 className="h-6 w-6 text-[#C9A45C] mb-2" />
                <p className="font-serif text-lg">{item.title}</p>
                <span className="text-xs text-[#C9A45C]">{item.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[9995] flex items-center justify-center bg-[#031725]/95 p-4"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full text-center"
            >
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="max-h-[80vh] w-auto mx-auto rounded-xl shadow-2xl"
              />
              <p className="mt-4 font-serif text-xl text-[#FFF9EE]">{lightbox.title}</p>
              <p className="text-xs text-[#C9A45C]">{lightbox.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
