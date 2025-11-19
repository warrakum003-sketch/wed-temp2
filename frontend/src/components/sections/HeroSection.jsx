import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';

const HeroSection = () => {
  const scrollToCouple = () => {
    const coupleSection = document.querySelector('[data-section="couple"]');
    coupleSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#F5F1E8] via-[#F9F7F0] to-[#E8EDE5]">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#A8B89F] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4C5B0] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6 py-20">
        <div className="mb-8 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <p className="text-[#A8B89F] tracking-[0.3em] text-sm font-light mb-4">THE WEDDING OF</p>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl mb-6 text-[#5A6F5C] animate-fade-in-up" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Sarah & Michael
        </h1>

        <div className="mb-12 animate-fade-in-delay">
          <p className="text-2xl md:text-3xl text-[#7A8B7E] font-light mb-2">Saturday, December 16th, 2025</p>
          <p className="text-lg text-[#9AA89D]">#ForeverStartsHere</p>
        </div>

        <Button
          onClick={scrollToCouple}
          className="bg-[#A8B89F] hover:bg-[#8F9E8A] text-white px-10 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in-delay-2"
        >
          Open Invitation
        </Button>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#A8B89F]" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
