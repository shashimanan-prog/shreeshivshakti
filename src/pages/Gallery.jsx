import React, { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { GALLERY_CATEGORIES } from '../data/gallery';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { useSEO } from '../hooks/useSEO';

export default function Gallery() {
  const { gallery } = useStore();
  const [category, setCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'completed' | 'inspiration'
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useSEO({
    title: 'Project Gallery & Design Inspiration',
    description:
      'Browse interior design inspiration and Shree Shiv Shakti projects across living rooms, bedrooms, wallpapers, flooring, curtains, blinds, wall panels and UV marble sheets.',
    canonicalPath: '/gallery',
  });

  const completedCount = gallery.filter((g) => g.type === 'completed').length;

  const filtered = useMemo(() => {
    return gallery.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchType = typeFilter === 'all' || item.type === typeFilter;
      return matchCat && matchType;
    });
  }, [gallery, category, typeFilter]);

  return (
    <div className="pt-20 min-h-screen bg-white">
      <section className="relative bg-charcoal py-16 text-white overflow-hidden">
        <img
          src={resolveImage('catWallPanels')}
          alt="Shree Shiv Shakti Project Gallery"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Visual Portfolio
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium">
            Project Gallery &amp; Inspiration
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Explore curated interior finishes clearly separated between actual uploaded completed Shree Shiv Shakti projects and design inspiration concepts.
          </p>
        </div>
      </section>

      <div className="container-luxury py-12">
        {/* Source Type Separation Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-sand pb-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `All Visuals (${gallery.length})` },
              { id: 'completed', label: `Completed Projects (${completedCount})` },
              { id: 'inspiration', label: `Design Inspiration (${gallery.length - completedCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  typeFilter === tab.id
                    ? 'border-gold bg-gold text-white'
                    : 'border-sand bg-ivory/60 text-charcoal hover:border-gold'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink/65">
            Click any image for full-screen zoom &amp; swipe viewer.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                category === cat
                  ? 'border-charcoal bg-charcoal text-gold-light'
                  : 'border-sand bg-white text-charcoal hover:border-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        {filtered.length > 0 ? (
          <div className="masonry-grid">
            {filtered.map((item, idx) => (
              <figure
                key={item.id}
                className="masonry-item group relative overflow-hidden rounded-sm border border-sand bg-ivory cursor-pointer shadow-sm transition-shadow hover:shadow-luxury"
                onClick={() => setLightboxIdx(idx)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={resolveImage(item.image || item.imageKey, 'heroLiving')}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 via-charcoal-deep/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span
                    className={`absolute left-3 top-3 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                      item.type === 'completed'
                        ? 'bg-gold text-white'
                        : 'bg-charcoal/80 text-ivory/90 backdrop-blur-sm'
                    }`}
                  >
                    {item.type === 'completed' ? 'Completed Project' : 'Inspiration'}
                  </span>
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm bg-white/90 text-charcoal opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <figcaption className="p-4 bg-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-charcoal">
                    {item.title}
                  </h2>
                  {item.location && (
                    <p className="mt-0.5 text-xs text-ink/60">{item.location}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-sand bg-ivory p-12 text-center">
            <SectionHeading
              title={
                typeFilter === 'completed'
                  ? 'No Completed Project Photos Uploaded Yet'
                  : 'No Images Match This Filter'
              }
              subtitle={
                typeFilter === 'completed'
                  ? 'Real completed Shree Shiv Shakti project photographs can be uploaded anytime from the Admin Dashboard and are always kept distinct from inspiration visuals.'
                  : 'Select another category or reset your filters.'
              }
            />
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setTypeFilter('all');
              }}
              className="btn-gold text-xs uppercase tracking-wider"
            >
              Show All Gallery Visuals
            </button>
          </div>
        )}

        {/* Before / After Slider */}
        <div className="mt-20 border-t border-sand pt-16">
          <SectionHeading
            eyebrow="Transformation Comparison"
            title="Before & After Finish Preview"
            subtitle="Interactive visual comparison demonstrating how warm textures and layered lighting elevate an interior space."
          />
          <BeforeAfterSlider imageKey="heroLiving" />
        </div>
      </div>

      <GalleryLightbox
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
