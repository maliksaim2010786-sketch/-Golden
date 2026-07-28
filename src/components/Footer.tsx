import React from 'react';
import { Phone, MapPin, Clock, Facebook, ArrowUp } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 text-xs border-t border-amber-600/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-stone-900 border-2 border-amber-500 rounded-md p-1 flex items-center justify-center">
                <span className="text-amber-400 font-serif font-bold text-lg">GP</span>
              </div>
              <div>
                <div className="text-lg font-bold font-serif text-stone-100">
                  {t('GOLDEN PALM', 'گولڈن پام')}
                </div>
                <div className="text-[10px] uppercase text-amber-400 tracking-widest font-semibold">
                  {t('Marquee & Farmhouse', 'مارکی اینڈ فارم ہاؤس')}
                </div>
              </div>
            </div>

            <p className="text-stone-400 leading-relaxed">
              {t(
                "Faisalabad's top-rated luxury wedding marquee and farmhouse lawn. Delivering majestic events, fine cuisine, and unforgettable memories.",
                "فیصل آباد کی معروف اور بہترین ویڈنگ مارکی اور فارم ہاؤس لان۔ اعلیٰ مینو اور شاندار انتظامات۔"
              )}
            </p>

            <div className="flex items-center gap-2 text-stone-300">
              <span className="text-amber-400 font-bold">4.4 ⭐ / 5</span>
              <span>•</span>
              <span>899+ Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-serif text-stone-200 uppercase tracking-wider text-amber-300">
              {t('Navigation', 'نیویگیشن')}
            </h4>
            <ul className="space-y-2 text-stone-400 font-medium">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">{t('Home & Overview', 'ہوم کا نظارہ')}</a></li>
              <li><a href="#spaces" className="hover:text-amber-400 transition-colors">{t('Main Marquee & Farmhouse Lawn', 'مارکی اور فارم ہاؤس لان')}</a></li>
              <li><a href="#menu-calculator" className="hover:text-amber-400 transition-colors">{t('Menu Packages & Calculator', 'مینو اور کینکلویٹر')}</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">{t('High-Res Photo Gallery', 'ہائی ریزولیوشن گیلری')}</a></li>
              <li><a href="#facilities" className="hover:text-amber-400 transition-colors">{t('Amenities & Facilities', 'تمام سہولیات')}</a></li>
              <li><a href="#booking" className="hover:text-amber-400 transition-colors">{t('Check Date & Booking', 'تاریخ اور بکنگ')}</a></li>
            </ul>
          </div>

          {/* Pricing Summary */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-serif text-stone-200 uppercase tracking-wider text-amber-300">
              {t('Pricing Quick Guide', 'قیمتوں کا بریف ہائی لائٹ')}
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li className="flex justify-between border-b border-stone-900 pb-1">
                <span>{t('Per Head Menu:', 'پر ہیڈ مینو:')}</span>
                <strong className="text-amber-300">PKR 2,200 – 4,500</strong>
              </li>
              <li className="flex justify-between border-b border-stone-900 pb-1">
                <span>{t('Stage Decoration:', 'سٹیج ڈیکوریشن:')}</span>
                <strong className="text-amber-300">Starts PKR 15,000</strong>
              </li>
              <li className="flex justify-between border-b border-stone-900 pb-1">
                <span>{t('Sound & DJ:', 'ساؤنڈ سسٹم:')}</span>
                <strong className="text-amber-300">PKR 5,000</strong>
              </li>
              <li className="flex justify-between border-b border-stone-900 pb-1">
                <span>{t('Advance Booking:', 'ایڈوانس بکنگ:')}</span>
                <strong className="text-emerald-400">PKR 30,000</strong>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-serif text-stone-200 uppercase tracking-wider text-amber-300">
              {t('Location & Call', 'لوکیشن اور رابطہ')}
            </h4>
            <p className="text-stone-400 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{VENUE_INFO.fullAddress}</span>
            </p>
            <p className="text-stone-300 flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={`tel:${VENUE_INFO.primaryPhoneClean}`} className="hover:underline font-mono font-bold text-amber-400">
                {VENUE_INFO.primaryPhone}
              </a>
            </p>
            <p className="text-stone-300 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{VENUE_INFO.openingHours}</span>
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <div>
            © {new Date().getFullYear()} Golden Palm Marquee & Farmhouse Faisalabad. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={VENUE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-blue-400 transition-colors flex items-center gap-1"
            >
              <Facebook className="w-3.5 h-3.5" /> Facebook
            </a>

            <button
              onClick={scrollToTop}
              className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-bold rounded-xl border border-amber-300 shadow-md transition-all flex items-center gap-1.5 group"
              aria-label="Back to top"
            >
              <span>{t('Back To Top', 'اوپر جائیں')}</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

