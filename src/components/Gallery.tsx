import React, { useState } from 'react';
import { Camera, X, Maximize2, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

export const Gallery: React.FC = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'entrance' | 'marquee' | 'stage' | 'farmhouse'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5" />
            <span>{t('High-Resolution Showcase', 'ہائی ریزولیوشن فوٹو گیلری')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-100">
            {t('Photo Gallery of', 'گولڈن پام مارکی کی')} <span className="text-amber-400">{t('Golden Palm', 'اصل تصاویر')}</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            {t(
              'Real photos of our illuminated entrance, red rose stage decorations, wisteria hall interior, and spacious farmhouse lawn.',
              'مین اینٹرنس، ریڈ روز سٹیج ڈیکوریشن، وِسٹیریا ہال اور وسیع آؤٹ ڈور فارم ہاؤس کی حقیقی تصاویر۔'
            )}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {t('All Venue Photos', 'تمام تصاویر')}
          </button>
          <button
            onClick={() => setActiveFilter('entrance')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === 'entrance'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {t('Main Entrance & Building', 'مین اینٹرنس بلڈنگ')}
          </button>
          <button
            onClick={() => setActiveFilter('stage')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === 'stage'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {t('Stage & Floral Decor', 'سٹیج اور فلورل ڈیکور')}
          </button>
          <button
            onClick={() => setActiveFilter('marquee')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === 'marquee'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {t('Marquee Hall Interior', 'مارکی اندرونی ہال')}
          </button>
          <button
            onClick={() => setActiveFilter('farmhouse')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === 'farmhouse'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
            }`}
          >
            {t('Farmhouse Lawn', 'فارم ہاؤس لان')}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-stone-950 border border-amber-500/30 cursor-pointer shadow-xl hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 aspect-[4/3]"
            >
              {/* Image with smooth zoom and brightness enhancement on hover */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
              />

              {/* Shimmer / Light Beam Hover Sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Zoom Trigger Button Badge on Hover */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 bg-amber-500 text-stone-950 p-2.5 rounded-full shadow-lg font-bold flex items-center justify-center">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* View High Res Hint Badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-stone-950/80 border border-amber-500/40 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                <Eye className="w-3 h-3 text-amber-400" />
                <span>{t('Click to Zoom', 'تصویر بڑی کریں')}</span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 transform group-hover:-translate-y-1 transition-transform duration-300">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
                  {item.category === 'entrance' ? t('Main Facade', 'مین عمار ت') : item.category === 'stage' ? t('Stage Setup', 'سٹیج سجاوٹ') : item.category === 'marquee' ? t('Indoor Hall', 'انڈور ہال') : t('Farmhouse Lawn', 'فارم ہاؤس لان')}
                </span>
                <h3 className="text-lg font-bold font-serif text-stone-100 mt-2 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-stone-300 hover:text-amber-400 p-2 bg-stone-900 rounded-full border border-stone-700 z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 hover:text-amber-400 p-3 bg-stone-900/80 rounded-full border border-stone-700 z-50 hidden sm:flex items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-300 hover:text-amber-400 p-3 bg-stone-900/80 rounded-full border border-stone-700 z-50 hidden sm:flex items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full bg-stone-900 border border-amber-500/40 rounded-2xl overflow-hidden shadow-2xl relative">
            <div className="relative aspect-[16/10] bg-stone-950 max-h-[70vh]">
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 bg-stone-900 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold font-serif text-amber-300">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-xs text-stone-300 mt-1 max-w-2xl">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>
              <div className="text-xs text-stone-400 font-mono">
                {lightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

