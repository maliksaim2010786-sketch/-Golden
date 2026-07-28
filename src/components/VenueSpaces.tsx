import React, { useState } from 'react';
import { Building2, Trees, Users, Snowflake, Zap, Car, ShieldCheck, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { IMAGES } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

interface VenueSpacesProps {
  onSelectSpace: (spaceName: string) => void;
}

export const VenueSpaces: React.FC<VenueSpacesProps> = ({ onSelectSpace }) => {
  const { t } = useLanguage();
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);

  return (
    <section id="spaces" className="py-16 sm:py-24 bg-stone-950 text-stone-100 relative overflow-hidden border-t border-stone-900">
      
      {/* Glow Backdrop */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Building2 className="w-3.5 h-3.5" />
            <span>{t('Our Premier Venues', 'ہمارے جدید ترین ہال اور لان')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-stone-100">
            {t('Choose Your Ideal', 'اپنے ایونٹ کا انتخاب کریں')} <span className="text-amber-400">{t('Event Setting', 'مارکی یا فارم ہاؤس')}</span>
          </h2>

          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            {t(
              'Whether you prefer the royal air-conditioned luxury of our main marquee or the vast open-air greenery of our farmhouse lawn, we deliver an immaculate royal experience.',
              'شاہی انڈور ایئر کنڈیشنڈ مارکی ہال یا وسیع آؤٹ ڈور فارم ہاؤس لان، ہر تقریب کو یادگار بنانے کے لیے تیار۔'
            )}
          </p>
        </div>

        {/* Spaces Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          
          {/* Space 1: Main Air-Conditioned Marquee */}
          <div className="bg-stone-900/90 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col group hover:border-amber-400 transition-all duration-500">
            
            {/* Image Container */}
            <div className="relative h-72 sm:h-80 overflow-hidden cursor-pointer">
              <img
                src={IMAGES.wisteriaHall}
                alt="Golden Palm Main Air Conditioned Marquee Hall"
                className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-700 ease-out"
              />
              
              {/* Hover Light Beam Sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent group-hover:via-stone-950/10 transition-colors duration-500" />

              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-amber-500 text-stone-950 text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{t('Main Marquee Hall', 'مین مارکی ہال')}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveImageModal(IMAGES.wisteriaHall)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-950/80 border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                title="View High Res Photo"
              >
                <Eye className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-200">
                <span className="flex items-center gap-1 font-semibold text-amber-300">
                  <Users className="w-4 h-4" /> Up to 1,000 Guests
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-950/80 border border-stone-800 text-emerald-400 font-medium">
                  100% Chiller AC
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-serif text-stone-100">
                  {t('The Royal Wisteria Marquee', 'دی رائل وِسٹیریا مارکی ہال')}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  {t(
                    'Designed with hanging floral wisteria ceilings, crystal chandeliers, heavy commercial chillers, and a polished central aisle for grand Baraat and Walima entries.',
                    'پھولوں سے آراستہ وِسٹیریا چھت، کرسٹل جھومر، ہیوی چیلر ایئر کنڈیشننگ اور وسیع واک وے کے ساتھ۔'
                  )}
                </p>

                {/* Features Pill List */}
                <div className="grid grid-cols-2 gap-2 text-xs text-stone-300 pt-2 font-medium">
                  <div className="flex items-center gap-2">
                    <Snowflake className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t('Heavy Duty Chillers', 'ہیوی ڈیوٹی ایئر کنڈیشنر')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t('Instant Generator Power', 'فوری جنریٹر پاور')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t('Valet Parking', 'ویلے پارکنگ سہولت')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t('Private Bridal Suite', 'خصوصی برائیڈل روم')}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSpace('Main Marquee Hall')}
                className="w-full py-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-stone-950 font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>{t('Inquire Marquee Availability', 'مارکی کی دستیابی چیک کریں')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>

          {/* Space 2: Outdoor Farmhouse Lawn */}
          <div className="bg-stone-900/90 border border-emerald-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col group hover:border-emerald-400 transition-all duration-500">
            
            {/* Image Container */}
            <div className="relative h-72 sm:h-80 overflow-hidden cursor-pointer">
              <img
                src={IMAGES.farmhouseLawn}
                alt="Golden Palm Outdoor Farmhouse Lawn Faisalabad"
                className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-700 ease-out"
              />

              {/* Hover Light Beam Sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-200/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent group-hover:via-stone-950/10 transition-colors duration-500" />

              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-500 text-stone-950 text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                  <Trees className="w-3.5 h-3.5" />
                  <span>{t('Farmhouse Lawn', 'فارم ہاؤس آؤٹ ڈور لان')}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveImageModal(IMAGES.farmhouseLawn)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-950/80 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500 hover:text-stone-950 transition-colors"
                title="View High Res Photo"
              >
                <Eye className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-200">
                <span className="flex items-center gap-1 font-semibold text-emerald-300">
                  <Users className="w-4 h-4" /> Up to 2,000 Guests
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-stone-950/80 border border-stone-800 text-emerald-400 font-medium">
                  Open Sky Fairy Lights
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-serif text-stone-100">
                  {t('The Grand Farmhouse Lawn', 'دی گرینڈ فارم ہاؤس آؤٹ ڈور لان')}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  {t(
                    'A lush green open-air expanse lit by romantic fairy lighting canopy, perfect for mega Mehndi galas, open-sky Walimas, and corporate dinners.',
                    'سبزہ زار آؤٹ ڈور لان، فیری لائٹس کی خوبصورت سجاوٹ اور 2000 مہمانوں کی شاندار گنجائش۔'
                  )}
                </p>

                {/* Features Pill List */}
                <div className="grid grid-cols-2 gap-2 text-xs text-stone-300 pt-2 font-medium">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t('Fairy Light Canopy', 'فیری لائٹس ڈیکوریشن')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t('Outdoor Sound System', 'اؤٹ ڈور ساؤنڈ سسٹم')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t('Direct Lawn Access', 'براہ راست آسان رسائی')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t('Live BBQ Setup', 'لائیو بی بی کیو کاؤنٹر')}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSpace('Farmhouse Lawn')}
                className="w-full py-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500 hover:text-stone-950 font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>{t('Inquire Farmhouse Lawn', 'فارم ہاؤس لان کی دستیابی چیک کریں')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Image Zoom Lightbox Modal */}
      {activeImageModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-3xl border border-amber-500/40 bg-stone-900 shadow-2xl">
            <button
              onClick={() => setActiveImageModal(null)}
              className="absolute top-4 right-4 z-10 px-4 py-2 rounded-full bg-stone-950/80 border border-stone-700 text-stone-200 hover:text-amber-400 font-bold text-xs"
            >
              ✕ Close Preview
            </button>
            <img
              src={activeImageModal}
              alt="Golden Palm Venue High Resolution Zoom"
              className="w-full h-full max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}

    </section>
  );
};
