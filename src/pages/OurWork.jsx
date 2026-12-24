import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight, MessageCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildConsultationWhatsAppUrl } from '../utils/whatsapp';
import { useSEO } from '../hooks/useSEO';

export default function OurWork() {
  const { settings, gallery } = useStore();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useSEO({
    title: 'Our Work',
    description:
      'Explore completed Shree Shiv Shakti interior furnishing installations and design showcases serving homes and offices across Delhi NCR.',
    canonicalPath: '/our-work',
  });

  const completedProjects = gallery.filter((g) => g.type === 'completed');
  const inspirationItems = gallery.filter((g) => g.type !== 'completed').slice(0, 6);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="relative bg-charcoal py-20 text-white overflow-hidden">
        <img
          src={resolveImage('heroLiving')}
          alt="Shree Shiv Shakti work showcase"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Portfolio &amp; Showcase
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-medium">
            Our Work
          </h1>
          <p className="mt-4 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Real completed Shree Shiv Shakti project photographs are published separately from curated design inspiration so every visitor knows exactly what they are viewing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Completed Projects"
            title="Verified Shree Shiv Shakti Installations"
            subtitle="Photos uploaded directly by the Shree Shiv Shakti team from residential and commercial sites across Delhi NCR."
          />

          {completedProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {completedProjects.map((item, idx) => (
                <article
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group cursor-pointer overflow-hidden rounded-sm border border-sand bg-white shadow-sm hover:border-gold hover:shadow-card transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    <img
                      src={resolveImage(item.image || item.imageKey)}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-sm bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Completed Project
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      {item.category} · {item.location}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 text-sm text-ink/75">{item.description}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl rounded-sm border border-dashed border-gold/60 bg-ivory p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold-dark border border-sand">
                <Camera className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl font-medium text-charcoal">
                Real Site Photos Coming Soon
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                Rather than presenting inspiration visuals as completed installations, this section is reserved strictly for actual Shree Shiv Shakti site photographs. The business owner can upload completed project images anytime from the Admin Dashboard.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/gallery" className="btn-outline-gold text-xs uppercase tracking-wider">
                  <span>Browse Design Inspiration</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildConsultationWhatsAppUrl(settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Request Recent Photos on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Design Inspiration Highlight */}
      <section className="py-16 bg-ivory border-t border-sand">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Style Direction"
            title="Curated Design Inspiration"
            subtitle="Explore materials, color palettes and finish pairings achievable across our product collections."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inspirationItems.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-sm border border-sand bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={resolveImage(item.image || item.imageKey)}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-charcoal/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ivory/90">
                    Inspiration
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-medium text-charcoal">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={completedProjects}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
