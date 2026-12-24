import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Check, MessageCircle, ArrowUpRight } from 'lucide-react';
import { resolveImage } from '../data/images';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

export default function ProductModal({ product, onClose }) {
  const { settings, categories } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setZoomed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  const catObj = product ? categories.find((c) => c.slug === product.category) : null;
  const images = product?.images?.length
    ? product.images
    : [catObj?.image || catObj?.imageKey || 'heroLiving'];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal-deep/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product modal"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-sm bg-white/90 text-charcoal border border-sand hover:bg-charcoal hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Carousel */}
            <div className="bg-ivory p-4 flex flex-col justify-between">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-ivory-warm">
                <img
                  src={resolveImage(images[slideIdx], 'heroLiving')}
                  alt={`${product.name} view ${slideIdx + 1}`}
                  onClick={() => setZoomed((z) => !z)}
                  className={`h-full w-full object-cover transition-transform duration-500 cursor-zoom-in ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm bg-charcoal/80 text-white hover:bg-gold transition-colors"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i - 1 + images.length) % images.length)}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-sm bg-white/90 text-charcoal hover:bg-gold hover:text-white transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i + 1) % images.length)}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-sm bg-white/90 text-charcoal hover:bg-gold hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {images.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => {
                        setSlideIdx(i);
                        setZoomed(false);
                      }}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-sm border-2 transition-all ${
                        i === slideIdx ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={resolveImage(img, 'heroLiving')}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                {catObj && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    {catObj.name}
                  </p>
                )}
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-charcoal">
                  {product.name}
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
                  {product.description || product.shortDescription}
                </p>

                {product.highlights?.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-ivory-warm pt-5">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-6 rounded-sm bg-ivory px-4 py-3 text-xs leading-relaxed text-ink/75 border-l-2 border-gold">
                  Pricing depends on design selection, material grade and wall or floor area. Share your requirements on WhatsApp or visit our Dwarka showroom for an accurate quotation.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildProductWhatsAppUrl(product.name, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to={`/products/${product.slug}`}
                  onClick={onClose}
                  className="btn-outline-gold text-xs uppercase tracking-wider"
                >
                  <span>Full Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
