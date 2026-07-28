import React from 'react';
import { MapPin, Phone, Clock, Compass, Facebook, Globe, Navigation, MessageCircle } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';

export const LocationContact: React.FC = () => {
  return (
    <section id="location" className="py-16 sm:py-24 bg-stone-950 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" /> Visit Our Venue
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-100">
            Location & <span className="text-amber-400">Contact Details</span>
          </h2>
          <p className="mt-4 text-stone-400 text-sm sm:text-base font-sans">
            Conveniently situated on Main Samundri Road, Yasir Town, Faisalabad with seamless parking access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Address Card */}
            <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-stone-100">
                    Official Venue Address
                  </h3>
                  <p className="text-stone-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    {VENUE_INFO.fullAddress}
                  </p>
                  <p className="text-[11px] text-amber-400 font-semibold mt-2 flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5" /> Landmarks: {VENUE_INFO.nearbyLandmarks}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Numbers Card */}
            <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold font-serif text-stone-100">
                  Contact Numbers
                </h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400">Primary Mobile:</span>
                  <a
                    href={`tel:${VENUE_INFO.primaryPhoneClean}`}
                    className="font-bold text-amber-400 hover:underline font-mono text-sm"
                  >
                    {VENUE_INFO.primaryPhone}
                  </a>
                </div>

                <div className="flex justify-between items-center p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400">Alternate Number:</span>
                  <a
                    href={`tel:${VENUE_INFO.altPhoneClean}`}
                    className="font-bold text-amber-400 hover:underline font-mono text-sm"
                  >
                    {VENUE_INFO.altPhone}
                  </a>
                </div>

                <div className="flex justify-between items-center p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400">Landline Office:</span>
                  <a
                    href={`tel:${VENUE_INFO.landline}`}
                    className="font-bold text-stone-200 hover:underline font-mono text-sm"
                  >
                    {VENUE_INFO.landline}
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours & Links */}
            <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-serif text-stone-100">
                    Opening Hours
                  </h3>
                  <p className="text-xs text-stone-300 font-medium">
                    {VENUE_INFO.openingHours}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-800 flex flex-wrap items-center gap-3">
                <a
                  href={VENUE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Facebook className="w-4 h-4" /> Facebook Page
                </a>
                <a
                  href={`https://wa.me/${VENUE_INFO.primaryPhoneClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Right Map Column */}
          <div className="lg:col-span-7 bg-stone-900 border-2 border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Navigation className="w-4 h-4 text-amber-400" />
                <span>Google Maps Navigation • Samundri Road</span>
              </div>
              <a
                href={VENUE_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3 py-1 rounded-lg transition-colors flex items-center gap-1"
              >
                <span>Get Directions</span>
              </a>
            </div>

            <div className="relative w-full h-full min-h-[380px] bg-stone-950">
              <iframe
                title="Golden Palm Marquee Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.877800728955!2d73.0487315!3d31.362143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39225d304918e697%3A0xb30cfca451e50669!2sGolden%20Palm%20Marquee!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
                className="w-full h-full min-h-[380px] border-0 filter grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
