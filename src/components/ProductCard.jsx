import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, MessageCircle } from 'lucide-react';
import { resolveImage } from '../data/images';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, onQuickView }) {
  const { settings, categories } = useStore();
  const catObj = categories.find((c) => c.slug === product.category);
  const imgSrc = resolveImage(
    (product.images && product.images[0]) || catObj?.image || catObj?.imageKey,
    'heroLiving'
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-sand bg-white transition-all duration-300 hover:border-gold/70 hover:shadow-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
        <Link to={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        {catObj && (
          <span className="absolute left-3 top-3 rounded-sm bg-charcoal/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
            {catObj.name}
          </span>
        )}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 text-charcoal shadow-sm opacity-100 sm:opacity-0 transition-all duration-300 sm:group-hover:opacity-100 hover:bg-gold hover:text-white"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-display text-2xl font-medium leading-snug text-charcoal transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink/75">
          {product.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-ivory-warm">
          {onQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="btn-outline-gold !px-3 !py-2 !text-xs uppercase tracking-wider"
            >
              View Details
            </button>
          ) : (
            <Link
              to={`/products/${product.slug}`}
              className="btn-outline-gold !px-3 !py-2 !text-xs uppercase tracking-wider"
            >
              View Details
            </Link>
          )}
          <a
            href={buildProductWhatsAppUrl(product.name, settings.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold !px-3 !py-2 !text-xs uppercase tracking-wider"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Enquire Now</span>
          </a>
        </div>
      </div>
    </article>
  );
}
