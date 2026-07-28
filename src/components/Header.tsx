import React, { useState } from 'react';
import { Phone, Calendar, Calculator, MapPin, Menu, X, Sparkles, Globe } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenCalculator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenCalculator }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-amber-500/20 shadow-2xl transition-all">
      {/* Top Banner - Contact Bar */}
      <div className="bg-gradient-to-r from-stone-950 via-amber-950/40 to-stone-950 border-b border-amber-500/10 text-stone-300 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-4 text-[11px] sm:text-xs overflow-x-auto whitespace-nowrap">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{VENUE_INFO.location} • Main Samundri Road</span>
            </span>
            <span className="hidden md:inline text-stone-600">|</span>
            <span className="hidden md:inline text-stone-300 font-mono font-semibold">
              ⭐ 4.4 / 5 ({VENUE_INFO.reviewCount}+ Google Reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-all text-[11px] font-semibold"
              title="Switch Language / زبان تبدیل کریں"
            >
              <Globe className="w-3 h-3 text-amber-400" />
              <span>{lang === 'en' ? 'اردو میں دیکھیں' : 'English'}</span>
            </button>

            <a
              href={`tel:${VENUE_INFO.primaryPhoneClean}`}
              className="flex items-center gap-1.5 text-amber-400 font-mono font-bold hover:text-amber-300 text-[11px] sm:text-xs"
            >
              <Phone className="w-3 h-3" />
              <span>{VENUE_INFO.primaryPhone}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-stone-900 to-stone-950 border-2 border-amber-500/60 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:border-amber-400 transition-all duration-300">
                <span className="text-amber-400 font-serif font-black text-xl tracking-tight">GP</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse border-2 border-stone-950" />
            </div>

            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black font-serif tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-stone-100 via-amber-200 to-amber-400 group-hover:text-amber-300 transition-all">
                {t('GOLDEN PALM', 'گولڈن پام')}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-amber-400/90 font-bold font-sans">
                {t('Marquee & Farmhouse', 'مارکی اینڈ فارم ہاؤس')}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider text-stone-300 uppercase">
            <a href="#spaces" className="hover:text-amber-400 transition-colors py-1">{t('Venue Spaces', 'ہال اور لان')}</a>
            <a href="#menu-calculator" className="hover:text-amber-400 transition-colors py-1">{t('Menu & Calculator', 'مینو اور کینکلویٹر')}</a>
            <a href="#gallery" className="hover:text-amber-400 transition-colors py-1">{t('Gallery', 'تصاویر')}</a>
            <a href="#facilities" className="hover:text-amber-400 transition-colors py-1">{t('Facilities', 'سہولیات')}</a>
            <a href="#reviews" className="hover:text-amber-400 transition-colors py-1">{t('Reviews', 'رائے')}</a>
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenCalculator}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-stone-900 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:border-amber-500/60 transition-all text-xs font-bold"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('Menu Calculator', 'مینو کینکلویٹر')}</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-stone-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('Check Date & Book', 'تاریخ چیک کریں')}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenBooking}
              className="sm:hidden px-3 py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs shadow-md"
            >
              {t('Book', 'بکنگ')}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 hover:text-amber-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950/98 border-b border-amber-500/30 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col space-y-3 font-semibold text-sm text-stone-200">
            <a
              href="#spaces"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-stone-900 hover:text-amber-400"
            >
              {t('Venue Spaces (Marquee & Farmhouse)', 'ہال اور آؤٹ ڈور فارم ہاؤس لان')}
            </a>
            <a
              href="#menu-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-stone-900 hover:text-amber-400"
            >
              {t('Per-Head Menu & Budget Calculator', 'پر ہیڈ مینو اور بجٹ کیلکولیٹر')}
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-stone-900 hover:text-amber-400"
            >
              {t('High-Resolution Photo Gallery', 'ہائی ریزولیوشن فوٹو گیلری')}
            </a>
            <a
              href="#facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-stone-900 hover:text-amber-400"
            >
              {t('Amenities & Facilities', 'تمام سہولیات')}
            </a>
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-stone-900 hover:text-amber-400"
            >
              {t('Check Available Date', 'تاریخ چیک کریں')}
            </a>
          </nav>

          <div className="pt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full py-3 rounded-xl bg-stone-900 border border-amber-500/30 text-amber-300 font-bold text-center text-sm"
            >
              {t('Menu & Cost Calculator', 'مینو اور لاگت کا حساب لگائیں')}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-stone-950 font-bold text-center text-sm shadow-lg"
            >
              {t('Book Event Now', 'ابھی ایونٹ بک کریں')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
