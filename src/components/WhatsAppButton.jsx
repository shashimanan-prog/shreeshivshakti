import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const { settings } = useStore();

  return (
    <a
      href={buildWhatsAppUrl(undefined, settings.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shree Shiv Shakti on WhatsApp"
      className="fixed bottom-20 md:bottom-6 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 md:px-5 md:py-3 text-white shadow-xl transition-all duration-300 hover:bg-[#1EBE5D] hover:scale-105"
    >
      <MessageCircle className="h-6 w-6 fill-white/15" />
      <span className="hidden md:inline text-xs font-semibold uppercase tracking-wider">
        WhatsApp Us
      </span>
    </a>
  );
}
