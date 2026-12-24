import React from 'react';
import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import GoogleMap from '../components/GoogleMap';
import FaqAccordion from '../components/FaqAccordion';
import SectionHeading from '../components/SectionHeading';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { useSEO } from '../hooks/useSEO';

export default function Contact() {
  const { settings } = useStore();

  useSEO({
    title: 'Contact Us',
    description:
      'Contact Shree Shiv Shakti at C-394, Ramphal Chowk Road, Sector 7, Dwarka, New Delhi – 110077. Call or WhatsApp +91 97115 55675 for interior decoration enquiries across Delhi NCR.',
    canonicalPath: '/contact',
  });

  return (
    <div className="pt-20 bg-ivory/40 min-h-screen">
      {/* Banner */}
      <section className="relative bg-charcoal py-16 text-white overflow-hidden">
        <img
          src={resolveImage('heroLiving')}
          alt="Contact Shree Shiv Shakti"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Get In Touch
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium">
            Contact Shree Shiv Shakti
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Visit our showroom at Ramphal Chowk, Sector 7, Dwarka or submit your enquiry below to receive product guidance and quotation details.
          </p>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="py-16">
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-sand bg-white p-6 sm:p-8 shadow-card space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Showroom Details
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-charcoal">
                  {settings.businessName}
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-dark mt-1">
                  {settings.tagline}
                </p>
              </div>

              <div className="space-y-4 text-sm text-ink/85 border-t border-ivory-warm pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-semibold text-charcoal">Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      {settings.addressLine1},<br />
                      {settings.addressLine2},<br />
                      {settings.cityStatePin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-semibold text-charcoal">Phone &amp; WhatsApp</p>
                    <a
                      href={`tel:${settings.phoneRaw}`}
                      className="mt-0.5 block font-medium text-charcoal hover:text-gold-dark transition-colors"
                    >
                      {settings.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="rounded-sm bg-ivory p-4 text-xs leading-relaxed text-ink/75">
                  <strong className="text-charcoal block mb-1">Service Area:</strong>
                  Delhi NCR ({(settings.serviceLocations || []).join(', ')})
                </div>

                <p className="text-xs text-ink/65">{settings.businessHours}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={settings.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-xs uppercase tracking-wider"
                >
                  <span>Google Listing</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-white border-t border-sand">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Directions"
            title="Find Us On Google Maps"
          />
          <GoogleMap />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-ivory border-t border-sand">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Quick Answers"
            title="Frequently Asked Questions"
          />
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
