import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Header() {
  const { settings } = useStore();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useTransparent
          ? 'bg-gradient-to-b from-charcoal-deep/70 via-charcoal-deep/35 to-transparent py-4'
          : 'bg-white/95 backdrop-blur-md border-b border-sand shadow-sm py-3'
      }`}
    >
      <div className="container-luxury flex items-center justify-between gap-4">
        <BrandLogo light={useTransparent} />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-200 ${
                  useTransparent
                    ? isActive
                      ? 'text-gold-light'
                      : 'text-white/90 hover:text-gold-light'
                    : isActive
                    ? 'text-gold-dark'
                    : 'text-charcoal hover:text-gold-dark'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-gold" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex shrink-0 items-center gap-3">
          <a
            href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold whitespace-nowrap !px-4 !py-2.5 !text-xs uppercase tracking-wider"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border transition-colors ${
            useTransparent
              ? 'border-white/40 text-white hover:bg-white/10'
              : 'border-sand text-charcoal hover:bg-ivory'
          }`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-sand bg-white lg:hidden shadow-luxury"
          >
            <nav className="container-luxury flex flex-col py-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-ivory-warm py-3.5 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive ? 'text-gold-dark' : 'text-charcoal hover:text-gold-dark'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="btn-outline-gold !px-3 !py-2.5 !text-xs uppercase tracking-wider"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold !px-3 !py-2.5 !text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
