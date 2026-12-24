import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function MobileActionBar() {
  const { settings } = useStore();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-sand bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(0,0,0,0.08)] md:hidden"
      role="region"
      aria-label="Quick enquiry actions"
    >
      <a
        href={`tel:${settings.phoneRaw}`}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal hover:bg-ivory transition-colors"
      >
        <Phone className="h-4 w-4 text-gold-dark" />
        <span>Call</span>
      </a>
      <a
        href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 bg-charcoal py-2.5 text-[11px] font-semibold uppercase tracking-wider text-gold-light hover:bg-charcoal-deep transition-colors"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/contact"
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal hover:bg-ivory transition-colors"
      >
        <FileText className="h-4 w-4 text-gold-dark" />
        <span>Enquire</span>
      </Link>
    </div>
  );
}
