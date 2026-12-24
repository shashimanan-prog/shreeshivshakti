import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  SlidersHorizontal,
  Wrench,
  MapPin,
  Layers,
  Sparkles,
  Compass,
  CheckCircle2,
  Building2,
  MapPinned,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ReviewSection from '../components/ReviewSection';
import GoogleMap from '../components/GoogleMap';
import FaqAccordion from '../components/FaqAccordion';
import { HERO_HIGHLIGHTS, WHY_CHOOSE_US, ABOUT_CONTENT } from '../data/navigation';
import { SERVICES_LIST } from '../data/services';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { useSEO } from '../hooks/useSEO';
import { buildConsultationWhatsAppUrl, buildServiceWhatsAppUrl } from '../utils/whatsapp';

const ICON_MAP = {
  Award,
  SlidersHorizontal,
  Wrench,
  MapPin,
  Layers,
  Sparkles,
  Compass,
  CheckCircle2,
  Building2,
  MapPinned,
};

export default function Home() {
  const { settings, categories, products } = useStore();
  const [selectedProduct, setSelectedProduct] = useState(null);

  useSEO({
    title: 'Luxury Interior Decoration & Furnishings in Dwarka, Delhi NCR',
    description:
      'Shree Shiv Shakti – Transforming Your Home. Premium wallpapers, vinyl & wooden flooring, designer curtains, blinds, carpets, UV marble sheets, wall panels & interior decoration across Dwarka and Delhi NCR.',
    canonicalPath: '/',
  });

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Four Service Highlights */}
      <section className="relative z-20 -mt-10 pb-16">
        <div className="container-luxury">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Award;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-sm border border-sand bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/70"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-ivory text-gold-dark border border-gold/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-charcoal">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Product Categories Showcase (All 11 Distinct Categories) */}
      <section className="py-20 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Our Collections"
            title="Curated Interior Categories"
            subtitle="Explore eleven distinct product categories designed to bring cohesive warmth, texture and architectural refinement to homes and offices across Delhi NCR."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              >
                <Link
                  to={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group block h-full overflow-hidden rounded-sm border border-sand bg-ivory/40 transition-all duration-300 hover:border-gold hover:shadow-card"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    <img
                      src={resolveImage(cat.image || cat.imageKey, 'heroLiving')}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                    <span className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="font-display text-2xl font-medium tracking-wide">
                        {cat.name}
                      </span>
                      <ArrowRight className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                  <p className="p-4 text-xs sm:text-sm leading-relaxed text-ink/75 line-clamp-2">
                    {cat.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/products" className="btn-charcoal text-xs uppercase tracking-wider">
              <span>Browse Full Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Signature Selections"
            title="Featured Interior Products"
            subtitle="Select any collection to inspect multi-angle previews, design highlights or request designs and pricing directly on WhatsApp."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-sm border border-sand shadow-luxury">
              <img
                src={resolveImage('heroLounge')}
                alt="Shree Shiv Shakti luxury interior aesthetic"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-sm bg-charcoal p-5 text-white border border-gold/50 shadow-xl max-w-[260px]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Dwarka Showroom
              </p>
              <p className="mt-1.5 font-display text-2xl font-medium">
                Ramphal Chowk, Sector 7
              </p>
              <p className="mt-1 text-xs text-ivory/75">
                New Delhi – 110077 · Serving Delhi NCR
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                About Shree Shiv Shakti
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-charcoal">
              {ABOUT_CONTENT.headline}
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-ink/80">
              {ABOUT_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/about" className="btn-gold text-xs uppercase tracking-wider">
                Our Story
              </Link>
              <Link to="/contact" className="btn-outline-gold text-xs uppercase tracking-wider">
                Visit Showroom
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Before / After Concept Preview */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Visual Transformation"
            title="See How Thoughtful Finishes Elevate A Space"
            subtitle="Slide to explore the shift between an unstyled neutral canvas and a warm champagne, ivory and textured living environment."
          />
          <BeforeAfterSlider imageKey="heroLiving" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-charcoal text-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Designed Around Clarity, Taste & Dependable Execution"
            subtitle="Every recommendation focuses on harmonious materials, practical usability and attentive service across Delhi NCR."
            light
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-white/12 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-gold/60 hover:bg-white/[0.06]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Services"
            title="Complete Interior Decoration Solutions Across Delhi NCR"
            subtitle="From wall finishes and flooring to bespoke drapery, blinds and green balconies."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.slice(0, 6).map((srv) => (
              <div
                key={srv.id}
                className="group overflow-hidden rounded-sm border border-sand bg-white transition-all duration-300 hover:border-gold hover:shadow-card flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-ivory">
                  <img
                    src={resolveImage(srv.imageKey)}
                    alt={srv.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-medium text-charcoal">
                    {srv.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">
                    {srv.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-ivory-warm">
                    <a
                      href={buildServiceWhatsAppUrl(srv.title, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-charcoal transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enquire For This Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="btn-outline-gold text-xs uppercase tracking-wider">
              View All 12 Services
            </Link>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <ReviewSection compact />

      {/* Location & Google Maps */}
      <section className="py-20 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Visit Our Showroom"
            title="Find Shree Shiv Shakti in Dwarka"
            subtitle="Located conveniently on Ramphal Chowk Road, Sector 7, Dwarka, New Delhi – 110077."
          />
          <GoogleMap />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Helpful Answers"
            title="Frequently Asked Questions"
            subtitle="Quick clarity about our product collections, installation support and Delhi NCR service coverage."
          />
          <FaqAccordion />
        </div>
      </section>

      {/* Final Luxury Consultation Banner */}
      <section className="relative overflow-hidden bg-charcoal py-20 text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src={resolveImage('heroLiving')}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-luxury relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Start Your Transformation
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium leading-tight">
            Looking for Interior Solutions in Delhi NCR?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Share your space requirements with our team for curated design options, product samples and quotation guidance.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold text-xs sm:text-sm uppercase tracking-wider">
              Request A Consultation
            </Link>
            <a
              href={buildConsultationWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light text-xs sm:text-sm uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
