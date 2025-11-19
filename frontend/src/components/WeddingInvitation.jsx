import React, { useState, useEffect, useRef } from 'react';
import { Music, Heart, Calendar, MapPin, Image as ImageIcon, MessageCircle, Home, Users } from 'lucide-react';
import HeroSection from './sections/HeroSection';
import CoupleSection from './sections/CoupleSection';
import EventSection from './sections/EventSection';
import GallerySection from './sections/GallerySection';
import RSVPSection from './sections/RSVPSection';
import WishesSection from './sections/WishesSection';
import ClosingSection from './sections/ClosingSection';
import BottomNavigation from './BottomNavigation';
import MusicPlayer from './MusicPlayer';

const WeddingInvitation = () => {
  const [guestName, setGuestName] = useState('');
  const heroRef = useRef(null);
  const coupleRef = useRef(null);
  const eventRef = useRef(null);
  const galleryRef = useRef(null);
  const rsvpRef = useRef(null);
  const wishesRef = useRef(null);

  useEffect(() => {
    // Extract guest name from URL parameter
    const params = new URLSearchParams(window.location.search);
    const guest = params.get('guest');
    if (guest) {
      setGuestName(decodeURIComponent(guest));
    }
  }, []);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="wedding-invitation">
      <div ref={heroRef}><HeroSection /></div>
      <div ref={coupleRef}><CoupleSection /></div>
      <div ref={eventRef}><EventSection /></div>
      <div ref={galleryRef}><GallerySection /></div>
      <div ref={rsvpRef}><RSVPSection guestName={guestName} /></div>
      <div ref={wishesRef}><WishesSection guestName={guestName} /></div>
      <ClosingSection />
      
      <BottomNavigation
        onNavigate={(section) => {
          switch(section) {
            case 'home': scrollToSection(heroRef); break;
            case 'couple': scrollToSection(coupleRef); break;
            case 'event': scrollToSection(eventRef); break;
            case 'gallery': scrollToSection(galleryRef); break;
            case 'rsvp': scrollToSection(rsvpRef); break;
            case 'wishes': scrollToSection(wishesRef); break;
            default: break;
          }
        }}
      />
      
      <MusicPlayer />
    </div>
  );
};

export default WeddingInvitation;
