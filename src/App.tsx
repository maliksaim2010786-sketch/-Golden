import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VenueSpaces } from './components/VenueSpaces';
import { MenuCalculator } from './components/MenuCalculator';
import { Gallery } from './components/Gallery';
import { Facilities } from './components/Facilities';
import { BookingSection } from './components/BookingSection';
import { Reviews } from './components/Reviews';
import { LocationContact } from './components/LocationContact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingEventType, setBookingEventType] = useState('');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('menu-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSpace = (spaceName: string) => {
    setBookingNotes(`Inquiring space: ${spaceName}`);
    scrollToBooking();
  };

  const handleBookWithEstimate = (estimateText: string) => {
    setBookingNotes(estimateText);
    scrollToBooking();
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950">
        {/* Header */}
        <Header
          onOpenBooking={scrollToBooking}
          onOpenCalculator={scrollToCalculator}
        />

        {/* Main Hero Banner */}
        <Hero
          onOpenBooking={scrollToBooking}
          onOpenCalculator={scrollToCalculator}
        />

        {/* Venue Spaces (Marquee vs Farmhouse Lawn) */}
        <VenueSpaces onSelectSpace={handleSelectSpace} />

        {/* Interactive Per-Head Menu & Budget Calculator */}
        <MenuCalculator onBookWithEstimate={handleBookWithEstimate} />

        {/* Photo & Video Gallery */}
        <Gallery />

        {/* Complete Facilities Grid */}
        <Facilities />

        {/* Google Rating Spotlight & Reviews */}
        <Reviews />

        {/* Date Availability Checker & Booking Form */}
        <BookingSection
          prefilledNotes={bookingNotes}
          prefilledEventType={bookingEventType}
        />

        {/* Location, Directions & Contact Details */}
        <LocationContact />

        {/* FAQs */}
        <FAQ />

        {/* Footer */}
        <Footer />

        {/* Persistent Floating Quick Contact Actions */}
        <FloatingActions />
      </div>
    </LanguageProvider>
  );
}
