import React from 'react';
import {
  Snowflake,
  Trees,
  Car,
  Crown,
  Sparkles,
  Utensils,
  Zap,
  ShieldCheck,
  Music,
  UserCheck
} from 'lucide-react';
import { FACILITIES } from '../data/venueData';

const iconMap: Record<string, React.ReactNode> = {
  Snowflake: <Snowflake className="w-6 h-6 text-amber-400" />,
  Trees: <Trees className="w-6 h-6 text-amber-400" />,
  Car: <Car className="w-6 h-6 text-amber-400" />,
  Crown: <Crown className="w-6 h-6 text-amber-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
  Utensils: <Utensils className="w-6 h-6 text-amber-400" />,
  Zap: <Zap className="w-6 h-6 text-amber-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-amber-400" />,
  Music: <Music className="w-6 h-6 text-amber-400" />,
  UserCheck: <UserCheck className="w-6 h-6 text-amber-400" />,
};

export const Facilities: React.FC = () => {
  return (
    <section id="facilities" className="py-16 sm:py-24 bg-stone-950 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" /> World-Class Amenities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-100">
            Complete Venue <span className="text-amber-400">Facilities</span>
          </h2>
          <p className="mt-4 text-stone-400 text-sm sm:text-base font-sans">
            Every detail is meticulously crafted to ensure a seamless, luxurious, and stress-free event experience for you and your guests.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => (
            <div
              key={facility.id}
              className="bg-stone-900/80 border border-stone-800 rounded-2xl p-6 hover:border-amber-500/40 transition-all shadow-lg hover:bg-stone-900 group"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {iconMap[facility.iconName] || <Sparkles className="w-6 h-6 text-amber-400" />}
              </div>
              <h3 className="text-lg font-bold font-serif text-stone-100 mb-2 group-hover:text-amber-300 transition-colors">
                {facility.title}
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
