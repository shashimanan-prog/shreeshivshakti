import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  Compass,
  CheckCircle2,
  Building2,
  MapPinned,
  Target,
  Eye,
  MapPin,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT_CONTENT, WHY_CHOOSE_US } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { useSEO } from '../hooks/useSEO';

const ICON_MAP = {
  Layers,
  Sparkles,
  Compass,
  CheckCircle2,
  Building2,
  MapPinned,
};

export default function About() {
  const { settings, categories } = useStore();

  useSEO({
    title: 'About Us',
    description:
      'Learn about Shree Shiv Shakti – home and office interior decoration and furnishing business at Ramphal Chowk, Sector 7, Dwarka, New Delhi serving Delhi NCR.',
    canonicalPath: '/about',
  });

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="relative bg-charcoal py-20 text-white overflow-hidden">
        <img
          src={resolveImage('heroBedroom')}
          alt="Shree Shiv Shakti interior craftsmanship"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            About Shree Shiv Shakti
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight">
            {ABOUT_CONTENT.headline}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-ivory/80">
            C-394, Ramphal Chowk Road, Sector 7, Dwarka, New Delhi – 110077
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                Who We Are
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-charcoal">
              Dedicated To Thoughtful Home &amp; Office Spaces
            </h2>
            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
              {ABOUT_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src={resolveImage('catWallpaper')}
              alt="Luxury textured wallpaper"
              className="aspect-[4/5] w-full rounded-sm object-cover border border-sand shadow-card"
            />
            <img
              src={resolveImage('catHomeDecor')}
              alt="Curated home decor styling"
              className="aspect-[4/5] w-full rounded-sm object-cover border border-sand shadow-card mt-8"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-sand bg-white p-8 sm:p-10 shadow-card">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm bg-charcoal text-gold-light">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-medium text-charcoal">Our Mission</h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
              {ABOUT_CONTENT.mission}
            </p>
          </div>

          <div className="rounded-sm border border-sand bg-white p-8 sm:p-10 shadow-card">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm bg-charcoal text-gold-light">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-medium text-charcoal">Our Vision</h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
              {ABOUT_CONTENT.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Why Choose Shree Shiv Shakti"
            title="Quality-Focused Furnishings With Personal Attention"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-sand bg-ivory/40 p-7 hover:border-gold transition-colors"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm border border-gold/40 bg-white text-gold-dark">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-charcoal text-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Comprehensive Categories Under One Roof"
            subtitle="Explore how we coordinate surfaces, textures and window treatments across residential and commercial spaces."
            light
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="rounded-sm border border-white/15 bg-white/[0.04] px-5 py-4 text-sm font-medium text-ivory/90 transition-all hover:border-gold hover:text-gold-light"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Locations */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury text-center max-w-4xl mx-auto">
          <SectionHeading
            eyebrow="Service Locations"
            title="Proudly Serving Delhi NCR"
            subtitle="Visit our Dwarka showroom or connect with our team for interior furnishing requirements across nearby localities."
          />
          <div className="flex flex-wrap justify-center gap-3">
            {(settings.serviceLocations || []).map((loc) => (
              <span
                key={loc}
                className="inline-flex items-center gap-1.5 rounded-sm border border-sand bg-white px-4 py-2 text-xs sm:text-sm font-medium text-charcoal"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                {loc}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/contact" className="btn-gold text-xs uppercase tracking-wider">
              Schedule A Showroom Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
