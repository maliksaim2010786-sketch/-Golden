import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Users, MessageCircle, Send, CheckCircle2, Sparkles, Building2, Trees } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../context/LanguageContext';

interface BookingSectionProps {
  prefilledNotes?: string;
  prefilledEventType?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ prefilledNotes, prefilledEventType }) => {
  const { t } = useLanguage();

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventShift, setEventShift] = useState<'lunch' | 'dinner'>('dinner');
  const [selectedSpace, setSelectedSpace] = useState<'marquee' | 'farmhouse'>('marquee');
  const [guestCount, setGuestCount] = useState('300');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledNotes) {
      setAdditionalNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  // Set default minimum date as tomorrow
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `
*GOLDEN PALM MARQUEE - EVENT BOOKING INQUIRY*
----------------------------------------
Name: ${clientName}
Phone: ${clientPhone}
Event Date: ${eventDate || 'To be confirmed'}
Shift: ${eventShift === 'lunch' ? 'Lunch / Day Shift (11:30 AM - 4:00 PM)' : 'Dinner / Night Shift (7:00 PM - 11:00 PM)'}
Venue Space: ${selectedSpace === 'marquee' ? 'Main Air-Conditioned Marquee' : 'Outdoor Farmhouse Lawn'}
Guest Estimate: ${guestCount} Guests
Notes: ${additionalNotes || 'None'}
----------------------------------------
Please check date availability and send details.
`.trim();

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${VENUE_INFO.primaryPhoneClean}?text=${encoded}`, '_blank');
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-stone-900 text-stone-100 relative border-t border-amber-500/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info & Advance Policy (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('Reservation & Date Check', 'تاریخ کی دستیابی اور بکنگ')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-serif text-stone-100 leading-tight">
              {t('Check Date Availability &', 'تاریخ کی دستیابی رکھیں')} <br />
              <span className="text-amber-400">{t('Lock Your Event Date', 'اور ایونٹ بک کریں')}</span>
            </h2>

            <p className="text-stone-300 text-sm leading-relaxed">
              {t(
                'Popular wedding dates (especially during peak wedding seasons) book out fast. Fill out the form or WhatsApp our team directly to verify date availability in real-time.',
                'شادی کے ایام میں رش کے باعث پیشگی بکنگ کروائیں۔ واٹس ایپ یا آن لائن فارم کے ذریعے فوراً تاریخ چیک کروائیں۔'
              )}
            </p>

            {/* Advance Policy Highlights Box */}
            <div className="bg-stone-950/90 border border-amber-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
              <h4 className="font-serif font-bold text-amber-300 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{t('Golden Palm Booking Policy', 'بکنگ کی ضروری شرائط')}</span>
              </h4>

              <ul className="space-y-2.5 text-xs text-stone-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{t('Advance Payment:', 'ایڈوانس رقم:')}</strong> PKR 30,000 required to lock the event date.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{t('Event Shifts:', 'شفٹ کا وقت:')}</strong> Lunch (11:30 AM – 4:00 PM) or Dinner (7:00 PM – 11:00 PM).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{t('100% AC & Power:', 'ایئر کنڈیشنگ:')}</strong> Continuous chiller AC and generator backup included.
                  </span>
                </li>
              </ul>
            </div>

            {/* Direct Helpline */}
            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 flex items-center justify-between text-xs">
              <div>
                <div className="text-stone-400">{t('Manager Contact:', 'منیجر کا نمبر:')}</div>
                <div className="text-amber-300 font-mono font-bold text-sm">{VENUE_INFO.primaryPhone}</div>
              </div>

              <a
                href={`tel:${VENUE_INFO.primaryPhoneClean}`}
                className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold hover:bg-amber-400 transition-colors"
              >
                {t('Call Now', 'کال کریں')}
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Booking Form (7 cols) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-stone-950/95 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="border-b border-stone-800 pb-4">
                <h3 className="text-xl font-bold font-serif text-amber-300">
                  {t('Event Date Inquiry Form', 'انکوائری فارم')}
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  {t('We will respond within 15 minutes with complete availability & pricing.', 'ہم 15 منٹ کے اندر آپ سے واٹس ایپ پر رابطہ کریں گے۔')}
                </p>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('Your Full Name *', 'آپ کا پورا نام *')}</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mohammad Ali"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('WhatsApp / Mobile Phone *', 'موبائل نمبر / واٹس ایپ *')}</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0300 1234567"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              {/* Date & Shift */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('Desired Event Date *', 'ایونٹ کی تاریخ *')}</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={tomorrowStr}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('Event Shift *', 'شفٹ منتخب کریں *')}</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEventShift('lunch')}
                      className={`py-3 px-2 rounded-xl border text-xs font-bold transition-all ${
                        eventShift === 'lunch'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                          : 'bg-stone-900 border-stone-800 text-stone-400'
                      }`}
                    >
                      {t('Lunch Shift', 'دن / لنچ شفٹ')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEventShift('dinner')}
                      className={`py-3 px-2 rounded-xl border text-xs font-bold transition-all ${
                        eventShift === 'dinner'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                          : 'bg-stone-900 border-stone-800 text-stone-400'
                      }`}
                    >
                      {t('Dinner Shift', 'رات / ڈنر شفٹ')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Space Selection & Guest Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300">
                    {t('Preferred Venue Hall', 'ہال کا انتخاب')}
                  </label>
                  <select
                    value={selectedSpace}
                    onChange={(e) => setSelectedSpace(e.target.value as 'marquee' | 'farmhouse')}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  >
                    <option value="marquee">{t('Main Air-Conditioned Marquee', 'مین ایئر کنڈیشنڈ مارکی')}</option>
                    <option value="farmhouse">{t('Outdoor Farmhouse Lawn', 'فارم ہاؤس آؤٹ ڈور لان')}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('Expected Guest Count', 'مہمانوں کی متوقع تعداد')}</span>
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  >
                    <option value="150">150 - 250 Guests</option>
                    <option value="300">300 - 500 Guests</option>
                    <option value="750">500 - 1,000 Guests</option>
                    <option value="1500">1,000 - 2,000 Guests</option>
                  </select>
                </div>
              </div>

              {/* Additional Notes / Menu Estimate */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-300">
                  {t('Additional Notes or Selected Menu Estimate', 'اضافی معلومات یا منتخب مینو')}
                </label>
                <textarea
                  rows={3}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Requiring Baraat stage decor and live BBQ setup..."
                  className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 text-stone-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5 fill-stone-950" />
                <span>{t('Send Inquiry Direct via WhatsApp', 'واٹس ایپ پر انکوائری بھیجیں')}</span>
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
