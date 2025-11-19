import React from 'react';
import { Card, CardContent } from '../ui/card';

const CoupleSection = () => {
  return (
    <section data-section="couple" className="min-h-screen py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-24 h-0.5 bg-[#A8B89F] mx-auto mb-6"></div>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5A6F5C] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            The Happy Couple
          </h2>
          <p className="text-[#9AA89D] text-lg">Two hearts, one love story</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Bride */}
          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-[#F9F7F0] overflow-hidden group">
            <div className="relative h-96 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop"
                alt="Sarah"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5A6F5C]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <CardContent className="p-8 text-center">
              <h3 className="font-serif text-4xl text-[#5A6F5C] mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Sarah Elizabeth
              </h3>
              <div className="w-16 h-0.5 bg-[#A8B89F] mx-auto mb-4"></div>
              <p className="text-[#7A8B7E] leading-relaxed">
                A romantic soul who finds beauty in life's simple moments. Her warm smile lights up every room she enters.
              </p>
            </CardContent>
          </Card>

          {/* Groom */}
          <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-[#F9F7F0] overflow-hidden group">
            <div className="relative h-96 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop"
                alt="Michael"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5A6F5C]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <CardContent className="p-8 text-center">
              <h3 className="font-serif text-4xl text-[#5A6F5C] mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Michael James
              </h3>
              <div className="w-16 h-0.5 bg-[#A8B89F] mx-auto mb-4"></div>
              <p className="text-[#7A8B7E] leading-relaxed">
                An adventurous spirit with a heart of gold. His kindness and humor make every day brighter.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
