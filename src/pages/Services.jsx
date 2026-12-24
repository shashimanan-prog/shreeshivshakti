import React from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/services';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildConsultationWhatsAppUrl, buildServiceWhatsAppUrl } from '../utils/whatsapp';
import { useSEO } from '../hooks/useSEO';

export default function Services() {
  const { settings } = useStore();

  useSEO({
    title: 'Interior Decoration Services in Delhi NCR',
    description:
      'Complete interior decoration solutions across Delhi NCR: wallpaper installation, vinyl & wooden flooring, curtains, blinds, carpets, UV marble sheets, wall panels, artificial grass and home decor.',
    canonicalPath: '/services',
  });

  return (
    <div className="pt-20">
      {/* Banner */}
      <section className="relative bg-charcoal py-20 text-white overflow-hidden">
        <img
          src={resolveImage('heroLounge')}
          alt="Interior decoration services across Delhi NCR"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Our Services · Delhi NCR
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight">
            Complete Interior Decoration Solutions Across Delhi NCR
          </h1>
          <p className="mt-4 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Supply, material guidance and installation support for homes, apartments, villas, executive cabins and commercial interiors.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-ivory/40">
        <div className="container-luxury grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((srv) => (
            <article
              key={srv.id}
              className="group flex h-full flex-col overflow-hidden rounded-sm border border-sand bg-white transition-all duration-300 hover:border-gold hover:shadow-card"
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
                <h2 className="font-display text-2xl sm:text-[26px] font-medium text-charcoal">
                  {srv.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                  {srv.description}
                </p>

                <ul className="mt-5 mb-6 space-y-2 border-t border-ivory-warm pt-4 flex-1">
                  {srv.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs sm:text-sm text-charcoal">
                      <Check className="h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={buildServiceWhatsAppUrl(srv.title, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full !text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Prominent CTA */}
      <section className="py-20 bg-charcoal text-white">
        <div className="container-luxury text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Connect With Us
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium">
            Looking for Interior Solutions in Delhi NCR?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Contact Shree Shiv Shakti to discuss product options, wall/floor measurements, quotation details and scheduling. Visit confirmation and installation charges are shared transparently upon enquiry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold text-xs sm:text-sm uppercase tracking-wider">
              <span>Request A Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildConsultationWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light text-xs sm:text-sm uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
