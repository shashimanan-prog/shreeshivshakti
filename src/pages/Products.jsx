import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { useSEO } from '../hooks/useSEO';

export default function Products() {
  const { categories, products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);

  useSEO({
    title: activeCategoryObj ? `${activeCategoryObj.name} Collection` : 'Product Catalogue',
    description:
      activeCategoryObj?.description ||
      'Browse wallpapers, vinyl & wooden flooring, curtains, blinds, carpets, UV marble sheets, wall panels, artificial grass, artwork, home decor and pamphlet printing at Shree Shiv Shakti, Dwarka.',
    canonicalPath: '/products',
  });

  const handleCategoryChange = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
      );
    });
  }, [products, activeCategory, query]);

  return (
    <div className="pt-20 bg-ivory/40 min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-charcoal py-16 text-white overflow-hidden">
        <img
          src={resolveImage(activeCategoryObj?.image || activeCategoryObj?.imageKey || 'catWallpaper')}
          alt={activeCategoryObj?.name || 'Product Catalogue'}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Interactive Catalogue
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium">
            {activeCategoryObj ? activeCategoryObj.name : 'Complete Product Catalogue'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-ivory/80 leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Explore all eleven interior furnishing categories. Request designs, sample viewing and installation details directly on WhatsApp.'}
          </p>
        </div>
      </section>

      <div className="container-luxury py-12">
        {/* Search & Filter Controls */}
        <div className="mb-8 flex flex-col gap-5">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search wallpapers, vinyl flooring, zebra blinds..."
              aria-label="Search products"
              className="w-full rounded-sm border border-sand bg-white pl-10 pr-9 py-3 text-sm text-charcoal focus:border-gold focus:outline-none shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/50 hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Product categories">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`shrink-0 rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeCategory === 'all'
                  ? 'border-gold bg-charcoal text-gold-light'
                  : 'border-sand bg-white text-charcoal hover:border-gold'
              }`}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.slug).length;
              const active = activeCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`shrink-0 rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                    active
                      ? 'border-gold bg-charcoal text-gold-light'
                      : 'border-sand bg-white text-charcoal hover:border-gold'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between text-xs text-ink/70">
          <span>
            Showing <strong className="text-charcoal">{filtered.length}</strong> collection
            {filtered.length === 1 ? '' : 's'}
          </span>
          {(activeCategory !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('all');
              }}
              className="font-semibold text-gold-dark underline hover:text-charcoal"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-sand bg-white p-12 text-center">
            <SectionHeading
              title="No matching products found"
              subtitle="Try adjusting your search keywords or browse another category."
            />
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('all');
              }}
              className="btn-gold text-xs uppercase tracking-wider"
            >
              View All Products
            </button>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
