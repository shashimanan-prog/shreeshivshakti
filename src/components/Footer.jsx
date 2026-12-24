import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ExternalLink, Lock } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const { settings, categories } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory/85">
      <div className="border-b border-white/10">
        <div className="container-luxury py-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <BrandLogo light />
            <p className="text-sm leading-relaxed text-ivory/75">
              Home and office interior decoration &amp; furnishing showroom at Ramphal Chowk, Sector 7, Dwarka, serving Delhi NCR with thoughtfully curated wallpapers, flooring, curtains, blinds, carpets and wall panels.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/60 px-4 py-2 text-xs font-medium uppercase tracking-wider text-gold-light rounded-sm transition-colors hover:bg-gold hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={settings.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/85 rounded-sm transition-colors hover:border-gold hover:text-gold-light"
              >
                Google Profile
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-medium tracking-wide text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/our-work"
                  className="text-ivory/75 transition-colors hover:text-gold-light"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-ivory/75 transition-colors hover:text-gold-light"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-display text-xl font-medium tracking-wide text-white mb-5">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Contact */}
          <div>
            <h3 className="font-display text-xl font-medium tracking-wide text-white mb-5">
              Visit Showroom
            </h3>
            <ul className="space-y-4 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {settings.addressLine1},<br />
                  {settings.addressLine2},<br />
                  {settings.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {settings.phoneDisplay}
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-ivory/60">
                Serving: {(settings.serviceLocations || []).join(', ')}.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container-luxury py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-ivory/60">
        <p>© {year} Shree Shiv Shakti – Transforming Your Home. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link to="/privacy-policy" className="hover:text-gold-light transition-colors">
            Privacy Policy
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
          >
            <Lock className="h-3 w-3" />
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
