import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildConsultationWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const { settings } = useStore();
  const slides = settings.heroBanners || [];
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index] || slides[0];
  if (!current) return null;

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (delta > 50) goNext();
    if (delta < -50) goPrev();
    setTouchStartX(null);
  };

  return (
    <section
      className="relative min-h-[88vh] sm:min-h-[92vh] w-full overflow-hidden bg-charcoal-deep"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero showcase"
    >
      {/* Background slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={resolveImage(current.image || current.imageKey, 'heroLiving')}
            alt={current.headline}
            className="h-full w-full object-cover object-center"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep/80 via-charcoal-deep/48 to-charcoal-deep/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/75 via-transparent to-charcoal-deep/35" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="container-luxury relative z-10 flex min-h-[88vh] sm:min-h-[92vh] flex-col justify-center pt-28 pb-20">
        <div className="max-w-3xl">
          <motion.div
            key={`badge-${current.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-10 bg-gold" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              {current.label || 'Shree Shiv Shakti · Delhi NCR'}
            </span>
          </motion.div>

          <motion.h1
            key={`title-${current.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="hero-headline font-display text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-medium leading-[1.08] tracking-tight text-white"
          >
            {current.headline}
          </motion.h1>

          <motion.p
            key={`sub-${current.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-ivory/90 font-light"
          >
            {current.subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link to="/products" className="btn-gold text-xs sm:text-sm uppercase tracking-wider">
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline-light text-xs sm:text-sm uppercase tracking-wider">
              Get Free Consultation
            </Link>
            <a
              href={buildConsultationWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/70 bg-charcoal/55 px-5 py-3 text-xs sm:text-sm font-medium uppercase tracking-wider text-gold-light backdrop-blur-sm rounded-sm transition-all duration-300 hover:bg-gold hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        </div>

        {/* Slide Controls */}
        {slides.length > 1 && (
          <div className="mt-14 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
            <div className="flex items-center gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View slide ${i + 1}: ${s.label || ''}`}
                  className={`h-[3px] transition-all duration-300 ${
                    i === index ? 'w-12 bg-gold' : 'w-5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
              <span className="ml-3 text-xs font-medium tracking-widest text-white/75">
                0{index + 1} / 0{slides.length}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
