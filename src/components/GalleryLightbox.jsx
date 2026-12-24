import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { resolveImage } from '../data/images';

export default function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || !items.length) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null || activeIndex === null) return;
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (delta > 50) onChangeIndex((activeIndex + 1) % items.length);
    if (delta < -50) onChangeIndex((activeIndex - 1 + items.length) % items.length);
    setTouchStartX(null);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-charcoal-deep/95 p-4 sm:p-6 backdrop-blur-md"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <span className="text-xs tracking-widest text-ivory/70">
                {activeIndex + 1} / {items.length}
              </span>
              <span
                className={`rounded-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  item.type === 'completed'
                    ? 'bg-gold text-white'
                    : 'bg-white/15 text-ivory/90'
                }`}
              >
                {item.type === 'completed' ? 'Completed Project' : 'Design Inspiration'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 text-white hover:border-gold hover:bg-gold transition-colors"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery viewer"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 text-white hover:border-gold hover:bg-gold transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Image */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden my-4">
            <img
              src={resolveImage(item.image || item.imageKey, 'heroLiving')}
              alt={item.title}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              className={`max-h-[70vh] w-auto max-w-full rounded-sm object-contain transition-transform duration-500 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeIndex((activeIndex - 1 + items.length) % items.length);
                  }}
                  aria-label="Previous gallery image"
                  className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm bg-charcoal/70 text-white border border-white/25 hover:bg-gold hover:border-gold transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeIndex((activeIndex + 1) % items.length);
                  }}
                  aria-label="Next gallery image"
                  className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm bg-charcoal/70 text-white border border-white/25 hover:bg-gold hover:border-gold transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="mx-auto max-w-2xl text-center text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              {item.category} · {item.location}
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium">
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-1.5 text-sm text-ivory/75">{item.description}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
