import React from 'react';
import { Calendar, Phone, Sparkles, MapPin, CheckCircle2, Calculator, ShieldCheck, ChevronRight, Star } from 'lucide-react';
import { VENUE_INFO, IMAGES } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenCalculator }) => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative bg-stone-950 min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      
      {/* Background Decorative Lighting & Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/40 via-stone-950 to-stone-950 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Rating Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400/80" />
              </div>
              <span className="font-bold text-stone-100">4.4 / 5</span>
              <span className="text-stone-400">({VENUE_INFO.reviewCount}+ Google Reviews)</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-stone-100 leading-[1.15]">
              {t('Faisalabad’s Most', 'فیصل آباد کی بہترین')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
                {t('Majestic Wedding Marquee', 'کلاسیک ویڈنگ مارکی')}
              </span> <br />
              {t('& Farmhouse Lawn', 'اور فارم ہاؤس لان')}
            </h1>

            {/* Subtitle */}
            <p className="text-stone-300 text-base sm:text-lg max-w-2xl font-light leading-relaxed">
              {t(
                'Host unforgettable Baraat, Walima, and Mehndi celebrations under crystal wisteria ceilings or our vast green farmhouse lawn. Featuring 100% AC chillers, 500+ car parking, and authentic royal catering.',
                'بارات، ولیمہ اور مہندی کے پروقار ایونٹس کے لیے کرسٹل مارکی ہال اور وسیع آؤٹ ڈور فارم ہاؤس لان۔ اعلیٰ ترین مینو اور 100% جنریٹر بیک اپ کے ساتھ۔'
              )}
            </p>

            {/* Quick Feature Checklist Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-semibold text-stone-200 pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('Fully Air-Conditioned', 'مکمل ایئر کنڈیشنڈ')}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('500+ Valet Parking', '500+ ویلے پارکنگ')}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-900/80 border border-stone-800 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('100% Power Generator', '100% پاور جنریٹر')}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-stone-950 font-black text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <Calendar className="w-5 h-5" />
                <span>{t('Check Date & Reserve', 'تاریخ چیک کریں اور بکنگ کریں')}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="px-6 py-4 rounded-2xl bg-stone-900/90 border border-amber-500/40 text-amber-300 hover:bg-amber-500/10 hover:border-amber-400 font-bold text-base transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5 text-amber-400" />
                <span>{t('Per Head Menu Calculator', 'پر ہیڈ مینو کیلکولیٹر')}</span>
              </button>
            </div>

            {/* Contact Quick Line */}
            <div className="pt-2 flex items-center gap-4 text-xs text-stone-400">
              <span>{t('Direct Helpline:', 'براہ راست رابطہ:')}</span>
              <a
                href={`tel:${VENUE_INFO.primaryPhoneClean}`}
                className="text-amber-400 font-mono font-bold hover:underline flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{VENUE_INFO.primaryPhone}</span>
              </a>
              <span>•</span>
              <span className="text-emerald-400 font-medium">
                {t('Advance Booking: PKR 30,000', 'ایڈوانس بکنگ: 30,000 روپے')}
              </span>
            </div>

          </div>

          {/* Right Column: Entrance Photography Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Golden Glow Border Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600 opacity-60 blur-md group-hover:opacity-100 transition duration-1000" />

              <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/50 bg-stone-900 shadow-2xl group cursor-pointer">
                
                {/* Main Entrance Image with Hover Zoom */}
                <img
                  src={IMAGES.entrance}
                  alt="Golden Palm Marquee Main Entrance Faisalabad"
                  className="w-full h-[420px] sm:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-105"
                />

                {/* Shimmer / Light Beam Hover Sheen */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent group-hover:via-stone-950/10 transition-colors duration-500" />

                {/* Image Overlay Floating Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-stone-950/80 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                    {t('Main Samundri Road, Faisalabad', 'مین سمندری روڈ، فیصل آباد')}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/90 text-stone-950 text-xs font-black uppercase tracking-wider shadow-lg">
                    {t('Open for Bookings', 'بکنگ کھلی ہے')}
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-stone-950/90 border border-amber-500/30 rounded-2xl p-4 backdrop-blur-md space-y-2">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-serif font-bold">
                    <span>{t('Per Head Starting Price', 'ابتدائی پر ہیڈ ریٹ')}</span>
                    <span className="font-mono text-base text-amber-300 font-extrabold">PKR 2,200</span>
                  </div>
                  <p className="text-[11px] text-stone-300">
                    {t('Includes Biryani/Pulao, Qorma/Karahi, Nan, Salads & Desserts', 'بریانی، قورمہ، نان، سلاد اور سویٹ ڈش شامل ہے')}
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
