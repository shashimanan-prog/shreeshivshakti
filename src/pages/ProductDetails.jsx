import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
  Check,
  MessageCircle,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { useSEO } from '../hooks/useSEO';

export default function ProductDetails() {
  const { slug } = useParams();
  const { settings, products, categories } = useStore();
  const product = products.find((p) => p.slug === slug);
  const category = product ? categories.find((c) => c.slug === product.category) : null;
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setZoomed(false);
  }, [slug]);

  useSEO({
    title: product ? product.name : 'Product Not Found',
    description: product?.description || product?.shortDescription || 'Explore luxury interior collections at Shree Shiv Shakti.',
    canonicalPath: `/products/${slug}`,
  });

  if (!product) {
    return (
      <div className="pt-32 pb-24 container-luxury text-center">
        <h1 className="font-display text-4xl font-medium text-charcoal">Product Not Found</h1>
        <p className="mt-3 text-sm text-ink/75">
          The product you are looking for may have been moved or updated.
        </p>
        <Link to="/products" className="btn-gold mt-6 text-xs uppercase tracking-wider">
          <ArrowLeft className="h-4 w-4" />
          Back To Catalogue
        </Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [category?.image || category?.imageKey || 'heroLiving'];

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="container-luxury">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink/65">
          <Link to="/" className="hover:text-gold-dark">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/products" className="hover:text-gold-dark">Products</Link>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                to={`/products?category=${encodeURIComponent(category.slug)}`}
                className="hover:text-gold-dark"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-charcoal">{product.name}</span>
        </nav>

        {/* Product Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-sand bg-ivory shadow-card">
              <img
                src={resolveImage(images[slideIdx], 'heroLiving')}
                alt={`${product.name} image ${slideIdx + 1}`}
                onClick={() => setZoomed((z) => !z)}
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-sm bg-charcoal/80 text-white hover:bg-gold transition-colors"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i - 1 + images.length) % images.length)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-sm bg-white/90 text-charcoal hover:bg-gold hover:text-white transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % images.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-sm bg-white/90 text-charcoal hover:bg-gold hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => {
                      setSlideIdx(i);
                      setZoomed(false);
                    }}
                    className={`h-20 w-28 shrink-0 overflow-hidden rounded-sm border-2 transition-all ${
                      i === slideIdx ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={resolveImage(img, 'heroLiving')}
                      alt={`${product.name} preview ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              {category && (
                <Link
                  to={`/products?category=${encodeURIComponent(category.slug)}`}
                  className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark hover:underline"
                >
                  {category.name}
                </Link>
              )}
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-charcoal">
                {product.name}
              </h1>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
                {product.description || product.shortDescription}
              </p>
            </div>

            {product.highlights?.length > 0 && (
              <div className="border-y border-sand py-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                  Collection Highlights
                </p>
                <ul className="space-y-2.5">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-sm bg-ivory p-4 text-xs sm:text-sm leading-relaxed text-ink/80 border-l-2 border-gold">
              Available designs and pricing vary by material selection and room dimensions. Reach out on WhatsApp or visit our Ramphal Chowk, Dwarka showroom for samples and a customized quotation.
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildProductWhatsAppUrl(product.name, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1 text-xs uppercase tracking-wider"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={`tel:${settings.phoneRaw}`}
                className="btn-outline-gold text-xs uppercase tracking-wider"
              >
                <Phone className="h-4 w-4" />
                <span>Call Showroom</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 border-t border-sand pt-16">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-charcoal mb-8">
              Related {category?.name}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
