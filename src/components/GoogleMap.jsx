import React from 'react';
import { MapPin, Navigation, ExternalLink, Phone, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function GoogleMap({ showServiceAreas = true }) {
  const { settings } = useStore();

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Map Embed */}
        <div className="lg:col-span-8 min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-sm border border-sand bg-ivory shadow-card">
          <iframe
            title="Shree Shiv Shakti Location Map – Sector 7, Dwarka, New Delhi"
            src={settings.googleMapsEmbedUrl}
            className="h-full min-h-[340px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {/* Showroom Details Card */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-sm border border-sand bg-charcoal p-6 sm:p-8 text-white shadow-luxury">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Showroom Location
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium">
              Shree Shiv Shakti
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ivory/65">
              Transforming Your Home
            </p>

            <div className="mt-6 space-y-4 text-sm text-ivory/85 border-t border-white/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p>
                  {settings.addressLine1},<br />
                  {settings.addressLine2},<br />
                  {settings.cityStatePin}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${settings.phoneRaw}`} className="hover:text-gold-light transition-colors">
                  {settings.phoneDisplay}
                </a>
              </div>
              <p className="text-xs leading-relaxed text-ivory/65">
                {settings.businessHours}
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-2.5">
            <a
              href={settings.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !text-xs uppercase tracking-wider w-full"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
            <a
              href={settings.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light !text-xs uppercase tracking-wider w-full"
            >
              <span>Open Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${settings.phoneRaw}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/25 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:border-gold hover:text-gold-light transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-gold/60 py-2.5 text-xs font-medium uppercase tracking-wider text-gold-light hover:bg-gold hover:text-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {showServiceAreas && (
        <div className="rounded-sm border border-sand bg-ivory p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark text-center">
            Service Area Coverage
          </p>
          <h4 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-charcoal text-center">
            Serving Homes &amp; Offices Across Delhi NCR
          </h4>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {(settings.serviceLocations || []).map((loc) => (
              <span
                key={loc}
                className="rounded-sm border border-sand bg-white px-4 py-1.5 text-xs font-medium text-charcoal"
              >
                {loc}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
