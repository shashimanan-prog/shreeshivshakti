import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useSEO } from '../hooks/useSEO';

export default function PrivacyPolicy() {
  const { settings } = useStore();

  useSEO({
    title: 'Privacy Policy',
    description: 'Privacy Policy for Shree Shiv Shakti – Transforming Your Home, Dwarka, New Delhi.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <div className="pt-28 pb-20 bg-white">
      <div className="container-luxury max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
          Legal Information
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-charcoal">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-ink/60">
          Last updated: December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm sm:text-[15px] leading-relaxed text-ink/85">
          <section>
            <h2 className="font-display text-2xl font-medium text-charcoal mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry form on the Shree Shiv Shakti website, we collect the details you voluntarily provide — including your name, mobile number, optional email address, locality, selected product or service interest, message and any optional reference image you choose to attach.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-charcoal mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use your submitted information strictly to respond to your interior decoration enquiry, share relevant product catalogues or quotation estimates, coordinate requested consultations and improve our customer service. We do not sell or rent customer contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-charcoal mb-2">
              3. Third-Party Links &amp; Embedded Services
            </h2>
            <p>
              This website includes links and embeds for WhatsApp, Google Maps and the Shree Shiv Shakti Google Business Profile. When you interact with those services, your usage is governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-charcoal mb-2">
              4. Contact Us About Your Data
            </h2>
            <p>
              If you would like to update or request deletion of enquiry details you previously shared with us, please call or WhatsApp {settings.phoneDisplay}, or visit our showroom at {settings.fullAddress}.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-sand">
          <Link to="/contact" className="btn-outline-gold text-xs uppercase tracking-wider">
            Contact Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
