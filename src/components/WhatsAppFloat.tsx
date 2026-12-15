import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WhatsAppFloat: React.FC = () => {
  const { buildWhatsAppUrl } = useStore();

  return (
    <>
      {/* Left Side Floating Call Button */}
      <a
        href="tel:+918491802446"
        aria-label="Call Gulmarg Ski Himalaya"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#0B2545] text-white font-semibold text-sm shadow-xl hover:bg-[#06162B] hover:scale-105 transition-all"
      >
        <Phone className="w-5 h-5" />
        <span className="hidden sm:inline">Call +91 84918 02446</span>
      </a>

      {/* Right Side Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gulmarg Ski Himalaya on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-xl hover:bg-[#1ebe5d] hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </>
  );
};
