import React from 'react';
import { Heart } from 'lucide-react';

const ClosingSection = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#F5F1E8] via-[#F9F7F0] to-[#E8EDE5]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12 animate-fade-in">
          <Heart className="w-16 h-16 text-[#A8B89F] mx-auto mb-6" fill="currentColor" />
          <h2 className="font-serif text-4xl md:text-5xl text-[#5A6F5C] mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Thank You
          </h2>
          <p className="text-[#7A8B7E] text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Your presence and blessings mean the world to us. We can't wait to celebrate this special day with you and create beautiful memories together.
          </p>
          <div className="w-32 h-0.5 bg-[#A8B89F] mx-auto mb-8"></div>
          <p className="text-[#9AA89D] italic">With love,</p>
          <p className="font-serif text-3xl text-[#5A6F5C] mt-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Sarah & Michael
          </p>
        </div>

        <div className="pt-12 border-t border-[#A8B89F]/20">
          <p className="text-[#9AA89D] text-sm">
            © 2025 Sarah & Michael Wedding. Made with love.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
