import React, { useState, useEffect } from 'react';
import { Home, Users, Calendar, Image, CheckSquare, MessageCircle } from 'lucide-react';

const BottomNavigation = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'couple', icon: Users, label: 'Couple' },
    { id: 'event', icon: Calendar, label: 'Event' },
    { id: 'gallery', icon: Image, label: 'Gallery' },
    { id: 'rsvp', icon: CheckSquare, label: 'RSVP' },
    { id: 'wishes', icon: MessageCircle, label: 'Wishes' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Update active section based on scroll position
      const sections = ['home', 'couple', 'event', 'gallery', 'rsvp', 'wishes'];
      const scrollPosition = currentScrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.querySelector(`[data-section="${section}"]`);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (section) => {
    setActiveSection(section);
    onNavigate(section);
  };

  return (
    <nav
      className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <div className="bg-white/80 backdrop-blur-xl rounded-full shadow-2xl border border-[#A8B89F]/20 px-4 py-3">
        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex flex-col items-center justify-center px-4 py-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#A8B89F] text-white scale-110 shadow-lg'
                    : 'text-[#7A8B7E] hover:bg-[#F5F1E8] hover:text-[#5A6F5C]'
                }`}
                aria-label={item.label}
              >
                <Icon className="w-5 h-5" />
                <span className={`text-xs mt-1 font-medium transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0 md:opacity-100'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;
