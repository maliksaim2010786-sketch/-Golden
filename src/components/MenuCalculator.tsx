import React, { useState } from 'react';
import { Calculator, Check, Plus, Sparkles, Send, Printer, Utensils, MessageCircle, FileText, ChevronRight } from 'lucide-react';
import { MENU_PACKAGES, VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

interface MenuCalculatorProps {
  onBookWithEstimate: (notes: string) => void;
}

export const MenuCalculator: React.FC<MenuCalculatorProps> = ({ onBookWithEstimate }) => {
  const { t } = useLanguage();

  const [selectedPackageId, setSelectedPackageId] = useState<string>('silver');
  const [guestCount, setGuestCount] = useState<number>(300);

  // Optional Addons
  const [stageDecorOption, setStageDecorOption] = useState<'standard' | 'royal' | 'imperial'>('royal');
  const [includeDJ, setIncludeDJ] = useState<boolean>(true);
  const [includeFireworks, setIncludeFireworks] = useState<boolean>(false);
  const [includeKashmiriChai, setIncludeKashmiriChai] = useState<boolean>(false);

  // Active package details
  const activePackage = MENU_PACKAGES.find(p => p.id === selectedPackageId) || MENU_PACKAGES[1];

  // Price calculations
  const stageDecorCost = stageDecorOption === 'standard' ? 0 : stageDecorOption === 'royal' ? 15000 : 35000;
  const djCost = includeDJ ? 5000 : 0;
  const fireworksCost = includeFireworks ? 8000 : 0;
  const kashmiriChaiRate = includeKashmiriChai ? 150 : 0;

  const effectivePerHeadRate = activePackage.pricePerHead + kashmiriChaiRate;
  const totalFoodCost = guestCount * effectivePerHeadRate;
  const totalAddonsCost = stageDecorCost + djCost + fireworksCost;
  const grandTotalCost = totalFoodCost + totalAddonsCost;

  const formattedQuotationText = `
*GOLDEN PALM MARQUEE - EVENT QUOTATION ESTIMATE*
----------------------------------------
Package: ${activePackage.name}
Guests: ${guestCount} Person(s)
Per Head Rate: PKR ${effectivePerHeadRate.toLocaleString()}

Food Subtotal: PKR ${totalFoodCost.toLocaleString()}
Stage Decor (${stageDecorOption.toUpperCase()}): PKR ${stageDecorCost.toLocaleString()}
Sound System & DJ: PKR ${djCost.toLocaleString()}
Entry Fireworks: PKR ${fireworksCost.toLocaleString()}
----------------------------------------
*GRAND ESTIMATED TOTAL: PKR ${grandTotalCost.toLocaleString()}*
Advance Booking: PKR 30,000
`.trim();

  const handleWhatsAppQuote = () => {
    const encoded = encodeURIComponent(`Hello Golden Palm Marquee, I created this quote on your website:\n\n${formattedQuotationText}`);
    window.open(`https://wa.me/${VENUE_INFO.primaryPhoneClean}?text=${encoded}`, '_blank');
  };

  const handlePrintQuote = () => {
    window.print();
  };

  const handleProceedToBooking = () => {
    onBookWithEstimate(formattedQuotationText);
  };

  return (
    <section id="menu-calculator" className="py-16 sm:py-24 bg-stone-900 text-stone-100 relative overflow-hidden border-t border-amber-500/20">
      
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:32px_32px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            <span>{t('Instant Menu & Cost Estimator', 'پر ہیڈ مینو اور بجٹ کیلکولیٹر')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-stone-100">
            {t('Calculate Your Event', 'اپنے ایونٹ کا پر ہیڈ بل')} <span className="text-amber-400">{t('Budget in Seconds', 'کیلکولیٹ کریں')}</span>
          </h2>

          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            {t(
              'Select your preferred menu package, number of guests, and stage decor options to view an instant transparent price estimate.',
              'اپنی مرضی کا مینو، مہمانوں کی تعداد اور سٹیج ڈیکور منتخب کریں اور فوری بجٹ حاصل کریں۔'
            )}
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Menu Selection & Guest Counter (8 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Menu Packages Tabs */}
            <div className="space-y-4">
              <label className="text-xs font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                <Utensils className="w-4 h-4" />
                <span>{t('Step 1: Choose Menu Package', 'مرحلہ 1: پر ہیڈ مینو پیکج منتخب کریں')}</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MENU_PACKAGES.map((pkg) => {
                  const isSelected = pkg.id === selectedPackageId;

                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`relative p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400 text-amber-100 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400'
                          : 'bg-stone-950/80 border-stone-800 text-stone-300 hover:border-stone-700 hover:bg-stone-950'
                      }`}
                    >
                      {pkg.popular && (
                        <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-stone-950 text-[10px] font-black uppercase tracking-wider">
                          {t('Most Popular', 'سب سے مقبول')}
                        </span>
                      )}

                      <div>
                        <div className="font-serif font-bold text-sm text-stone-100">
                          {t(pkg.name, pkg.nameUrdu)}
                        </div>
                        <div className="text-xs text-amber-400 font-mono font-extrabold mt-1">
                          PKR {pkg.pricePerHead.toLocaleString()} <span className="text-[10px] font-sans text-stone-400">/ head</span>
                        </div>
                      </div>

                      <div className="mt-3 text-[11px] text-stone-400 line-clamp-2">
                        {pkg.items.slice(0, 3).join(', ')}...
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Menu Items Included Display */}
            <div className="bg-stone-950/90 border border-stone-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <span className="font-serif font-bold text-amber-300 text-sm">
                  {t(activePackage.name, activePackage.nameUrdu)} - {t('Dishes Included:', 'شامل ڈشز:')}
                </span>
                <span className="text-xs text-stone-400 font-mono">
                  PKR {activePackage.pricePerHead.toLocaleString()} / head
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                {activePackage.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Guest Count Slider & Input */}
            <div className="space-y-4 bg-stone-950/90 border border-stone-800 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <label htmlFor="guestCountInput" className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                  {t('Step 2: Number of Guests', 'مرحلہ 2: مہمانوں کی تعداد')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="guestCountInput"
                    type="number"
                    min="100"
                    max="2500"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(100, parseInt(e.target.value) || 100))}
                    className="w-24 px-3 py-1.5 bg-stone-900 border border-amber-500/40 rounded-xl text-amber-300 font-mono font-bold text-center text-sm focus:outline-none focus:border-amber-400"
                  />
                  <span className="text-xs text-stone-400">{t('Guests', 'مہمان')}</span>
                </div>
              </div>

              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={guestCount}
                onChange={(e) => setGuestCount(parseInt(e.target.value))}
                className="w-full accent-amber-500 bg-stone-800 h-2 rounded-lg cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-stone-400 font-mono">
                <span>100 Guests</span>
                <span>500 Guests</span>
                <span>1,000 Guests</span>
                <span>1,500 Guests</span>
                <span>2,000 Guests</span>
              </div>
            </div>

            {/* Step 3: Event Add-ons & Stage Decor */}
            <div className="space-y-4 bg-stone-950/90 border border-stone-800 rounded-2xl p-6">
              <label className="text-xs font-extrabold uppercase tracking-widest text-amber-400 block">
                {t('Step 3: Stage Decor & Event Add-ons', 'مرحلہ 3: سٹیج ڈیکور اور ساؤنڈ ایڈ آنز')}
              </label>

              {/* Stage Selection */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-stone-300">
                  {t('Stage Decoration Package:', 'سٹیج ڈیکوریشن پیکج:')}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setStageDecorOption('standard')}
                    className={`p-3 rounded-xl border text-left font-medium transition-all ${
                      stageDecorOption === 'standard'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}
                  >
                    <div>{t('Standard Stage', 'سادہ سٹیج')}</div>
                    <div className="text-[10px] text-stone-400 font-mono mt-0.5">Free / Basic</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStageDecorOption('royal')}
                    className={`p-3 rounded-xl border text-left font-medium transition-all ${
                      stageDecorOption === 'royal'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}
                  >
                    <div>{t('Royal Red Rose Stage', 'رائل ریڈ روز سٹیج')}</div>
                    <div className="text-[10px] text-amber-400 font-mono mt-0.5">+ PKR 15,000</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStageDecorOption('imperial')}
                    className={`p-3 rounded-xl border text-left font-medium transition-all ${
                      stageDecorOption === 'imperial'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}
                  >
                    <div>{t('Imperial Crystal Truss', 'امپیریل کرسٹل ٹرس')}</div>
                    <div className="text-[10px] text-amber-400 font-mono mt-0.5">+ PKR 35,000</div>
                  </button>
                </div>
              </div>

              {/* Toggles for Sound, Fireworks, Kashmiri Tea */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                
                <label className="flex items-center gap-2 p-3 rounded-xl bg-stone-900 border border-stone-800 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={includeDJ}
                    onChange={(e) => setIncludeDJ(e.target.checked)}
                    className="accent-amber-500 w-4 h-4 rounded"
                  />
                  <span>{t('Sound System & DJ (PKR 5,000)', 'ساؤنڈ سسٹم اور ڈی جے')}</span>
                </label>

                <label className="flex items-center gap-2 p-3 rounded-xl bg-stone-900 border border-stone-800 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={includeFireworks}
                    onChange={(e) => setIncludeFireworks(e.target.checked)}
                    className="accent-amber-500 w-4 h-4 rounded"
                  />
                  <span>{t('Entry Cold Fireworks (PKR 8,000)', 'کولڈ فائر ورکس اینٹری')}</span>
                </label>

                <label className="flex items-center gap-2 p-3 rounded-xl bg-stone-900 border border-stone-800 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={includeKashmiriChai}
                    onChange={(e) => setIncludeKashmiriChai(e.target.checked)}
                    className="accent-amber-500 w-4 h-4 rounded"
                  />
                  <span>{t('Kashmiri Chai Stall (+150/head)', 'کشمیری چائے سٹال')}</span>
                </label>

              </div>
            </div>

          </div>

          {/* Right Column: Live Calculated Invoice Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-stone-950 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
              
              {/* Gold Top Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />

              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif font-extrabold text-xl text-amber-300">
                    {t('Quotation Summary', 'ایونٹ کا تخمینہ لاگت')}
                  </h3>
                  <p className="text-xs text-stone-400">
                    Golden Palm Marquee Faisalabad
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
              </div>

              {/* Line Items Breakdown */}
              <div className="space-y-3 text-xs sm:text-sm">
                
                <div className="flex justify-between text-stone-300">
                  <span>{t('Selected Package:', 'منتخب مینو:')}</span>
                  <strong className="text-amber-200">{activePackage.name}</strong>
                </div>

                <div className="flex justify-between text-stone-300">
                  <span>{t('Guest Capacity:', 'مہمانوں کی تعداد:')}</span>
                  <strong className="font-mono text-stone-100">{guestCount} Guests</strong>
                </div>

                <div className="flex justify-between text-stone-300">
                  <span>{t('Effective Per Head Rate:', 'پر ہیڈ ریٹ:')}</span>
                  <strong className="font-mono text-amber-400">PKR {effectivePerHeadRate.toLocaleString()}</strong>
                </div>

                <div className="flex justify-between text-stone-300 pt-2 border-t border-stone-900">
                  <span>{t('Food & Menu Subtotal:', 'کھانے کی کل رقم:')}</span>
                  <strong className="font-mono text-stone-100">PKR {totalFoodCost.toLocaleString()}</strong>
                </div>

                {stageDecorCost > 0 && (
                  <div className="flex justify-between text-stone-400 text-xs">
                    <span>{t('Stage Decor:', 'سٹیج ڈیکوریشن:')}</span>
                    <span className="font-mono">+ PKR {stageDecorCost.toLocaleString()}</span>
                  </div>
                )}

                {djCost > 0 && (
                  <div className="flex justify-between text-stone-400 text-xs">
                    <span>{t('Sound System & DJ:', 'ساؤنڈ سسٹم:')}</span>
                    <span className="font-mono">+ PKR {djCost.toLocaleString()}</span>
                  </div>
                )}

                {fireworksCost > 0 && (
                  <div className="flex justify-between text-stone-400 text-xs">
                    <span>{t('Fireworks Entry:', 'فائر ورکس:')}</span>
                    <span className="font-mono">+ PKR {fireworksCost.toLocaleString()}</span>
                  </div>
                )}

              </div>

              {/* Grand Total Highlight */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-950/40 to-stone-900 border border-amber-500/40 space-y-1">
                <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
                  {t('Estimated Grand Total', 'کل تخمینہ رقم')}
                </div>
                <div className="text-3xl sm:text-4xl font-mono font-black text-amber-200">
                  PKR {grandTotalCost.toLocaleString()}
                </div>
                <div className="text-[11px] text-stone-300 flex items-center justify-between pt-1">
                  <span>{t('Advance Booking Required:', 'لازمی ایڈوانس رقم:')}</span>
                  <strong className="text-emerald-400 font-mono">PKR 30,000</strong>
                </div>
              </div>

              {/* Action Triggers */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleProceedToBooking}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-stone-950 font-black text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <span>{t('Book Event With This Estimate', 'اس تخمینے کے ساتھ ایونٹ بک کریں')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppQuote}
                    className="py-2.5 px-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t('WhatsApp Quote', 'واٹس ایپ پر بھیجیں')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintQuote}
                    className="py-2.5 px-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{t('Print Quote', 'پرنٹ کریں')}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
