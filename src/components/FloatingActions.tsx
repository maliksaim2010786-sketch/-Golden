import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

export const FloatingActions: React.FC = () => {
  const { t } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Scroll To Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`pointer-events-auto w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 flex items-center justify-center shadow-2xl shadow-amber-500/40 hover:scale-110 active:scale-95 transition-all duration-300 group border-2 border-amber-200 ${
          showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-75 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        <span className="absolute right-full mr-3 bg-stone-900 text-stone-100 text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-500/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          {t('Scroll To Top', 'صفحہ کے شروع میں جائیں')}
        </span>
      </button>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${VENUE_INFO.primaryPhoneClean}?text=Hello%20Golden%20Palm%20Marquee,%20I%20am%20interested%20in%20booking%20a%20hall%20or%20lawn.`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/50 hover:scale-110 active:scale-95 transition-all duration-300 group border-2 border-emerald-300"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-3 bg-stone-900 text-stone-100 text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-500/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          {t('WhatsApp Us Direct', 'واٹس ایپ پر رابطہ کریں')}
        </span>
      </a>

      {/* Direct Phone Call Button */}
      <a
        href={`tel:${VENUE_INFO.primaryPhoneClean}`}
        className="pointer-events-auto w-13 h-13 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center justify-center shadow-2xl shadow-amber-500/50 hover:scale-110 active:scale-95 transition-all duration-300 group border-2 border-amber-200"
        aria-label="Call Golden Palm Management"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-3 bg-stone-900 text-stone-100 text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-500/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          {t(`Call ${VENUE_INFO.primaryPhone}`, `کال کریں ${VENUE_INFO.primaryPhone}`)}
        </span>
      </a>

    </div>
  );
};

