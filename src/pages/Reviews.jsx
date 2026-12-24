import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import ReviewSection from '../components/ReviewSection';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { buildConsultationWhatsAppUrl } from '../utils/whatsapp';
import { useSEO } from '../hooks/useSEO';

export default function Reviews() {
  const { settings } = useStore();

  useSEO({
    title: 'Customer Reviews',
    description:
      'Read verified Google reviews and ratings for Shree Shiv Shakti – Interior Decorator at Ramphal Chowk, Sector 7, Dwarka, New Delhi.',
    canonicalPath: '/reviews',
  });

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="relative bg-charcoal py-16 text-white overflow-hidden">
        <img
          src={resolveImage('catCurtains')}
          alt="Shree Shiv Shakti Customer Reviews"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-luxury relative z-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            Verified Feedback
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium">
            Customer Reviews
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
            Honest experiences shared by customers on the Shree Shiv Shakti Google Business Profile.
          </p>
        </div>
      </section>

      <ReviewSection />

      <section className="py-16 bg-white border-t border-sand text-center">
        <div className="container-luxury max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-charcoal">
            Planning Your Next Interior Upgrade?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/75">
            Speak directly with our Dwarka team to explore samples, finishes and quotations tailored to your space.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link to="/contact" className="btn-charcoal text-xs uppercase tracking-wider">
              Send Enquiry
            </Link>
            <a
              href={buildConsultationWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
